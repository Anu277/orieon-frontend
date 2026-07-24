import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ArrowRight, WifiOff, ShieldCheck, Zap, Mic, Globe, Bot, FileText, Sliders, Cpu, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import HeroShaderBg from '../HeroShaderBg'

const tabs = [
  { label: 'Transcription', icon: Mic, image: '/screenshots/_transcription.webp', headline: 'transcribes offline.', desc: 'Whisper AI transcribes 99 languages directly on your machine. No internet, no waiting.' },
  { label: 'Translation', icon: Globe, image: '/screenshots/_translation.webp', headline: 'translates instantly.', desc: 'Translate subtitles into 21 target languages with fully local processing.' },
  { label: 'Orin AI', icon: Bot, image: '/screenshots/_orincaht.webp', headline: 'understands everything.', desc: 'AI search finds moments and answers with exact timestamps in seconds.' },
  { label: 'Summary', icon: FileText, image: '/screenshots/_summary.webp', headline: 'summarizes in seconds.', desc: 'Generate concise summaries with highlights and navigable timestamps.' },
  { label: 'Playback', icon: Sliders, image: '/screenshots/_videoplayer.webp', headline: 'plays your way.', desc: 'Fine-tune subtitles, speed, and playback for a workflow that feels native.' },
  { label: 'Hardware AI', icon: Cpu, image: '/screenshots/_settings.webp', headline: 'runs on your hardware.', desc: 'Auto-detects your GPU and optimises model and runtime settings instantly.' },
]

const pills = [
  { icon: WifiOff, label: '100% Offline' },
  { icon: ShieldCheck, label: 'Private by Default' },
  { icon: Zap, label: 'GPU Accelerated' },
]

const aboutLinks = [
  { label: 'Learn more about Orieon', to: '/about' },
  { label: 'About me', to: '/about#founder' },
]

function FlipAboutLink() {
  const [i, setI] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % aboutLinks.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <button
      onClick={() => navigate(aboutLinks[i].to)}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
      style={{ perspective: 400 }}
    >
      <span className="relative inline-block h-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={aboutLinks[i].label}
            className="block"
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: -90, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'center center' }}
          >
            {aboutLinks[i].label}
          </motion.span>
        </AnimatePresence>
      </span>
      <ArrowRight className="h-3.5 w-3.5" />
    </button>
  )
}

export default function Hero() {
  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const navigate = useNavigate()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const go = useCallback((idx: number) => setActive(idx), [])

  const next = useCallback(() => setActive(i => (i + 1) % tabs.length), [])
  const prev = useCallback(() => setActive(i => (i - 1 + tabs.length) % tabs.length), [])

  const startLoop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => setActive(i => (i + 1) % tabs.length), 3500)
  }, [])

  useEffect(() => {
    startLoop()
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [startLoop])

  const pause = useCallback(() => { setIsPaused(true); if (intervalRef.current) clearInterval(intervalRef.current) }, [])
  const resume = useCallback(() => { setIsPaused(false); startLoop() }, [startLoop])

  return (
    <section className="relative overflow-x-hidden bg-white py-[50px]">

      {/* Animated Metaballs shader — soft colorful blobs behind the hero */}
      <HeroShaderBg />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Headline */}
        <motion.div
          className="mt-7 text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-7xl">
            The video player<br />
            <span className="block overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={tabs[active].label}
                  className="block bg-gradient-to-r from-accent to-orange-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {tabs[active].headline}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-500">
            Transcribe, translate, search, and summarize any video, entirely on your device.
            Powered by local AI. Zero cloud dependency.
          </p>
          <div className="my-[50px] flex items-center justify-center">
            <FlipAboutLink />
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          <button
            onClick={() => navigate('/downloads')}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-600 hover:shadow-lg hover:shadow-accent/20"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            onClick={() => document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800"
          >
            See How It Works
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Trust pills */}
        <motion.div
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {pills.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[12px] font-medium text-slate-600">
              <Icon className="h-3.5 w-3.5 text-accent" />
              {label}
            </span>
          ))}
        </motion.div>

        {/* Coverflow carousel */}
        <motion.div
          className="mt-12 relative"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          {/* 3D stage */}
          <div className="relative mx-auto overflow-visible" style={{ height: 'clamp(220px, 40vw, 420px)', perspective: 1200 }}>
            {tabs.map((tab, i) => {
              const offset = i - active
              const wrapped = ((offset % tabs.length) + tabs.length) % tabs.length
              const norm = wrapped > tabs.length / 2 ? wrapped - tabs.length : wrapped
              if (Math.abs(norm) > 1) return null
              const isCenter = norm === 0
              const x = norm * 54
              const rotateY = norm * -28
              const scale = isCenter ? 1 : 0.78
              const opacity = isCenter ? 1 : 0.55
              const zIndex = isCenter ? 10 : 5

              return (
                <motion.div
                  key={tab.image}
                  className="absolute top-0 left-1/2 cursor-pointer"
                  style={{ width: 'min(90%, 640px)', marginLeft: 'calc(min(90%, 640px) / -2)' }}
                  animate={{ x: `${x}%`, rotateY, scale, opacity, zIndex }}
                  transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                  onClick={() => { if (!isCenter) { pause(); go(i); resume() } }}
                >
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/60 overflow-hidden">
                    {/* macOS chrome */}
                    <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
                      <div className="flex gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                        <div className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                        <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      </div>
                      <div className="mx-auto flex h-5 w-28 sm:w-40 items-center justify-center rounded-md bg-zinc-800 px-3">
                        <span className="text-[10px] text-zinc-400">Orieon Player</span>
                      </div>
                    </div>
                    <img
                      src={tab.image}
                      alt={tab.label}
                      className="w-full object-cover object-top"
                      style={{ maxHeight: 'clamp(140px, 30vw, 360px)' }}
                      draggable={false}
                    />
                  </div>
                </motion.div>
              )
            })}

            {/* Arrows */}
            <button
              onClick={() => { pause(); prev(); resume() }}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => { pause(); next(); resume() }}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Caption */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-xl font-bold text-slate-900">{tabs[active].headline}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 max-w-xl mx-auto">{tabs[active].desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Tab pills — active tab shows a filling progress bar synced to the
              3.5s auto-advance, instead of a flat solid color, so it reads as
              "waiting for the next slide" rather than a plain selected state. */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {tabs.map((tab, i) => {
              const Icon = tab.icon
              const isActive = i === active
              return (
                <button
                  key={tab.label}
                  onClick={() => { pause(); go(i); resume() }}
                  className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-accent border border-accent/25 bg-accent/5'
                      : 'text-slate-400 border border-transparent hover:text-slate-600'
                  }`}
                >
                  {isActive && (
                    <span
                      key={active}
                      className="absolute inset-0 -z-0 bg-accent/15 origin-left animate-[tabfill_3.5s_linear_forwards]"
                      style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                    />
                  )}
                  <Icon className="relative h-3 w-3" />
                  <span className="relative">{tab.label}</span>
                </button>
              )
            })}
          </div>
          <style>{`
            @keyframes tabfill {
              from { transform: scaleX(0); }
              to { transform: scaleX(1); }
            }
          `}</style>

          {/* Copyright disclaimer for the demo video content shown in screenshots */}
          <div className="mt-8 flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 px-3.5 py-1.5 text-[10px] uppercase tracking-wide text-slate-400 max-w-2xl text-center">
              <span className="font-semibold text-slate-500">Disclaimer</span>
              <span className="h-3 w-px bg-slate-300" />
              <span className="normal-case tracking-normal">
                All video clips &amp; imagery shown are for demonstration only and remain
                &copy; their respective owners. Not affiliated with Orieon.
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
