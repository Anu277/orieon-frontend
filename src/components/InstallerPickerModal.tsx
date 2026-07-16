import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X, Cpu, HelpCircle, CheckCircle2, Download, ArrowLeft, Copy, Check, Terminal, Sparkles,
  MonitorX, HelpCircle as HelpCircleAlt, Zap, type LucideIcon,
} from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  onPick: (variant: 'vulkan' | 'cuda') => void
}

type GpuAnswer = 'nvidia' | 'amd' | 'intel' | 'none' | 'unsure'

const GPU_OPTIONS: { value: GpuAnswer; label: string; sub: string; icon: LucideIcon }[] = [
  { value: 'nvidia', label: 'NVIDIA', sub: 'GeForce, RTX, GTX, Quadro', icon: Zap },
  { value: 'amd', label: 'AMD', sub: 'Radeon', icon: Cpu },
  { value: 'intel', label: 'Intel', sub: 'Iris Xe, UHD, Arc', icon: Cpu },
  { value: 'none', label: 'No dedicated GPU', sub: 'Laptop with integrated graphics only', icon: MonitorX },
  { value: 'unsure', label: "I'm not sure", sub: "Don't know / haven't checked", icon: HelpCircleAlt },
]

const GPU_COMMAND = 'Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name'

/**
 * Strips lines that are PowerShell prompt/echo noise, not actual command output,
 * before scanning for a GPU brand. Without this, a folder or path containing a
 * brand name (e.g. a "PS C:\...\NVIDIA GeForce GTX 1650>" prompt line, which
 * happens if the user's current directory happens to be named after a GPU) gets
 * misread as real GPU output.
 */
function stripPromptNoise(text: string): string {
  return text
    .split('\n')
    .filter((line) => {
      const t = line.trim()
      if (!t) return false
      // PowerShell prompt lines: "PS C:\some\path>" (with or without a trailing command).
      // Paths can contain spaces, so this matches up to the first ">" rather than \S*.
      if (/^PS\s.*>/i.test(t)) return false
      // Echoed command line itself (the command we told the user to paste)
      if (t.replace(/\s+/g, ' ') === GPU_COMMAND) return false
      return true
    })
    .join('\n')
}

function detectGpuFromOutput(text: string): GpuAnswer | null {
  const t = stripPromptNoise(text).toLowerCase()
  const hasNvidia = /nvidia|geforce|\brtx\b|\bgtx\b|quadro/.test(t)
  const hasAmd = /\bamd\b|radeon/.test(t)
  const hasIntel = /\bintel\b/.test(t)
  if (hasNvidia) return 'nvidia'
  if (hasAmd) return 'amd'
  if (hasIntel) return 'intel'
  return null
}

export default function InstallerPickerModal({ open, onClose, onPick }: Props) {
  const [mode, setMode] = useState<'command' | 'manual'>('command')
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [gpuAnswer, setGpuAnswer] = useState<GpuAnswer | null>(null)
  const [confirmedNvidia, setConfirmedNvidia] = useState<boolean | null>(null)
  const [copied, setCopied] = useState(false)
  const [pastedOutput, setPastedOutput] = useState('')
  const [detectError, setDetectError] = useState(false)
  const [detectedAnswer, setDetectedAnswer] = useState<GpuAnswer | null>(null)

  const reset = () => {
    setMode('command'); setStep(1); setGpuAnswer(null); setConfirmedNvidia(null)
    setCopied(false); setPastedOutput(''); setDetectError(false); setDetectedAnswer(null)
  }
  const handleClose = () => { onClose(); setTimeout(reset, 300) }

  const recommended: 'vulkan' | 'cuda' | null =
    gpuAnswer === 'nvidia' && confirmedNvidia === true ? 'cuda'
    : gpuAnswer && (gpuAnswer !== 'nvidia' || confirmedNvidia === false) ? 'vulkan'
    : null

  function copyCommand() {
    navigator.clipboard.writeText(GPU_COMMAND).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function detectFromPaste() {
    const found = detectGpuFromOutput(pastedOutput)
    if (!found) { setDetectError(true); setDetectedAnswer(null); return }
    setDetectError(false)
    setDetectedAnswer(found)
  }

  function pickGpu(answer: GpuAnswer) {
    setGpuAnswer(answer)
    if (answer === 'nvidia') { setStep(2); return }
    setStep(3)
  }

  function pickConfirm(isNvidia: boolean) {
    setConfirmedNvidia(isNvidia)
    setStep(3)
  }

  function handleDownload() {
    if (!recommended) return
    onPick(recommended)
    handleClose()
  }

  const totalSteps = gpuAnswer === 'nvidia' ? 3 : 2
  const stepNumber = gpuAnswer === 'nvidia' ? step : (step === 3 ? 2 : 1)

  // Maps a displayed step number back to the actual internal step, since the
  // non-NVIDIA path skips step 2 entirely.
  function goToDisplayedStep(n: number) {
    if (n >= stepNumber) return // only completed (earlier) steps are clickable
    if (gpuAnswer === 'nvidia') { setStep(n as 1 | 2 | 3); return }
    setStep(n === 2 ? 3 : 1)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4" onClick={handleClose}>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="relative w-full max-w-xl rounded-3xl bg-white shadow-[0_32px_80px_rgba(15,23,42,0.35)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient header glow */}
        <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-[420px] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.16)_0%,transparent_70%)] blur-2xl" />

        <div className="relative px-8 pt-8 pb-6">
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center text-center mb-7">
            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-2xl bg-accent/30 blur-lg" />
              <div className="relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-400 p-3.5 shadow-lg shadow-accent/25">
                <Cpu className="w-6 h-6 text-white" strokeWidth={2.25} />
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-accent mb-3">
              <Sparkles className="w-3 h-3" /> Installer Picker
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Let's find the right download</h2>
            <p className="text-[13px] text-slate-400 mt-1">Two quick steps, then a direct download link.</p>
          </div>

          {/* Step indicator: completed steps are clickable to jump back */}
          <div className="flex items-center justify-center gap-3 mb-8">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((n) => {
              const isDone = n < stepNumber
              return (
                <div key={n} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goToDisplayedStep(n)}
                    disabled={!isDone}
                    aria-label={isDone ? `Go back to step ${n}` : `Step ${n}`}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold transition-all duration-300 ${
                      isDone
                        ? 'bg-gradient-to-br from-accent to-orange-400 text-white cursor-pointer shadow-md shadow-accent/25 hover:scale-105'
                        : n === stepNumber
                          ? 'bg-gradient-to-br from-accent to-orange-400 text-white ring-[5px] ring-accent/15 scale-110 cursor-default'
                          : 'bg-slate-100 text-slate-400 cursor-default'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : n}
                  </button>
                  {n < totalSteps && <div className={`h-[3px] w-14 rounded-full transition-colors duration-300 ${isDone ? 'bg-accent' : 'bg-slate-100'}`} />}
                </div>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && mode === 'command' && (
              <motion.div key="step1-command" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>
                <p className="text-[15px] font-bold text-slate-900 mb-1.5">Let's check your graphics card automatically</p>
                <p className="text-[13px] text-slate-500 leading-relaxed mb-5">
                  Open <strong className="text-slate-700 font-semibold">PowerShell</strong> (search "PowerShell" in the Start Menu), paste this command, press Enter, then copy what it prints back here.
                  Laptops often show <strong className="text-slate-700 font-semibold">two or three lines</strong> (e.g. an Intel graphics line alongside an NVIDIA one), that's completely normal, just paste all of it and we'll pick the right one.
                </p>

                <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-4 shadow-inner">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 text-accent/80">
                      <Terminal className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider">PowerShell</span>
                    </div>
                    <button
                      onClick={copyCommand}
                      className={`flex items-center gap-1.5 shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all ${
                        copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {copied ? <><Check className="w-3.5 h-3.5" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
                    </button>
                  </div>
                  <code className="scrollbar-code-orange block text-[12.5px] text-slate-100 font-mono leading-relaxed whitespace-nowrap overflow-x-auto pb-2">{GPU_COMMAND}</code>
                </div>

                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mt-5 mb-1.5">
                  Paste the result here
                </label>
                <textarea
                  value={pastedOutput}
                  onChange={(e) => { setPastedOutput(e.target.value); setDetectError(false); setDetectedAnswer(null) }}
                  rows={3}
                  placeholder={'e.g.\nIntel(R) UHD Graphics\nNVIDIA GeForce GTX 1650'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 transition-all resize-none font-mono"
                />
                {detectError && (
                  <p className="text-[11.5px] text-red-500 mt-2 leading-relaxed">
                    Couldn't recognize a GPU brand in that text. Check you pasted the command's output, or choose manually below.
                  </p>
                )}

                {detectedAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-3 rounded-xl border border-accent/20 bg-gradient-to-br from-accent-50 to-orange-50/40 p-4"
                  >
                    <p className="text-[13.5px] text-slate-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      We detected: <strong className="text-accent">{GPU_OPTIONS.find(o => o.value === detectedAnswer)?.label}</strong>
                    </p>
                    {detectedAnswer === 'nvidia' && /intel|amd|radeon/i.test(stripPromptNoise(pastedOutput)) && (
                      <p className="text-[11.5px] text-slate-500 mt-1.5 leading-relaxed pl-6">
                        Your list also shows integrated graphics, that's normal on laptops. Since NVIDIA is present, we prioritize it for the GPU-accelerated installer.
                      </p>
                    )}
                  </motion.div>
                )}

                {detectedAnswer ? (
                  <button
                    onClick={() => pickGpu(detectedAnswer)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 mt-4 text-sm font-bold bg-gradient-to-r from-accent to-orange-500 text-white shadow-lg shadow-accent/25 hover:brightness-105 active:scale-[0.99] transition-all"
                  >
                    Continue with {GPU_OPTIONS.find(o => o.value === detectedAnswer)?.label}
                  </button>
                ) : (
                  <button
                    onClick={detectFromPaste}
                    disabled={!pastedOutput.trim()}
                    className={`w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 mt-4 text-sm font-bold transition-all ${
                      !pastedOutput.trim()
                        ? 'bg-accent/10 text-accent/40 cursor-not-allowed'
                        : 'bg-gradient-to-r from-accent to-orange-500 text-white shadow-lg shadow-accent/25 hover:brightness-105 active:scale-[0.99]'
                    }`}
                  >
                    Detect my GPU
                  </button>
                )}

                <button
                  onClick={() => setMode('manual')}
                  className="w-full text-center text-[12.5px] font-medium text-slate-400 hover:text-slate-600 mt-3 transition-colors"
                >
                  I'd rather choose manually
                </button>
              </motion.div>
            )}

            {step === 1 && mode === 'manual' && (
              <motion.div key="step1-manual" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>
                <p className="text-[15px] font-bold text-slate-900 mb-1.5">What graphics card does your PC have?</p>
                <p className="text-[13px] text-slate-500 mb-5">This determines which installer will run best on your machine.</p>
                <div className="space-y-2">
                  {GPU_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => pickGpu(opt.value)}
                      className="w-full flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left hover:border-accent/40 hover:bg-accent-50/40 hover:shadow-sm transition-all group"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 border border-slate-100 group-hover:bg-accent/10 group-hover:border-accent/20 transition-colors">
                        <opt.icon className="w-4 h-4 text-slate-400 group-hover:text-accent transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 group-hover:text-accent transition-colors">{opt.label}</p>
                        <p className="text-xs text-slate-400">{opt.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setMode('command')}
                  className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to automatic check
                </button>
              </motion.div>
            )}

            {step === 2 && gpuAnswer === 'nvidia' && (
              <motion.div key="step2" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>
                <p className="text-[15px] font-bold text-slate-900 mb-1.5">Quick check: is that your PC's dedicated card?</p>
                <p className="text-[13px] text-slate-500 leading-relaxed mb-5">
                  Some laptops list an NVIDIA GPU that's actually paired with Intel/AMD integrated graphics and rarely used.
                  Are you confident your machine actively runs on NVIDIA (e.g. it's a gaming laptop or desktop with a GeForce/RTX card)?
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => pickConfirm(true)}
                    className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left hover:border-accent/40 hover:bg-accent-50/40 hover:shadow-sm transition-all group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-accent transition-colors">Yes, I'm sure</p>
                      <p className="text-xs text-slate-400">It's a dedicated NVIDIA GPU</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-slate-200 group-hover:text-accent transition-colors" />
                  </button>
                  <button
                    onClick={() => pickConfirm(false)}
                    className="w-full flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left hover:border-accent/40 hover:bg-accent-50/40 hover:shadow-sm transition-all group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-accent transition-colors">Not sure / probably not</p>
                      <p className="text-xs text-slate-400">Play it safe with the universal installer</p>
                    </div>
                    <HelpCircle className="w-4 h-4 text-slate-200 group-hover:text-accent transition-colors" />
                  </button>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </motion.div>
            )}

            {step === 3 && recommended && (
              <motion.div key="step3" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>
                <div className="relative overflow-hidden flex items-start gap-3.5 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent-50 to-orange-50/50 p-5 mb-5">
                  <div className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-accent/10 blur-2xl" />
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 shadow-md shadow-accent/25">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="relative">
                    <p className="text-[15px] font-bold text-slate-900">
                      We recommend <span className="text-accent">{recommended === 'cuda' ? 'CUDA' : 'Vulkan'}</span>
                    </p>
                    <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                      {recommended === 'cuda'
                        ? 'Your NVIDIA GPU will accelerate transcription and AI processing significantly faster than CPU-only mode.'
                        : 'Works on every GPU (or none at all) and is the safe, reliable default for your setup.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleDownload}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-orange-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 hover:brightness-105 active:scale-[0.99] transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download .exe ({recommended === 'cuda' ? 'CUDA, 940 MB' : 'Vulkan, 154 MB'})
                </button>
                <button
                  onClick={() => (gpuAnswer === 'nvidia' ? setStep(2) : setStep(1))}
                  className="w-full text-center text-[12.5px] font-medium text-slate-400 hover:text-slate-600 mt-3 transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-start gap-2.5">
            <HelpCircle className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
            <p className="text-[11.5px] text-slate-400 leading-relaxed">
              The command only reads your graphics card name. Nothing is sent anywhere. You can also check manually via Task Manager → Performance tab.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
