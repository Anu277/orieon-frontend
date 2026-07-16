import { useState, useRef, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Send, X, CheckCircle, AlertTriangle, Loader2, ImageIcon, ChevronDown,
  MessageSquareText, Languages, PlayCircle, Flame, Mic, Captions, Wrench, Gauge, HelpCircle,
  type LucideIcon,
} from 'lucide-react'

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

const CATEGORIES: { value: string; label: string; icon: LucideIcon }[] = [
  { value: 'bug',         label: 'Transcription not working', icon: MessageSquareText },
  { value: 'bug',         label: 'Translation issue', icon: Languages },
  { value: 'bug',         label: 'Video playback problem', icon: PlayCircle },
  { value: 'crash',       label: 'App crash / freeze', icon: Flame },
  { value: 'bug',         label: 'Audio not detected', icon: Mic },
  { value: 'bug',         label: 'Subtitles display issue', icon: Captions },
  { value: 'other',       label: 'Setup / installation problem', icon: Wrench },
  { value: 'performance', label: 'Performance / slow', icon: Gauge },
  { value: 'other',       label: 'Other', icon: HelpCircle },
]

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif']

export default function ReportPage() {
  const [email, setEmail]               = useState('')
  const [categoryIndex, setCategoryIndex] = useState(-1)
  const [description, setDescription]  = useState('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageBase64, setImageBase64]   = useState<string | null>(null)
  const [imageError, setImageError]     = useState('')
  const [status, setStatus]             = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropdownRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const isValid = email.trim() !== '' && categoryIndex >= 0 && description.trim().length >= 10

  const handleImageSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setImageError('')
    const file = e.target.files?.[0]
    if (!file) return
    if (!ALLOWED_TYPES.includes(file.type)) { setImageError('Only JPG, PNG, and GIF images are allowed.'); return }
    if (file.size > MAX_IMAGE_SIZE) { setImageError('Image must be under 5MB.'); return }
    setImagePreview(URL.createObjectURL(file))
    const reader = new FileReader()
    reader.onload = () => setImageBase64(reader.result as string)
    reader.onerror = () => { setImageError('Failed to read image file.'); setImagePreview(null) }
    reader.readAsDataURL(file)
  }, [])

  const removeImage = useCallback(() => {
    setImagePreview(null); setImageBase64(null); setImageError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid || status === 'submitting') return
    setStatus('submitting'); setErrorMessage('')
    const cat = CATEGORIES[categoryIndex]
    try {
      const resp = await fetch(`${API_BASE}/api/issues/web`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          category: cat.value,
          description: description.trim(),
          context: `User Agent: ${navigator.userAgent} | ${cat.label}`,
          image: imageBase64 || '',
        }),
      })
      if (resp.ok) {
        setStatus('success')
        setTimeout(() => { setEmail(''); setCategoryIndex(-1); setDescription(''); removeImage(); setStatus('idle') }, 4000)
      } else {
        const text = await resp.text().catch(() => '')
        if (resp.status === 429) setErrorMessage('Too many reports today. Try again tomorrow.')
        else if (resp.status === 403) setErrorMessage('Unable to submit right now. Email hello@orieon.in instead.')
        else setErrorMessage(text || `Server error (${resp.status}). Try again later.`)
        setStatus('error')
      }
    } catch {
      setErrorMessage('Could not reach the server. Check your internet connection.')
      setStatus('error')
    }
  }

  const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-colors'

  return (
    <div className="relative py-16 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.10)_0%,transparent_70%)] blur-3xl"
      />
      <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">

        <motion.div className="mb-10 text-center" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="section-badge mb-4 inline-flex">Report</span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Report an <span className="text-accent">Issue</span></h1>
          <p className="mt-3 text-[14px] text-slate-500">Found a bug or having trouble? Let us know and we will look into it.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}>
          {status === 'success' ? (
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="relative flex flex-col items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 py-16 text-center overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[220px] h-[140px] rounded-full bg-emerald-400/20 blur-3xl" />
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
                className="relative"
              >
                <CheckCircle className="h-10 w-10 text-emerald-500" />
              </motion.div>
              <p className="relative font-semibold text-emerald-800">Report Submitted</p>
              <p className="relative text-sm text-emerald-600">Thanks for letting us know. We will investigate and follow up if needed.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Email <span className="text-accent">*</span></label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className={inputCls} placeholder="your@email.com" />
              </div>

              {/* Category dropdown */}
              <div ref={dropdownRef} className="relative">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Category <span className="text-accent">*</span></label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(o => !o)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-[13px] transition-colors ${
                    dropdownOpen ? 'border-accent/50 bg-accent/[0.03] ring-2 ring-accent/10' : 'border-slate-200 bg-white hover:border-slate-300'
                  } ${categoryIndex < 0 ? 'text-slate-400' : 'text-slate-900'}`}
                >
                  <span className="flex items-center gap-2">
                    {categoryIndex >= 0 && (() => { const Icon = CATEGORIES[categoryIndex].icon; return <Icon className="w-3.5 h-3.5 text-accent" /> })()}
                    {categoryIndex < 0 ? 'Select a category' : CATEGORIES[categoryIndex].label}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute z-50 w-full mt-1.5 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-lg p-1"
                    >
                      {CATEGORIES.map((cat, i) => (
                        <button
                          key={i} type="button"
                          onClick={() => { setCategoryIndex(i); setDropdownOpen(false) }}
                          className={`w-full flex items-center gap-2.5 text-left px-3 py-2.5 rounded-lg text-[13px] transition-colors ${
                            categoryIndex === i ? 'bg-accent/10 text-accent' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          <cat.icon className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          {cat.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Description */}
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Description <span className="text-accent">*</span></label>
                <textarea required minLength={10} rows={5} value={description}
                  onChange={e => setDescription(e.target.value)}
                  className={`${inputCls} resize-none`}
                  placeholder="Describe the issue in detail (min 10 characters)..." />
                {description.length > 0 && description.length < 10 && (
                  <p className="text-[11px] text-accent/70 mt-1.5">{10 - description.length} more character{10 - description.length !== 1 ? 's' : ''} needed</p>
                )}
              </div>

              {/* Screenshot */}
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">Screenshot <span className="normal-case font-normal text-slate-400">(optional)</span></label>
                {imagePreview ? (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200">
                    <img src={imagePreview} alt="Preview" className="w-full max-h-[240px] object-contain" />
                    <button type="button" onClick={removeImage}
                      className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-white/90 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button type="button" onClick={() => fileInputRef.current?.click()}
                    className="w-full flex flex-col items-center justify-center gap-2 py-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 hover:border-accent/30 hover:bg-accent/[0.02] transition-colors cursor-pointer group">
                    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center group-hover:border-accent/20 transition-colors">
                      <ImageIcon className="w-4 h-4 text-slate-400 group-hover:text-accent/60 transition-colors" />
                    </div>
                    <p className="text-[12px] text-slate-400 group-hover:text-slate-600 transition-colors">Click to upload a screenshot</p>
                    <p className="text-[11px] text-slate-300">JPG, PNG, or GIF up to 5MB</p>
                  </button>
                )}
                <input ref={fileInputRef} type="file" accept=".jpg,.jpeg,.png,.gif" onChange={handleImageSelect} className="hidden" />
                {imageError && <p className="text-[11px] text-red-500 mt-1.5 flex items-center gap-1"><AlertTriangle className="w-3 h-3" />{imageError}</p>}
              </div>

              {/* Error */}
              {status === 'error' && errorMessage && (
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50 border border-red-200">
                  <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[12px] text-red-600 leading-relaxed">{errorMessage}</p>
                </div>
              )}

              {/* Submit */}
              <button type="submit" disabled={!isValid || status === 'submitting'}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-[13px] transition-colors ${
                  status === 'submitting'
                    ? 'bg-slate-100 text-slate-400 cursor-wait'
                    : !isValid
                      ? 'bg-accent/10 text-accent/40 cursor-not-allowed'
                      : 'bg-accent text-white shadow-sm hover:bg-orange-600 hover:shadow-md active:scale-[0.98]'
                }`}>
                {status === 'submitting' ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Submitting...</> : <><Send className="w-3.5 h-3.5" />Submit Report</>}
              </button>

            </form>
          )}

          <p className="mt-6 text-center text-[13px] text-slate-400">
            Or email us at{' '}
            <a href="mailto:hello@orieon.in" className="text-accent hover:underline">hello@orieon.in</a>
          </p>
        </motion.div>

      </div>
    </div>
  )
}
