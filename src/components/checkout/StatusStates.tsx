import { CheckCircle2, AlertTriangle, Loader2, Crown } from 'lucide-react'
import type { CheckoutData } from './types'

export function LoadingState() {
  return (
    <div className="mx-auto flex w-full max-w-[440px] flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white py-16 text-slate-400 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/[0.08]"><Loader2 className="h-5 w-5 animate-spin text-accent" /></div>
      <p className="text-[13px] font-medium">Preparing your secure checkout…</p>
    </div>
  )
}

export function ErrorState({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mx-auto w-full max-w-[468px] overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-[0_20px_60px_rgba(15,23,42,0.10)]">
      <div className="border-b border-slate-100 bg-white px-7 pb-7 pt-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-100 bg-white text-amber-500 shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-amber-700"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Checkout unavailable</div>
        <h1 className="mb-2 text-[24px] font-bold tracking-tight text-slate-950">{title}</h1>
        <p className="mx-auto max-w-[350px] text-[13px] leading-relaxed text-slate-500">{sub}</p>
      </div>
      <div className="px-7 py-6 text-left">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">What to do next</div>
          <div className="space-y-3">
            <div className="flex items-start gap-3"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-500 shadow-sm">1</span><p className="text-[12px] leading-relaxed text-slate-600">Return to the Orieon app.</p></div>
            <div className="flex items-start gap-3"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-500 shadow-sm">2</span><p className="text-[12px] leading-relaxed text-slate-600">Start your Premium upgrade again to create a new secure checkout link.</p></div>
          </div>
        </div>
        <p className="mt-4 text-center text-[11px] text-slate-400">No payment has been taken for this checkout.</p>
      </div>
    </div>
  )
}

export function SessionExpiredState() {
  return (
    <div className="mx-auto max-w-[420px] rounded-3xl border border-slate-200 bg-white px-7 py-12 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50">
        <AlertTriangle className="h-6 w-6 text-amber-500" />
      </div>
      <h1 className="mb-2 text-[19px] font-bold tracking-tight text-slate-950">Session expired</h1>
      <p className="mb-5 text-[13px] leading-relaxed text-slate-500">
        This checkout link has timed out. Go back to the Orieon app and click Upgrade again to get a new link. This page can't refresh itself.
      </p>
      <p className="mt-5 text-[11px] text-slate-400">Already paid? Restart the Orieon app, your license loads automatically.</p>
    </div>
  )
}

export function AlreadySubscribedState({ data }: { data: CheckoutData }) {
  const name = data.name || data.email.split('@')[0]
  const expiry = data.expires_at ? new Date(data.expires_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : ''
  const daysLeft = data.expires_at ? Math.max(0, Math.ceil((new Date(data.expires_at).getTime() - Date.now()) / 86400000)) : 0
  const tierLabel = data.tier === 'premium' ? 'Premium' : data.tier === 'enterprise' ? 'Enterprise' : 'Free Trial'

  return (
    <div className="mx-auto w-full max-w-[468px] overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-[0_20px_60px_rgba(15,23,42,0.10)]">
      <div className="border-b border-slate-100 bg-white px-6 pb-7 pt-8 sm:px-8">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-100 bg-white text-accent shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 shadow-sm"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Membership active</div>
      <h1 className="mb-2 text-[24px] font-bold tracking-tight text-slate-950">You’re already Premium</h1>
      <p className="mx-auto max-w-[350px] text-[13px] leading-relaxed text-slate-500">
        Hi <strong className="text-slate-700">{name}</strong>, your subscription is active until{' '}
        <strong className="text-accent">{expiry}</strong>.
      </p>
      </div>

      <div className="px-6 py-6 sm:px-8">
      <div className="rounded-2xl border border-orange-100 bg-[linear-gradient(135deg,#fffaf7,#ffffff)] p-5 text-left">
        <div className="mb-4 flex items-center gap-3 border-b border-orange-100/80 pb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-sm shadow-accent/25">
            <Crown className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-bold text-slate-900">Orieon Premium</div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">● Active</span>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">{tierLabel}</span>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">Your plan</span>
        </div>
        <div className={`grid gap-2.5 ${data.payment_method ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <div className="rounded-xl border border-white bg-white p-3 text-center shadow-sm">
            <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Renews on</div>
            <div className="text-[12px] font-bold text-slate-800">{expiry}</div>
          </div>
          <div className="rounded-xl border border-white bg-white p-3 text-center shadow-sm">
            <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Days left</div>
            <div className="text-[12px] font-bold text-slate-800">{daysLeft} days</div>
          </div>
          {data.payment_method && (
            <div className="rounded-xl border border-white bg-white p-3 text-center shadow-sm">
              <div className="mb-1 text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">Paid via</div>
              <div className="truncate text-[11px] font-bold text-slate-800">{data.payment_method}</div>
            </div>
          )}
        </div>
      </div>
      <p className="mt-5 text-[11px] text-slate-400">Close this tab and return to the Orieon app.</p>
      </div>
    </div>
  )
}

export function SuccessState({ expiresAt, txnId }: { expiresAt?: string; txnId?: string }) {
  const fmt = (iso?: string) => iso ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
  const cleanTxnId = (txnId || '').replace('pay_', '')

  return (
    <div className="mx-auto max-w-[420px] rounded-3xl border border-slate-200 bg-white px-7 py-12 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
        <CheckCircle2 className="h-8 w-8 text-emerald-500" />
      </div>
      <h1 className="mb-2 text-[21px] font-bold tracking-tight text-slate-950">You’re all set!</h1>
      <p className="mb-5 text-[13px] leading-relaxed text-slate-500">
        Your Orieon Premium subscription is now active. A receipt has been sent to your email.
      </p>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[12px] text-slate-500">
        Valid until <strong className="text-slate-700">{fmt(expiresAt)}</strong>
        {cleanTxnId && <>
          <br />Txn: <span className="font-mono">{cleanTxnId}</span>
        </>}
      </div>
      <p className="mt-5 text-[11px] text-slate-400">The Orieon app has been notified. You can close this tab.</p>
    </div>
  )
}
