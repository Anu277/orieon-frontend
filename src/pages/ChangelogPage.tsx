import { motion } from 'framer-motion'

const releases = [
  {
    version: 'v3.1.0',
    tag: 'Latest',
    tagColor: 'accent',
    date: 'July 2026',
    product: 'Orieon',
    headline: 'Polish pass across the whole app.',
    items: [
      'Transcription accuracy fix: reduced hallucinated text on silent/noisy audio',
      'New animated startup and license-verification screen',
      'Redesigned notifications panel, file context menu, and file info view',
      'Searchable language picker for transcription and translation',
      'Clearer device-linking notice shown before every sign-in',
      'Sign-out and app-startup loading states no longer flash a blank screen',
      'Various stability fixes to login, licensing, and account sync',
    ],
  },
  {
    version: 'v3.0.0',
    tag: 'Stable',
    tagColor: 'slate',
    date: 'March 2026',
    product: 'Orieon',
    headline: 'Built from scratch. Shipped as a native app.',
    items: [
      'Native Tauri + Rust shell replacing the Python stack entirely',
      'GPU auto-detection with CUDA and Vulkan acceleration',
      'Orin AI: semantic video search and Q&A on any content',
      'Smart summarization: get the gist of any video in seconds',
      '100+ transcription languages, 21 translation languages',
      'Hardware benchmark on first run, auto-selects best model',
      'Accounts, licensing, and up to 5 device bindings per account',
    ],
  },
  {
    version: 'v2.1.0',
    tag: 'Legacy',
    tagColor: 'slate',
    date: 'Sep 2025',
    product: 'ZestSync Player',
    headline: 'GPU acceleration arrives.',
    items: [
      'Separate GPU build with full CUDA support for 5–10× faster processing',
      'Font color customization with 7 color options',
      'Text stroke toggle for subtitle readability on bright scenes',
      'Improved VRAM handling and memory management for translation models',
      'Settings persistence fixed across app restarts',
    ],
  },
  {
    version: 'v2.0.0',
    tag: 'Legacy',
    tagColor: 'slate',
    date: 'Sep 2025',
    product: 'ZestSync Player',
    headline: 'Standalone app. No VLC required.',
    items: [
      'Full rewrite as a standalone PyQt6 desktop application',
      'AI subtitle generation powered by faster-whisper',
      'Fast and accurate dual processing modes',
      '14-language translation support built in',
      'Interactive first-run tutorial for new users',
    ],
  },
  {
    version: 'v1.0.0',
    tag: 'Legacy',
    tagColor: 'slate',
    date: 'Apr 2024',
    product: 'ZestSync Player',
    headline: 'Where it all started.',
    items: [
      'VLC media player extension via the ZSLoader plugin',
      'OpenAI Whisper for speech recognition in the background',
      'Automatic subtitle injection into the VLC playback stream',
    ],
  },
]

export default function ChangelogPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge mb-4 inline-flex">Changelog</span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Built over years.
          </h1>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-400">
            Refined every release.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200" />

          <div className="space-y-14">
            {releases.map((r, i) => (
              <motion.div
                key={r.version}
                className="relative pl-10"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 ${
                  r.tagColor === 'accent'
                    ? 'border-accent bg-accent'
                    : 'border-slate-300 bg-white'
                }`} />

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-[15px] font-bold text-slate-900">{r.version}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    r.tagColor === 'accent'
                      ? 'bg-accent/10 text-accent'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {r.tag}
                  </span>
                  <span className="text-[12px] text-slate-400">{r.date}</span>
                  <span className="ml-1 text-[12px] font-medium text-slate-400">· {r.product}</span>
                </div>

                {/* Headline */}
                <h2 className={`text-xl font-bold mb-3 ${
                  r.tagColor === 'accent' ? 'text-slate-900' : 'text-slate-700'
                }`}>
                  {r.headline}
                </h2>

                {/* Items */}
                <ul className="space-y-2">
                  {r.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-500">
                      <span className={`mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                        r.tagColor === 'accent' ? 'bg-accent' : 'bg-slate-300'
                      }`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
