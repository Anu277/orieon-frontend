import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  WifiOff, ShieldCheck, Cpu, Mic, Globe, Bot, FileText, Sliders,
  Lock, Layers, DollarSign, Download, ArrowRight, ChevronDown,
  Briefcase, Code2, Server, Smartphone, Mail, Linkedin, Github,
} from 'lucide-react'

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Rule() {
  return <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div className="h-px bg-slate-200" /></div>
}

const pillars = [
  { icon: WifiOff,     title: '100% Offline',      desc: 'Every model runs on your machine. No internet required to transcribe, translate, chat, or summarize.' },
  { icon: ShieldCheck, title: 'Private by Default', desc: 'Your video and audio never leave your device. Nothing is uploaded to process a transcription or translation.' },
  { icon: Cpu,         title: 'Hardware Aware',     desc: 'Orieon benchmarks your CPU and GPU on first run and automatically selects the fastest model your machine can handle.' },
]

const features = [
  { icon: Mic,      label: 'Transcription', desc: 'Whisper AI transcribes 100+ languages directly on your machine, CPU or GPU.' },
  { icon: Globe,    label: 'Translation',   desc: 'Translate subtitles into 21 target languages, fully local.' },
  { icon: Bot,      label: 'Orin AI',       desc: "Semantic search and conversation, grounded in the exact video you're watching." },
  { icon: FileText, label: 'Summary',       desc: 'Structured summaries with highlights and navigable timestamps.' },
  { icon: Sliders,  label: 'Playback',      desc: 'Subtitle styling, speed, and playback tuned to your workflow.' },
]

const moat = [
  { icon: Lock,        title: 'Offline AI is harder to build',  desc: "Cloud inference is easy to bolt on. Running Whisper, translation, and a local LLM entirely on a user's own hardware, fast, is a different engineering problem, and it's the one we chose to solve." },
  { icon: Layers,      title: 'Three independent layers',       desc: "Licensing is enforced in the JavaScript frontend, the Rust shell, and the C++ AI engine, each checking independently. Patching one layer alone doesn't get you anywhere." },
  { icon: DollarSign,  title: 'No per-request cost',            desc: "Because inference runs on your machine, not ours, there's no cloud compute bill scaling with usage. That economics is what lets a real Pro tier stay affordable." },
]

export default function AboutPage() {
  const [showOpenToWork, setShowOpenToWork] = useState(false)

  return (
    <div className="bg-white text-slate-900">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-badge mb-6 inline-flex">About Orieon</span>

            {/* Big editorial headline */}
            <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-slate-900">
              An offline AI<br />
              <span className="text-accent">video player.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-slate-400 font-medium">
              Built to keep your data on your machine. No uploads, no cloud, no compromise.
            </p>
          </motion.div>

          {/* Intro copy + pillars side by side */}
          <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-start">
            <motion.div
              className="space-y-5 text-[15px] leading-[1.8] text-slate-500"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <p>
                Orieon is a desktop video player for Windows with transcription, translation, AI search,
                and summarization built in, all of it running locally through Whisper, MarianMT, and Qwen
                model weights on your own CPU or GPU. There's no cloud processing step, and no video data
                ever leaves your device.
              </p>
              <p>
                It's built for people who work with video they can't upload: researchers, legal professionals,
                journalists, educators, and teams handling sensitive footage. If your content can't leave the
                building, it shouldn't have to leave your laptop either.
              </p>
            </motion.div>

            <div className="space-y-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={0.1 + i * 0.07}>
                  <div className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-5 py-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                      <p.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-slate-900">{p.title}</p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-500">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── Origin story ─────────────────────────────────────────────── */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20 items-start">

            {/* Left: sticky label — on mobile shows inline above timeline */}
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-3">Where it came from</p>
                <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight tracking-tight text-slate-900">
                  Two years.<br />Three rewrites.
                </h2>
                <div className="mt-4 h-1 w-10 rounded-full bg-accent" />
              </div>
            </Reveal>

            {/* Right: timeline prose */}
            <div className="space-y-8 sm:space-y-10">
              {[
                {
                  label: 'Apr 2024 - v1.0.0',
                  title: 'ZestSync Player',
                  body: 'Started as a VLC media player plugin that added automatic subtitle generation using OpenAI Whisper running in the background. A proof of concept, nothing more.',
                },
                {
                  label: 'Sep 2025 - v2.0.0 / v2.1.0',
                  title: 'Standalone PyQt6 app',
                  body: 'v2.0.0 broke free of VLC entirely, a full rewrite as a standalone PyQt6 desktop application with faster-whisper and 14-language translation built in. v2.1.0 added full CUDA GPU acceleration, 5-10x faster processing, and better subtitle styling.',
                },
                {
                  label: 'Mar 2026 - v3.0.0',
                  title: 'Orieon',
                  body: 'A decision to stop extending the old codebase and build the whole thing from scratch, purpose-built for offline AI from the ground up. New technology stack, new AI inference engine, new backend, new licensing system, nothing carried over. A native Tauri and Rust application with a C++ AI engine underneath.',
                  accent: true,
                },
              ].map((item, i) => (
                <Reveal key={item.label} delay={i * 0.08}>
                  <div className={`relative pl-6 border-l-2 ${item.accent ? 'border-accent' : 'border-slate-200'}`}>
                    <p className={`text-[11px] font-bold uppercase tracking-[0.12em] mb-1 ${item.accent ? 'text-accent' : 'text-slate-400'}`}>
                      {item.label}
                    </p>
                    <h3 className="text-[17px] font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-[14px] leading-relaxed text-slate-500">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Rule />

      {/* ── Founder ──────────────────────────────────────────────────── */}
      <section id="founder" className="py-14 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-8 sm:mb-10">Who's behind this</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr] lg:gap-20 items-center">

            {/* Portrait */}
            <Reveal delay={0.05}>
              <div className="relative mx-auto w-fit">
                {/* Glow */}
                <div
                  className="pointer-events-none absolute -inset-8 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(255,77,0,0.2) 0%, transparent 70%)' }}
                />
                {/* Orbit ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border border-dashed border-accent/30"
                  style={{ margin: '-16px' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                >
                  <span
                    className="absolute h-2 w-2 rounded-full bg-accent"
                    style={{ top: -4, left: '50%', transform: 'translateX(-50%)', boxShadow: '0 0 6px 2px rgba(255,77,0,0.5)' }}
                  />
                </motion.div>
                <img
                  src="/founder.webp"
                  alt="Anurag, founder of Orieon"
                  className="relative h-36 w-36 sm:h-52 sm:w-52 rounded-full object-cover ring-4 ring-accent/20"
                />
              </div>
            </Reveal>

            {/* Copy */}
            <Reveal delay={0.1}>
              <div>
                <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight tracking-tight text-slate-900 mb-4 sm:mb-5 text-center lg:text-left">
                  One person.<br />
                  <span className="text-accent">No team. No funding.</span>
                </h2>
                <div className="space-y-4 text-[15px] leading-[1.8] text-slate-500">
                  <p>
                    Orieon is built by me, Anurag, a solo developer. I write the desktop app, the AI engine,
                    the backend, and this website.{' '}
                    <em className="not-italic font-semibold text-slate-700">
                      Just one person who got tired of "AI video tools" that mean uploading your footage to
                      someone else's server.
                    </em>
                  </p>
                  <p>
                    I'd rather ship something slower and genuinely private than something fast that quietly
                    depends on the cloud. If you run into a bug, have a feature request, or just want to say
                    something didn't work, it reaches me directly, not a support queue.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Open to work — separate block below the founder profile */}
          <Reveal delay={0.12} className="mt-10 sm:mt-14">
            <div className="flex justify-center">
              <button
                onClick={() => setShowOpenToWork(v => !v)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:underline"
              >
                {showOpenToWork ? 'Hide' : "I'm also open to work"}
                <motion.span
                  animate={{ rotate: showOpenToWork ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </motion.span>
              </button>
            </div>

            {showOpenToWork && (
                <div className="mt-8 space-y-8">

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-4">What I bring</p>
                    <div className="space-y-3">
                      {[
                        {
                          icon: Code2,
                          title: 'Full-stack product engineering',
                          desc: 'React, TypeScript, C++, Python. I write the UI, the systems layer, and everything in between. No handoffs, no silos.',
                        },
                        {
                          icon: Cpu,
                          title: 'On-device AI & inference',
                          desc: 'Shipped a production AI inference engine in C++ with CUDA and Vulkan backends. Whisper.cpp (GGML), llama.cpp (GGUF), and ONNX Runtime, all running locally.',
                        },
                        {
                          icon: Bot,
                          title: 'LLM & GenAI',
                          desc: 'RAG pipelines with ChromaDB and LangChain, Gemini API integration, and semantic search grounded in local content, powering Orin AI.',
                        },
                        {
                          icon: Server,
                          title: 'Backend & infrastructure',
                          desc: 'FastAPI, PostgreSQL, GCP Cloud Run. Built the auth, licensing, payments (Razorpay + Paddle), and admin systems for Orieon from scratch.',
                        },
                        {
                          icon: Smartphone,
                          title: 'Desktop app development',
                          desc: 'Tauri for the shell, C++ for the AI engine, React for the UI. Shipped a real Windows installer with auto-update and license enforcement.',
                        },
                      ].map((item) => (
                        <div key={item.title} className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4 hover:border-slate-200 hover:bg-white transition-colors">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/8">
                            <item.icon className="h-4 w-4 text-accent" />
                          </div>
                          <div>
                            <p className="text-[13px] font-bold text-slate-900">{item.title}</p>
                            <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-500">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-3">Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Python', 'C++', 'JavaScript', 'SQL',
                        'PyTorch', 'scikit-learn', 'NumPy', 'pandas',
                        'YOLO (OBB)', 'OpenCV', 'MediaPipe', 'SAM', 'DINOv2', 'CLIP', 'V-JEPA', 'PaddleOCR',
                        'Gemini SDK', 'LangChain', 'ChromaDB', 'RAG', 'llama.cpp', 'whisper.cpp',
                        'TensorRT', 'NVIDIA DeepStream', 'ONNX Runtime', 'Docker', 'NVIDIA Isaac Sim',
                        'FastAPI', 'Tauri', 'React', 'TypeScript', 'Node.js', 'Kafka',
                        'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'GCP Cloud Run', 'CUDA', 'Vulkan',
                        'Git', 'Linux',
                      ].map(tag => (
                        <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-4">What I'm looking for</p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { label: 'Role type',    value: 'Full-time or contract' },
                        { label: 'Focus',        value: 'Product engineering, AI/ML infra, desktop or full-stack' },
                        { label: 'Location',     value: 'Remote-first, open to relocation for the right offer' },
                        { label: 'Availability', value: 'Available now' },
                      ].map(item => (
                        <div key={item.label} className="relative pl-4 border-l-2 border-slate-200">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{item.label}</p>
                          <p className="text-[13px] font-semibold text-slate-800 mt-0.5">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-2 border-accent bg-white px-6 py-8 sm:px-8">
                    <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="h-4 w-4 text-accent" />
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Open to hire</p>
                        </div>
                        <p className="text-[15px] font-extrabold text-slate-900 leading-tight">
                          Built this entire product solo.<br />
                          <span className="text-slate-500 font-normal text-[13px]">Imagine what I could do on your team.</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href="mailto:anuragbheemani.27@gmail.com"
                          aria-label="Email me"
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/30 transition-transform hover:scale-105"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                        <a
                          href="https://linkedin.com/in/anurag-bheemani"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="LinkedIn"
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-slate-700 shadow-sm backdrop-blur-sm transition-transform hover:scale-105 hover:text-slate-900"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                        <a
                          href="https://github.com/anu277"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub"
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-slate-700 shadow-sm backdrop-blur-sm transition-transform hover:scale-105 hover:text-slate-900"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
            )}
          </Reveal>
        </div>
      </section>

      <Rule />

      {/* ── Why it's built this way ───────────────────────────────────── */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-3">Why it's built this way</p>
            <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight tracking-tight text-slate-900 mb-3">
              Shipping AI that calls an API is the easy path.
            </h2>
            <p className="max-w-xl text-[14px] sm:text-[15px] leading-relaxed text-slate-400 mb-8 sm:mb-12">
              Running it entirely on a user's own hardware is a harder problem, and one most products don't bother solving.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {moat.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-slate-200 p-6 transition-shadow hover:shadow-md hover:shadow-slate-100">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/8 border border-accent/15">
                    <m.icon className="h-4 w-4 text-accent" />
                  </div>
                  <h3 className="text-[14px] font-bold text-slate-900 mb-2">{m.title}</h3>
                  <p className="text-[13px] leading-relaxed text-slate-500">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Rule />

      {/* ── What's inside ────────────────────────────────────────────── */}
      <section className="py-14 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20 items-start">

            {/* Left label */}
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-3">What's inside</p>
                <h2 className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight tracking-tight text-slate-900">
                  Five tools.<br />One player.
                </h2>
                <div className="mt-4 h-1 w-10 rounded-full bg-accent" />
              </div>
            </Reveal>

            {/* Feature rows */}
            <div className="space-y-3">
              {features.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.05}>
                  <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4 transition-colors hover:bg-slate-50">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm">
                      <f.icon className="h-4 w-4 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-slate-900">{f.label}</p>
                      <p className="text-[12.5px] text-slate-500 mt-0.5">{f.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 shrink-0" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Reveal delay={0.15} className="mt-12 sm:mt-16">
            <div className="relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-8 sm:px-12 sm:py-10">
              <div
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(255,77,0,0.25) 0%, transparent 70%)' }}
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent mb-2">Ready to try it?</p>
                  <h3 className="text-[1.2rem] sm:text-[1.4rem] font-extrabold text-white leading-tight">
                    Orieon v3.1.0 - native, standalone, offline by design.
                  </h3>
                  <p className="mt-1.5 text-[13px] text-slate-400">Free to try. No card required.</p>
                </div>
                <Link
                  to="/downloads"
                  className="inline-flex w-full sm:w-auto justify-center shrink-0 items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-[13px] font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent/90"
                >
                  <Download className="h-4 w-4" />
                  Download Orieon
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Footer links */}
          <Reveal delay={0.2} className="mt-10">
            <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-8 text-[13px]">
              <Link to="/changelog" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                Full changelog <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-slate-300">·</span>
              <Link to="/license" className="font-medium text-slate-400 hover:text-slate-700 transition-colors">Open-source components</Link>
              <span className="text-slate-300">·</span>
              <Link to="/contact" className="font-medium text-slate-400 hover:text-slate-700 transition-colors">Get in touch</Link>
            </div>
          </Reveal>

        </div>
      </section>

    </div>
  )
}
