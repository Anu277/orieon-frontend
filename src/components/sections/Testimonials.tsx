import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

interface Review { id: string; name: string; rating: number; review: string; created_at: string }

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} className={`h-3.5 w-3.5 ${i <= rating ? 'text-amber-400' : 'text-slate-200'}`}
          fill={i <= rating ? '#fbbf24' : 'none'} />
      ))}
    </div>
  )
}

function ReviewCard({ r, delay }: { r: Review; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
    >
      <Quote className="h-5 w-5 text-[#FF4D00]/30" />
      <p className="text-[14px] leading-relaxed text-slate-600 flex-1">"{r.review}"</p>
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#FF4D00] to-[#FF8C00] flex items-center justify-center text-white text-[13px] font-bold shrink-0">
            {(r.name || 'O')[0].toUpperCase()}
          </div>
          <div>
            <p className="text-[13px] font-semibold text-slate-800">{r.name || 'Orieon User'}</p>
            <p className="text-[11px] text-slate-400">
              {r.created_at ? new Date(r.created_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : ''}
            </p>
          </div>
        </div>
        <StarRow rating={r.rating} />
      </div>
    </motion.div>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 space-y-4 animate-pulse">
      <div className="h-4 w-4 rounded bg-slate-100" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-4/5 rounded bg-slate-100" />
        <div className="h-3 w-3/5 rounded bg-slate-100" />
      </div>
      <div className="flex items-center gap-2 pt-2">
        <div className="h-9 w-9 rounded-full bg-slate-100" />
        <div className="space-y-1.5">
          <div className="h-3 w-24 rounded bg-slate-100" />
          <div className="h-2.5 w-16 rounded bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_BASE}/api/feedback?per_page=6`)
      .then(r => r.json())
      .then(d => { setReviews(d.reviews || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (!loading && reviews.length === 0) return null

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span className="section-badge inline-flex items-center gap-1.5 mb-4">
            <Star className="h-3.5 w-3.5" />
            Reviews
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What users are saying
          </h2>
          <p className="mt-3 text-[15px] text-slate-500">Real reviews from real Orieon users.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {loading
            ? [...Array(3)].map((_, i) => <div key={i} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"><SkeletonCard /></div>)
            : reviews.map((r, i) => <div key={r.id} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"><ReviewCard r={r} delay={i * 0.08} /></div>)
          }
        </div>

      </div>
    </section>
  )
}
