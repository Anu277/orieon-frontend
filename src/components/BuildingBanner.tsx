import { useState, useEffect } from 'react'
import { X, Mail } from 'lucide-react'

export default function BuildingBanner() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVisible(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md p-4">
      <style>{`
        .construction-spin {
          transform: rotate(0deg);
        }
      `}</style>

      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="px-6 sm:px-10 py-12 sm:py-14">
          {/* Building illustration — responsive: fills width up to 500px, shrinks on mobile */}
          <div className="flex justify-center mb-8">
            <img
              src="/building.webp"
              alt="Still building"
              className="w-full max-w-[500px] h-auto object-contain"
            />
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
              Still Building
            </h1>
            <p className="text-sm text-accent font-medium">Something amazing is on the way</p>
          </div>

          {/* Message */}
          <p className="text-sm sm:text-base text-slate-600 mb-8 text-center leading-relaxed">
            Orieon is under active development. We're working hard to bring you the best experience. Stay tuned!
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setIsVisible(false)}
              className="flex-1 px-6 py-2.5 bg-slate-100 text-slate-900 text-sm font-semibold rounded-lg hover:bg-slate-200 transition-colors"
            >
              Continue Browsing
            </button>
            <a
              href="mailto:hello@orieon.in"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Us
            </a>
          </div>

          {/* Footer note */}
          <p className="text-xs text-slate-400 text-center mt-6">
            Press ESC to dismiss
          </p>
        </div>
      </div>
    </div>
  )
}
