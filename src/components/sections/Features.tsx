import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Globe, Lock, MessageSquare, PenTool, Play, Search, Sparkles, Zap, ListVideo, Sliders,
  AudioLines, Languages, Clock, Captions, Cpu, FileText, Mic,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// Soft, blurred icons scattered behind the content — pure decoration, gives the
// section depth (mirrors the reference layout). Positions are in %.
// variant 'filled' = soft orange tinted tile (like the big play button in the ref),
// 'accent' = orange outline, 'muted' = faint slate outline.
type Floater = {
  icon: LucideIcon
  top: string
  left: string
  size: number
  rotate: number
  variant: 'filled' | 'accent' | 'muted'
}
const floaters: Floater[] = [
  { icon: Play,          top: '7%',  left: '4%',  size: 84, rotate: -10, variant: 'filled' },
  { icon: AudioLines,    top: '22%', left: '15%', size: 48, rotate: 4,   variant: 'accent' },
  { icon: MessageSquare, top: '6%',  left: '32%', size: 40, rotate: 6,   variant: 'accent' },
  { icon: MessageSquare, top: '20%', left: '26%', size: 34, rotate: -4,  variant: 'muted' },
  { icon: Search,        top: '10%', left: '80%', size: 68, rotate: 8,   variant: 'muted' },
  { icon: Clock,         top: '26%', left: '70%', size: 34, rotate: -6,  variant: 'muted' },
  { icon: MessageSquare, top: '16%', left: '92%', size: 54, rotate: 8,   variant: 'filled' },
  { icon: Globe,         top: '40%', left: '6%',  size: 46, rotate: -4,  variant: 'muted' },
  { icon: Languages,     top: '48%', left: '14%', size: 40, rotate: 5,   variant: 'accent' },
  { icon: FileText,      top: '34%', left: '11%', size: 30, rotate: -5,  variant: 'accent' },
  { icon: Mic,           top: '62%', left: '5%',  size: 40, rotate: 6,   variant: 'muted' },
  { icon: Cpu,           top: '28%', left: '76%', size: 40, rotate: 4,   variant: 'muted' },
  { icon: Zap,           top: '30%', left: '95%', size: 36, rotate: -12, variant: 'accent' },
  { icon: Lock,          top: '44%', left: '90%', size: 72, rotate: 6,   variant: 'filled' },
  { icon: Captions,      top: '64%', left: '88%', size: 36, rotate: -6,  variant: 'muted' },
  { icon: Play,          top: '70%', left: '3%',  size: 30, rotate: 8,   variant: 'accent' },
]

const cards: Array<{
  icon: LucideIcon
  title: string
  description: string
  note: string
  span?: 'wide'
}> = [
  { icon: PenTool, title: 'Auto Transcription', description: 'Drop in a video and subtitles appear in seconds with Whisper AI running entirely on your own hardware. Supports 99+ languages out of the box.', note: 'Local-first pipeline', span: 'wide' },
  { icon: MessageSquare, title: 'AI Search & Q&A', description: 'Ask questions naturally and jump straight to the exact moment that answers them.', note: 'Answers with timestamps' },
  { icon: Globe, title: 'Multilingual', description: 'Transcribe in 99 languages and translate into 21 without sending your media to the cloud.', note: '99 + 21 languages' },
  { icon: Lock, title: 'Offline & Private', description: 'Everything important stays on-device. Your videos and transcripts remain yours, always.', note: 'No cloud handoff' },
  { icon: Zap, title: 'GPU Accelerated', description: 'CUDA support speeds up heavy jobs while CPU fallback keeps the app usable on every machine.', note: 'CUDA + CPU fallback' },
  { icon: Play, title: 'Smart Video Player', description: 'Playback, resume history, subtitle controls, favourites, and playlists in one clean workspace.', note: 'Built for real watching', span: 'wide' },
  { icon: Search, title: 'Summarization', description: 'Pull out key ideas, major topics, and useful moments without scrubbing the full timeline.', note: 'Signal over noise' },
  { icon: ListVideo, title: 'Playlist & Library', description: 'Organise folders, re-order queues, and pick back up where you left off across sessions.', note: 'Long library friendly' },
  { icon: Sliders, title: 'Video Filters', description: 'Adjust brightness, contrast, saturation, sharpness and more in real time. One-click presets, no re-encoding.', note: 'Non-destructive' },
]

// Each element inside a card "pops": rises + scales up from slightly small,
// with a gentle spring so it overshoots a touch — the "item popping out" feel.
const popItem = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 420, damping: 26, mass: 0.7 },
  },
} as const

export default function Features() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="features" className="relative overflow-hidden bg-slate-50 py-24">
      {/* Decorative floating icons — behind everything, non-interactive */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {floaters.map((f, i) => {
          const Icon = f.icon
          const isFilled = f.variant === 'filled'
          const iconColor =
            f.variant === 'muted' ? 'text-slate-300' : 'text-accent/40'
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{ top: f.top, left: f.left }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: f.rotate }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.03 }}
            >
              {/* gentle continuous drift */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6 + (i % 4), repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
              >
                {isFilled ? (
                  // Soft tinted tile like the big play button in the reference
                  <div
                    className="flex items-center justify-center rounded-[28%] bg-gradient-to-br from-accent/20 to-accent/[0.06] ring-1 ring-accent/10"
                    style={{ width: f.size, height: f.size }}
                  >
                    <Icon
                      className="text-accent/50"
                      style={{ width: f.size * 0.5, height: f.size * 0.5 }}
                      strokeWidth={1.8}
                    />
                  </div>
                ) : (
                  <Icon
                    className={iconColor}
                    style={{ width: f.size, height: f.size }}
                    strokeWidth={1.6}
                  />
                )}
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge">
            <Sparkles className="h-3.5 w-3.5" />
            Capabilities
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Everything you need.<br />
            <span className="text-slate-400">Nothing you don't.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Orieon is shaped around the real workflow: understand the video quickly,
            search it deeply, and keep the entire process private on your machine.
          </p>
        </motion.div>

        {/* Bento grid — boxed cards; each card's contents pop in individually on scroll */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon
            const isHovered = hovered === i
            return (
              <motion.div
                key={card.title}
                className={`group relative rounded-2xl border bg-white p-6 transition-all duration-200 cursor-default ${
                  card.span === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
                } ${isHovered ? 'border-accent/30 shadow-md shadow-accent/5' : 'border-slate-200 shadow-sm'}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={{
                  hidden: {},
                  // Each card unfolds its children in sequence; cards themselves
                  // are staggered by their grid index so the whole section cascades.
                  show: { transition: { staggerChildren: 0.06, delayChildren: i * 0.05 } },
                }}
              >
                {/* Icon — springs up first */}
                <motion.div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10"
                  variants={popItem}
                >
                  <Icon className="h-5 w-5 text-accent" />
                </motion.div>

                {/* Note badge — pops in top-right */}
                <motion.span
                  className={`absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide transition-colors duration-200 ${
                    isHovered ? 'bg-accent/10 text-accent' : 'bg-slate-100 text-slate-400'
                  }`}
                  variants={popItem}
                >
                  {card.note}
                </motion.span>

                {/* Title */}
                <motion.h3 className="mt-4 text-[15px] font-semibold text-slate-900" variants={popItem}>
                  {card.title}
                </motion.h3>

                {/* Description */}
                <motion.p className="mt-2 text-[13px] leading-relaxed text-slate-500" variants={popItem}>
                  {card.description}
                </motion.p>
              </motion.div>
            )
          })}
        </div>

        {/* Accuracy card */}
        <motion.div
          className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex-1">
              <p className="section-label mb-2">Performance Snapshot</p>
              <h3 className="text-xl font-semibold text-slate-900">Accuracy that stays practical.</h3>
              <div className="mt-5 space-y-3">
                {[
                  { label: 'Large, English', value: 93, color: '#FF5A1F' },
                  { label: 'Large, Translate', value: 87, color: '#FF7A40' },
                  { label: 'Small, English', value: 85, color: '#7A9BFF' },
                  { label: 'Small, Translate', value: 72, color: '#5C8EFF' },
                ].map((bar, idx) => (
                  <div key={bar.label} className="flex items-center gap-3">
                    <span className="w-36 shrink-0 text-[12px] text-slate-500">{bar.label}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${bar.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.08 }}
                        style={{ background: bar.color }}
                      />
                    </div>
                    <span className="w-10 shrink-0 text-right text-[12px] font-semibold" style={{ color: bar.color }}>{bar.value}%</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-slate-300">Benchmarks based on internal testing. Final accuracy depends on audio quality.</p>
            </div>

            <div className="h-px bg-slate-100 md:h-auto md:w-px" />

            <div className="md:w-56">
              <p className="section-label mb-3">Best fit guide</p>
              <div className="space-y-2">
                {[
                  'Large English: max accuracy on strong hardware.',
                  'Large Translate: multilingual coverage first.',
                  'Small English: fast, CPU-friendly daily use.',
                  'Small Translate: lighter systems, broad access.',
                ].map(text => (
                  <div key={text} className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
