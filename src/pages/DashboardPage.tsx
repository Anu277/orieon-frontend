import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Monitor, FileText, User, LogOut,
  Loader2, AlertTriangle, Eye, EyeOff, ChevronRight,
  Crown, Star, Send, X, Clock, CheckCircle, XCircle,
  Mail, Calendar, Lock, ArrowRight, CreditCard, Bell,
  Info, Download as DownloadIcon, Gift, ChevronDown, Zap,
  Image as ImageIcon, Bug, MessageSquareText, Sparkles, ShieldCheck, Menu, Trash2, Shuffle,
  Languages, Subtitles, MessageSquare,
  PlayCircle, Flame, Mic, Captions, Wrench, Gauge, HelpCircle,
} from 'lucide-react'

const API = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'
const TOKEN_KEY = 'orieon_web_token'

async function apiFetch(path: string, opts: RequestInit = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const res = await fetch(`${API}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers || {}),
    },
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Error ${res.status}`)
  }
  return res.json()
}

interface Me { name: string; email: string; avatar_url: string | null; member_since: string; devices_used: number; devices_limit: number }
interface Subscription { tier: string; is_active: boolean; plan_label: string; expires_at: string | null; issued_at: string | null; payments: Payment[] }
interface Payment { id: string; plan: string; amount: number; currency: string; status: string; created_at: string; invoice_number: string; payment_provider: string; payment_method: string; card_brand: string; card_last4: string }
interface Device { id: string; device_name: string; hardware_id: string; hardware_id_short: string; cpu_model: string; registered_at: string; last_seen: string; is_blocked: boolean }
interface RemovalRequest { id: string; device_id: string; device_name: string; reason: string; status: 'pending' | 'approved' | 'rejected'; admin_note: string; created_at: string; resolved_at: string | null }

// ── Helpers ────────────────────────────────────────────────────────────────────

function initials(name: string) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U'
}

function fmtDate(d: string | null | undefined, opts?: Intl.DateTimeFormatOptions) {
  if (!d) return '---'
  return new Date(d).toLocaleDateString('en-GB', opts || { day: 'numeric', month: 'short', year: 'numeric' })
}

const AVATAR_GROUP_LABELS: Record<string, string> = {
  vibrent: 'Vibrant', '3d': '3D', bluey: 'Bluey', memo: 'Memo',
  notion: 'Notion', teams: 'Teams', toon: 'Toon', upstream: 'Upstream',
}

function AvatarPicker({ currentUrl, onSelect, onClose }: { currentUrl: string | null; onSelect: (url: string) => void; onClose: () => void }) {
  const [groups, setGroups] = useState<Record<string, string[]> | null>(null)
  const [activeGroup, setActiveGroup] = useState<string>('vibrent')
  const [saving, setSaving] = useState(false)
  const [picked, setPicked] = useState<string | null>(currentUrl)

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch(`${API}/api/avatars`)
        const data = await res.json()
        setGroups(data.groups || {})
        const firstGroup = Object.keys(data.groups || {})[0]
        if (firstGroup) setActiveGroup(firstGroup)
      } catch {}
    })()
  }, [])

  const randomize = () => {
    if (!groups) return
    const allUrls = Object.values(groups).flat()
    if (!allUrls.length) return
    const url = allUrls[Math.floor(Math.random() * allUrls.length)]
    setPicked(url)
    const g = Object.entries(groups).find(([, urls]) => urls.includes(url))?.[0]
    if (g) setActiveGroup(g)
  }

  const confirm = async () => {
    if (!picked || saving) return
    setSaving(true)
    try {
      await apiFetch('/api/auth/update-avatar', { method: 'POST', body: JSON.stringify({ avatar_url: picked }) })
      onSelect(picked)
      onClose()
    } catch {} finally { setSaving(false) }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex justify-center p-4" style={{ background: 'rgba(15,23,42,0.55)', paddingTop: '20vh' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 8 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col self-start" style={{ background: '#fff', maxHeight: '70vh' }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div>
            <p className="text-[15px] font-bold text-zinc-900">Choose your avatar</p>
            <p className="text-[12px] text-zinc-400 mt-0.5">Pick one from the set below, or hit random</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600" style={{ background: '#f1f5f9' }}>
            <X className="h-4 w-4" />
          </button>
        </div>

        {!groups ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin" style={{ color: 'rgba(255,77,0,0.6)' }} />
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1.5 px-5 py-3 overflow-x-auto shrink-0" style={{ borderBottom: '1px solid #e2e8f0' }}>
              {Object.keys(groups).map(g => (
                <button key={g} onClick={() => setActiveGroup(g)}
                  className="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors"
                  style={{
                    background: activeGroup === g ? '#FF4D00' : '#f8fafc',
                    color: activeGroup === g ? '#fff' : '#71717a',
                    border: `1px solid ${activeGroup === g ? '#FF4D00' : '#e2e8f0'}`,
                  }}>
                  {AVATAR_GROUP_LABELS[g] || g}
                </button>
              ))}
            </div>

            <div className="px-5 py-4 overflow-y-auto scrollbar-orange-thin flex-1">
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-2.5">
                {(groups[activeGroup] || []).map(url => {
                  const isPicked = picked === url
                  return (
                    <button key={url} onClick={() => setPicked(url)}
                      className="relative rounded-xl overflow-hidden aspect-square transition-transform hover:scale-105"
                      style={{ border: `2px solid ${isPicked ? '#FF4D00' : 'transparent'}`, boxShadow: isPicked ? '0 0 0 2px rgba(255,77,0,0.2)' : 'none' }}>
                      <img src={url} alt="" className="w-full h-full object-cover" loading="lazy" />
                      {isPicked && (
                        <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.25)' }}>
                          <CheckCircle className="h-5 w-5 text-white" fill="#FF4D00" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-5 py-4 shrink-0" style={{ borderTop: '1px solid #e2e8f0' }}>
              <button onClick={randomize}
                className="flex items-center gap-1.5 text-[12px] font-semibold px-3.5 py-2 rounded-xl transition-colors"
                style={{ color: '#7C3AED', border: '1px solid rgba(124,58,237,0.25)', background: 'rgba(124,58,237,0.06)' }}>
                <Shuffle className="h-3.5 w-3.5" /> Random
              </button>
              <div className="flex items-center gap-2.5">
                {picked && (
                  <div className="w-9 h-9 rounded-full overflow-hidden shrink-0" style={{ border: '1px solid #e2e8f0' }}>
                    <img src={picked} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <button onClick={confirm} disabled={!picked || saving}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold text-white transition-all disabled:opacity-40"
                  style={{ background: '#FF4D00' }}>
                  {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle className="h-3.5 w-3.5" />}
                  Save avatar
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

function fmtDateTime(d: string | null | undefined) {
  if (!d) return '---'
  return new Date(d).toLocaleString('en-GB', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function monthsAgo(d: string) {
  const months = Math.floor((Date.now() - new Date(d).getTime()) / (1000 * 60 * 60 * 24 * 30))
  return months < 1 ? 'This month' : `${months} month${months !== 1 ? 's' : ''} ago`
}

// ── Status badge ───────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  if (status === 'pending')
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: 'rgba(234,179,8,0.12)', color: '#eab308' }}><Clock className="h-2.5 w-2.5" />Pending</span>
  if (status === 'approved')
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e' }}><CheckCircle className="h-2.5 w-2.5" />Approved</span>
  if (status === 'rejected')
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444' }}><XCircle className="h-2.5 w-2.5" />Rejected</span>
  if (status === 'paid' || status === 'captured')
    return <span className="text-[11px] font-semibold" style={{ color: '#22c55e' }}>Paid</span>
  return <span className="text-[11px] text-zinc-400">{status}</span>
}

// ── Donut chart ────────────────────────────────────────────────────────────────

function DonutChart({ used, total }: { used: number; total: number }) {
  const pct = total > 0 ? Math.round((used / total) * 100) : 0
  const r = 28, circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <div className="relative w-[72px] h-[72px] flex items-center justify-center shrink-0">
      <svg width="72" height="72" className="-rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#e2e8f0" strokeWidth="5" />
        <circle cx="36" cy="36" r={r} fill="none" stroke="#FF4D00" strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <span className="absolute text-[12px] font-bold text-zinc-600">{pct}%</span>
    </div>
  )
}

// ── Removal modal ──────────────────────────────────────────────────────────────

function RemovalModal({ device, onClose, onDone }: { device: Device; onClose: () => void; onDone: () => void }) {
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const submit = async () => {
    setLoading(true); setError('')
    try {
      await apiFetch('/api/auth/device-removal-request', { method: 'POST', body: JSON.stringify({ device_id: device.id, reason }) })
      onDone()
    } catch (e: any) {
      setError(e?.message?.includes('409') ? 'A pending request already exists for this device.' : 'Failed to submit. Try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}>
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
        className="w-full max-w-[440px] rounded-2xl overflow-hidden"
        style={{ background: '#0F1419', border: '1px solid #e2e8f0', boxShadow: '0 32px 100px rgba(0,0,0,0.7)' }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-[14px] font-semibold text-zinc-800">Request Device Removal</p>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-500 transition-colors"><X className="h-4 w-4" /></button>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div className="rounded-xl p-3.5 space-y-2 text-[12px]" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div className="flex justify-between"><span className="text-zinc-400">Device</span><span className="text-zinc-500">{device.device_name || 'Unknown'}</span></div>
            <div className="flex justify-between"><span className="text-zinc-400">Hardware ID</span><code className="text-zinc-400 font-mono text-[11px]">{device.hardware_id_short}</code></div>
          </div>
          <div className="rounded-xl px-3.5 py-3 text-[12px] leading-relaxed" style={{ background: 'rgba(234,179,8,0.04)', border: '1px solid rgba(234,179,8,0.12)', color: 'rgba(234,179,8,0.75)' }}>
            Our team reviews all requests within 24 hours. You cannot remove devices directly for account security.
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">Reason <span style={{ color: '#FF4D00' }}>*</span></label>
            <textarea value={reason} onChange={e => setReason(e.target.value)} rows={3}
              placeholder="e.g. I no longer use this device / Switching to a new machine..."
              className="w-full px-3.5 py-2.5 rounded-xl text-[12px] text-zinc-600 placeholder:text-zinc-400 outline-none resize-none"
              style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }} />
            {reason.length > 0 && reason.length < 10 && (
              <p className="text-[11px] mt-1" style={{ color: 'rgba(255,77,0,0.6)' }}>{10 - reason.length} more characters needed</p>
            )}
          </div>
          {error && <p className="text-[11px] text-red-400/80">{error}</p>}
        </div>
        <div className="px-5 py-4 flex gap-2.5" style={{ borderTop: '1px solid #e2e8f0' }}>
          <button onClick={submit} disabled={reason.trim().length < 10 || loading}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[13px] font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.3)', color: '#FF4D00' }}>
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
          <button onClick={onClose} className="px-4 rounded-xl text-[12px] text-zinc-400 hover:text-zinc-500 transition-colors"
            style={{ border: '1px solid #e2e8f0' }}>Cancel</button>
        </div>
      </motion.div>
    </div>
  )
}

// ── Login ──────────────────────────────────────────────────────────────────────

const SIGNUP_NOTICE_DISMISSED_KEY = 'orieon_signup_notice_dismissed'

function LoginScreen({ onLogin }: { onLogin: (token: string, name: string) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSignupNotice, setShowSignupNotice] = useState(
    () => localStorage.getItem(SIGNUP_NOTICE_DISMISSED_KEY) !== '1'
  )
  const [dontRemind, setDontRemind] = useState(false)

  // Forgot password flow: pre-login, no session yet, so it collects its own email
  const [view, setView] = useState<'login' | 'forgot'>('login')
  const [forgotStep, setForgotStep] = useState<'email' | 'code' | 'password' | 'done'>('email')
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotCode, setForgotCode] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [forgotLoading, setForgotLoading] = useState(false)
  const [forgotError, setForgotError] = useState('')

  const openForgot = () => { setView('forgot'); setForgotStep('email'); setForgotEmail(email); setForgotError('') }
  const backToLogin = () => { setView('login'); setError(''); setForgotError('') }

  const sendResetCode = async () => {
    if (!forgotEmail.trim()) return
    setForgotLoading(true); setForgotError('')
    try {
      const res = await fetch(`${API}/api/auth/forgot-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail.trim() }),
      })
      if (!res.ok) throw new Error()
      setForgotStep('code')
    } catch { setForgotError('Failed to send code. Check the email and try again.') }
    finally { setForgotLoading(false) }
  }

  const verifyResetCode = async () => {
    if (!forgotCode.trim()) return
    setForgotLoading(true); setForgotError('')
    try {
      const res = await fetch(`${API}/api/auth/verify-reset-code`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail.trim(), code: forgotCode.trim() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Invalid code')
      setResetToken(data.token)
      setForgotStep('password')
    } catch (e: any) { setForgotError(e.message || 'Invalid code') }
    finally { setForgotLoading(false) }
  }

  const submitNewPassword = async () => {
    if (newPassword !== confirmPassword) { setForgotError('Passwords do not match'); return }
    if (newPassword.length < 8) { setForgotError('Password must be at least 8 characters'); return }
    setForgotLoading(true); setForgotError('')
    try {
      const res = await fetch(`${API}/api/auth/reset-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, new_password: newPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Failed to update password')
      setForgotStep('done')
    } catch (e: any) { setForgotError(e.message || 'Failed to update password') }
    finally { setForgotLoading(false) }
  }

  const dismissSignupNotice = () => {
    if (dontRemind) localStorage.setItem(SIGNUP_NOTICE_DISMISSED_KEY, '1')
    setShowSignupNotice(false)
  }

  const highlights = [
    { Icon: Subtitles, title: 'Transcribe', sub: 'Accurate transcripts with speaker detection.' },
    { Icon: Languages, title: 'Translate', sub: 'Instantly translate subtitles into 100+ languages.' },
    { Icon: MessageSquare, title: 'Orin AI Search', sub: 'Finds moments and answers with exact timestamps.' },
    { Icon: FileText, title: 'Summarize', sub: 'Concise summaries with highlights and navigable timestamps.' },
  ]

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const data = await apiFetch('/api/auth/web-login', { method: 'POST', body: JSON.stringify({ email, password }) })
      localStorage.setItem(TOKEN_KEY, data.token)
      onLogin(data.token, data.name)
    } catch (err: any) {
      const msg = err?.message || ''
      if (msg.includes('401') || msg.toLowerCase().includes('invalid')) setError('Invalid email or password.')
      else if (msg.includes('verified')) setError('Email not verified. Check your inbox.')
      else if (msg.includes('403')) setError('Account is blocked. Contact support.')
      else setError('Could not connect to server.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center relative overflow-hidden gap-8 md:gap-16 px-4 py-16 md:py-0" style={{ background: '#ffffff' }}>

      {/* Signup notice popup */}
      <AnimatePresence>
        {showSignupNotice && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            onClick={dismissSignupNotice}
          >
            <motion.div
              className="relative w-full max-w-[420px] rounded-[20px] sm:rounded-[24px] p-5 sm:p-6"
              style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}
              initial={{ opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }} transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
            >
              <button onClick={dismissSignupNotice} className="absolute top-4 right-4 transition-colors" style={{ color: '#cbd5e1' }}>
                <X className="h-4 w-4" />
              </button>

              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'linear-gradient(180deg, rgba(255,106,32,0.20), rgba(255,77,0,0.08))', border: '1px solid rgba(255,122,26,0.24)' }}>
                <Info className="h-5 w-5 text-[#FF6A20]" />
              </div>

              <h2 className="text-[16px] sm:text-[18px] font-bold mb-2 pr-6" style={{ color: '#0f172a' }}>Already have an account? Sign in below.</h2>
              <p className="text-[12px] sm:text-[13px] leading-6 mb-5" style={{ color: '#64748b' }}>
                New accounts can only be created from inside the <strong style={{ color: '#1e293b' }}>Orieon desktop app</strong>, not on this website. If you already have an account, just use the same email and password here to sign in.
              </p>

              <button
                onClick={dismissSignupNotice}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-[14px] text-white transition-all mb-4"
                style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)' }}
              >
                Got it
              </button>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={dontRemind}
                  onChange={e => setDontRemind(e.target.checked)}
                  className="h-4 w-4 rounded"
                  style={{ accentColor: '#FF6A20' }}
                />
                <span className="text-[12px]" style={{ color: '#94a3b8' }}>Don't remind me again</span>
              </label>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen background image */}
      <img src="/dashboard-bg.jpg" alt="" aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }} />
      {/* Subtle light overlay so bg image doesn't overpower */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 62% 52%, rgba(255,100,20,0.07), transparent 28%),
            linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.80) 42%, rgba(255,255,255,0.60) 100%)
          `,
          zIndex: 1,
        }}
      />

      {/* ── Logo — above both panels, centered, no border ── */}
      <div className="absolute top-6 inset-x-0 z-50 flex items-center justify-center gap-2.5">
        <img src="/orieon-logo-black-200.png" alt="Orieon" className="h-9 w-auto"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
        <span className="font-bold text-[26px] tracking-tight" style={{ color: '#0f172a' }}>Orieon</span>
      </div>

      {/* ── Left panel ── */}
      <div className="hidden md:flex w-full md:w-[480px] shrink-0 flex-col relative" style={{ zIndex: 2 }}>
        <div className="relative z-10 flex flex-col justify-center" style={{ paddingBottom: '24px' }}>
          <p className="text-[42px] font-bold leading-[1.04]" style={{ color: '#0f172a' }}>AI Video Player</p>
          <p className="text-[42px] font-bold leading-[1.04] mb-5" style={{ color: '#FF5A1F' }}>Understand Everything.</p>
          <p className="text-[15px] leading-7 mb-7" style={{ color: '#64748b', maxWidth: '420px' }}>
            Play videos with superpowers. Transcribe, translate, search, and summarize any video using intelligent subtitles.
          </p>
          <div className="grid gap-4 max-w-[500px]">
            {highlights.map(({ Icon, title, sub }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl px-4 py-4"
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'linear-gradient(180deg, rgba(255,106,32,0.20), rgba(255,77,0,0.08))', border: '1px solid rgba(255,122,26,0.24)' }}>
                  <Icon className="h-4 w-4 text-[#FF6A20]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold" style={{ color: '#1e293b' }}>{title}</p>
                  <p className="text-[12px] mt-1 leading-5" style={{ color: '#94a3b8' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Right panel — form ── */}
      <div className="relative z-10 flex items-center justify-center" style={{ zIndex: 2 }}>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
          className="w-full max-w-[440px] relative z-10">

          {/* Card */}
          <div className="rounded-[30px] p-6 md:p-8 overflow-hidden"
            style={{ background: '#ffffff', border: '1px solid #e2e8f0', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' }}>

            <div
              className="mb-6 rounded-2xl px-4 py-3 flex items-center justify-between"
              style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: '#FF7A1A' }}>Dashboard Sign In</p>
                <p className="text-[12px] mt-1" style={{ color: '#94a3b8' }}>
                  {view === 'forgot' ? "We'll send a code to verify it's you." : 'Use the same credentials as your desktop app.'}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium" style={{ color: '#64748b' }}>
                <CheckCircle className="h-3.5 w-3.5 text-[#FF7A1A]" />
                Secure
              </div>
            </div>

            {/* Centered heading */}
            <div className="text-center mb-7">
              <h1 className="text-[28px] font-bold mb-2" style={{ color: '#0f172a' }}>
                {view === 'forgot' ? 'Reset password' : 'Welcome back'}
              </h1>
              <p className="text-[14px]" style={{ color: '#94a3b8' }}>
                {view === 'forgot' ? "We'll send a code to verify it's you." : 'Sign in to manage your Orieon devices, billing, and account.'}
              </p>
            </div>

          {view === 'forgot' ? (
            <div className="space-y-4">
              {forgotStep === 'email' && (
                <>
                  <div>
                    <label className="block text-[13px] font-medium mb-1.5" style={{ color: '#64748b' }}>Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#cbd5e1' }} />
                      <input type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} required autoFocus
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-3.5 rounded-2xl text-[14px] outline-none transition-all"
                        style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                        onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)' }}
                        onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
                        onKeyDown={e => e.key === 'Enter' && sendResetCode()} />
                    </div>
                  </div>
                  {forgotError && (
                    <div className="flex items-center gap-2.5 p-3.5 rounded-xl text-[13px]"
                      style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', color: '#dc2626' }}>
                      <AlertTriangle className="h-4 w-4 shrink-0" />{forgotError}
                    </div>
                  )}
                  <button type="button" onClick={sendResetCode} disabled={forgotLoading || !forgotEmail.trim()}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)' }}>
                    {forgotLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {forgotLoading ? 'Sending...' : 'Send reset code'}
                  </button>
                </>
              )}

              {forgotStep === 'code' && (
                <>
                  <p className="text-[12px] text-center" style={{ color: '#64748b' }}>
                    Enter the 6-digit code sent to<br />
                    <span className="font-medium" style={{ color: '#1e293b' }}>{forgotEmail}</span>
                  </p>
                  <input
                    className="w-full text-center py-3.5 rounded-2xl text-[16px] tracking-[0.3em] outline-none transition-all"
                    style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                    placeholder="000000" maxLength={6} inputMode="numeric" autoFocus
                    value={forgotCode} onChange={e => setForgotCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    onKeyDown={e => e.key === 'Enter' && verifyResetCode()} />
                  {forgotError && (
                    <div className="flex items-center gap-2.5 p-3.5 rounded-xl text-[13px]"
                      style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', color: '#dc2626' }}>
                      <AlertTriangle className="h-4 w-4 shrink-0" />{forgotError}
                    </div>
                  )}
                  <button type="button" onClick={verifyResetCode} disabled={forgotLoading || forgotCode.length < 6}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)' }}>
                    {forgotLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {forgotLoading ? 'Verifying...' : 'Verify code'}
                  </button>
                </>
              )}

              {forgotStep === 'password' && (
                <>
                  <div>
                    <label className="block text-[13px] font-medium mb-1.5" style={{ color: '#64748b' }}>New password</label>
                    <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required autoFocus
                      placeholder="Min. 8 characters"
                      className="w-full px-4 py-3.5 rounded-2xl text-[14px] outline-none transition-all"
                      style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)' }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0' }} />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium mb-1.5" style={{ color: '#64748b' }}>Confirm password</label>
                    <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required
                      placeholder="Re-enter password"
                      className="w-full px-4 py-3.5 rounded-2xl text-[14px] outline-none transition-all"
                      style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                      onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)' }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
                      onKeyDown={e => e.key === 'Enter' && submitNewPassword()} />
                  </div>
                  {forgotError && (
                    <div className="flex items-center gap-2.5 p-3.5 rounded-xl text-[13px]"
                      style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', color: '#dc2626' }}>
                      <AlertTriangle className="h-4 w-4 shrink-0" />{forgotError}
                    </div>
                  )}
                  <button type="button" onClick={submitNewPassword} disabled={forgotLoading || !newPassword || !confirmPassword}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)' }}>
                    {forgotLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {forgotLoading ? 'Saving...' : 'Set new password'}
                  </button>
                </>
              )}

              {forgotStep === 'done' && (
                <div className="text-center py-2">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)' }}>
                    <CheckCircle className="h-6 w-6" style={{ color: '#22c55e' }} />
                  </div>
                  <p className="text-[15px] font-bold mb-1.5" style={{ color: '#0f172a' }}>Password updated</p>
                  <p className="text-[13px] mb-6" style={{ color: '#94a3b8' }}>You can now sign in with your new password.</p>
                  <button type="button" onClick={backToLogin}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-white transition-all"
                    style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)' }}>
                    Back to sign in
                  </button>
                </div>
              )}

              {forgotStep !== 'done' && (
                <button type="button" onClick={backToLogin}
                  className="w-full py-2 text-[12px] transition-colors" style={{ color: '#94a3b8' }}>
                  ← Back to sign in
                </button>
              )}
            </div>
          ) : (
          <form onSubmit={submit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[13px] font-medium mb-1.5" style={{ color: '#64748b' }}>Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#cbd5e1' }} />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3.5 rounded-2xl text-[14px] outline-none transition-all"
                    style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)' }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0' }} />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[13px] font-medium mb-1.5" style={{ color: '#64748b' }}>Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: '#cbd5e1' }} />
                  <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-3.5 rounded-2xl text-[14px] outline-none transition-all"
                    style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#1e293b' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)' }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0' }} />
                  <button type="button" onClick={() => setShowPw(s => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: '#cbd5e1' }}>
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex justify-end mt-2">
                  <button type="button" onClick={openForgot} className="text-[12px] font-medium transition-colors" style={{ color: '#FF6A20' }}>Forgot password?</button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl text-[13px]"
                  style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', color: '#dc2626' }}>
                  <AlertTriangle className="h-4 w-4 shrink-0" />{error}
                </div>
              )}

              {/* Sign in button — orange to pink gradient like ref */}
              <button type="submit" disabled={loading || !email || !password}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(90deg, #FF5A1F 0%, #FF2D78 100%)', boxShadow: loading || !email || !password ? 'none' : '0 14px 36px rgba(255,77,0,0.28)' }}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {loading ? 'Signing in...' : 'Sign in'}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>

              {/* No sign up note */}
              <div className="rounded-2xl px-4 py-3 text-center" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <p className="text-[12px] mb-1" style={{ color: '#64748b' }}>
                  Same credentials as the Orieon desktop app
                </p>
                <p className="text-[11px]" style={{ color: '#94a3b8' }}>
                  New accounts are created through the{' '}
                  <a href="/downloads" className="font-semibold transition-colors" style={{ color: '#FF6A20' }}>
                    desktop app
                  </a>
                  , and your account settings stay synced across devices.
                </p>
              </div>
            </form>
          )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

type Tab = 'overview' | 'devices' | 'billing' | 'profile' | 'updates' | 'feedback'

const NAV: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'devices', label: 'Devices', icon: Monitor },
  { key: 'billing', label: 'Billing', icon: FileText },
  { key: 'updates', label: 'Updates & Alerts', icon: Bell },
  { key: 'feedback', label: 'Feedback', icon: Star },
  { key: 'profile', label: 'Profile', icon: User },
]

function Sidebar({ tab, setTab, name, avatarUrl, tier, onLogout, unreadNotifs, open, onClose }: { tab: Tab; setTab: (t: Tab) => void; name: string; avatarUrl?: string | null; tier: string; onLogout: () => void; unreadNotifs?: number; open: boolean; onClose: () => void }) {
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 lg:hidden" style={{ background: 'rgba(15,23,42,0.4)' }} />
        )}
      </AnimatePresence>
      <aside className={`w-[240px] shrink-0 flex flex-col h-screen fixed lg:sticky top-0 left-0 z-50 transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: '#ffffff', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderRight: '1px solid #e2e8f0' }}>
        <button onClick={onClose} className="lg:hidden absolute top-5 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600" style={{ background: '#f1f5f9' }}>
          <X className="h-4 w-4" />
        </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 pt-6 pb-5 shrink-0">
        <img src="/orieon-logo-black-200.png" alt="Orieon" className="h-8 w-auto" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
        <span className="font-bold text-[17px] tracking-tight text-zinc-800">Orieon</span>
      </div>

      {/* User card */}
      <div className="mx-3 mb-4 rounded-2xl p-3.5 shrink-0"
        style={{ background: 'rgba(255,77,0,0.06)', border: '1px solid rgba(255,77,0,0.12)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-[14px] overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(255,77,0,0.3), rgba(255,120,40,0.15))', color: '#FF6A20', border: '1px solid rgba(255,77,0,0.25)' }}>
            {avatarUrl ? <img src={avatarUrl} alt="" className="w-full h-full object-cover" /> : initials(name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-zinc-800 truncate">{name || '---'}</p>
            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
              style={{
                background: tier === 'PRO' ? 'rgba(255,77,0,0.2)' : tier === 'TRIAL' ? 'rgba(245,158,11,0.16)' : '#e2e8f0',
                color: tier === 'PRO' ? '#FF6A20' : tier === 'TRIAL' ? '#D97706' : '#94a3b8',
                border: tier === 'PRO' ? '1px solid rgba(255,77,0,0.25)' : tier === 'TRIAL' ? '1px solid rgba(245,158,11,0.3)' : '1px solid #e2e8f0',
              }}>{tier}</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Menu</p>
        {NAV.map(({ key, label, icon: Icon }) => {
          const active = tab === key
          return (
            <button key={key} onClick={() => setTab(key)}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left relative group"
              style={{
                color: active ? '#FF6A20' : '#64748b',
                background: active ? 'rgba(255,77,0,0.08)' : 'transparent',
                border: active ? '1px solid rgba(255,77,0,0.15)' : '1px solid transparent',
              }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all"
                style={{ background: active ? 'rgba(255,77,0,0.12)' : 'rgba(255,140,0,0.12)' }}>
                <Icon className="h-3.5 w-3.5" style={{ color: active ? '#FF6A20' : '#FF8C00' }} />
              </div>
              <span className="flex-1">{label}</span>
              {key === 'updates' && (unreadNotifs ?? 0) > 0 && !active && (
                <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold" style={{ background: '#FF4D00', color: 'white' }}>{unreadNotifs}</span>
              )}
              {active && <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF4D00', boxShadow: '0 0 6px rgba(255,77,0,0.7)' }} />}
            </button>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 space-y-1 shrink-0">
        <div className="h-px mx-2 mb-3" style={{ background: '#f8fafc' }} />
        <a href="/" target="_blank"
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-zinc-600 hover:text-zinc-800 transition-colors">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(255,140,0,0.12)' }}>
            <ArrowRight className="h-3.5 w-3.5 -rotate-45" style={{ color: '#FF8C00' }} />
          </div>
          Visit Website
        </a>
        <button onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-zinc-600 hover:text-red-500 transition-colors">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(255,140,0,0.12)' }}>
            <LogOut className="h-3.5 w-3.5" style={{ color: '#FF8C00' }} />
          </div>
          Sign Out
        </button>
      </div>
    </aside>
    </>
  )
}

// ── Shared sidebar card ─────────────────────────────────────────────────────────

function SidebarInfoCard({ icon: Icon, title, color = '#FF6A20', children }: { icon: React.ElementType; title: string; color?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="flex items-center gap-2 px-4 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <Icon className="h-3.5 w-3.5" style={{ color }} />
        <p className="text-[12px] font-semibold text-zinc-700">{title}</p>
      </div>
      <div className="px-4 py-4">{children}</div>
    </div>
  )
}

function TipList({ tips, color = '#FF8C00' }: { tips: string[]; color?: string }) {
  return (
    <ul className="space-y-2.5">
      {tips.map((tip, i) => (
        <li key={i} className="flex items-start gap-2 text-[11.5px] text-zinc-500 leading-relaxed">
          <span className="mt-1 h-1 w-1 rounded-full shrink-0" style={{ background: color }} />
          {tip}
        </li>
      ))}
    </ul>
  )
}

// ── Overview ───────────────────────────────────────────────────────────────────

function OverviewTab({ me, subscription, setTab }: { me: Me | null; subscription: Subscription | null; setTab: (t: Tab) => void }) {
  const isActive = subscription?.is_active ?? false
  const tier = subscription?.tier
  const tierLabel = tier === 'premium' ? 'Premium' : tier === 'free_trial' ? 'Free Trial' : 'Free'
  const used = me?.devices_used ?? 0
  const limit = me?.devices_limit ?? 5

  const daysLeft = subscription?.expires_at
    ? Math.max(0, Math.ceil((new Date(subscription.expires_at).getTime() - Date.now()) / 86400000))
    : null

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Overview</h1>
        <p className="text-[14px] font-semibold mt-0.5" style={{ color: '#FF6A20' }}>Welcome back, {me?.name?.split(' ')[0] ?? ''}!</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="space-y-5">

      {/* 3 stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Current Plan */}
        <div className="rounded-2xl p-5" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <LayoutDashboard className="h-4 w-4 text-[#FF4D00]" />
            </div>
            <span className="text-[12px] text-zinc-400">Current Plan</span>
          </div>
          <p className="text-[22px] font-bold text-zinc-800 leading-none">{tierLabel}</p>
          <p className="text-[12px] text-zinc-400 mt-1.5">Up to {limit} devices</p>
        </div>

        {/* Devices Used */}
        <div className="rounded-2xl p-5" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <Monitor className="h-4 w-4 text-[#FF4D00]" />
            </div>
            <span className="text-[12px] text-zinc-400">Devices Used</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[22px] font-bold text-zinc-800 leading-none">{used} of {limit}</p>
              <p className="text-[12px] text-zinc-400 mt-1.5">{limit > 0 ? Math.round((used / limit) * 100) : 0}% of your limit</p>
            </div>
            <DonutChart used={used} total={limit} />
          </div>
        </div>

        {/* Member Since */}
        <div className="rounded-2xl p-5" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <Calendar className="h-4 w-4 text-[#FF4D00]" />
            </div>
            <span className="text-[12px] text-zinc-400">Member Since</span>
          </div>
          <p className="text-[22px] font-bold text-zinc-800 leading-none">{me?.member_since ? fmtDate(me.member_since, { month: 'short', day: 'numeric', year: 'numeric' }) : '---'}</p>
          <p className="text-[12px] text-zinc-400 mt-1.5">{me?.member_since ? monthsAgo(me.member_since) : ''}</p>
        </div>
      </div>

      {/* Subscription card */}
      <div className="rounded-2xl p-5 flex items-center gap-5"
        style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
          style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
          <Star className="h-6 w-6 text-[#FF4D00]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[16px] font-bold text-zinc-800">{tierLabel} Plan</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
              style={{
                background: isActive ? 'rgba(34,197,94,0.12)' : '#e2e8f0',
                color: isActive ? '#22c55e' : '#94a3b8',
              }}>
              {isActive ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>
          <p className="text-[13px] text-zinc-400">
            {isActive ? 'Your subscription is active.' : 'No active subscription.'}
            {subscription?.expires_at && (
              <> Expires on <strong className="text-zinc-500">{fmtDate(subscription.expires_at, { month: 'long', day: 'numeric', year: 'numeric' })}</strong></>
            )}
          </p>
        </div>
        {(!isActive || tier !== 'premium') && (
          <a href="/#pricing"
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all"
            style={{ border: '1px solid #FF4D00', color: '#FF4D00' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,77,0,0.08)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
            <Crown className="h-3.5 w-3.5" />
            Upgrade to Premium
          </a>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {([
          { key: 'devices' as Tab, icon: Monitor, label: 'Manage your devices', sub: 'View and manage your registered devices' },
          { key: 'billing' as Tab, icon: FileText, label: 'View billing & Invoices', sub: 'Check your payment history and invoices' },
        ]).map(({ key, icon: Icon, label, sub }) => (
          <button key={key} onClick={() => setTab(key)}
            className="flex items-center gap-4 p-5 rounded-2xl text-left transition-all group"
            style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,77,0,0.2)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <Icon className="h-5 w-5 text-[#FF4D00]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-zinc-600 group-hover:text-zinc-800 transition-colors">{label}</p>
              <p className="text-[12px] text-zinc-400 mt-0.5">{sub}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 transition-colors" style={{ color: 'rgba(255,77,0,0.5)' }} />
          </button>
        ))}
      </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        {tier === 'free_trial' && daysLeft !== null && (
          <SidebarInfoCard icon={Clock} title="Trial Status" color="#D97706">
            <p className="text-[22px] font-bold text-zinc-800 leading-none">{daysLeft} {daysLeft === 1 ? 'day' : 'days'}</p>
            <p className="text-[11.5px] text-zinc-400 mt-1.5">left on your free trial. Upgrade anytime to keep Pro features without interruption.</p>
          </SidebarInfoCard>
        )}

        <SidebarInfoCard icon={Zap} title="What this page shows" color="#7C3AED">
          <TipList color="#7C3AED" tips={[
            'Your current plan and how many of your 5 device slots are in use',
            'When your subscription renews or expires',
            'Quick links to manage devices and view billing history',
          ]} />
        </SidebarInfoCard>

        <SidebarInfoCard icon={Info} title="Getting the most out of Orieon">
          <TipList tips={[
            'Pro unlocks AI transcription, translation, and summarisation on top of core playback',
            'Each account supports up to 5 devices, register or remove them from the Devices tab',
            'Report bugs or leave a review anytime from the Feedback tab',
          ]} />
        </SidebarInfoCard>
      </div>
      </div>
    </div>
  )
}

// ── Devices ────────────────────────────────────────────────────────────────────

function DevicesTab({ me, devices, removalRequests, onRequestRemoval, onDevicesChanged }: {
  me: Me | null; devices: Device[]; removalRequests: RemovalRequest[]
  onRequestRemoval: (d: Device) => void; onDevicesChanged: () => void
}) {
  const [historyOpen, setHistoryOpen] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editVal, setEditVal] = useState('')
  const [savingId, setSavingId] = useState<string | null>(null)
  const [editError, setEditError] = useState('')

  const saveDeviceName = async (deviceId: string) => {
    if (!editVal.trim()) return
    setSavingId(deviceId); setEditError('')
    try {
      await apiFetch('/api/auth/update-device-name', { method: 'POST', body: JSON.stringify({ device_id: deviceId, device_name: editVal.trim() }) })
      setEditingId(null)
      onDevicesChanged()
    } catch (e: any) {
      setEditError(e?.message?.includes('409') ? 'Name already used by another device.' : 'Failed to save.')
    } finally { setSavingId(null) }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Devices</h1>
          <p className="text-[14px] mt-0.5" style={{ color: '#FF4D00' }}>{me?.devices_used ?? 0} of {me?.devices_limit ?? 5} used</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="space-y-5">

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        {devices.length === 0 ? (
          <div className="py-16 text-center">
            <Monitor className="h-8 w-8 text-zinc-400 mx-auto mb-3" />
            <p className="text-[13px] text-zinc-400">No devices registered</p>
          </div>
        ) : (
          devices.map((d, i) => {
            const pending = removalRequests.find(r => r.device_id === d.id && r.status === 'pending')
            const resolved = !pending && removalRequests.find(r => r.device_id === d.id && r.status !== 'pending')
            return (
              <div key={d.id} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02]"
                style={{ borderBottom: i < devices.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
                  <Monitor className="h-5 w-5 text-[#FF4D00]/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    {editingId === d.id ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input
                          autoFocus
                          value={editVal}
                          onChange={e => setEditVal(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') saveDeviceName(d.id); if (e.key === 'Escape') setEditingId(null) }}
                          className="flex-1 px-2.5 py-1 rounded-lg text-[12px] text-zinc-800 outline-none"
                          style={{ background: '#f1f5f9', border: '1px solid rgba(255,77,0,0.35)' }}
                        />
                        <button onClick={() => saveDeviceName(d.id)} disabled={savingId === d.id}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-zinc-900 disabled:opacity-40"
                          style={{ background: '#FF4D00' }}>
                          {savingId === d.id ? '...' : 'Save'}
                        </button>
                        <button onClick={() => setEditingId(null)} className="px-2 py-1 rounded-lg text-[11px] text-zinc-400 hover:text-zinc-500"
                          style={{ border: '1px solid #e2e8f0' }}>✕</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] font-semibold text-zinc-600">{d.device_name || 'Unknown device'}</p>
                        <button onClick={() => { setEditVal(d.device_name || ''); setEditingId(d.id); setEditError('') }}
                          className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition-all"
                          style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
                          ✎ Rename
                        </button>
                      </div>
                    )}
                  </div>
                  {editingId === d.id && editError && <p className="text-[11px] text-red-400/80 mt-0.5">{editError}</p>}
                  <p className="text-[12px] text-zinc-400">{d.cpu_model || 'Unknown CPU'}</p>
                  <div className="flex items-center gap-5 mt-1">
                    <div>
                      <p className="text-[10px] text-zinc-400">Registered</p>
                      <p className="text-[11px] font-medium text-zinc-400">{fmtDate(d.registered_at)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-400">Last Seen</p>
                      <p className="text-[11px] font-medium text-zinc-400">{fmtDateTime(d.last_seen)}</p>
                    </div>
                  </div>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-2">
                  {pending ? (
                    <>
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ background: 'rgba(234,179,8,0.1)', color: '#eab308', border: '1px solid rgba(234,179,8,0.2)' }}>Pending</span>
                      <button onClick={() => onRequestRemoval(d)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors"
                        style={{ border: '1px solid rgba(255,77,0,0.2)', color: 'rgba(255,77,0,0.6)', background: 'rgba(255,77,0,0.06)' }}>
                        Request Removal
                      </button>
                    </>
                  ) : resolved ? (
                    <>
                      <StatusBadge status={resolved.status} />
                      <button onClick={() => onRequestRemoval(d)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors"
                        style={{ border: '1px solid rgba(255,77,0,0.2)', color: 'rgba(255,77,0,0.6)', background: 'rgba(255,77,0,0.06)' }}>
                        Request Removal
                      </button>
                    </>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ background: '#f8fafc', color: '#71717a', border: '1px solid #e2e8f0' }}>No Request</span>
                  )}
                  {!pending && !resolved && (
                    <button onClick={() => onRequestRemoval(d)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors"
                      style={{ border: '1px solid rgba(255,77,0,0.2)', color: 'rgba(255,77,0,0.6)', background: 'rgba(255,77,0,0.06)' }}>
                      Request Removal
                    </button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Removal Requests History */}
      {removalRequests.length > 0 && (
        <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <button className="w-full flex items-center justify-between px-5 py-4"
            onClick={() => setHistoryOpen(h => !h)}
            style={{ borderBottom: historyOpen ? '1px solid #e2e8f0' : 'none' }}>
            <span className="text-[13px] font-semibold text-zinc-500">Removal Requests History</span>
            <ChevronRight className="h-4 w-4 text-zinc-400 transition-transform duration-200"
              style={{ transform: historyOpen ? 'rotate(90deg)' : 'none' }} />
          </button>
          {historyOpen && (
            <>
              <div className="grid px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                style={{ gridTemplateColumns: '1fr 1.2fr 90px 1.2fr 20px', borderBottom: '1px solid #e2e8f0' }}>
                <span>Device</span><span>Requested On</span><span>Status</span><span>Reviewed On</span><span />
              </div>
              {removalRequests.map((r, i) => (
                <div key={r.id} className="grid items-center px-5 py-3 text-[12px] hover:bg-white/[0.02] transition-colors"
                  style={{ gridTemplateColumns: '1fr 1.2fr 90px 1.2fr 20px', borderBottom: i < removalRequests.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                  <span className="text-zinc-500 font-medium truncate pr-2">{r.device_name || 'Unknown'}</span>
                  <span className="text-zinc-400">{fmtDateTime(r.created_at)}</span>
                  <span><StatusBadge status={r.status} /></span>
                  <span className="text-zinc-400">{r.resolved_at ? fmtDateTime(r.resolved_at) : '---'}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                </div>
              ))}
            </>
          )}
        </div>
      )}
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <SidebarInfoCard icon={Zap} title="What this page shows" color="#7C3AED">
          <TipList color="#7C3AED" tips={[
            'Every device currently registered to your account, with its CPU and last-seen time',
            'Pending and past device removal requests and their status',
            'Rename any device to keep track of which is which',
          ]} />
        </SidebarInfoCard>

        <SidebarInfoCard icon={ShieldCheck} title="Device limits & security" color="#16a34a">
          <TipList color="#16a34a" tips={[
            `Each account can have up to ${me?.devices_limit ?? 5} active devices at a time`,
            'Devices are identified by hardware fingerprint, not just an app install',
            "If you don't recognise a device, request its removal immediately",
            'Removal requests are reviewed manually before a slot is freed',
          ]} />
        </SidebarInfoCard>
      </div>
      </div>
    </div>
  )
}

// ── Billing ────────────────────────────────────────────────────────────────────

const CARD_BRAND_COLORS: Record<string, string> = {
  visa: '#1A1F71',
  mastercard: '#EB001B',
  amex: '#016FD0',
  rupay: '#0B5FA5',
  diners: '#004A97',
  discover: '#FF6000',
}

function PaymentMethodChip({ p }: { p: Payment }) {
  const method = (p.payment_method || '').toLowerCase()

  if (method === 'card' || method === 'emi') {
    const brand = (p.card_brand || 'card').toLowerCase()
    const color = CARD_BRAND_COLORS[brand] || '#475569'
    return (
      <div className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5" style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}>
        <div className="flex h-5 w-8 items-center justify-center rounded" style={{ background: color }}>
          <CreditCard className="h-3 w-3 text-white" />
        </div>
        <span className="text-[11px] font-semibold text-zinc-600 capitalize">{brand}</span>
        {p.card_last4 && <span className="text-[11px] font-mono text-zinc-400">•••• {p.card_last4}</span>}
        {method === 'emi' && <span className="text-[10px] text-zinc-400">EMI</span>}
      </div>
    )
  }

  const labels: Record<string, string> = { upi: 'UPI', netbanking: 'Netbanking', wallet: 'Wallet' }
  const label = labels[method] || (method ? method.toUpperCase() : '—')
  return (
    <span className="inline-flex items-center rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-zinc-500" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
      {label}
    </span>
  )
}

function BillingTab({ subscription }: { subscription: Subscription | null }) {
  const payments = subscription?.payments ?? []
  const [page, setPage] = useState(1)
  const perPage = 8
  const totalPages = Math.ceil(payments.length / perPage)
  const visible = payments.slice((page - 1) * perPage, page * perPage)
  const [resendState, setResendState] = useState<Record<string, 'idle' | 'sending' | 'sent' | 'error'>>({})

  const requestInvoice = async (paymentId: string) => {
    setResendState(s => ({ ...s, [paymentId]: 'sending' }))
    try {
      await apiFetch(`/api/payment/payments/${paymentId}/resend-invoice`, { method: 'POST' })
      setResendState(s => ({ ...s, [paymentId]: 'sent' }))
      setTimeout(() => setResendState(s => ({ ...s, [paymentId]: 'idle' })), 4000)
    } catch {
      setResendState(s => ({ ...s, [paymentId]: 'error' }))
      setTimeout(() => setResendState(s => ({ ...s, [paymentId]: 'idle' })), 4000)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Billing</h1>
        <p className="text-[14px] font-semibold mt-0.5" style={{ color: '#FF6A20' }}>Payment history and invoices</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="space-y-5">

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        {payments.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <div className="mx-auto mb-5 w-[280px] rounded-2xl p-5 text-left"
              style={{ background: 'linear-gradient(135deg, #3b3f46 0%, #1c1e22 100%)', boxShadow: '0 10px 30px rgba(0,0,0,0.18)' }}>
              <div className="flex items-center justify-between mb-8">
                <div className="h-5 w-8 rounded" style={{ background: 'linear-gradient(135deg, #d4af6a, #f0d999)' }} />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50">Sample</span>
              </div>
              <p className="font-mono text-[15px] tracking-[0.15em] text-white/90 mb-4">•••• •••• •••• 4242</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] uppercase tracking-wider text-white/40 mb-0.5">Card holder</p>
                  <p className="text-[11px] font-medium text-white/80">Your Name</p>
                </div>
                <span className="text-[13px] font-bold italic text-white/70">VISA</span>
              </div>
            </div>
            <p className="text-[13px] text-zinc-400">No payments yet</p>
            <p className="text-[11px] text-zinc-400 mt-1">Once you subscribe, your payment method and invoices will appear here like this</p>
          </div>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  {['Invoice #', 'Plan', 'Amount', 'Method', 'Date', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-5 py-3.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p, i) => {
                  const state = resendState[p.id] || 'idle'
                  return (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors"
                    style={{ borderBottom: i < visible.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                    <td className="px-5 py-3.5"><code className="text-zinc-400 font-mono text-[11px]">{p.invoice_number || p.id.slice(0, 12)}</code></td>
                    <td className="px-5 py-3.5 text-[12px] text-zinc-500">{p.plan}</td>
                    <td className="px-5 py-3.5 text-[12px] font-semibold text-zinc-600">
                      {p.currency === 'INR' ? '₹' : '$'}{(p.amount / 100).toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5"><PaymentMethodChip p={p} /></td>
                    <td className="px-5 py-3.5 text-[12px] text-zinc-400">{fmtDate(p.created_at)}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={p.status === 'captured' ? 'paid' : p.status} /></td>
                    <td className="px-5 py-3.5 text-right">
                      {p.status === 'captured' && (
                        <button
                          onClick={() => requestInvoice(p.id)}
                          disabled={state === 'sending'}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors disabled:opacity-50"
                          style={{
                            background: state === 'sent' ? '#dcfce7' : state === 'error' ? '#fee2e2' : '#fff7ed',
                            color: state === 'sent' ? '#16a34a' : state === 'error' ? '#dc2626' : '#FF6A20',
                            border: '1px solid ' + (state === 'sent' ? '#bbf7d0' : state === 'error' ? '#fecaca' : '#fed7aa'),
                          }}
                        >
                          {state === 'sending' ? (
                            <><Loader2 className="h-3 w-3 animate-spin" /> Sending…</>
                          ) : state === 'sent' ? (
                            <><CheckCircle className="h-3 w-3" /> Sent</>
                          ) : state === 'error' ? (
                            <><XCircle className="h-3 w-3" /> Failed</>
                          ) : (
                            <><Mail className="h-3 w-3" /> Request invoice</>
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                  )
                })}
              </tbody>
            </table>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 px-5 py-4" style={{ borderTop: '1px solid #e2e8f0' }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-500 disabled:opacity-30 transition-colors"
                  style={{ border: '1px solid #e2e8f0' }}>
                  <ChevronRight className="h-3.5 w-3.5 rotate-180" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-[12px] font-medium transition-all"
                    style={{
                      background: page === n ? '#FF4D00' : 'transparent',
                      color: page === n ? 'white' : '#94a3b8',
                      border: page === n ? 'none' : '1px solid #e2e8f0',
                    }}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-500 disabled:opacity-30 transition-colors"
                  style={{ border: '1px solid #e2e8f0' }}>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <SidebarInfoCard icon={Zap} title="What this page shows" color="#7C3AED">
          <TipList color="#7C3AED" tips={[
            'Every payment made on your account, with invoice number, plan, and status',
            'Use the page controls below the table to browse older invoices',
            'Contact support if a charge looks unfamiliar or a status seems stuck',
          ]} />
        </SidebarInfoCard>

        <SidebarInfoCard icon={Info} title="Payments & refunds" color="#FF6A20">
          <TipList tips={[
            'India: payments are processed by Razorpay. International: Paddle, our Merchant of Record',
            'Refund requests within 7 days of purchase are reviewed case-by-case',
            'Approved refunds typically take 5-10 business days to reflect on your statement',
          ]} />
        </SidebarInfoCard>
      </div>
      </div>
    </div>
  )
}

// ── Profile ────────────────────────────────────────────────────────────────────

function ChangePasswordRow({ email }: { email?: string }) {
  // step: idle → code_sent → code_verified → done
  const [step, setStep] = useState<'idle' | 'code_sent' | 'code_verified' | 'done'>('idle')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [otp, setOtp] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPw, setShowPw] = useState(false)

  const sendCode = async () => {
    if (!email) return
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API}/api/auth/forgot-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error()
      setStep('code_sent')
    } catch { setError('Failed to send. Try again.') }
    finally { setLoading(false) }
  }

  const verifyCode = async () => {
    if (!otp.trim()) return
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API}/api/auth/verify-reset-code`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp.trim() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Invalid code')
      setResetToken(data.token)
      setStep('code_verified')
    } catch (e: any) { setError(e.message || 'Invalid code') }
    finally { setLoading(false) }
  }

  const setPassword = async () => {
    if (newPassword !== confirmPassword) { setError('Passwords do not match'); return }
    if (newPassword.length < 8) { setError('Password must be at least 8 characters'); return }
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API}/api/auth/reset-password`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, new_password: newPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Failed to update password')
      setStep('done')
    } catch (e: any) { setError(e.message || 'Failed to update password') }
    finally { setLoading(false) }
  }

  return (
    <div className="px-5 py-4 transition-colors hover:bg-white/[0.02]">
      {/* Header row always visible */}
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
          <Lock className="h-4 w-4 text-[#FF4D00]/60" />
        </div>
        <div className="flex-1">
          <p className="text-[13px] font-medium text-zinc-500">Change Password</p>
          <p className="text-[12px] text-zinc-400">
            {step === 'idle' && 'We\'ll email you a 6-digit code'}
            {step === 'code_sent' && `Code sent to ${email}. Expires in 10 min`}
            {step === 'code_verified' && 'Code verified. Set your new password'}
            {step === 'done' && 'Password updated successfully'}
          </p>
        </div>
        {step === 'idle' && (
          <button onClick={sendCode} disabled={loading || !email}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all disabled:opacity-40"
            style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
            {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <ArrowRight className="h-3 w-3" />}
            {loading ? 'Sending...' : 'Send Code'}
          </button>
        )}
        {step === 'done' && (
          <span className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium"
            style={{ background: 'rgba(34,197,94,0.08)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.2)' }}>
            <CheckCircle className="h-3 w-3" /> Done
          </span>
        )}
      </div>

      {/* Step 2: enter OTP */}
      {step === 'code_sent' && (
        <div className="mt-3 ml-12 flex items-center gap-2">
          <input
            autoFocus
            value={otp}
            onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            onKeyDown={e => e.key === 'Enter' && verifyCode()}
            placeholder="Enter 6-digit code"
            className="w-40 px-3 py-1.5 rounded-lg text-[13px] text-zinc-800 outline-none tracking-[0.2em] text-center"
            style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}
            maxLength={6}
          />
          <button onClick={verifyCode} disabled={loading || otp.length !== 6}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all disabled:opacity-40"
            style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
            {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <ArrowRight className="h-3 w-3" />}
            Verify
          </button>
          <button onClick={sendCode} disabled={loading}
            className="text-[11px] text-zinc-400 hover:text-zinc-400 transition-colors ml-1">
            Resend
          </button>
        </div>
      )}

      {/* Step 3: new password */}
      {step === 'code_verified' && (
        <div className="mt-3 ml-12 flex items-center gap-2 flex-wrap">
          <div className="relative">
            <input
              autoFocus
              type={showPw ? 'text' : 'password'}
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="New password"
              className="w-44 pr-8 px-3 py-1.5 rounded-lg text-[13px] text-zinc-800 outline-none"
              style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}
            />
            <button onClick={() => setShowPw(p => !p)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-500 transition-colors">
              {showPw ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </button>
          </div>
          <input
            type={showPw ? 'text' : 'password'}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && setPassword()}
            placeholder="Confirm password"
            className="w-44 px-3 py-1.5 rounded-lg text-[13px] text-zinc-800 outline-none"
            style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}
          />
          <button onClick={setPassword} disabled={loading || !newPassword || !confirmPassword}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all disabled:opacity-40"
            style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
            {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
            {loading ? 'Saving...' : 'Set Password'}
          </button>
        </div>
      )}

      {error && <p className="text-[11px] text-red-400/80 mt-2 ml-12">{error}</p>}
    </div>
  )
}

// ── Feedback (Reviews + Report Issue) ────────────────────────────────────────

const ISSUE_CATEGORIES = [
  { label: 'Transcription not working', value: 'bug', icon: MessageSquareText },
  { label: 'Translation issue', value: 'bug', icon: MessageSquareText },
  { label: 'Video playback problem', value: 'bug', icon: PlayCircle },
  { label: 'App crash / freeze', value: 'crash', icon: Flame },
  { label: 'Audio not detected', value: 'bug', icon: Mic },
  { label: 'Subtitles display issue', value: 'bug', icon: Captions },
  { label: 'Setup / installation problem', value: 'bug', icon: Wrench },
  { label: 'Performance / slow', value: 'performance', icon: Gauge },
  { label: 'Feature request', value: 'feature', icon: Sparkles },
  { label: 'Other', value: 'other', icon: HelpCircle },
]

function ReviewCard({ canReview, onSubmitted }: { canReview: boolean; onSubmitted: () => void }) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [review, setReview] = useState('')
  const [feedback, setFeedback] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const canSubmit = canReview && rating > 0 && review.trim().length > 0 && status !== 'sending'

  const submit = async () => {
    if (!canSubmit) return
    setStatus('sending'); setError('')
    try {
      await apiFetch('/api/dashboard/review', {
        method: 'POST',
        body: JSON.stringify({ rating, review: review.trim(), feedback: feedback.trim() }),
      })
      setStatus('success')
      onSubmitted()
    } catch (e: any) {
      setError(e?.message || 'Could not submit your review. Please try again.')
      setStatus('error')
    }
  }

  return (
    <div className="rounded-2xl overflow-hidden relative" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #A78BFA, #7C3AED)' }} />
      <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.15)' }}>
          <Star className="h-4 w-4" style={{ color: '#7C3AED' }} />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-zinc-700">Rate Orieon</p>
          <p className="text-[11px] text-zinc-400">Your honest feedback helps us improve</p>
        </div>
      </div>

      <div className="px-5 py-5">
        {!canReview ? (
          <div className="flex items-start gap-3 rounded-xl px-4 py-3.5" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: '#D97706' }} />
            <p className="text-[12px] leading-relaxed" style={{ color: '#B45309' }}>
              Reviews are available to Pro and Trial users. Upgrade your plan to leave a review.
            </p>
          </div>
        ) : status === 'success' ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.12)' }}>
              <CheckCircle className="h-5 w-5" style={{ color: '#FF6A20' }} />
            </div>
            <p className="text-[13px] font-semibold text-zinc-700">Thank you for your review!</p>
            <p className="text-[12px] text-zinc-400">We read every single one.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    disabled={status === 'sending'}
                    className="p-1 transition-transform hover:scale-110 disabled:pointer-events-none">
                    <Star className="h-6 w-6 transition-colors"
                      style={{ color: star <= (hoverRating || rating) ? '#FF8C00' : '#cbd5e1' }}
                      fill={star <= (hoverRating || rating) ? '#FF8C00' : 'none'} />
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-zinc-400">
                {rating === 0 ? 'Tap a star to rate' : rating <= 2 ? 'We can do better' : rating === 3 ? "It's okay" : rating === 4 ? 'Really good!' : 'Absolutely love it!'}
              </span>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1.5">Quick review</label>
              <textarea value={review} onChange={e => setReview(e.target.value)} rows={2} disabled={status === 'sending'}
                placeholder="What do you think about Orieon?"
                className="w-full rounded-xl px-3.5 py-2.5 text-[13px] text-zinc-800 placeholder:text-zinc-400 outline-none resize-none disabled:opacity-50"
                style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }} />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1.5">Suggestions <span className="normal-case font-normal text-zinc-400">(optional)</span></label>
              <textarea value={feedback} onChange={e => setFeedback(e.target.value)} rows={2} disabled={status === 'sending'}
                placeholder="Any ideas, feature requests, or issues..."
                className="w-full rounded-xl px-3.5 py-2.5 text-[13px] text-zinc-800 placeholder:text-zinc-400 outline-none resize-none disabled:opacity-50"
                style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }} />
            </div>

            {error && <p className="text-[11px] text-red-500">{error}</p>}

            <button onClick={submit} disabled={!canSubmit}
              className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-bold transition-all disabled:cursor-not-allowed"
              style={{
                background: status === 'sending' ? '#e2e8f0' : canSubmit ? '#FF4D00' : 'rgba(255,77,0,0.12)',
                color: status === 'sending' ? '#94a3b8' : canSubmit ? '#fff' : 'rgba(255,77,0,0.4)',
              }}>
              {status === 'sending' ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending...</> : <><Send className="h-3.5 w-3.5" /> Submit Review</>}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function ReportIssueCard({ onSubmitted }: { onSubmitted: () => void }) {
  const [categoryLabel, setCategoryLabel] = useState('')
  const [description, setDescription] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageBase64, setImageBase64] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const canSubmit = categoryLabel !== '' && description.trim().length >= 5 && status !== 'sending'

  const handleImage = (file: File) => {
    if (file.size > 5 * 1024 * 1024) return
    if (!file.type.match(/^image\/(jpeg|png|gif|webp)$/)) return
    const reader = new FileReader()
    reader.onload = () => { setImagePreview(reader.result as string); setImageBase64(reader.result as string) }
    reader.readAsDataURL(file)
  }

  const submit = async () => {
    if (!canSubmit) return
    const category = ISSUE_CATEGORIES.find(c => c.label === categoryLabel)?.value || ''
    setStatus('sending'); setError('')
    try {
      await apiFetch('/api/dashboard/issue', {
        method: 'POST',
        body: JSON.stringify({ category, description: description.trim(), image: imageBase64 || '' }),
      })
      setStatus('success')
      onSubmitted()
    } catch (e: any) {
      setError(e?.message || 'Could not submit your report. Please try again.')
      setStatus('error')
    }
  }

  return (
    <div className="rounded-2xl relative" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: 'linear-gradient(90deg, #FFB020, #FF6A20)' }} />
      <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
          <Bug className="h-4 w-4" style={{ color: '#FF6A20' }} />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-zinc-700">Report an Issue</p>
          <p className="text-[11px] text-zinc-400">Found a bug or having trouble? Let us know</p>
        </div>
      </div>

      <div className="px-5 py-5">
        {status === 'success' ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.12)' }}>
              <CheckCircle className="h-5 w-5" style={{ color: '#FF6A20' }} />
            </div>
            <p className="text-[13px] font-semibold text-zinc-700">Report sent</p>
            <p className="text-[12px] text-zinc-400">We'll look into it and follow up if needed.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1.5">Category</label>
              <button type="button" onClick={() => setDropdownOpen(o => !o)} disabled={status === 'sending'}
                className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] transition-colors disabled:opacity-50"
                style={{ background: '#f1f5f9', border: dropdownOpen ? '1px solid rgba(255,77,0,0.4)' : '1px solid #e2e8f0', color: categoryLabel ? '#334155' : '#94a3b8' }}>
                <span>{categoryLabel || 'Select a category...'}</span>
                <ChevronDown className="h-3.5 w-3.5 text-zinc-400" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                    className="absolute z-20 w-full mt-1.5 max-h-56 overflow-y-auto rounded-xl shadow-lg scrollbar-orange-thin"
                    style={{ background: '#fff', border: '1px solid #e2e8f0' }}>
                    {ISSUE_CATEGORIES.map(c => (
                      <button key={c.label} type="button" onClick={() => { setCategoryLabel(c.label); setDropdownOpen(false) }}
                        className="w-full flex items-center gap-2 text-left px-3.5 py-2.5 text-[13px] transition-colors"
                        style={{ color: categoryLabel === c.label ? '#FF6A20' : '#475569', background: categoryLabel === c.label ? 'rgba(255,77,0,0.06)' : 'transparent' }}>
                        <c.icon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        {c.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1.5">What happened?</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2} disabled={status === 'sending'}
                placeholder="What went wrong or what you expected to happen..."
                className="w-full rounded-xl px-3.5 py-2.5 text-[13px] text-zinc-800 placeholder:text-zinc-400 outline-none resize-none disabled:opacity-50"
                style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }} />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 block mb-1.5">Screenshot <span className="normal-case font-normal text-zinc-400">(optional)</span></label>
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden" style={{ border: '1px solid #e2e8f0' }}>
                  <img src={imagePreview} alt="Preview" className="w-full max-h-40 object-contain bg-white" />
                  <button onClick={() => { setImagePreview(null); setImageBase64(null) }}
                    className="absolute top-2 right-2 p-1 rounded-lg bg-white/90 text-zinc-500 hover:text-zinc-800 transition-colors" style={{ border: '1px solid #e2e8f0' }}>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <label className="w-full flex items-center justify-center gap-2 rounded-xl py-4 text-[12.5px] text-zinc-400 hover:text-[#FF6A20] cursor-pointer transition-colors"
                  style={{ background: '#f1f5f9', border: '1px dashed #cbd5e1' }}>
                  <ImageIcon className="h-4 w-4" />
                  Click to attach a screenshot
                  <input type="file" accept="image/jpeg,image/png,image/gif,image/webp" className="hidden"
                    onChange={e => { const f = e.target.files?.[0]; if (f) handleImage(f) }} />
                </label>
              )}
            </div>

            {error && <p className="text-[11px] text-red-500">{error}</p>}

            <button onClick={submit} disabled={!canSubmit}
              className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-bold transition-all disabled:cursor-not-allowed"
              style={{
                background: status === 'sending' ? '#e2e8f0' : canSubmit ? '#FF4D00' : 'rgba(255,77,0,0.12)',
                color: status === 'sending' ? '#94a3b8' : canSubmit ? '#fff' : 'rgba(255,77,0,0.4)',
              }}>
              {status === 'sending' ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending...</> : <><Send className="h-3.5 w-3.5" /> Submit Report</>}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

interface MyReview { id: string; rating: number; review: string; feedback: string; created_at: string; source: string }
interface MyIssue { id: string; ticket_id: string | null; category: string; description: string; context: string; image_url: string | null; created_at: string; resolved: boolean; source: string }

function EmptyState({ icon: Icon, title, subtitle, theme = 'orange' }: { icon: React.ElementType; title: string; subtitle: string; theme?: 'orange' | 'purple' }) {
  const glow = theme === 'purple' ? 'rgba(139,92,246,0.28)' : 'rgba(255,140,0,0.28)'
  const gradient = theme === 'purple' ? 'linear-gradient(135deg, #A78BFA, #7C3AED)' : 'linear-gradient(135deg, #FFB020, #FF6A20)'
  const shadow = theme === 'purple' ? '0 10px 24px -6px rgba(124,58,237,0.45), inset 0 1px 0 rgba(255,255,255,0.3)' : '0 10px 24px -6px rgba(255,106,0,0.45), inset 0 1px 0 rgba(255,255,255,0.3)'
  const sparkle = theme === 'purple' ? '#C4B5FD' : '#FFC069'
  return (
    <div className="flex flex-col items-center text-center py-8 px-4">
      <div className="relative flex items-center justify-center mb-4" style={{ width: 88, height: 88 }}>
        <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${glow}, transparent 72%)` }} />
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-16 h-16 rounded-[22px] flex items-center justify-center"
          style={{ background: gradient, boxShadow: shadow }}>
          <Icon className="h-7 w-7" style={{ color: '#fff' }} strokeWidth={1.75} />
          <Sparkles className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5" style={{ color: sparkle }} fill={sparkle} />
        </motion.div>
      </div>
      <p className="text-[13px] font-semibold text-zinc-700">{title}</p>
      <p className="text-[11.5px] text-zinc-400 mt-1">{subtitle}</p>
    </div>
  )
}

function MyReviewsList({ reviews, loading }: { reviews: MyReview[]; loading: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden relative" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #A78BFA, #7C3AED)' }} />
      <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: 'rgba(124,58,237,0.12)' }}>
          <MessageSquareText className="h-3.5 w-3.5" style={{ color: '#7C3AED' }} />
        </div>
        <p className="text-[13px] font-semibold text-zinc-700">Your Recent Reviews</p>
      </div>
      <div className="px-5 py-4 max-h-[340px] overflow-y-auto scrollbar-orange-thin">
        {loading ? (
          <div className="flex justify-center py-6"><Loader2 className="h-4 w-4 animate-spin text-zinc-400" /></div>
        ) : reviews.length === 0 ? (
          <EmptyState icon={MessageSquareText} title="You haven't left a review yet." subtitle="Share your experience and help others!" theme="purple" />
        ) : (
          <div className="space-y-3">
            {reviews.map(r => (
              <div key={r.id} className="rounded-xl px-4 py-3" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className="h-3 w-3" style={{ color: s <= r.rating ? '#FF8C00' : '#cbd5e1' }} fill={s <= r.rating ? '#FF8C00' : 'none'} />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-400">{fmtDate(r.created_at, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <p className="text-[12.5px] text-zinc-600 leading-relaxed">{r.review}</p>
                {r.feedback && <p className="text-[11.5px] text-zinc-400 mt-1 leading-relaxed">{r.feedback}</p>}
                <span className="inline-block mt-2 px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide" style={{ background: '#e2e8f0', color: '#52525b' }}>{r.source}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function MyIssuesList({ issues, loading }: { issues: MyIssue[]; loading: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden relative" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'linear-gradient(90deg, #FFB020, #FF6A20)' }} />
      <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: 'rgba(255,106,0,0.12)' }}>
          <Bug className="h-3.5 w-3.5" style={{ color: '#FF6A20' }} />
        </div>
        <p className="text-[13px] font-semibold text-zinc-700">Your Recent Issues</p>
      </div>
      <div className="px-5 py-4 max-h-[340px] overflow-y-auto scrollbar-orange-thin">
        {loading ? (
          <div className="flex justify-center py-6"><Loader2 className="h-4 w-4 animate-spin text-zinc-400" /></div>
        ) : issues.length === 0 ? (
          <EmptyState icon={Bug} title="You haven't reported any issues yet." subtitle="Let us know if something isn't right." theme="orange" />
        ) : (
          <div className="space-y-3">
            {issues.map(i => (
              <div key={i.id} className="rounded-xl px-4 py-3 relative overflow-hidden" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                <div className="absolute top-0 left-0 bottom-0 w-1" style={{ background: i.resolved ? '#22c55e' : '#f59e0b' }} />
                <div className="flex items-center justify-between mb-1.5 pl-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide" style={{ background: 'rgba(255,77,0,0.1)', color: '#FF6A20' }}>{i.category}</span>
                    <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide"
                      style={{ background: i.resolved ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)', color: i.resolved ? '#16a34a' : '#D97706' }}>
                      {i.resolved ? <CheckCircle className="h-2.5 w-2.5" /> : <Clock className="h-2.5 w-2.5" />}
                      {i.resolved ? 'Resolved' : 'Pending'}
                    </span>
                  </div>
                  <span className="text-[10px] text-zinc-400">{fmtDate(i.created_at, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <p className="text-[12.5px] text-zinc-600 leading-relaxed pl-1.5">{i.description}</p>
                {i.image_url && (
                  <img src={i.image_url} alt="Screenshot" className="mt-2 ml-1.5 rounded-lg max-h-28 object-cover" style={{ border: '1px solid #e2e8f0' }} />
                )}
                <div className="flex items-center gap-2 mt-2 pl-1.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide" style={{ background: '#e2e8f0', color: '#52525b' }}>{i.source}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function FeedbackSidebar({ reviews, issues }: { reviews: MyReview[]; issues: MyIssue[] }) {
  const resolvedCount = issues.filter(i => i.resolved).length
  const pendingCount = issues.length - resolvedCount
  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) : 0

  return (
    <div className="space-y-5">
      {/* Review stats */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="flex items-center gap-2 px-4 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <Star className="h-3.5 w-3.5" style={{ color: '#7C3AED' }} />
          <p className="text-[12px] font-semibold text-zinc-700">Your Reviews</p>
        </div>
        <div className="px-4 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] text-zinc-500">Reviews given</span>
            <span className="text-[13px] font-bold text-zinc-800">{reviews.length}</span>
          </div>
          {reviews.length > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-zinc-500">Average rating</span>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3" style={{ color: '#FF8C00' }} fill="#FF8C00" />
                <span className="text-[13px] font-bold text-zinc-800">{avgRating.toFixed(1)}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Issue stats */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="flex items-center gap-2 px-4 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <Bug className="h-3.5 w-3.5" style={{ color: '#FF6A20' }} />
          <p className="text-[12px] font-semibold text-zinc-700">Your Issues</p>
        </div>
        <div className="px-4 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] text-zinc-500">Issues reported</span>
            <span className="text-[13px] font-bold text-zinc-800">{issues.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] text-zinc-500">Resolved</span>
            <span className="text-[13px] font-bold" style={{ color: '#16a34a' }}>{resolvedCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] text-zinc-500">Pending</span>
            <span className="text-[13px] font-bold" style={{ color: '#D97706' }}>{pendingCount}</span>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="flex items-center gap-2 px-4 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <Info className="h-3.5 w-3.5" style={{ color: '#FF6A20' }} />
          <p className="text-[12px] font-semibold text-zinc-700">Tips for a great report</p>
        </div>
        <ul className="px-4 py-4 space-y-2.5">
          {[
            'Include the steps that led to the issue, in order',
            'Mention what you expected to happen vs. what actually happened',
            'A screenshot is worth a thousand words, attach one if you can',
            'One issue per report, keeps things easy to track and fix',
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-[11.5px] text-zinc-500 leading-relaxed">
              <span className="mt-1 h-1 w-1 rounded-full shrink-0" style={{ background: '#FF8C00' }} />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Public reviews link */}
      <a href="https://orieon.in/#reviews" target="_blank" rel="noreferrer"
        className="flex items-center justify-between rounded-2xl px-4 py-3.5 transition-transform hover:scale-[1.02] group"
        style={{ background: 'linear-gradient(90deg, #FF6A20, #FF4D00)', boxShadow: '0 6px 16px -4px rgba(255,77,0,0.5)' }}>
        <div className="flex items-center gap-2.5">
          <Star className="h-3.5 w-3.5 text-white" fill="white" />
          <span className="text-[12.5px] font-bold text-white">See public reviews</span>
        </div>
        <ArrowRight className="h-3.5 w-3.5 text-white transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  )
}

function GuidelineSection({ title, rules, color = '#16a34a' }: { title: string; rules: string[]; color?: string }) {
  return (
    <div>
      <p className="text-[10.5px] font-semibold uppercase tracking-wide mb-2" style={{ color }}>{title}</p>
      <ul className="space-y-2">
        {rules.map((rule, i) => (
          <li key={i} className="flex items-start gap-2 text-[11.5px] text-zinc-500 leading-relaxed">
            <span className="mt-1 h-1 w-1 rounded-full shrink-0" style={{ background: color }} />
            {rule}
          </li>
        ))}
      </ul>
    </div>
  )
}

function GuidelinesColumn() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
      <div className="flex items-center gap-2 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <ShieldCheck className="h-3.5 w-3.5" style={{ color: '#16a34a' }} />
        <p className="text-[12.5px] font-semibold text-zinc-700">Community Guidelines</p>
      </div>
      <div className="px-5 py-4 space-y-5 max-h-[700px] overflow-y-auto scrollbar-orange-thin">
        <GuidelineSection
          title="Content Rules"
          color="#16a34a"
          rules={[
            'No profanity, hate speech, slurs, or harassment in reviews or issue descriptions',
            'No threats, doxxing, or targeting of any individual, staff, or other users',
            'No spam, advertising, or off-topic content unrelated to Orieon',
            'No impersonation of Orieon staff or other users',
          ]}
        />
        <GuidelineSection
          title="Screenshot Rules"
          color="#7C3AED"
          rules={[
            'No explicit, NSFW, or otherwise inappropriate images',
            'File size must be under 5MB per screenshot',
            'Resolution must be under 8000x8000px and under 40 megapixels total',
            'Only PNG, JPEG, WEBP, or GIF formats are accepted',
            'Don’t include passwords, license keys, API keys, or other personal data visible in the screenshot',
          ]}
        />
        <GuidelineSection
          title="Rate Limits"
          color="#D97706"
          rules={[
            'Up to 3 review submissions per account per day',
            'Up to 5 issue reports per account per day',
            'Excess submissions are automatically blocked until the next day',
          ]}
        />
        <GuidelineSection
          title="Enforcement & Refunds"
          color="#DC2626"
          rules={[
            'Accounts submitting content that breaks these rules may be banned without warning',
            'Banned accounts on a paid plan are refunded only for unused days, pro-rated (e.g. 15 of 30 days used = 50% refund)',
            'Refunded accounts cannot be reactivated or reused for future purchases',
            'All submitted messages and screenshots are reviewed manually before any action is taken',
          ]}
        />
      </div>
    </div>
  )
}

function FeedbackTab({ subscription }: { subscription: Subscription | null }) {
  const canReview = subscription?.tier === 'premium' || subscription?.tier === 'free_trial'
  const [reviews, setReviews] = useState<MyReview[]>([])
  const [issues, setIssues] = useState<MyIssue[]>([])
  const [loadingReviews, setLoadingReviews] = useState(true)
  const [loadingIssues, setLoadingIssues] = useState(true)

  const loadReviews = useCallback(async () => {
    setLoadingReviews(true)
    try { const d = await apiFetch('/api/dashboard/reviews'); setReviews(d.reviews || []) }
    catch { /* keep previous list on failure */ }
    finally { setLoadingReviews(false) }
  }, [])

  const loadIssues = useCallback(async () => {
    setLoadingIssues(true)
    try { const d = await apiFetch('/api/dashboard/issues'); setIssues(d.issues || []) }
    catch { /* keep previous list on failure */ }
    finally { setLoadingIssues(false) }
  }, [])

  useEffect(() => { loadReviews(); loadIssues() }, [loadReviews, loadIssues])

  return (
    <div className="relative space-y-5">
      <div className="flex items-baseline gap-3">
        <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Feedback</h1>
        <p className="text-[14px] font-semibold" style={{ color: '#FF6A20' }}>Leave a review or report an issue</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_260px_340px] gap-6 items-start">
        <div className="space-y-5">
          <ReviewCard canReview={canReview} onSubmitted={loadReviews} />
          <MyReviewsList reviews={reviews} loading={loadingReviews} />
        </div>
        <div className="space-y-5">
          <ReportIssueCard onSubmitted={loadIssues} />
          <MyIssuesList issues={issues} loading={loadingIssues} />
        </div>
        <FeedbackSidebar reviews={reviews} issues={issues} />
        <GuidelinesColumn />
      </div>
    </div>
  )
}

function ProfileTab({ me, onNameUpdated, onAvatarUpdated }: { me: Me | null; onNameUpdated: (name: string) => void; onAvatarUpdated: (url: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [nameVal, setNameVal] = useState(me?.name || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [pickerOpen, setPickerOpen] = useState(false)

  const saveN = async () => {
    if (!nameVal.trim()) return
    setSaving(true); setError('')
    try {
      await apiFetch('/api/auth/update-name', { method: 'POST', body: JSON.stringify({ name: nameVal.trim() }) })
      onNameUpdated(nameVal.trim())
      setEditing(false)
    } catch { setError('Failed to save. Try again.') }
    finally { setSaving(false) }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Profile</h1>
        <p className="text-[14px] font-semibold mt-0.5" style={{ color: '#FF6A20' }}>Manage your account information</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="space-y-5">

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-[13px] font-semibold text-zinc-500">Account Information</p>
        </div>

        {/* Avatar row */}
        <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <ImageIcon className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-zinc-400 w-24 shrink-0">Avatar</span>
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-full overflow-hidden shrink-0" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
              {me?.avatar_url ? (
                <img src={me.avatar_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[11px] font-bold text-zinc-400">{initials(me?.name || '')}</div>
              )}
            </div>
            <button onClick={() => setPickerOpen(true)}
              className="text-[12px] font-semibold px-3 py-1.5 rounded-lg transition-colors"
              style={{ color: '#FF6A20', border: '1px solid rgba(255,77,0,0.2)', background: 'rgba(255,77,0,0.06)' }}>
              Change avatar
            </button>
          </div>
        </div>

        {/* Name row — editable */}
        <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <User className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-zinc-400 w-24 shrink-0">Name</span>
          {editing ? (
            <div className="flex items-center gap-2 flex-1">
              <input
                autoFocus
                value={nameVal}
                onChange={e => setNameVal(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') saveN(); if (e.key === 'Escape') setEditing(false) }}
                className="flex-1 px-3 py-1.5 rounded-lg text-[13px] text-zinc-800 outline-none"
                style={{ background: '#f1f5f9', border: '1px solid rgba(255,77,0,0.35)' }}
              />
              <button onClick={saveN} disabled={saving}
                className="px-3 py-1.5 rounded-lg text-[12px] font-semibold text-zinc-900 transition-all disabled:opacity-40"
                style={{ background: '#FF4D00' }}>
                {saving ? '...' : 'Save'}
              </button>
              <button onClick={() => setEditing(false)} className="px-3 py-1.5 rounded-lg text-[12px] text-zinc-400 hover:text-zinc-500 transition-colors"
                style={{ border: '1px solid #e2e8f0' }}>Cancel</button>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-1">
              <span className="text-[13px] text-zinc-600">{me?.name || '---'}</span>
              <button onClick={() => { setNameVal(me?.name || ''); setEditing(true) }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all"
                style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
                ✎ Edit
              </button>
            </div>
          )}
        </div>
        {error && <p className="px-5 pb-2 text-[11px] text-red-400/80">{error}</p>}

        {/* Email — read only */}
        <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <Mail className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-zinc-400 w-24 shrink-0">Email</span>
          <span className="text-[13px] text-zinc-600">{me?.email || '---'}</span>
        </div>

        {/* Member Since — read only */}
        <div className="flex items-center gap-4 px-5 py-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <Calendar className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-zinc-400 w-24 shrink-0">Member Since</span>
          <span className="text-[13px] text-zinc-600">{fmtDate(me?.member_since, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-[13px] font-semibold text-zinc-500">Security</p>
        </div>
        <ChangePasswordRow email={me?.email} />
      </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        <SidebarInfoCard icon={Zap} title="What this page shows" color="#7C3AED">
          <TipList color="#7C3AED" tips={[
            'Your account name, email, and member-since date',
            'Change your password here at any time',
            'Accounts can only be created from within the desktop app',
          ]} />
        </SidebarInfoCard>

        <SidebarInfoCard icon={ShieldCheck} title="Account security" color="#16a34a">
          <TipList color="#16a34a" tips={[
            'Use a unique password you do not reuse on other sites',
            'Never share your login or activation codes with anyone',
            "We'll never ask for your password over email or support chat",
          ]} />
        </SidebarInfoCard>
      </div>
      </div>

      <AnimatePresence>
        {pickerOpen && (
          <AvatarPicker
            currentUrl={me?.avatar_url ?? null}
            onSelect={url => onAvatarUpdated(url)}
            onClose={() => setPickerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Updates & Alerts ──────────────────────────────────────────────────────────

interface WebNotif { id: string; title: string; message: string; type: string; created_at: string | null; read: boolean }
interface AppVersion { version: string; download_url: string; release_notes: string; pub_date: string }

type EventKind = 'notif' | 'device_login' | 'payment' | 'plan' | 'trial' | 'app_update'
interface TimelineEvent {
  id: string
  kind: EventKind
  title: string
  detail: string
  date: string | null
  read: boolean
  notifId?: string
  accent: string
  Icon: React.ElementType
}

function UpdatesTab({ subscription, devices }: {
  me?: Me | null
  subscription: Subscription | null
  devices: Device[]
}) {
  const [notifs, setNotifs] = useState<WebNotif[]>([])
  const [version, setVersion] = useState<AppVersion | null>(null)
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [localRead, setLocalRead] = useState<Set<string>>(new Set())
  const [selectMode, setSelectMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    void (async () => {
      try {
        const [nd, vd] = await Promise.all([
          apiFetch('/api/auth/notifications'),
          apiFetch('/api/version'),
        ])
        setNotifs(nd.notifications || [])
        setVersion(vd)
      } catch {}
      finally { setLoading(false) }
    })()
  }, [])

  const markRead = async (notifId: string) => {
    if (localRead.has(notifId)) return
    setLocalRead(prev => new Set(prev).add(notifId))
    try { await apiFetch('/api/auth/notifications/mark-read', { method: 'POST', body: JSON.stringify({ notification_ids: [notifId] }) }) } catch {}
  }

  const markAllRead = async () => {
    const ids = notifs.filter(n => !n.read && !localRead.has(n.id)).map(n => n.id)
    if (!ids.length) return
    setLocalRead(prev => { const s = new Set(prev); ids.forEach(id => s.add(id)); return s })
    try { await apiFetch('/api/auth/notifications/mark-read', { method: 'POST', body: JSON.stringify({ notification_ids: ids }) }) } catch {}
  }

  const toggleSelected = (notifId: string) => {
    setSelectedIds(prev => {
      const s = new Set(prev)
      if (s.has(notifId)) s.delete(notifId); else s.add(notifId)
      return s
    })
  }

  const deleteSelected = async () => {
    if (!selectedIds.size || deleting) return
    setDeleting(true)
    const ids = Array.from(selectedIds)
    try {
      await apiFetch('/api/auth/notifications/delete', { method: 'POST', body: JSON.stringify({ notification_ids: ids }) })
      setNotifs(prev => prev.filter(n => !selectedIds.has(n.id)))
      setSelectedIds(new Set())
      setSelectMode(false)
    } catch {} finally { setDeleting(false) }
  }

  const deleteOne = async (notifId: string) => {
    if (deleting) return
    setDeleting(true)
    try {
      await apiFetch('/api/auth/notifications/delete', { method: 'POST', body: JSON.stringify({ notification_ids: [notifId] }) })
      setNotifs(prev => prev.filter(n => n.id !== notifId))
    } catch {} finally { setDeleting(false) }
  }

  const deleteAll = async () => {
    if (deleting || !notifs.length) return
    setDeleting(true)
    try {
      await apiFetch('/api/auth/notifications/delete-all', { method: 'POST' })
      setNotifs([])
      setSelectedIds(new Set())
      setSelectMode(false)
    } catch {} finally { setDeleting(false) }
  }

  // Build unified timeline from all sources
  const timeline: TimelineEvent[] = [
    // Admin notifications
    ...notifs.map(n => ({
      id: `notif-${n.id}`,
      kind: 'notif' as EventKind,
      title: n.title,
      detail: n.message,
      date: n.created_at,
      read: n.read || localRead.has(n.id),
      notifId: n.id,
      accent: n.type === 'warning' ? '#ef4444' : n.type === 'update' ? '#FF8C00' : '#FF4D00',
      Icon: n.type === 'warning' ? AlertTriangle : n.type === 'update' ? DownloadIcon : n.type === 'promo' ? Gift : Info,
    })),
    // Device logins
    ...devices.map(d => ({
      id: `device-${d.id}`,
      kind: 'device_login' as EventKind,
      title: `Device signed in`,
      detail: `${d.device_name || 'Unknown device'} · ${d.cpu_model || ''} · ID: ${d.hardware_id_short}`,
      date: d.registered_at,
      read: true,
      accent: '#7C6AF7',
      Icon: Monitor,
    })),
    // Payments
    ...(subscription?.payments ?? []).map(p => ({
      id: `pay-${p.id}`,
      kind: 'payment' as EventKind,
      title: `Payment received`,
      detail: `${p.plan} · ${p.currency === 'INR' ? '₹' : '$'}${(p.amount / 100).toFixed(2)} · ${p.payment_provider} · #${p.invoice_number || p.id.slice(0, 8)}`,
      date: p.created_at,
      read: true,
      accent: '#22c55e',
      Icon: CreditCard,
    })),
    // Plan / subscription state
    ...(subscription?.expires_at ? [{
      id: 'plan-expiry',
      kind: 'plan' as EventKind,
      title: subscription.is_active ? `${subscription.plan_label} active` : `${subscription.plan_label} expired`,
      detail: subscription.is_active
        ? `Renews / expires on ${fmtDate(subscription.expires_at, { month: 'long', day: 'numeric', year: 'numeric' })}`
        : `Expired on ${fmtDate(subscription.expires_at, { month: 'long', day: 'numeric', year: 'numeric' })}`,
      date: subscription.issued_at || subscription.expires_at,
      read: true,
      accent: subscription.is_active ? '#FF4D00' : '#ef4444',
      Icon: subscription.is_active ? Crown : AlertTriangle,
    }] : []),
    // Free trial
    ...(subscription?.tier === 'free_trial' ? [{
      id: 'trial',
      kind: 'trial' as EventKind,
      title: 'Free trial active',
      detail: subscription.expires_at
        ? `Trial ends ${fmtDate(subscription.expires_at, { month: 'long', day: 'numeric', year: 'numeric' })}`
        : 'Trial is active',
      date: subscription.issued_at || subscription.expires_at,
      read: true,
      accent: '#FF8C00',
      Icon: Gift,
    }] : []),
    // App update
    ...(version ? [{
      id: 'app-version',
      kind: 'app_update' as EventKind,
      title: `Orieon v${version.version} released`,
      detail: version.release_notes || 'New version available',
      date: version.pub_date,
      read: true,
      accent: '#60a5fa',
      Icon: Zap,
    }] : []),
  ].sort((a, b) => {
    if (!a.date) return 1
    if (!b.date) return -1
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  const unread = timeline.filter(e => !e.read).length
  const [activeFilter, setActiveFilter] = useState<EventKind | 'all'>('all')

  const kindLabel: Record<EventKind, string> = {
    notif: 'Announcements',
    device_login: 'Devices',
    payment: 'Payments',
    plan: 'Plan',
    trial: 'Trial',
    app_update: 'Releases',
  }

  const kindAccent: Record<EventKind, string> = {
    notif: '#FF4D00',
    device_login: '#7C6AF7',
    payment: '#22c55e',
    plan: '#FF4D00',
    trial: '#FF8C00',
    app_update: '#60a5fa',
  }

  const filters: Array<{ key: EventKind | 'all'; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'notif', label: 'Announcements' },
    { key: 'app_update', label: 'Releases' },
    { key: 'payment', label: 'Payments' },
    { key: 'device_login', label: 'Devices' },
    { key: 'plan', label: 'Plan' },
  ]

  const visible = activeFilter === 'all' ? timeline : timeline.filter(e => e.kind === activeFilter)

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="h-5 w-5 animate-spin" style={{ color: 'rgba(255,77,0,0.5)' }} />
    </div>
  )

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-zinc-900 tracking-tight">Updates & Alerts</h1>
        <p className="text-[14px] font-semibold mt-0.5" style={{ color: '#FF6A20' }}>All account activity, releases, and notifications in one place · <span className="font-normal text-zinc-400">showing your most recent 30</span></p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="space-y-5">

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {filters.map(f => {
            const isActive = activeFilter === f.key
            const acc = f.key === 'all' ? '#FF4D00' : kindAccent[f.key as EventKind]
            const count = f.key === 'all' ? timeline.length : timeline.filter(e => e.kind === f.key).length
            if (count === 0 && f.key !== 'all') return null
            return (
              <button key={f.key} onClick={() => setActiveFilter(f.key)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all"
                style={{
                  background: isActive ? acc : '#f8fafc',
                  border: `1px solid ${isActive ? acc : '#e2e8f0'}`,
                  color: isActive ? '#fff' : '#52525b',
                  boxShadow: isActive ? `0 3px 10px -2px ${acc}80` : 'none',
                }}>
                {f.label}
                <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold"
                  style={{ background: isActive ? 'rgba(255,255,255,0.3)' : acc, color: isActive ? '#fff' : '#fff' }}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {selectMode ? (
            <>
              <span className="text-[11px] text-zinc-400">{selectedIds.size} selected</span>
              <button onClick={deleteSelected} disabled={!selectedIds.size || deleting}
                className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-40"
                style={{ color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)', background: 'rgba(239,68,68,0.06)' }}>
                <Trash2 className="h-3 w-3" /> Delete selected
              </button>
              <button onClick={() => { setSelectMode(false); setSelectedIds(new Set()) }}
                className="text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors text-zinc-500"
                style={{ border: '1px solid #e2e8f0' }}>
                Cancel
              </button>
            </>
          ) : (
            <>
              {unread > 0 && (
                <button onClick={markAllRead} className="text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors"
                  style={{ color: '#FF6A20', border: '1px solid rgba(255,77,0,0.2)', background: 'rgba(255,77,0,0.06)' }}>
                  Mark all read
                </button>
              )}
              {notifs.length > 0 && (
                <>
                  <button onClick={() => setSelectMode(true)}
                    className="text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors text-zinc-500"
                    style={{ border: '1px solid #e2e8f0' }}>
                    Select
                  </button>
                  <button onClick={deleteAll} disabled={deleting}
                    className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-40"
                    style={{ color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)', background: 'rgba(239,68,68,0.06)' }}>
                    <Trash2 className="h-3 w-3" /> Delete all
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {(() => {
        const notifRows = visible.filter(ev => ev.kind === 'notif' || ev.kind === 'app_update')
        const activityRows = visible.filter(ev => ev.kind === 'device_login' || ev.kind === 'payment' || ev.kind === 'plan' || ev.kind === 'trial')

        const renderRow = (ev: TimelineEvent) => {
          const isOpen = expandedId === ev.id
          const canDelete = !!ev.notifId
          const isSelected = ev.notifId ? selectedIds.has(ev.notifId) : false
          return (
            <div key={ev.id}
              className="px-5 py-4 cursor-pointer hover:bg-white/[0.015] transition-colors"
              onClick={() => {
                if (selectMode) {
                  if (ev.notifId) toggleSelected(ev.notifId)
                  return
                }
                setExpandedId(isOpen ? null : ev.id)
                if (!ev.read && ev.notifId) markRead(ev.notifId)
              }}
            >
              <div className="flex items-start gap-3">
                {selectMode && canDelete && (
                  <div className="shrink-0 pt-1.5">
                    <div className="w-4 h-4 rounded flex items-center justify-center transition-colors"
                      style={{ background: isSelected ? '#FF4D00' : 'transparent', border: `1.5px solid ${isSelected ? '#FF4D00' : '#cbd5e1'}` }}>
                      {isSelected && <CheckCircle className="h-3 w-3 text-white" />}
                    </div>
                  </div>
                )}
                {/* Icon */}
                <div className="relative shrink-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      background: ev.read ? '#f8fafc' : `${ev.accent}18`,
                      border: `1px solid ${ev.read ? '#e2e8f0' : ev.accent + '33'}`,
                    }}>
                    <ev.Icon className="h-3.5 w-3.5" style={{ color: ev.read ? '#94a3b8' : ev.accent }} />
                  </div>
                  {!ev.read && <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full" style={{ background: ev.accent }} />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="shrink-0 text-[9px] font-bold uppercase tracking-[0.14em] px-1.5 py-0.5 rounded"
                        style={{ background: `${ev.accent}14`, color: ev.accent }}>
                        {kindLabel[ev.kind].replace(/s$/, '')}
                      </span>
                      <p className="text-[13px] font-semibold truncate" style={{ color: ev.read ? '#94a3b8' : '#1e293b' }}>
                        {ev.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {ev.date && <span className="text-[11px] text-zinc-400">{fmtDate(ev.date)}</span>}
                      {!selectMode && canDelete && (
                        <button onClick={e => { e.stopPropagation(); deleteOne(ev.notifId!) }}
                          className="p-1 rounded-md text-zinc-300 hover:text-red-500 hover:bg-red-50 transition-colors">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                      {!selectMode && (
                        <ChevronDown className="h-3 w-3 text-zinc-400 transition-transform"
                          style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">{ev.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )
        }

        const showNotifCard = activeFilter === 'all' ? true : notifRows.length > 0
        const showActivityCard = activeFilter === 'all' ? true : activityRows.length > 0

        return (
          <div className="space-y-5">
            {/* Notifications & releases — product-wide, not personal account history */}
            {showNotifCard && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
                <div className="px-5 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <p className="text-[12px] font-semibold text-zinc-500">Notifications & Releases</p>
                </div>
                {notifRows.length === 0 ? (
                  <div className="py-12 text-center">
                    <Bell className="h-7 w-7 text-zinc-400 mx-auto mb-2.5" />
                    <p className="text-[13px] text-zinc-400">No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.04]">{notifRows.map(renderRow)}</div>
                )}
              </div>
            )}

            {/* Account activity — read-only, not individually deletable */}
            {showActivityCard && (
              <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
                <div className="px-5 py-3.5" style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <p className="text-[12px] font-semibold text-zinc-500">Account Activity</p>
                </div>
                {activityRows.length === 0 ? (
                  <div className="py-12 text-center">
                    <Clock className="h-7 w-7 text-zinc-400 mx-auto mb-2.5" />
                    <p className="text-[13px] text-zinc-400">Nothing here</p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.04]">{activityRows.map(renderRow)}</div>
                )}
              </div>
            )}

            {!showNotifCard && !showActivityCard && (
              <div className="rounded-2xl overflow-hidden py-16 text-center" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
                <Bell className="h-8 w-8 text-zinc-400 mx-auto mb-3" />
                <p className="text-[13px] text-zinc-400">Nothing here</p>
              </div>
            )}
          </div>
        )
      })()}
      </div>

      {/* Sidebar */}
      <div className="space-y-5">
        {version && (
          <SidebarInfoCard icon={DownloadIcon} title="Current Version" color="#16a34a">
            <p className="text-[22px] font-bold text-zinc-800 leading-none">v{version.version}</p>
            <p className="text-[11.5px] text-zinc-400 mt-1.5">Latest available release. The app checks for updates automatically on launch.</p>
          </SidebarInfoCard>
        )}

        <SidebarInfoCard icon={Zap} title="What this page shows" color="#7C3AED">
          <TipList color="#7C3AED" tips={[
            'Admin notifications, new releases, and device sign-in alerts, all in one timeline',
            'Filter by type using the pills above the list',
            'Click any entry to expand its full details',
          ]} />
        </SidebarInfoCard>

        <SidebarInfoCard icon={Info} title="About this list">
          <TipList tips={[
            'Shows your 30 most recent notifications',
            'Some notifications are time-limited and stop appearing after their window passes',
            'Use "Mark all read" to clear the unread count',
            'Hover a notification to delete it, or use "Select" to remove several at once',
          ]} />
        </SidebarInfoCard>
      </div>
      </div>
    </div>
  )
}

// ── Dashboard shell ────────────────────────────────────────────────────────────

function Dashboard({ name, onLogout }: { name: string; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>('overview')
  const [me, setMe] = useState<Me | null>(null)
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [devices, setDevices] = useState<Device[]>([])
  const [removalRequests, setRemovalRequests] = useState<RemovalRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [removalDevice, setRemovalDevice] = useState<Device | null>(null)
  const [unreadNotifs, setUnreadNotifs] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [meData, subData, devData, reqData] = await Promise.all([
        apiFetch('/api/auth/me'),
        apiFetch('/api/payment/my-subscription').catch(() => null),
        apiFetch('/api/auth/devices'),
        apiFetch('/api/auth/device-removal-requests'),
      ])
      setMe(meData)
      setSubscription(subData)
      setDevices(devData.devices || [])
      setRemovalRequests(reqData.requests || [])
      const notifData = await apiFetch('/api/auth/notifications').catch(() => ({ notifications: [] }))
      setUnreadNotifs((notifData.notifications as any[]).filter((n: any) => !n.read).length)
    } catch { onLogout() }
    finally { setLoading(false) }
  }, [onLogout])

  useEffect(() => { load() }, [load])

  const tier = subscription?.tier
  const tierLabel = tier === 'premium' ? 'PRO' : tier === 'free_trial' ? 'TRIAL' : 'FREE'

  return (
    <div className="min-h-screen flex" style={{
      background: '#f8fafc',
      backgroundImage: `
        radial-gradient(ellipse at 10% 20%, rgba(255,77,0,0.10) 0%, transparent 40%),
        radial-gradient(ellipse at 85% 75%, rgba(120,60,255,0.08) 0%, transparent 38%),
        radial-gradient(ellipse at 55% 10%, rgba(255,120,40,0.06) 0%, transparent 30%)
      `,
    }}>
      <Sidebar tab={tab} setTab={t => { setTab(t); setSidebarOpen(false) }} name={me?.name || name || ''} avatarUrl={me?.avatar_url} tier={tierLabel} onLogout={onLogout} unreadNotifs={unreadNotifs} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 overflow-y-auto min-w-0 relative">
        {tab === 'feedback' && (
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'url(/feedback-panel-bg.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'top center',
              backgroundRepeat: 'no-repeat',
              zIndex: 0,
            }} />
        )}
        {/* Mobile top bar */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 py-3.5" style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid #e2e8f0' }}>
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg" style={{ background: 'rgba(255,140,0,0.12)' }}>
            <Menu className="h-4 w-4" style={{ color: '#FF8C00' }} />
          </button>
          <img src="/orieon-logo-black-200.png" alt="Orieon" className="h-6 w-auto" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <span className="font-bold text-[15px] tracking-tight text-zinc-800">Orieon</span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center min-h-screen">
            <Loader2 className="h-6 w-6 animate-spin" style={{ color: 'rgba(255,77,0,0.6)' }} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`relative z-10 p-4 sm:p-6 lg:p-8 ${tab === 'feedback' ? 'max-w-[1500px]' : 'max-w-[1300px]'}`}
            >
              {tab === 'overview' && <OverviewTab me={me} subscription={subscription} setTab={setTab} />}
              {tab === 'devices' && <DevicesTab me={me} devices={devices} removalRequests={removalRequests} onRequestRemoval={setRemovalDevice} onDevicesChanged={load} />}
              {tab === 'billing' && <BillingTab subscription={subscription} />}
              {tab === 'updates' && <UpdatesTab me={me} subscription={subscription} devices={devices} />}
              {tab === 'feedback' && <FeedbackTab subscription={subscription} />}
              {tab === 'profile' && <ProfileTab me={me} onNameUpdated={n => { setMe(m => m ? { ...m, name: n } : m) }} onAvatarUpdated={url => { setMe(m => m ? { ...m, avatar_url: url } : m) }} />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <AnimatePresence>
        {removalDevice && (
          <RemovalModal
            device={removalDevice}
            onClose={() => setRemovalDevice(null)}
            onDone={() => { setRemovalDevice(null); load() }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Entry ──────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [name, setName] = useState('')

  if (!token) return <LoginScreen onLogin={(t, n) => { setToken(t); setName(n) }} />
  return <Dashboard name={name} onLogout={() => { localStorage.removeItem(TOKEN_KEY); setToken(null); setName('') }} />
}



