import { motion } from 'framer-motion'
import {
  Globe, Lock, MessageSquare, Play, Search, Sparkles, Zap, ListVideo, Sliders,
  AudioLines, Languages, MonitorPlay, Cpu, Bolt,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type FeatureCardProps = {
  icon: LucideIcon
  title: string
  description: string
  note: string
  className?: string
  children?: React.ReactNode
}

function FeatureCard({ icon: Icon, title, description, note, className = '', children }: FeatureCardProps) {
  return (
    <motion.article
      className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/[0.06] text-accent">
          <Icon className="h-6 w-6" />
        </span>
        <span className="rounded-full border border-accent/15 bg-accent/[0.04] px-3 py-1 text-right text-[10px] font-semibold uppercase tracking-wide text-accent">
          {note}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-3 max-w-sm text-[14px] leading-7 text-slate-600">{description}</p>
      {children}
    </motion.article>
  )
}

const accuracy = [
  { label: 'Large, English', value: 93, color: 'bg-accent' },
  { label: 'Large, Translate', value: 87, color: 'bg-orange-400' },
  { label: 'Small, English', value: 85, color: 'bg-blue-500' },
  { label: 'Small, Translate', value: 72, color: 'bg-blue-400' },
]

const fitGuide = [
  { icon: Globe, text: 'Large English: max accuracy on strong hardware.' },
  { icon: Languages, text: 'Large Translate: multilingual coverage first.' },
  { icon: Cpu, text: 'Small English: fast, CPU-friendly daily use.' },
  { icon: MonitorPlay, text: 'Small Translate: lighter systems, balanced speed.' },
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge inline-flex gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Capabilities</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Everything you need.<br />
            <span className="text-slate-400">Nothing you don't.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Orieon is shaped around the real workflow: understand the video quickly, search it deeply, and keep the entire process private on your machine.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={AudioLines} title="Auto Transcription" description="Drop in a video and subtitles appear in seconds with Whisper AI running entirely on your own hardware. Supports 99 languages out of the box." note="Local-first pipeline" className="min-h-[300px] lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:min-h-[470px]">
            <div className="absolute bottom-5 left-6 right-6 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[12px] font-medium text-slate-600">
              <Globe className="h-5 w-5 text-slate-500" /> Supports 99 languages out of the box
            </div>
          </FeatureCard>

          <FeatureCard icon={MessageSquare} title="AI Search & Q&A" description="Ask questions naturally and jump straight to the exact moment that answers them." note="Answers with timestamps" className="min-h-[300px] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:min-h-[470px]">
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 text-[11px] text-slate-400 bottom-0 absolute left-0 right-0">
              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-3">Ask anything about the video... <Search className="h-4 w-4 text-slate-600" /></div>
              <div className="space-y-3 px-3 py-4">
                <div className="flex items-center gap-3"><span className="text-blue-500">◉</span><span>08:42</span><span className="h-2 flex-1 rounded-full bg-slate-200" /></div>
                <div className="flex items-center gap-3"><span className="text-blue-500">◉</span><span>15:36</span><span className="h-2 flex-1 rounded-full bg-slate-200" /></div>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard icon={Zap} title="GPU Accelerated" description="CUDA support speeds up heavy jobs while CPU fallback keeps the app usable on every machine." note="CUDA + CPU fallback" className="min-h-[300px] lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:min-h-[470px]">
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-[12px] border-orange-200 border-t-accent">
                <Zap className="h-10 w-10 text-accent" strokeWidth={2.5} />
              </div>
            </div>
          </FeatureCard>

          <FeatureCard icon={Search} title="Summarization" description="Pull out key ideas, major topics, and useful moments without scrubbing the full timeline." note="Signal over noise" className="min-h-[230px] lg:col-start-4 lg:row-start-1" />
          <FeatureCard icon={Lock} title="Offline & Private" description="Everything important stays on-device. Your videos and transcripts remain yours, always." note="No cloud handoff" className="min-h-[230px] lg:col-start-4 lg:row-start-2" />

          <FeatureCard icon={Globe} title="Multilingual" description="Transcribe in 99 languages and translate into 21 without sending your media to the cloud." note="99+ languages" className="min-h-[240px] lg:col-start-1 lg:row-start-3" />
          <FeatureCard icon={Play} title="Smart Video Player" description="Playback, resume history, subtitle controls, favourites, and playlists in one clean workspace." note="Built for real watching" className="min-h-[240px] lg:col-start-2 lg:col-span-2 lg:row-start-3">
            {/* <div className="absolute bottom-5 right-6 h-24 w-48 rounded-lg border border-slate-200 bg-slate-50/60" /> */}
          </FeatureCard>
          <FeatureCard icon={ListVideo} title="Playlist & Library" description="Organise folders, re-order queues, and pick back up where you left off across sessions." note="Long library friendly" className="min-h-[240px] lg:col-start-4 lg:row-start-3" />

          <motion.article className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-start-1 lg:col-span-2 lg:row-start-4" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Performance snapshot</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">Accuracy that stays practical.</h3>
            <div className="mt-6 space-y-4">
              {accuracy.map((item) => <div key={item.label} className="flex items-center gap-3"><span className="w-28 shrink-0 text-[12px] text-slate-600">{item.label}</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} /></div><span className="w-9 text-right text-[12px] font-semibold text-slate-700">{item.value}%</span></div>)}
            </div>
          </motion.article>

          <FeatureCard icon={Sliders} title="Video Filters" description="Adjust brightness, contrast, saturation, sharpness and more in real time. One-click presets, no re-encoding." note="Non-destructive" className="min-h-[280px] lg:col-start-3 lg:row-start-4" />

          {/* <motion.article className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-start-4 lg:row-start-4" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-2 text-accent"><CheckCircle2 className="h-5 w-5" /><p className="text-[11px] font-semibold uppercase tracking-[0.14em]">Best fit guide</p></div>
            <div className="mt-4 space-y-2">
              {fitGuide.map(({ icon: Icon, text }) => <div key={text} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-[12px] leading-relaxed text-slate-600"><Icon className="h-5 w-5 shrink-0 text-slate-500" />{text}</div>)}
            </div>
          </motion.article> */}
        </div>
      </div>
    </section>
  )
}
