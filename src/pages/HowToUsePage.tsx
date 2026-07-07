import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Download, Play, FileText, Languages, MessageSquare, BookOpen,
  Settings, Cpu, Zap, ChevronRight, Volume2,
  Search, Star, AlertCircle, Sliders
} from 'lucide-react'

const SECTIONS = [
  { id: 'install',     label: 'Installation',        icon: Download },
  { id: 'open-video',  label: 'Opening a Video',     icon: Play },
  { id: 'transcribe',  label: 'Transcription',       icon: FileText },
  { id: 'translate',   label: 'Translation',         icon: Languages },
  { id: 'ai-chat',     label: 'AI Chat',             icon: MessageSquare },
  { id: 'summary',     label: 'Summary',             icon: BookOpen },
  { id: 'search',      label: 'Search',              icon: Search },
  { id: 'models',      label: 'AI Models',           icon: Cpu },
  { id: 'settings',    label: 'Settings',            icon: Settings },
  { id: 'filters',     label: 'Video Filters',       icon: Sliders },
  { id: 'tips',        label: 'Tips & Tricks',       icon: Star },
]

function Section({ id, title, icon: Icon, children }: {
  id: string
  title: string
  icon: React.ElementType
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28 py-12 first:pt-0">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#FF4D00]/10 border border-[#FF4D00]/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-[#FF4D00]" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="space-y-4 text-slate-500 leading-relaxed">
        {children}
      </div>
    </section>
  )
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#FF4D00]/15 border border-[#FF4D00]/30 flex items-center justify-center mt-0.5">
        <span className="text-[#FF4D00] text-xs font-bold">{number}</span>
      </div>
      <div>
        <p className="text-slate-900 font-medium mb-1">{title}</p>
        <p className="text-slate-500 text-sm leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 p-4 rounded-xl bg-[#FF4D00]/5 border border-[#FF4D00]/15">
      <Zap className="w-4 h-4 text-[#FF4D00] flex-shrink-0 mt-0.5" />
      <p className="text-sm text-slate-600">{children}</p>
    </div>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3 p-4 rounded-xl bg-slate-100">
      <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
      <p className="text-sm text-slate-500">{children}</p>
    </div>
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#FF4D00]/10 border border-[#FF4D00]/20 text-[#FF4D00] text-xs font-medium">
      {children}
    </span>
  )
}

export default function HowToUsePage() {
  const [activeSection, setActiveSection] = useState('install')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Link
              to="/downloads"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 transition-colors group"
            >
              <ChevronRight className="w-4 h-4 rotate-180 group-hover:-translate-x-0.5 transition-transform" />
              Back to Downloads
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF4D00]/10 border border-[#FF4D00]/20">
              <BookOpen className="w-3.5 h-3.5 text-[#FF4D00]" />
              <span className="text-[#FF4D00] text-xs font-medium">Getting Started</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">How to use Orieon</h1>
          <p className="text-slate-500 text-lg leading-relaxed">
            Everything you need to get up and running, from installation to advanced AI features.
          </p>
        </div>

        <div className="flex gap-6 lg:gap-12 items-start">

          {/* Left sidebar — sticky nav */}
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-28">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest mb-4">On this page</p>
            <nav className="space-y-0.5">
              {SECTIONS.map(({ id, label, icon: Icon }) => {
                const isActive = activeSection === id
                return (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-left transition-all duration-200 ${
                      isActive
                        ? 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20'
                        : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100 border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                    {label}
                    {isActive && <ChevronRight className="w-3 h-3 ml-auto opacity-60" />}
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 max-w-3xl divide-y divide-white/[0.06]">

            {/* ── Installation ── */}
            <Section id="install" title="Installation" icon={Download}>
              <p>Orieon runs locally on your machine. No cloud, no subscription required to get started.</p>
              <div className="space-y-4 mt-6">
                <Step number={1} title="Download the installer">
                  Click a download button on the <a href="/downloads" className="text-[#FF4D00] underline underline-offset-2">downloads page</a> — choose Vulkan (~154 MB, works on any GPU) or CUDA (~940 MB, NVIDIA GPUs only). The installer is a <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm text-[#FF4D00]/80">setup.exe</code> file.
                </Step>
                <Step number={2} title="Run the installer">
                  Double-click the downloaded file. Windows may show a SmartScreen prompt. Click <strong className="text-slate-900">More info then Run anyway</strong>. We're working on code signing.
                </Step>
                <Step number={3} title="Choose install location">
                  Default is <code className="bg-slate-100 px-1.5 py-0.5 rounded text-sm text-[#FF4D00]/80">%LocalAppData%\Programs\Orieon</code>. No admin rights required.
                </Step>
                <Step number={4} title="First launch">
                  Orieon opens automatically after install. The first-run wizard will walk you through account setup, hardware detection, and model downloads.
                </Step>
              </div>
              <Note>AI models (Whisper + translation) are downloaded on first launch, about 1.5 GB total. Make sure you have a stable internet connection for this step only.</Note>
            </Section>

            {/* ── Opening a Video ── */}
            <Section id="open-video" title="Opening a Video" icon={Play}>
              <p>You can open videos in three ways:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                {[
                  { title: 'Drag & Drop', desc: 'Drag any video file directly onto the Orieon window.' },
                  { title: 'File Browser', desc: 'Click the folder icon in the player toolbar to browse files.' },
                  { title: 'File Association', desc: 'Right-click any video file → Open with → Orieon.' },
                ].map((m) => (
                  <div key={m.title} className="p-4 rounded-xl bg-slate-100">
                    <p className="text-slate-900 text-sm font-medium mb-1">{m.title}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm">Supported formats: <Badge>MP4</Badge> <Badge>MKV</Badge> <Badge>AVI</Badge> <Badge>MOV</Badge> <Badge>WEBM</Badge> <Badge>WMV</Badge> <Badge>M4V</Badge> and more.</p>
            </Section>

            {/* ── Transcription ── */}
            <Section id="transcribe" title="Transcription" icon={FileText}>
              <p>Orieon transcribes your video's audio to text using <strong className="text-slate-900">OpenAI Whisper</strong>, running fully on your device.</p>
              <div className="space-y-4 mt-6">
                <Step number={1} title="Select language (optional)">
                  If your video has non-English audio, select the language from the dropdown for better accuracy. Leave on <em>Auto-detect</em> for English.
                </Step>
                <Step number={2} title="Choose model">
                  <Badge>Small</Badge>: faster, CPU-friendly. <Badge>Large</Badge>: more accurate, needs GPU or powerful CPU.
                </Step>
                <Step number={3} title="Click Transcribe">
                  The progress bar shows real-time status. First run takes 30–45 seconds to load the model into memory.
                </Step>
                <Step number={4} title="View & export">
                  Transcript appears in the panel below the video. You can copy, search, or export it as <Badge>.SRT</Badge> or <Badge>.TXT</Badge>.
                </Step>
              </div>
              <Tip>GPU users will see 5–10× faster transcription. Orieon auto-detects CUDA (NVIDIA) and uses it automatically.</Tip>
            </Section>

            {/* ── Translation ── */}
            <Section id="translate" title="Translation" icon={Languages}>
              <p>After transcribing, translate the subtitles into 21 languages using Xeonova (MarianMT), running fully on your device.</p>
              <div className="space-y-4 mt-6">
                <Step number={1} title="Go to the Translate tab">
                  The translate tab appears after transcription is complete.
                </Step>
                <Step number={2} title="Pick target language">
                  Browse or search from 21 supported languages. The most popular appear at the top.
                </Step>
                <Step number={3} title="Translate">
                  Click Translate. The result appears alongside the original, both scrollable and linked to video timestamps.
                </Step>
              </div>
              <Note>Translation runs offline. No data leaves your device at any point.</Note>
            </Section>

            {/* ── AI Chat ── */}
            <Section id="ai-chat" title="AI Chat" icon={MessageSquare}>
              <p>Ask any question about your video. The AI answers using only your transcript content. No hallucinations from outside the video.</p>
              <div className="space-y-3 mt-6">
                {[
                  'What is this video about?',
                  'Who are the speakers?',
                  'What was decided at 12:30?',
                  'Summarize the second half.',
                  'What action items were mentioned?',
                ].map((q) => (
                  <div key={q} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100">
                    <MessageSquare className="w-3.5 h-3.5 text-[#FF4D00] flex-shrink-0" />
                    <span className="text-slate-500 text-sm italic">"{q}"</span>
                  </div>
                ))}
              </div>
              <Tip>The AI Chat works best on longer videos with clear speech. Lecture recordings, interviews, and meetings work great.</Tip>
            </Section>

            {/* ── Summary ── */}
            <Section id="summary" title="Summary" icon={BookOpen}>
              <p>Get a concise AI-generated summary of the entire video in seconds.</p>
              <div className="space-y-4 mt-6">
                <Step number={1} title="Open the Summary tab">
                  Available after transcription. Click Summary in the sidebar.
                </Step>
                <Step number={2} title="Choose summary length">
                  Short (2–3 sentences), Medium (paragraph), or Detailed (key points list).
                </Step>
                <Step number={3} title="Copy or export">
                  Copy to clipboard or export as a text file alongside your transcript.
                </Step>
              </div>
            </Section>

            {/* ── Search ── */}
            <Section id="search" title="Search" icon={Search}>
              <p>Search inside your video by typing any word or phrase. Orieon jumps to the exact moment it was spoken.</p>
              <div className="space-y-4 mt-6">
                <Step number={1} title="Open search">
                  Press <kbd className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-900">Ctrl + F</kbd> or click the search icon in the toolbar.
                </Step>
                <Step number={2} title="Type your query">
                  Results appear in real time. Each result shows the timestamp and surrounding context.
                </Step>
                <Step number={3} title="Click a result">
                  The video jumps to that exact moment and highlights the word in the transcript.
                </Step>
              </div>
            </Section>

            {/* ── AI Models ── */}
            <Section id="models" title="AI Models" icon={Cpu}>
              <p>Orieon uses two AI models that run entirely on your device:</p>
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                {[
                  {
                    name: 'Whisper',
                    purpose: 'Transcription',
                    sizes: ['Small (466 MB), CPU', 'Large (1.1 GB), GPU/CPU'],
                    note: 'Supports 100+ spoken languages',
                    icon: Volume2,
                  },
                  {
                    name: 'Xeonova',
                    purpose: 'Translation',
                    sizes: ['600 MB, runs on CPU'],
                    note: '21 target languages',
                    icon: Languages,
                  },
                ].map((m) => (
                  <div key={m.name} className="p-5 rounded-xl bg-slate-100">
                    <div className="flex items-center gap-2 mb-3">
                      <m.icon className="w-4 h-4 text-[#FF4D00]" />
                      <span className="text-slate-900 font-medium text-sm">{m.name}</span>
                      <span className="text-slate-400 text-xs">· {m.purpose}</span>
                    </div>
                    <ul className="space-y-1 mb-3">
                      {m.sizes.map((s) => (
                        <li key={s} className="text-xs text-slate-500 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-[#FF4D00]/60 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-slate-400">{m.note}</p>
                  </div>
                ))}
              </div>
              <Note>Models are downloaded once and stored locally. You can manage, update, or delete them from Settings → AI Models.</Note>
            </Section>

            {/* ── Settings ── */}
            <Section id="settings" title="Settings" icon={Settings}>
              <p>Access settings from the sidebar or press <kbd className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-900">Ctrl + ,</kbd></p>
              <div className="space-y-3 mt-5">
                {[
                  { title: 'Account', desc: 'Manage your profile, subscription tier, and linked devices.' },
                  { title: 'AI Models', desc: 'Download, update, or delete Whisper and translation models.' },
                  { title: 'Transcription', desc: 'Set default model size, language, and output format.' },
                  { title: 'Player', desc: 'Subtitle font size, color, position, and timing offset.' },
                  { title: 'Privacy', desc: 'Disable telemetry, manage local data, and clear cache.' },
                ].map((s) => (
                  <div key={s.title} className="flex gap-4 py-4 border-b border-slate-200 last:border-0">
                    <p className="text-slate-900 text-sm font-medium w-32 flex-shrink-0">{s.title}</p>
                    <p className="text-slate-400 text-sm">{s.desc}</p>
                  </div>
                ))}
              </div>
            </Section>

            {/* ── Video Filters ── */}
            <Section id="filters" title="Video Filters" icon={Sliders}>
              <p>Adjust how your video looks in real time. All processing stays on your device, no re-encoding.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
                {[
                  { label: 'Brightness', desc: 'Lift or lower overall exposure' },
                  { label: 'Contrast',   desc: 'Adjust difference between darks and lights' },
                  { label: 'Saturation', desc: 'Boost or reduce color intensity' },
                  { label: 'Sharpness',  desc: 'Enhance or soften edge detail' },
                  { label: 'Hue',        desc: 'Shift the color tone of the entire frame' },
                  { label: 'Gamma',      desc: 'Control midtone brightness curve' },
                ].map((f) => (
                  <div key={f.label} className="p-4 rounded-xl bg-slate-100">
                    <p className="text-slate-900 text-sm font-medium mb-1">{f.label}</p>
                    <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm mt-5">Presets for quick one-click looks:</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {['Cinema', 'Vivid', 'Night', 'B&W', 'Warm', 'Cool'].map((p) => (
                  <Badge key={p}>{p}</Badge>
                ))}
              </div>
              <Tip>Filters apply in real time without touching your original file. Reset to default anytime with one click.</Tip>
            </Section>

            {/* ── Tips ── */}
            <Section id="tips" title="Tips & Tricks" icon={Star}>
              <div className="space-y-3">
                <Tip>For long videos (&gt;1 hour), use the Large Whisper model with GPU acceleration for best results.</Tip>
                <Tip>You can queue multiple videos. Each transcribes in the background while you watch another.</Tip>
                <Tip>Exported .SRT files work with VLC, YouTube, and most video editors, great for creating subtitled content.</Tip>
                <Tip>The AI Chat remembers the full transcript context, so you can ask follow-up questions without repeating yourself.</Tip>
                <Tip>Press <kbd className="bg-slate-100 px-1.5 py-0.5 rounded text-xs text-slate-900">Space</kbd> to pause/play, <kbd className="bg-slate-100 px-1.5 py-0.5 rounded text-xs text-slate-900">←</kbd> / <kbd className="bg-slate-100 px-1.5 py-0.5 rounded text-xs text-slate-900">→</kbd> to seek 5 seconds.</Tip>
                <Tip>Use Search to quickly navigate long meetings or lectures to specific topics.</Tip>
              </div>

              {/* Still need help */}
              <div className="mt-12 p-6 rounded-2xl bg-[#FF4D00]/5 border border-[#FF4D00]/15 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex-1">
                  <p className="text-slate-900 font-medium mb-1">Still need help?</p>
                  <p className="text-slate-400 text-sm">Check the FAQ or reach out — we reply within 24 hours.</p>
                </div>
                <div className="flex gap-3">
                  <Link to="/help" className="px-4 py-2 rounded-lg bg-slate-100 text-sm text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                    View FAQ
                  </Link>
                  <Link to="/contact" className="px-4 py-2 rounded-lg bg-[#FF4D00] text-slate-900 text-sm font-medium hover:bg-[#E04400] transition-colors">
                    Contact us
                  </Link>
                </div>
              </div>
            </Section>

          </main>
        </div>
      </div>
    </div>
  )
}

