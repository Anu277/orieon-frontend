import { useState } from 'react'
import { X } from 'lucide-react'

const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

interface Props {
  open: boolean
  onClose: () => void
  platform: 'macos' | 'linux'
}

export default function NotifyModal({ open, onClose, platform }: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  if (!open) return null

  const platformLabel = platform === 'macos' ? 'macOS' : 'Linux'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const resp = await fetch(`${API_BASE}/api/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, platform }),
      })
      if (!resp.ok) {
        const data = await resp.json().catch(() => null)
        throw new Error(data?.detail || 'Something went wrong. Please try again.')
      }
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-md rounded-2xl border-t-4 border-accent bg-white p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'done' ? (
          <>
            <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-accent uppercase mb-4">
              {platformLabel} &middot; Coming Soon
            </span>
            <h2 className="text-xl font-bold text-slate-900 mb-2">You're on the list</h2>
            <p className="text-sm text-slate-500">We'll email you the moment {platformLabel} ships. No newsletters, no spam.</p>
          </>
        ) : (
          <form onSubmit={submit}>
            <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-accent uppercase mb-4">
              {platformLabel} &middot; Coming Soon
            </span>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Get notified when it ships</h2>
            <p className="text-sm text-slate-500 mb-5">One email when {platformLabel} launches. No newsletters, no spam.</p>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent mb-2"
            />
            {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors disabled:opacity-60 mt-2"
            >
              {status === 'sending' ? 'Sending…' : 'Notify me'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full text-center text-xs text-slate-400 hover:text-slate-600 mt-3 transition-colors"
            >
              Maybe later
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
