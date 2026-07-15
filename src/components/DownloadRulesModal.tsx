import { X, Monitor, Users, ShieldOff, AlertTriangle, Download } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
}

const rules = [
  { icon: Monitor, text: 'Up to 5 devices per account' },
  { icon: Users, text: 'Once a device is linked to your account, it cannot be used with a different account' },
  { icon: ShieldOff, text: 'For personal use only, not commercial redistribution' },
  { icon: AlertTriangle, text: 'Do not crack, reverse-engineer, or bypass licensing' },
]

export default function DownloadRulesModal({ open, onClose, onConfirm }: Props) {
  if (!open) return null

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

        <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-accent uppercase mb-4">
          Before You Download
        </span>
        <h2 className="text-xl font-bold text-slate-900 mb-4">A few quick rules</h2>

        <div className="divide-y divide-slate-100 border-y border-slate-100 mb-5">
          {rules.map((rule) => (
            <div key={rule.text} className="flex items-start gap-3 py-3">
              <div className="shrink-0 rounded-lg bg-accent-50 p-2">
                <rule.icon className="w-4 h-4 text-accent" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">{rule.text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={onConfirm}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors"
        >
          <Download className="w-4 h-4" />
          I understand, Download
        </button>
        <button
          onClick={onClose}
          className="w-full text-center text-xs text-slate-400 hover:text-slate-600 mt-3 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
