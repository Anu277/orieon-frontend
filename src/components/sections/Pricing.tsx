import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, Zap, AlertTriangle, Clock, Gift, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

const DEFAULT_FREE = ['Import any video format', 'Playlist management', 'Full video playback', 'Subtitle display & styling']
const DEFAULT_PRO = ['AI Transcription (100+ languages)', 'AI Translation (21 languages)', 'Orin AI Search & Chat', 'Video Summarization', 'GPU-accelerated processing', 'Performance benchmark', 'Priority support']

interface GeoPricing {
  currency: string; monthly: number; yearly: number
  monthly_display: string; yearly_display: string
  yearly_strike_display: string; yearly_savings_display: string
  monthly_name: string; yearly_name: string; features: string
  free_features: string; provider: string; is_vpn?: boolean
  free_trial_days?: number; payment_mode?: string
}

/** % saved by paying yearly vs. 12x monthly, computed from the same raw
 *  amounts the backend uses for yearly_strike_display, so it can't drift
 *  out of sync with the displayed currency savings. */
function yearlyDiscountPercent(monthly?: number, yearly?: number): number | null {
  if (!monthly || !yearly) return null
  const face = monthly * 12
  if (face <= 0) return null
  return Math.round((face - yearly) / face * 100)
}

function parse(s: string, fallback: string[]): string[] {
  if (!s) return fallback
  const l = s.split('|').map(x => x.trim()).filter(Boolean)
  return l.length > 0 ? l : fallback
}

function trialLabel(days?: number) {
  if (!days) return '7 days'
  if (days >= 150) return '6 months'
  if (days >= 25) return `${Math.round(days / 30)} months`
  return `${days} days`
}

export default function Pricing() {
  const [geo, setGeo] = useState<GeoPricing | null>(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/plans`, { signal: AbortSignal.timeout(8000) })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => d?.monthly_display ? setGeo(d) : null)
      .catch(() => {})
  }, [])

  const freeFeatures = parse(geo?.free_features ?? '', DEFAULT_FREE)
  const proFeatures = parse(geo?.features ?? '', DEFAULT_PRO)
  const trial = trialLabel(geo?.free_trial_days)
  const hasTrial = (geo?.free_trial_days ?? 0) > 0

  return (
    <section id="pricing" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge inline-flex gap-1.5 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simple, transparent pricing.
          </h2>
          <p className="mt-3 text-[15px] text-slate-500">Start free. Upgrade when you need the full AI suite.</p>

          {geo?.is_vpn && (
            <div className="mx-auto mt-4 flex max-w-sm items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] text-amber-700">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              VPN detected. Showing USD prices.
            </div>
          )}
        </motion.div>

        {/* Free trial banner */}
        {hasTrial && (
          <motion.div
            className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 flex-shrink-0">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-slate-900">
                  Try Premium free for{' '}
                  <span className="text-accent">{trial}</span>
                </p>
                <p className="text-[12px] text-slate-500">No card required to start. You'll only be charged if you choose to upgrade after the trial.</p>
              </div>
            </div>
            <Link
              to="/downloads"
              className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-5 py-2.5 text-[13px] font-semibold text-accent hover:bg-accent/20 transition-colors flex-shrink-0"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}

        {/* Cards grid */}
        <div className="flex flex-col sm:flex-row sm:flex-nowrap justify-center gap-4 sm:overflow-x-auto pt-5 pb-2">

          {/* Free */}
          <motion.div
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm w-full sm:flex-1 sm:min-w-[200px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0 }}
          >
            <p className="text-[14px] font-bold text-slate-900">Free</p>
            <p className="mt-1 text-[12px] text-slate-500">Full-featured video player, no subscription needed.</p>

            <div className="mt-6 mb-6">
              <span className="text-4xl font-extrabold text-slate-900">Free</span>
              <span className="ml-2 text-[13px] text-slate-400">forever</span>
            </div>

            <ul className="mb-8 flex-1 space-y-2.5">
              {freeFeatures.map(f => (
                <li key={f} className="flex items-start gap-2 text-[12px] text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  {f}
                </li>
              ))}
            </ul>

            <Link to="/downloads" className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
              Download Free
            </Link>
          </motion.div>

          {/* Free Trial */}
          {hasTrial && (
            <motion.div
              className="relative flex flex-col rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm w-full sm:flex-1 sm:min-w-[200px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.06 }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <Gift className="h-3 w-3" />
                  Limited Time
                </span>
              </div>

              <p className="text-[14px] font-bold text-emerald-700">Free Trial</p>
              <p className="mt-1 text-[12px] text-slate-500">Full Pro access for {trial}. No card required.</p>

              <div className="mt-6 mb-6">
                <span className="text-4xl font-extrabold text-emerald-600">Free</span>
                <span className="ml-2 text-[13px] text-emerald-500">{trial}</span>
              </div>

              <ul className="mb-8 flex-1 space-y-2.5">
                {proFeatures.map(f => (
                  <li key={f} className="flex items-start gap-2 text-[12px] text-slate-600">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <Link to="/downloads" className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-100 py-2.5 text-[13px] font-semibold text-emerald-700 hover:bg-emerald-200 transition-colors">
                <Gift className="h-3.5 w-3.5" />
                Start Free Trial
              </Link>
            </motion.div>
          )}

          {/* Pro Monthly */}
          <motion.div
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm w-full sm:flex-1 sm:min-w-[200px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
          >
            <p className="text-[14px] font-bold text-slate-900">{geo?.monthly_name ?? 'Premium - Monthly'}</p>
            <p className="mt-1 text-[12px] text-slate-500">Orieon Premium - 1 Month</p>

            <div className="mt-6 mb-6">
              {geo?.monthly_display ? (
                <>
                  <span className="text-4xl font-extrabold text-slate-900">{geo.monthly_display}</span>
                  <span className="ml-2 text-[13px] text-slate-400">/ 30 days</span>
                </>
              ) : (
                <div className="h-10 w-24 animate-pulse rounded-lg bg-slate-100" />
              )}
            </div>

            <ul className="mb-8 flex-1 space-y-2.5">
              {proFeatures.map(f => (
                <li key={f} className="flex items-start gap-2 text-[12px] text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  {f}
                </li>
              ))}
            </ul>

            <Link to="/downloads" className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
              Get {geo?.monthly_name ?? 'Premium - Monthly'}
            </Link>
          </motion.div>

          {/* Pro Yearly */}
          <motion.div
            className="relative flex flex-col rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 w-full sm:flex-1 sm:min-w-[200px]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Zap className="h-3 w-3" />
                Most Popular
              </span>
            </div>

            <p className="text-[14px] font-bold text-accent">{geo?.yearly_name ?? 'Premium - Yearly'}</p>
            <p className="mt-1 text-[12px] text-slate-500">Orieon Premium - 1 Year</p>

            <div className="mt-6 mb-1">
              {geo?.yearly_display ? (
                <>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                    {geo.yearly_strike_display && (
                      <span className="text-[13px] text-slate-400 line-through">{geo.yearly_strike_display}</span>
                    )}
                    {(() => {
                      const pct = yearlyDiscountPercent(geo.monthly, geo.yearly)
                      return pct !== null && pct > 0 ? (
                        <span className="inline-block rounded-full bg-accent px-2.5 py-1 text-[13px] font-extrabold text-white shadow-sm shadow-accent/30">
                          Save {pct}%
                        </span>
                      ) : geo.yearly_savings_display ? (
                        <span className="inline-block rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">Save {geo.yearly_savings_display}</span>
                      ) : null
                    })()}
                  </div>
                  <div className="mt-1">
                    <span className="text-4xl font-extrabold text-slate-900">{geo.yearly_display}</span>
                    <span className="ml-2 text-[13px] text-slate-400">/ year</span>
                  </div>
                </>
              ) : (
                <div className="h-10 w-24 animate-pulse rounded-lg bg-slate-100" />
              )}
            </div>

            <ul className="mb-8 mt-4 flex-1 space-y-2.5">
              {proFeatures.map(f => (
                <li key={f} className="flex items-start gap-2 text-[12px] text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>

            <Link to="/downloads" className="flex items-center justify-center gap-2 rounded-xl bg-accent py-2.5 text-[13px] font-semibold text-white hover:bg-orange-600 transition-colors shadow-lg shadow-accent/20">
              <Zap className="h-3.5 w-3.5" />
              Get {geo?.yearly_name ?? 'Premium - Yearly'}
            </Link>
          </motion.div>

        </div>

        <p className="mt-8 text-center text-[12px] text-slate-600">
          All plans include offline processing. No data ever leaves your device.{' '}
          <Link to="/refund" className="underline hover:text-slate-400 transition-colors">Refund policy</Link>
        </p>
      </div>
    </section>
  )
}



