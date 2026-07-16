import { useState } from 'react'
import { Download, Bell, Monitor, Keyboard, HardDrive, Zap, Cpu, Clock, BookOpen, Terminal, HelpCircle, Sparkles } from 'lucide-react'
import NotifyModal from '../NotifyModal'
import DownloadRulesModal from '../DownloadRulesModal'
import InstallerPickerModal from '../InstallerPickerModal'

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

const requirements = [
  { icon: Monitor, label: 'OS', value: 'Windows 10 / 11', sub: '64-bit' },
  { icon: Keyboard, label: 'RAM', value: '8 GB min', sub: '16 GB recommended' },
  { icon: HardDrive, label: 'Storage', value: '4 GB free', sub: '+ model files' },
  { icon: Zap, label: 'GPU', value: 'Optional', sub: 'NVIDIA CUDA' },
  { icon: Cpu, label: 'CPU', value: '4+ cores min', sub: 'More cores = faster AI' },
]

export default function GetOrieon() {
  const [notifyPlatform, setNotifyPlatform] = useState<'macos' | 'linux' | null>(null)
  const [pendingDownload, setPendingDownload] = useState<'vulkan' | 'cuda' | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [showPicker, setShowPicker] = useState(false)

  async function confirmDownload() {
    if (!pendingDownload) return
    const variant = pendingDownload
    setPendingDownload(null)
    try {
      const res = await fetch(`${API_BASE}/api/download/${variant}`, { method: 'POST' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      window.location.href = data.url
    } catch {
      setDownloadError('Could not start the download. Please try again in a moment.')
    }
  }

  return (
    <section className="relative overflow-hidden pt-10 pb-20 px-4">
      <style>{`
        @keyframes bgBlobFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(60px, 40px) scale(1.15); }
        }
        @keyframes bgBlobFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, 60px) scale(1.1); }
        }
      `}</style>
      <div
        className="pointer-events-none absolute -top-24 -left-24 sm:-top-40 sm:-left-40 w-[320px] h-[320px] sm:w-[600px] sm:h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.16)_0%,transparent_70%)] blur-3xl"
        style={{ animation: 'bgBlobFloat1 14s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-24 sm:-right-40 w-[300px] h-[300px] sm:w-[550px] sm:h-[550px] rounded-full bg-[radial-gradient(circle,rgba(255,140,0,0.14)_0%,transparent_70%)] blur-3xl"
        style={{ animation: 'bgBlobFloat2 18s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 w-[260px] h-[260px] sm:w-[500px] sm:h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.10)_0%,transparent_70%)] blur-3xl"
        style={{ animation: 'bgBlobFloat1 16s ease-in-out infinite reverse' }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3">Get Orieon</h2>
          <p className="text-sm sm:text-base text-slate-600 px-2">Free during beta. Account required. Works fully offline after setup.</p>
        </div>

        {/* Platform cards */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 mb-10">
          {/* Windows — featured */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <img src="/windows.svg" alt="Windows" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
                <span className="font-semibold text-slate-900">Windows</span>
              </div>
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-white whitespace-nowrap">
                Available Now
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">Zero friction setup</h3>
            <p className="text-sm text-slate-600 mb-4">
              GPU-accelerated with NVIDIA CUDA on Windows 10 &amp; 11. Automatic CPU fallback on all machines.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-3">
              <button
                type="button"
                onClick={() => setPendingDownload('vulkan')}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-zinc-900 shadow-sm hover:bg-zinc-800 hover:shadow-lg transition"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download .exe (Vulkan, 154 MB)</span>
              </button>
              <button
                type="button"
                onClick={() => setPendingDownload('cuda')}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-zinc-900 shadow-sm hover:bg-zinc-800 hover:shadow-lg transition"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download .exe (CUDA, 940 MB)</span>
              </button>
            </div>
            {downloadError && (
              <p className="text-xs text-red-600 mb-3">{downloadError}</p>
            )}
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5" /> ~5 min install and 13 min setup
              </span>
              <a href="/how-to-use" className="flex items-center gap-1.5 text-xs font-medium text-accent underline underline-offset-2 hover:text-accent-600">
                <BookOpen className="h-3.5 w-3.5" /> How to use it
              </a>
              <button
                type="button"
                onClick={() => document.getElementById('which-download')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                className="flex items-center gap-1.5 text-xs font-medium text-accent underline underline-offset-2 hover:text-accent-600"
              >
                <HelpCircle className="h-3.5 w-3.5" /> What to choose?
              </button>
              <button
                type="button"
                onClick={() => setShowPicker(true)}
                className="flex items-center gap-1.5 text-xs font-semibold text-accent underline underline-offset-2 hover:text-accent-600"
              >
                <Sparkles className="h-3.5 w-3.5" /> Help me choose
              </button>
            </div>
          </div>

          {/* macOS / Linux */}
          <div className="flex flex-col">
            <div className="relative overflow-hidden flex-1 flex flex-col justify-center rounded-t-2xl border border-slate-200 bg-white p-5">
              <img
                src="/mac-os-logo.svg"
                alt=""
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-20 h-20 object-contain opacity-25"
              />
              <div className="relative flex items-center gap-2.5 mb-1.5">
                <img src="/mac-os-logo.svg" alt="macOS" className="w-5 h-5 object-contain shrink-0" />
                <span className="font-semibold text-slate-900">macOS</span>
              </div>
              <p className="relative text-xs text-slate-500 mb-3 leading-snug">Universal (Apple Silicon &amp; Intel)</p>
              <button
                type="button"
                onClick={() => setNotifyPlatform('macos')}
                className="relative self-start inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <Bell className="h-3.5 w-3.5" /> Notify me
              </button>
            </div>

            <div className="relative overflow-hidden flex-1 flex flex-col justify-center rounded-b-2xl border border-t-0 border-slate-200 bg-white p-5">
              <Terminal
                aria-hidden
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-20 h-20 text-slate-900 opacity-15"
              />
              <div className="relative flex items-center gap-2.5 mb-1.5">
                <Terminal className="w-5 h-5 text-slate-900 shrink-0" />
                <span className="font-semibold text-slate-900">Linux</span>
              </div>
              <p className="relative text-xs text-slate-500 mb-3 leading-snug">AppImage &amp; .deb packages</p>
              <button
                type="button"
                onClick={() => setNotifyPlatform('linux')}
                className="relative self-start inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <Bell className="h-3.5 w-3.5" /> Notify me
              </button>
            </div>
          </div>
        </div>

        {/* Not sure which one? */}
        <div id="which-download" className="rounded-xl border border-slate-200 bg-white p-5 mb-10 scroll-mt-24">
          <p className="text-sm font-semibold text-slate-700 mb-3">Not sure which one to download?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <ul className="space-y-2 text-xs text-slate-500 leading-relaxed">
              <li>
                <strong className="text-slate-700">Choose Vulkan</strong> if you're not sure what graphics
                card you have, if your laptop has AMD or Intel graphics, or if it has no dedicated GPU at
                all. It works on every machine, including CPU-only, and is the safe default for almost
                everyone.
              </li>
              <li>
                <strong className="text-slate-700">Choose CUDA</strong> only if you're certain your PC has a
                dedicated NVIDIA graphics card (e.g. GeForce or RTX). It will not work on AMD or Intel GPUs,
                or on machines with no dedicated GPU.
              </li>
            </ul>
            <div className="md:border-l md:border-slate-200 md:pl-8">
              <p className="text-xs font-semibold text-slate-700 mb-1.5">How to check your GPU (Windows)</p>
              <ol className="space-y-1 text-xs text-slate-500 leading-relaxed list-decimal list-inside">
                <li>Press <code className="rounded bg-slate-200 px-1 py-0.5 text-[11px] font-mono">Ctrl + Shift + Esc</code> to open Task Manager</li>
                <li>Click the <strong className="text-slate-700">Performance</strong> tab</li>
                <li>Look at the entries on the left: if you see <strong className="text-slate-700">GPU 0</strong> or <strong className="text-slate-700">GPU 1</strong> named "NVIDIA GeForce/RTX", download <strong className="text-slate-700">CUDA</strong>. If it says "AMD" or "Intel", or there's no GPU entry at all, download <strong className="text-slate-700">Vulkan</strong>.</li>
              </ol>
            </div>
          </div>
        </div>

        {/* System requirements */}
        <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase mb-3">
          System Requirements
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
          {requirements.map((r) => (
            <div key={r.label} className="rounded-xl border border-slate-200 bg-white p-4">
              <r.icon className="h-4 w-4 text-slate-400 mb-3" />
              <p className="text-[10px] font-semibold tracking-[0.1em] text-slate-400 uppercase mb-1">{r.label}</p>
              <p className="text-sm font-bold text-slate-900">{r.value}</p>
              <p className="text-[11px] text-slate-400">{r.sub}</p>
            </div>
          ))}
        </div>

        {/* CPU minimum generations */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase mb-3">
            CPU Minimum Generations (estimated, not fully tested on all hardware)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-2 text-sm">
            <p><span className="font-semibold text-blue-600">Intel Core i3:</span> <span className="text-slate-500">10th Gen or newer</span></p>
            <p><span className="font-semibold text-blue-600">Intel Core i5:</span> <span className="text-slate-500">8th Gen or newer</span></p>
            <p><span className="font-semibold text-blue-600">Intel Core i7 / i9:</span> <span className="text-slate-500">7th Gen or newer</span></p>
            <p><span className="font-semibold text-red-500">AMD Ryzen 3:</span> <span className="text-slate-500">3000 series or newer</span></p>
            <p><span className="font-semibold text-red-500">AMD Ryzen 5 / 7:</span> <span className="text-slate-500">2000 series or newer</span></p>
            <p><span className="font-semibold text-red-500">AMD Ryzen 9:</span> <span className="text-slate-500">Any generation</span></p>
          </div>
        </div>
      </div>

      <NotifyModal
        open={notifyPlatform !== null}
        onClose={() => setNotifyPlatform(null)}
        platform={notifyPlatform ?? 'macos'}
      />
      <DownloadRulesModal
        open={pendingDownload !== null}
        onClose={() => setPendingDownload(null)}
        onConfirm={confirmDownload}
      />
      <InstallerPickerModal
        open={showPicker}
        onClose={() => setShowPicker(false)}
        onPick={(variant) => setPendingDownload(variant)}
      />
    </section>
  )
}
