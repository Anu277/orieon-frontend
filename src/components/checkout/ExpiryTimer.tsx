import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'

function secondsUntil(deadline: number) {
  return Math.max(0, Math.round((deadline - Date.now()) / 1000))
}

/** Counts down to an absolute deadline (from the backend's real CheckoutToken.expires_at)
 *  rather than a fixed duration, so page-load/network lag before this mounts doesn't
 *  silently steal time from what's displayed. */
export default function ExpiryTimer({ expiresAt, onExpire }: { expiresAt: string; onExpire: () => void }) {
  const deadline = new Date(expiresAt).getTime()
  const [remaining, setRemaining] = useState(() => secondsUntil(deadline))

  useEffect(() => {
    if (remaining <= 0) { onExpire(); return }
    const t = setTimeout(() => setRemaining(secondsUntil(deadline)), 1000)
    return () => clearTimeout(t)
  }, [remaining, deadline, onExpire])

  const m = Math.floor(remaining / 60)
  const s = remaining % 60
  const critical = remaining <= 60

  return (
    <div className={`mx-auto mb-4 flex w-full max-w-[468px] items-center justify-between rounded-2xl border px-4 py-3 shadow-[0_8px_20px_rgba(255,77,0,0.10)] ${critical ? 'border-orange-300 bg-orange-100/70' : 'border-accent/30 bg-[#fff6f2]'}`}>
      <div className="flex items-center gap-2.5">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white shadow-sm shadow-accent/30">
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-[#fff6f2] bg-emerald-500" />
          <Clock className="h-4 w-4" />
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent">Time remaining</div>
          <div className="mt-0.5 text-[11px] font-medium text-slate-600">Your checkout is active</div>
        </div>
      </div>
      <span className={`rounded-xl border px-3 py-1.5 font-mono text-[17px] font-extrabold tabular-nums ${critical ? 'animate-pulse border-orange-300 bg-orange-200/70 text-accent' : 'border-accent/15 bg-white text-slate-900'}`}>
        {m}:{String(s).padStart(2, '0')}
      </span>
    </div>
  )
}
