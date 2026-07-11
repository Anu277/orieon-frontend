import { ShieldCheck, AlertTriangle, Loader2, LockKeyhole, ArrowUpRight } from 'lucide-react'
import type { CheckoutData, Plan } from './types'
import PlanSwitcher, { fmtDuration } from './PlanSwitcher'

export default function PaymentCard({
  data, selectedPlan, onSelectPlan, onPay, paying,
}: {
  data: CheckoutData
  selectedPlan: Plan
  onSelectPlan: (id: string) => void
  onPay: () => void
  paying: boolean
}) {
  const isPaddle = data.provider === 'paddle'
  const providerLabel = isPaddle ? 'Paddle' : 'Razorpay'

  return (
    <div className="mx-auto w-full max-w-[468px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.10)]">
      <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Choose your plan</div>
            <div className="mt-0.5 text-[14px] font-semibold text-slate-900">Unlock everything in Premium</div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700"><ShieldCheck className="h-3.5 w-3.5" /> Secure</div>
        </div>
      </div>
      <div className="p-6 sm:p-7">
        {data.is_vpn && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] leading-relaxed text-amber-700">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            VPN detected. Showing USD pricing. Disable your VPN and reload for local pricing.
          </div>
        )}

        <PlanSwitcher plans={data.plans} selected={selectedPlan} onSelect={onSelectPlan} />

        {isPaddle ? (
          <>
            <div className="mb-1 text-[15px] font-semibold text-slate-900">Orieon Premium, {fmtDuration(selectedPlan.duration_days)}</div>
            <div className="mb-5 text-[13px] text-slate-500">Exact price shown in your local currency at the next step.</div>
          </>
        ) : (
          <>
            <div className="mb-1 text-[15px] font-semibold text-slate-900">Orieon Premium, {fmtDuration(selectedPlan.duration_days)}</div>
            <div className="mb-2 flex flex-wrap items-baseline gap-2">
              <span className="text-[38px] font-extrabold tracking-[-0.04em] text-slate-950">{selectedPlan.price}</span>
              <span className="text-[12px] font-medium text-slate-400">per {fmtDuration(selectedPlan.duration_days)}</span>
              {selectedPlan.yearly_strike && (
                <>
                  <span className="text-[12px] text-slate-400 line-through">{selectedPlan.yearly_strike}</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">2 months free</span>
                </>
              )}
            </div>
            <div className="mb-6 text-[12px] text-slate-500">{selectedPlan.description || 'Full Premium access, billed securely.'}</div>
          </>
        )}

        <button
          onClick={onPay}
          disabled={paying}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-[14px] font-bold text-white shadow-[0_10px_20px_rgba(255,77,0,0.20)] transition-all hover:-translate-y-px hover:bg-accent-600 hover:shadow-[0_13px_24px_rgba(255,77,0,0.25)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {paying && <Loader2 className="h-4 w-4 animate-spin" />}
          {paying ? 'Creating secure order…' : isPaddle ? <>Continue to payment <ArrowUpRight className="h-4 w-4" /></> : `Pay ${selectedPlan.price}`}
        </button>

        <div className="mb-5 flex items-center gap-3 text-[10px] font-medium text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          Secured by {providerLabel}
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
              <LockKeyhole className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
                <span>Protected checkout via</span>
                {isPaddle ? (
                  <img src="https://www.paddle.com/_next/static/media/paddle-logo-inverted.2511fdec.svg" alt="Paddle" className="h-4 w-auto" />
                ) : (
                  <img src="https://razorpay.com/newsroom-content/uploads/2020/12/output-onlinepngtools-1-1.png" alt="Razorpay" className="h-5 w-auto object-contain" />
                )}
              </div>
              <div className="text-[10px] text-slate-400">We never see or store your payment details.</div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-4">
          {isPaddle ? (
            <>
              <p className="text-[11px] leading-relaxed text-slate-400">Paddle is a certified Merchant of Record. Your payment and tax compliance is handled automatically.</p>
              <p className="text-[11px] leading-relaxed text-slate-400">Once payment is complete, the Orieon app will detect it automatically. You can close this tab.</p>
            </>
          ) : (
            <>
              <p className="text-[11px] leading-relaxed text-slate-400">Your payment is encrypted end-to-end via Razorpay. Card details are never stored on our servers.</p>
              <p className="text-[11px] leading-relaxed text-slate-400">Once payment is complete, the Orieon app will detect it automatically. You can close this tab.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
