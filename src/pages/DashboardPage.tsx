import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Monitor, FileText, User, LogOut,
  Loader2, AlertTriangle, Eye, EyeOff, ChevronRight,
  Crown, Star, Send, X, Clock, CheckCircle, XCircle,
  Mail, Calendar, Lock, ArrowRight, CreditCard, Bell,
  Info, Download as DownloadIcon, Gift, ChevronDown, Zap,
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

interface Me { name: string; email: string; member_since: string; devices_used: number; devices_limit: number }
interface Subscription { tier: string; is_active: boolean; plan_label: string; expires_at: string | null; payments: Payment[] }
interface Payment { id: string; plan: string; amount: number; currency: string; status: string; created_at: string; invoice_number: string; payment_provider: string }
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
  return <span className="text-[11px] text-slate-400">{status}</span>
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
      <span className="absolute text-[12px] font-bold text-slate-600">{pct}%</span>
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
          <p className="text-[14px] font-semibold text-slate-800">Request Device Removal</p>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-300 hover:text-slate-500 transition-colors"><X className="h-4 w-4" /></button>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div className="rounded-xl p-3.5 space-y-2 text-[12px]" style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <div className="flex justify-between"><span className="text-slate-400">Device</span><span className="text-slate-500">{device.device_name || 'Unknown'}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Hardware ID</span><code className="text-slate-400 font-mono text-[11px]">{device.hardware_id_short}</code></div>
          </div>
          <div className="rounded-xl px-3.5 py-3 text-[12px] leading-relaxed" style={{ background: 'rgba(234,179,8,0.04)', border: '1px solid rgba(234,179,8,0.12)', color: 'rgba(234,179,8,0.75)' }}>
            Our team reviews all requests within 24 hours. You cannot remove devices directly for account security.
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Reason <span style={{ color: '#FF4D00' }}>*</span></label>
            <textarea value={reason} onChange={e => setReason(e.target.value)} rows={3}
              placeholder="e.g. I no longer use this device / Switching to a new machine..."
              className="w-full px-3.5 py-2.5 rounded-xl text-[12px] text-slate-600 placeholder:text-slate-300 outline-none resize-none"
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
          <button onClick={onClose} className="px-4 rounded-xl text-[12px] text-slate-400 hover:text-slate-500 transition-colors"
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

  const dismissSignupNotice = () => {
    if (dontRemind) localStorage.setItem(SIGNUP_NOTICE_DISMISSED_KEY, '1')
    setShowSignupNotice(false)
  }

  const highlights = [
    { Icon: Mail, title: 'AI Translate', sub: 'Instantly translate subtitles into 100+ languages.' },
    { Icon: FileText, title: 'AI Transcribe', sub: 'Accurate transcripts with speaker detection.' },
    { Icon: Monitor, title: 'AI Chat with Video', sub: 'Ask questions and get answers based on the video content.' },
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
      <img src="/dashboard-bg.webp" alt="" aria-hidden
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
            Play videos with AI superpowers. Translate, transcribe, and chat with any video using intelligent subtitles.
          </p>
          <div className="grid gap-4 max-w-[500px]">
            {highlights.map(({ Icon, title, sub }, index) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl px-4 py-4"
                style={{
                  background: index === 1 ? '#f1f5f9' : '#ffffff',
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
                <p className="text-[12px] mt-1" style={{ color: '#94a3b8' }}>Use the same credentials as your desktop app.</p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium" style={{ color: '#64748b' }}>
                <CheckCircle className="h-3.5 w-3.5 text-[#FF7A1A]" />
                Secure
              </div>
            </div>

            {/* Centered heading */}
            <div className="text-center mb-7">
              <h1 className="text-[28px] font-bold mb-2" style={{ color: '#0f172a' }}>Welcome back</h1>
              <p className="text-[14px]" style={{ color: '#94a3b8' }}>Sign in to manage your Orieon devices, billing, and account.</p>
            </div>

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
                    onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)'; e.target.style.background = '#f8fafc' }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc' }} />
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
                    onFocus={e => { e.target.style.borderColor = 'rgba(255,122,26,0.62)'; e.target.style.background = '#f8fafc' }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc' }} />
                  <button type="button" onClick={() => setShowPw(s => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: '#cbd5e1' }}>
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex justify-end mt-2">
                  <a href="/account" className="text-[12px] font-medium transition-colors" style={{ color: '#FF6A20' }}>Forgot password?</a>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl text-[13px]"
                  style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.15)', color: '#f87171' }}>
                  <AlertTriangle className="h-4 w-4 shrink-0" />{error}
                </div>
              )}

              {/* Sign in button — orange to pink gradient like ref */}
              <button type="submit" disabled={loading || !email || !password}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-[15px] text-slate-900 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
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
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

type Tab = 'overview' | 'devices' | 'billing' | 'profile' | 'updates'

const NAV: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'devices', label: 'Devices', icon: Monitor },
  { key: 'billing', label: 'Billing', icon: FileText },
  { key: 'updates', label: 'Updates & Alerts', icon: Bell },
  { key: 'profile', label: 'Profile', icon: User },
]

function Sidebar({ tab, setTab, name, tier, onLogout, unreadNotifs }: { tab: Tab; setTab: (t: Tab) => void; name: string; tier: string; onLogout: () => void; unreadNotifs?: number }) {
  return (
    <aside className="w-[240px] shrink-0 flex flex-col h-screen sticky top-0"
      style={{ background: '#ffffff', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderRight: '1px solid #e2e8f0' }}>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 pt-6 pb-5 shrink-0">
        <img src="/orieon-logo.png" alt="Orieon" className="h-8 w-auto" style={{ mixBlendMode: 'screen' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
        <span className="font-bold text-[17px] tracking-tight text-slate-800">Orieon</span>
      </div>

      {/* User card */}
      <div className="mx-3 mb-4 rounded-2xl p-3.5 shrink-0"
        style={{ background: 'rgba(255,77,0,0.06)', border: '1px solid rgba(255,77,0,0.12)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-[14px]"
            style={{ background: 'linear-gradient(135deg, rgba(255,77,0,0.3), rgba(255,120,40,0.15))', color: '#FF6A20', border: '1px solid rgba(255,77,0,0.25)' }}>
            {initials(name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-slate-800 truncate">{name || '---'}</p>
            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider"
              style={{
                background: tier === 'PRO' ? 'rgba(255,77,0,0.2)' : '#e2e8f0',
                color: tier === 'PRO' ? '#FF6A20' : '#94a3b8',
                border: tier === 'PRO' ? '1px solid rgba(255,77,0,0.25)' : '1px solid #e2e8f0',
              }}>{tier}</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Menu</p>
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
                style={{ background: active ? 'rgba(255,77,0,0.12)' : '#f1f5f9' }}>
                <Icon className="h-3.5 w-3.5" style={{ color: active ? '#FF6A20' : '#94a3b8' }} />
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
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] text-slate-400 hover:text-slate-500 transition-colors">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#f8fafc' }}>
            <ArrowRight className="h-3.5 w-3.5 -rotate-45" />
          </div>
          Visit Website
        </a>
        <button onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] text-slate-400 hover:text-red-400/70 transition-colors">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#f8fafc' }}>
            <LogOut className="h-3.5 w-3.5" />
          </div>
          Sign Out
        </button>
      </div>
    </aside>
  )
}

// ── Overview ───────────────────────────────────────────────────────────────────

function OverviewTab({ me, subscription, setTab }: { me: Me | null; subscription: Subscription | null; setTab: (t: Tab) => void }) {
  const isActive = subscription?.is_active ?? false
  const tier = subscription?.tier
  const tierLabel = tier === 'premium' ? 'Premium' : tier === 'free_trial' ? 'Free Trial' : 'Free'
  const used = me?.devices_used ?? 0
  const limit = me?.devices_limit ?? 5

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">Overview</h1>
        <p className="text-[14px] text-slate-400 mt-0.5">Welcome back, {me?.name?.split(' ')[0] ?? ''}!</p>
      </div>

      {/* 3 stat cards */}
      <div className="grid grid-cols-3 gap-4">
        {/* Current Plan */}
        <div className="rounded-2xl p-5" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <LayoutDashboard className="h-4 w-4 text-[#FF4D00]" />
            </div>
            <span className="text-[12px] text-slate-400">Current Plan</span>
          </div>
          <p className="text-[22px] font-bold text-slate-800 leading-none">{tierLabel}</p>
          <p className="text-[12px] text-slate-400 mt-1.5">Up to {limit} devices</p>
        </div>

        {/* Devices Used */}
        <div className="rounded-2xl p-5" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,77,0,0.1)', border: '1px solid rgba(255,77,0,0.15)' }}>
              <Monitor className="h-4 w-4 text-[#FF4D00]" />
            </div>
            <span className="text-[12px] text-slate-400">Devices Used</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[22px] font-bold text-slate-800 leading-none">{used} of {limit}</p>
              <p className="text-[12px] text-slate-400 mt-1.5">{limit > 0 ? Math.round((used / limit) * 100) : 0}% of your limit</p>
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
            <span className="text-[12px] text-slate-400">Member Since</span>
          </div>
          <p className="text-[22px] font-bold text-slate-800 leading-none">{me?.member_since ? fmtDate(me.member_since, { month: 'short', day: 'numeric', year: 'numeric' }) : '---'}</p>
          <p className="text-[12px] text-slate-400 mt-1.5">{me?.member_since ? monthsAgo(me.member_since) : ''}</p>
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
            <span className="text-[16px] font-bold text-slate-800">{tierLabel} Plan</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
              style={{
                background: isActive ? 'rgba(34,197,94,0.12)' : '#e2e8f0',
                color: isActive ? '#22c55e' : '#94a3b8',
              }}>
              {isActive ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>
          <p className="text-[13px] text-slate-400">
            {isActive ? 'Your subscription is active.' : 'No active subscription.'}
            {subscription?.expires_at && (
              <> Expires on <strong className="text-slate-500">{fmtDate(subscription.expires_at, { month: 'long', day: 'numeric', year: 'numeric' })}</strong></>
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
      <div className="grid grid-cols-2 gap-4">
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
              <p className="text-[13px] font-semibold text-slate-600 group-hover:text-slate-800 transition-colors">{label}</p>
              <p className="text-[12px] text-slate-400 mt-0.5">{sub}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 transition-colors" style={{ color: 'rgba(255,77,0,0.5)' }} />
          </button>
        ))}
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
          <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">Devices</h1>
          <p className="text-[14px] mt-0.5" style={{ color: '#FF4D00' }}>{me?.devices_used ?? 0} of {me?.devices_limit ?? 5} used</p>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        {devices.length === 0 ? (
          <div className="py-16 text-center">
            <Monitor className="h-8 w-8 text-slate-300 mx-auto mb-3" />
            <p className="text-[13px] text-slate-300">No devices registered</p>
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
                          className="flex-1 px-2.5 py-1 rounded-lg text-[12px] text-slate-800 outline-none"
                          style={{ background: '#f1f5f9', border: '1px solid rgba(255,77,0,0.35)' }}
                        />
                        <button onClick={() => saveDeviceName(d.id)} disabled={savingId === d.id}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-900 disabled:opacity-40"
                          style={{ background: '#FF4D00' }}>
                          {savingId === d.id ? '...' : 'Save'}
                        </button>
                        <button onClick={() => setEditingId(null)} className="px-2 py-1 rounded-lg text-[11px] text-slate-400 hover:text-slate-500"
                          style={{ border: '1px solid #e2e8f0' }}>✕</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <p className="text-[13px] font-semibold text-slate-600">{d.device_name || 'Unknown device'}</p>
                        <button onClick={() => { setEditVal(d.device_name || ''); setEditingId(d.id); setEditError('') }}
                          className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition-all"
                          style={{ background: 'rgba(255,77,0,0.10)', color: '#FF7A40', border: '1px solid rgba(255,77,0,0.2)' }}>
                          ✎ Rename
                        </button>
                      </div>
                    )}
                  </div>
                  {editingId === d.id && editError && <p className="text-[11px] text-red-400/80 mt-0.5">{editError}</p>}
                  <p className="text-[12px] text-slate-400">{d.cpu_model || 'Unknown CPU'}</p>
                  <div className="flex items-center gap-5 mt-1">
                    <div>
                      <p className="text-[10px] text-slate-300">Registered</p>
                      <p className="text-[11px] font-medium text-slate-400">{fmtDate(d.registered_at)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-300">Last Seen</p>
                      <p className="text-[11px] font-medium text-slate-400">{fmtDateTime(d.last_seen)}</p>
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
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ background: '#f8fafc', color: '#cbd5e1', border: '1px solid #e2e8f0' }}>No Request</span>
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
            <span className="text-[13px] font-semibold text-slate-500">Removal Requests History</span>
            <ChevronRight className="h-4 w-4 text-slate-300 transition-transform duration-200"
              style={{ transform: historyOpen ? 'rotate(90deg)' : 'none' }} />
          </button>
          {historyOpen && (
            <>
              <div className="grid px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300"
                style={{ gridTemplateColumns: '1fr 1.2fr 90px 1.2fr 20px', borderBottom: '1px solid #e2e8f0' }}>
                <span>Device</span><span>Requested On</span><span>Status</span><span>Reviewed On</span><span />
              </div>
              {removalRequests.map((r, i) => (
                <div key={r.id} className="grid items-center px-5 py-3 text-[12px] hover:bg-white/[0.02] transition-colors"
                  style={{ gridTemplateColumns: '1fr 1.2fr 90px 1.2fr 20px', borderBottom: i < removalRequests.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                  <span className="text-slate-500 font-medium truncate pr-2">{r.device_name || 'Unknown'}</span>
                  <span className="text-slate-400">{fmtDateTime(r.created_at)}</span>
                  <span><StatusBadge status={r.status} /></span>
                  <span className="text-slate-400">{r.resolved_at ? fmtDateTime(r.resolved_at) : '---'}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  )
}

// ── Billing ────────────────────────────────────────────────────────────────────

function BillingTab({ subscription }: { subscription: Subscription | null }) {
  const payments = subscription?.payments ?? []
  const [page, setPage] = useState(1)
  const perPage = 8
  const totalPages = Math.ceil(payments.length / perPage)
  const visible = payments.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">Billing</h1>
        <p className="text-[14px] text-slate-400 mt-0.5">Payment history and invoices</p>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        {payments.length === 0 ? (
          <div className="py-16 text-center">
            <CreditCard className="h-8 w-8 text-slate-300 mx-auto mb-3" />
            <p className="text-[13px] text-slate-300">No payments yet</p>
          </div>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  {['Invoice #', 'Plan', 'Amount', 'Date', 'Status'].map(h => (
                    <th key={h} className="text-left px-5 py-3.5 text-[11px] font-semibold text-slate-300 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((p, i) => (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors"
                    style={{ borderBottom: i < visible.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                    <td className="px-5 py-3.5"><code className="text-slate-400 font-mono text-[11px]">{p.invoice_number || p.id.slice(0, 12)}</code></td>
                    <td className="px-5 py-3.5 text-[12px] text-slate-500">{p.plan}</td>
                    <td className="px-5 py-3.5 text-[12px] font-semibold text-slate-600">
                      {p.currency === 'INR' ? '₹' : '$'}{(p.amount / 100).toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5 text-[12px] text-slate-400">{fmtDate(p.created_at)}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={p.status === 'captured' ? 'paid' : p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 px-5 py-4" style={{ borderTop: '1px solid #e2e8f0' }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-500 disabled:opacity-30 transition-colors"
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
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  style={{ border: '1px solid #e2e8f0' }}>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </>
        )}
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
          <p className="text-[13px] font-medium text-slate-500">Change Password</p>
          <p className="text-[12px] text-slate-400">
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
            className="w-40 px-3 py-1.5 rounded-lg text-[13px] text-slate-800 outline-none tracking-[0.2em] text-center"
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
            className="text-[11px] text-slate-300 hover:text-slate-400 transition-colors ml-1">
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
              className="w-44 pr-8 px-3 py-1.5 rounded-lg text-[13px] text-slate-800 outline-none"
              style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}
            />
            <button onClick={() => setShowPw(p => !p)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors">
              {showPw ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </button>
          </div>
          <input
            type={showPw ? 'text' : 'password'}
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && setPassword()}
            placeholder="Confirm password"
            className="w-44 px-3 py-1.5 rounded-lg text-[13px] text-slate-800 outline-none"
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

function ProfileTab({ me, onNameUpdated }: { me: Me | null; onNameUpdated: (name: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [nameVal, setNameVal] = useState(me?.name || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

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
        <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">Profile</h1>
        <p className="text-[14px] text-slate-400 mt-0.5">Manage your account information</p>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-[13px] font-semibold text-slate-500">Account Information</p>
        </div>

        {/* Name row — editable */}
        <div className="flex items-center gap-4 px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <User className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-slate-400 w-24 shrink-0">Name</span>
          {editing ? (
            <div className="flex items-center gap-2 flex-1">
              <input
                autoFocus
                value={nameVal}
                onChange={e => setNameVal(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') saveN(); if (e.key === 'Escape') setEditing(false) }}
                className="flex-1 px-3 py-1.5 rounded-lg text-[13px] text-slate-800 outline-none"
                style={{ background: '#f1f5f9', border: '1px solid rgba(255,77,0,0.35)' }}
              />
              <button onClick={saveN} disabled={saving}
                className="px-3 py-1.5 rounded-lg text-[12px] font-semibold text-slate-900 transition-all disabled:opacity-40"
                style={{ background: '#FF4D00' }}>
                {saving ? '...' : 'Save'}
              </button>
              <button onClick={() => setEditing(false)} className="px-3 py-1.5 rounded-lg text-[12px] text-slate-400 hover:text-slate-500 transition-colors"
                style={{ border: '1px solid #e2e8f0' }}>Cancel</button>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-1">
              <span className="text-[13px] text-slate-600">{me?.name || '---'}</span>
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
          <span className="text-[13px] text-slate-400 w-24 shrink-0">Email</span>
          <span className="text-[13px] text-slate-600">{me?.email || '---'}</span>
        </div>

        {/* Member Since — read only */}
        <div className="flex items-center gap-4 px-5 py-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,77,0,0.08)', border: '1px solid rgba(255,77,0,0.12)' }}>
            <Calendar className="h-4 w-4 text-[#FF4D00]/60" />
          </div>
          <span className="text-[13px] text-slate-400 w-24 shrink-0">Member Since</span>
          <span className="text-[13px] text-slate-600">{fmtDate(me?.member_since, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
          <p className="text-[13px] font-semibold text-slate-500">Security</p>
        </div>
        <ChangePasswordRow email={me?.email} />
      </div>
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
      detail: `${p.plan} — ${p.currency === 'INR' ? '₹' : '$'}${(p.amount / 100).toFixed(2)} · ${p.payment_provider} · #${p.invoice_number || p.id.slice(0, 8)}`,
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
      date: subscription.expires_at,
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
      date: subscription.expires_at,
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
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[26px] font-bold text-slate-900 tracking-tight">Updates & Alerts</h1>
          <p className="text-[14px] text-slate-400 mt-0.5">All account activity, releases, and notifications in one place · <span className="text-slate-300">read notifications auto-delete after 30 days</span></p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="shrink-0 text-[11px] font-medium px-3 py-1.5 rounded-lg transition-colors"
            style={{ color: '#FF6A20', border: '1px solid rgba(255,77,0,0.2)', background: 'rgba(255,77,0,0.06)' }}>
            Mark all read
          </button>
        )}
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-1.5">
        {filters.map(f => {
          const isActive = activeFilter === f.key
          const acc = f.key === 'all' ? '#FF4D00' : kindAccent[f.key as EventKind]
          const count = f.key === 'all' ? timeline.length : timeline.filter(e => e.kind === f.key).length
          if (count === 0 && f.key !== 'all') return null
          return (
            <button key={f.key} onClick={() => setActiveFilter(f.key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all"
              style={{
                background: isActive ? `${acc}18` : '#f8fafc',
                border: `1px solid ${isActive ? acc + '40' : '#e2e8f0'}`,
                color: isActive ? acc : '#94a3b8',
              }}>
              {f.label}
              <span className="text-[10px] px-1 py-0.5 rounded-full"
                style={{ background: isActive ? `${acc}25` : '#e2e8f0', color: isActive ? acc : '#94a3b8' }}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#f8fafc', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid #e2e8f0' }}>
        {visible.length === 0 ? (
          <div className="py-16 text-center">
            <Bell className="h-8 w-8 text-slate-300 mx-auto mb-3" />
            <p className="text-[13px] text-slate-300">Nothing here</p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {visible.map(ev => {
              const isOpen = expandedId === ev.id
              return (
                <div key={ev.id}
                  className="px-5 py-4 cursor-pointer hover:bg-white/[0.015] transition-colors"
                  onClick={() => {
                    setExpandedId(isOpen ? null : ev.id)
                    if (!ev.read && ev.notifId) markRead(ev.notifId)
                  }}
                >
                  <div className="flex items-start gap-3">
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
                          {ev.date && <span className="text-[11px] text-slate-400">{fmtDate(ev.date)}</span>}
                          <ChevronDown className="h-3 w-3 text-slate-400 transition-transform"
                            style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }} />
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
                            <p className="mt-2 text-[12px] leading-relaxed text-slate-400">{ev.detail}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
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
      <Sidebar tab={tab} setTab={setTab} name={me?.name || name || ''} tier={tierLabel} onLogout={onLogout} unreadNotifs={unreadNotifs} />

      <main className="flex-1 overflow-y-auto">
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
              className="p-8 max-w-4xl"
            >
              {tab === 'overview' && <OverviewTab me={me} subscription={subscription} setTab={setTab} />}
              {tab === 'devices' && <DevicesTab me={me} devices={devices} removalRequests={removalRequests} onRequestRemoval={setRemovalDevice} onDevicesChanged={load} />}
              {tab === 'billing' && <BillingTab subscription={subscription} />}
              {tab === 'updates' && <UpdatesTab me={me} subscription={subscription} devices={devices} />}
              {tab === 'profile' && <ProfileTab me={me} onNameUpdated={n => { setMe(m => m ? { ...m, name: n } : m) }} />}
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



