import { motion } from 'framer-motion'
import { Download, ArrowRight, Monitor, Command } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Demo() {
  const navigate = useNavigate()

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden  bg-accent px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      {/* Background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-black/20" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
            Free to Start
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Subtitles, Instantly.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-white/80">
            Transcribe, translate, and search any video, completely offline. Powered by local AI, no cloud required.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate('/downloads')}
              className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-accent shadow-lg transition-all hover:bg-slate-50 hover:shadow-xl"
            >
              <Download className="h-4 w-4" />
              Download
            </button>
            <button
              onClick={() => navigate('/downloads')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              See All Platforms
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[12px] text-white/60">
            <span className="flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5" /> Windows 10/11
            </span>
            <span className="flex items-center gap-1.5">
              <Command className="h-3.5 w-3.5" /> macOS (coming soon)
            </span>
            <span>Free to start Â· Pro trial included Â· Works offline after setup</span>
          </div>
        </motion.div>
      </div>
      </div>
    </section>
  )
}
