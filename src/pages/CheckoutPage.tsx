import { useEffect, useState, useCallback, useRef } from 'react'
import { API_BASE } from '../components/checkout/types'
import type { CheckoutData, Plan } from '../components/checkout/types'
import PaymentCard from '../components/checkout/PaymentCard'
import ExpiryTimer from '../components/checkout/ExpiryTimer'
import { LoadingState, ErrorState, SessionExpiredState, AlreadySubscribedState, SuccessState } from '../components/checkout/StatusStates'

type Screen =
  | { kind: 'loading' }
  | { kind: 'error'; title: string; sub: string }
  | { kind: 'expired' }
  | { kind: 'already_subscribed'; data: CheckoutData }
  | { kind: 'checkout'; data: CheckoutData }
  | { kind: 'success'; expiresAt?: string; txnId?: string }

function loadRazorpaySdk(): Promise<void> {
  return new Promise(resolve => {
    if (window.Razorpay) { resolve(); return }
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => resolve()
    s.onerror = () => resolve()
    document.body.appendChild(s)
  })
}

export default function CheckoutPage() {
  const params = new URLSearchParams(window.location.search)
  const token = params.get('token') || ''
  const preselectedPlan = params.get('plan') || ''

  const [screen, setScreen] = useState<Screen>({ kind: 'loading' })
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null)
  const [paying, setPaying] = useState(false)
  const payBtnErrorRef = useRef<string | null>(null)

  useEffect(() => {
    if (!token) { setScreen({ kind: 'error', title: 'Missing link', sub: 'This checkout link is invalid. Go back to the app and try again.' }); return }
    if (!/^[A-Za-z0-9_-]+$/.test(token)) { setScreen({ kind: 'error', title: 'Invalid link', sub: 'This checkout link is invalid. Go back to the app and try again.' }); return }

    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/payment/exchange-token`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          const detail = (err.detail || '').toLowerCase()
          setScreen({
            kind: 'error',
            title: detail.includes('used') ? 'Link already used' : detail.includes('expired') ? 'Link expired' : 'Something went wrong',
            sub: detail.includes('used')
              ? 'This checkout link has already been used. If you completed payment, return to the Orieon app, your subscription activates automatically. If not, click Upgrade to Pro in the app again.'
              : detail.includes('expired') ? 'This link expired (valid 5 min). Go back to the app and click Upgrade again.' : (err.detail || 'Invalid link.'),
          })
          return
        }
        const data: CheckoutData = await res.json()
        if (data.provider === 'razorpay') await loadRazorpaySdk()

        if (data.already_subscribed) { setScreen({ kind: 'already_subscribed', data }); return }
        if (!data.plans?.length) { setScreen({ kind: 'error', title: 'No plans available', sub: 'Please contact support.' }); return }

        const pre = preselectedPlan && data.plans.find(p => p.id === preselectedPlan)
        const popular = data.plans.find(p => p.popular)
        setSelectedPlanId((pre || popular || data.plans[0]).id)
        setScreen({ kind: 'checkout', data })
      } catch {
        setScreen({ kind: 'error', title: 'Connection failed', sub: 'Could not reach the server. Check your connection and try again.' })
      }
    })()
  }, [token, preselectedPlan])

  const startPayment = useCallback(async (data: CheckoutData, plan: Plan) => {
    setPaying(true)
    payBtnErrorRef.current = null

    if (data.provider === 'paddle') {
      try {
        const res = await fetch(`${API_BASE}/api/payment/paddle/create-checkout`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: data.user_id, plan: plan.id }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.detail || 'Failed to create checkout')
        }
        const out = await res.json()
        window.location.href = out.url
      } catch (e) {
        setPaying(false)
        setScreen({ kind: 'error', title: 'Order failed', sub: e instanceof Error ? e.message : 'Could not create your order. Try again from the app.' })
      }
      return
    }

    try {
      const orderRes = await fetch(`${API_BASE}/api/payment/checkout-order`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: data.user_id, plan: plan.id }),
      })
      if (!orderRes.ok) {
        const err = await orderRes.json().catch(() => ({}))
        throw new Error(err.detail || 'Failed to create order')
      }
      const order = await orderRes.json()

      const rzp = new window.Razorpay({
        key: data.pub_key,
        amount: plan.amount,
        currency: plan.currency,
        name: 'Orieon',
        description: plan.name,
        order_id: order.order_id,
        prefill: { email: data.email, name: data.name },
        theme: { color: '#FF4D00' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const payload = { ...response, user_id: data.user_id }
          const maxRetries = 4
          for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
              const vRes = await fetch(`${API_BASE}/api/payment/verify`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
              })
              if (vRes.ok) { const out = await vRes.json(); setScreen({ kind: 'success', expiresAt: out.expires_at, txnId: response.razorpay_payment_id }); return }
              if (vRes.status === 409) { setScreen({ kind: 'success', txnId: response.razorpay_payment_id }); return }
              setPaying(false)
              setScreen({ kind: 'error', title: 'Verification failed', sub: `Contact support (ID: ${response.razorpay_payment_id})` })
              return
            } catch {
              if (attempt < maxRetries) {
                await new Promise(r => setTimeout(r, 2 ** (attempt - 1) * 1000))
                continue
              }
              setPaying(false)
              setScreen({ kind: 'error', title: 'Could not reach server', sub: `Your payment is safe. Payment ID: ${response.razorpay_payment_id}. Restart the app, your license will load automatically.` })
            }
          }
        },
        modal: { ondismiss: () => setPaying(false) },
      })
      rzp.open()
    } catch (e) {
      setPaying(false)
      setScreen({ kind: 'error', title: 'Order failed', sub: e instanceof Error ? e.message : 'Could not create your order. Try again from the app.' })
    }
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#f8f8f7] px-5 pb-12 pt-8 sm:pt-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(255,77,0,0.10),transparent_68%)]" />
      {/* Counts down to the real CheckoutToken.expires_at from the backend, not a fresh
          client-side 5:00 — so page-load/network lag before this renders doesn't get
          silently added on top of the real deadline. */}
      <div className="relative mb-7 flex flex-col items-center gap-1.5 text-center">
        <div className="flex items-center gap-2.5">
          <img src="https://orieon.in/orieon-logo-black-200.png" alt="Orieon" width={42} height={42} className="rounded-xl" />
          <span className="text-[20px] font-semibold tracking-tight text-slate-950">Orieon</span>
        </div>
        {screen.kind === 'checkout' && (
          <span className="text-[13px] text-slate-500">Secure checkout for {screen.data.name || screen.data.email.split('@')[0]}</span>
        )}
      </div>

      <main className="relative w-full">
      {screen.kind === 'checkout' && (
        <aside className="absolute left-[calc(50%-284px)] top-[108px] hidden w-[248px] -translate-x-full xl:block">
          <div className="border-l-2 border-accent pl-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Orieon Premium</div>
            <h1 className="mt-3 text-[28px] font-bold leading-[1.12] tracking-tight text-slate-950">Watch smarter, not slower.</h1>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-500">AI transcription, translation, and GPU-accelerated playback, all offline, all yours.</p>
          </div>
          <div className="mt-7 space-y-3">
            {['Full access to every Premium feature', 'Your subscription activates instantly', 'Protected checkout with trusted providers'].map(item => (
              <div key={item} className="flex gap-2.5 text-[12px] leading-relaxed text-slate-600">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </aside>
      )}
      {screen.kind === 'checkout' && (
        <aside className="absolute left-[calc(50%+284px)] top-[108px] hidden w-[248px] xl:block">
          <div className="border-l-2 border-emerald-500 pl-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-600">A safer checkout</div>
            <h2 className="mt-3 text-[24px] font-bold leading-[1.15] tracking-tight text-slate-950">Secure from click to activation.</h2>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-500">Your payment is handled by a trusted provider. Orieon never stores your card details.</p>
          </div>
          {screen.data.provider === 'razorpay' ? (
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm">
              <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Pay your way</div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex h-9 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white text-[10px] font-extrabold tracking-tight text-[#4b2aad]">UPI</div>
                <div className="flex h-9 w-12 items-center justify-center rounded-lg border border-slate-200 bg-white text-[11px] font-black italic tracking-[-0.08em] text-[#1434cb]">VISA</div>
                <div className="relative flex h-9 w-12 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white"><span className="absolute h-4 w-4 -translate-x-1 rounded-full bg-[#eb001b]" /><span className="absolute h-4 w-4 translate-x-1 rounded-full bg-[#f79e1b] mix-blend-multiply" /></div>
                <div className="flex h-9 w-[58px] items-center justify-center rounded-lg border border-slate-200 bg-white text-[11px] font-bold italic text-[#075d9d]"><span className="text-[#ef8b1e]">Ru</span>Pay</div>
                <div className="flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-semibold text-slate-600"><span className="mr-1 text-[12px] text-slate-400">▦</span>Netbanking</div>
                <div className="flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-[10px] font-semibold text-slate-600"><span className="mr-1 text-[12px] text-slate-400">▣</span>Wallets</div>
              </div>
              <div className="mt-4 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 text-[12px] font-bold text-emerald-600">✓</span><span className="text-[11px] font-semibold text-slate-700">Activates instantly after payment</span></div>
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm">
              <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Paddle checkout</div>
              <p className="text-[11px] leading-relaxed text-slate-500">Paddle is the Merchant of Record and handles payment, taxes, and compliance for this purchase.</p>
              <div className="mt-4 flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 text-[12px] font-bold text-emerald-600">✓</span><span className="text-[11px] font-semibold text-slate-700">Activates instantly after payment</span></div>
            </div>
          )}
        </aside>
      )}
      {screen.kind === 'checkout' && screen.data.session_expires_at && (
        <ExpiryTimer expiresAt={screen.data.session_expires_at} onExpire={() => setScreen({ kind: 'expired' })} />
      )}
      {screen.kind === 'loading' && <LoadingState />}
      {screen.kind === 'error' && <ErrorState title={screen.title} sub={screen.sub} />}
      {screen.kind === 'expired' && <SessionExpiredState />}
      {screen.kind === 'already_subscribed' && <AlreadySubscribedState data={screen.data} />}
      {screen.kind === 'success' && <SuccessState expiresAt={screen.expiresAt} txnId={screen.txnId} />}

      {screen.kind === 'checkout' && selectedPlanId && (() => {
          const plan = screen.data.plans.find(p => p.id === selectedPlanId) || screen.data.plans[0]
          return (
            <PaymentCard
              data={screen.data}
              selectedPlan={plan}
              onSelectPlan={setSelectedPlanId}
              onPay={() => startPayment(screen.data, plan)}
              paying={paying}
            />
          )
      })()}
      </main>
    </div>
  )
}
