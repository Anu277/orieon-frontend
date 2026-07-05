import { motion } from 'framer-motion'
import { Plus, Volume2, FileText, Languages, Database, Play, MessageSquare, Search, ArrowDown } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const steps = [
  { icon: Plus, step: '01', title: 'Import Video', desc: 'Drag & drop any video: MP4, MKV, AVI, MOV, WebM and more.', primary: false },
  { icon: Volume2, step: '02', title: 'Audio Extraction', desc: 'FFmpeg extracts high-quality 16kHz mono audio chunks locally.', primary: false },
  { icon: FileText, step: '03', title: 'AI Transcription', desc: 'Whisper AI generates word-accurate subtitles in 100+ languages.', primary: true },
]

const outputs = [
  { icon: Languages, step: '04', title: 'Translate', desc: 'Xeonova translates to 21 languages, all offline.' },
  { icon: Database, step: '05', title: 'Build Index', desc: 'Creates searchable vector embeddings from your transcript.' },
  { icon: Play, step: '06', title: 'Smart Playback', desc: 'Synced subtitles with adaptive speed, font & position.' },
]

const ai = [
  { icon: MessageSquare, step: '07', title: 'Orin AI', desc: 'Ask questions about your video, find specific moments.' },
  { icon: Search, step: '08', title: 'Summary', desc: 'Key points, topics & timestamps extracted automatically.' },
]

function StepCard({ icon: Icon, step, title, desc, primary = false }: { icon: LucideIcon; step: string; title: string; desc: string; primary?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`relative rounded-xl border p-5 ${
        primary
          ? 'border-accent/25 bg-accent/[0.04] shadow-sm shadow-accent/10'
          : 'border-slate-200 bg-white shadow-sm'
      }`}
    >
      <span className="absolute right-4 top-4 font-mono text-[11px] text-slate-300">{step}</span>
      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${primary ? 'bg-accent/10' : 'bg-slate-100'}`}>
        <Icon className={`h-4 w-4 ${primary ? 'text-accent' : 'text-slate-500'}`} />
      </div>
      <h3 className="mt-3 text-[14px] font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{desc}</p>
    </motion.div>
  )
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge mb-4 inline-flex">Under the Hood</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            From drop to subtitles{' '}
            <span className="text-accent">in seconds</span>
          </h2>
          <p className="mt-3 text-[15px] text-slate-500">Every step runs locally. No cloud, no waiting, no privacy trade-offs.</p>
        </motion.div>

        {/* Pipeline */}
        <div className="flex flex-col items-center">
          {/* Main steps */}
          <div className="w-full max-w-md space-y-3">
            {steps.map(s => <StepCard key={s.step} {...s} />)}
          </div>

          {/* Divider */}
          <div className="my-4 flex flex-col items-center gap-1">
            <div className="h-6 w-px bg-accent/20" />
            <div className="rounded-full border border-accent/25 bg-accent/[0.06] px-4 py-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-accent">SRT Ready. What next?</span>
            </div>
            <div className="h-6 w-px bg-accent/20" />
          </div>

          {/* Branch outputs */}
          <div className="w-full grid grid-cols-1 gap-3 sm:grid-cols-3 max-w-2xl">
            {outputs.map(s => <StepCard key={s.step} {...s} />)}
          </div>

          {/* Sub-branch */}
          <div className="my-4 flex items-center gap-2 text-slate-300">
            <div className="h-px flex-1 bg-slate-200 max-w-[80px]" />
            <ArrowDown className="h-3.5 w-3.5 text-slate-300" />
            <div className="h-px flex-1 bg-slate-200 max-w-[80px]" />
          </div>

          {/* AI outputs */}
          <div className="w-full grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-sm">
            {ai.map(s => <StepCard key={s.step} {...s} primary />)}
          </div>
        </div>

      </div>
    </section>
  )
}
