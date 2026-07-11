import type { Plan } from './types'

function fmtDuration(days: number) {
  if (days >= 365) return `${days / 365} year${days / 365 !== 1 ? 's' : ''}`
  if (days >= 30) return `${days / 30} month${days / 30 !== 1 ? 's' : ''}`
  return `${days} days`
}

/** % saved vs. the shortest plan's rate paid out for the same duration, computed
 *  from the same raw amounts the backend uses for yearly_strike/yearly_savings,
 *  so it can't drift out of sync with the displayed currency savings. */
function discountPercent(plan: Plan, plans: Plan[]): number | null {
  if (!plan.yearly_savings) return null
  const shortest = plans.reduce((a, b) => (a.duration_days < b.duration_days ? a : b))
  if (shortest.duration_days >= plan.duration_days) return null
  const periods = Math.round(plan.duration_days / shortest.duration_days)
  const faceValue = shortest.amount * periods
  if (faceValue <= 0) return null
  return Math.round((faceValue - plan.amount) / faceValue * 100)
}

export default function PlanSwitcher({
  plans, selected, onSelect,
}: { plans: Plan[]; selected: Plan; onSelect: (id: string) => void }) {
  if (plans.length <= 1) return null

  return (
    <div className="mb-6 grid grid-cols-2 gap-3">
      {plans.map(p => {
        const isActive = p.id === selected.id
        const pct = discountPercent(p, plans)
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`relative min-h-[116px] rounded-2xl border px-3 pb-3 pt-5 text-left transition-all duration-200 ${
              isActive ? 'border-accent bg-accent/[0.045] shadow-[0_7px_18px_rgba(255,77,0,0.08)]' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            {p.popular && (
              <span className="absolute -top-2.5 left-3 whitespace-nowrap rounded-full bg-accent px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
                Best value
              </span>
            )}
            {pct !== null && pct > 0 && (
              <span className="absolute -top-3.5 right-3 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[13px] font-black text-white shadow-md shadow-accent/40">
                -{pct}%
              </span>
            )}
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className={`text-[12px] font-semibold ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>{fmtDuration(p.duration_days)}</span>
              <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${isActive ? 'border-accent bg-accent' : 'border-slate-300 bg-white'}`}>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
            </div>
            <div className="text-[22px] font-extrabold tracking-tight text-slate-950">{p.price}</div>
            {p.yearly_strike ? (
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[12px] font-medium text-slate-400 line-through">{p.yearly_strike}</span>
                <span className="text-[11px] font-bold text-accent">you save {p.yearly_savings}</span>
              </div>
            ) : (
              <div className="mt-1 h-[17px]" />
            )}
          </button>
        )
      })}
    </div>
  )
}

export { fmtDuration }
