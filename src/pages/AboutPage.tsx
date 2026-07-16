import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { WifiOff, ShieldCheck, Cpu, Mic, Globe, Bot, FileText, Sliders } from 'lucide-react'

const pillars = [
  { icon: WifiOff, title: '100% Offline', desc: 'Every model runs on your machine. No internet connection is required to transcribe, translate, or summarize.' },
  { icon: ShieldCheck, title: 'Private by Default', desc: 'Your video and audio never leave your device. Nothing is uploaded to process a transcription or translation.' },
  { icon: Cpu, title: 'Hardware Aware', desc: 'Orieon detects your CPU and GPU on first run and automatically selects the fastest model your machine can handle.' },
]

const features = [
  { icon: Mic, label: 'Transcription', desc: 'Whisper AI transcribes 99 languages directly on your machine.' },
  { icon: Globe, label: 'Translation', desc: 'Translate subtitles into 21 target languages, fully local.' },
  { icon: Bot, label: 'Orin AI', desc: 'Semantic search finds moments and answers with exact timestamps.' },
  { icon: FileText, label: 'Summary', desc: 'Concise summaries with highlights and navigable timestamps.' },
  { icon: Sliders, label: 'Playback', desc: 'Subtitle styling, speed, and playback tuned to your workflow.' },
]

export default function AboutPage() {
  return (
    <div className="py-16 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge mb-4 inline-flex">About</span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            An offline AI video player.
          </h1>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-400">
            Built to keep your data on your machine.
          </p>
        </motion.div>

        {/* What it is */}
        <motion.div
          className="mb-16 space-y-4 text-[15px] leading-relaxed text-slate-500"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <p>
            Orieon is a desktop video player with transcription, translation, AI search, and summarization built in,
            all of it running locally through Whisper, MarianMT, and Qwen model weights on your own CPU or GPU.
            There's no account required to use the core player, no cloud processing step, and no video data leaves your device.
          </p>
          <p>
            It grew out of an earlier project called ZestSync Player, which started in April 2024 as a VLC plugin for
            automatic subtitle generation. Orieon v3.0.0 is a full rewrite of that idea as a native, standalone application.
          </p>
        </motion.div>

        {/* Pillars */}
        <motion.div
          className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          {pillars.map(p => (
            <div key={p.title} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
                <p.icon className="h-4 w-4 text-accent" />
              </div>
              <h3 className="text-[14px] font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{p.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-5 text-[13px] font-bold uppercase tracking-[0.1em] text-accent/80">What's inside</h2>
          <div className="space-y-3">
            {features.map(f => (
              <div key={f.label} className="flex items-start gap-3 rounded-xl border border-slate-100 p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                  <f.icon className="h-4 w-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-slate-800">{f.label}</p>
                  <p className="text-[12.5px] text-slate-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer links */}
        <motion.div
          className="mt-16 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-8 text-[13px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/changelog" className="font-medium text-accent hover:underline">See the full changelog</Link>
          <span className="text-slate-300">·</span>
          <Link to="/license" className="font-medium text-slate-500 hover:text-slate-700">Open-source components used</Link>
          <span className="text-slate-300">·</span>
          <Link to="/contact" className="font-medium text-slate-500 hover:text-slate-700">Get in touch</Link>
        </motion.div>

      </div>
    </div>
  )
}
