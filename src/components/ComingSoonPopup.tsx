import { AnimatePresence, motion } from 'framer-motion'
import { Mail, ArrowRight, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface Props {
  open: boolean
  onClose: () => void
  platform?: string
}

export default function ComingSoonPopup({ open, onClose, platform }: Props) {
  const navigate = useNavigate()

  function goContact() {
    onClose()
    navigate('/contact')
  }

  const platformLabel = platform ? ` for ${platform}` : ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Card */}
          <motion.div
            className="relative z-10 w-full max-w-lg rounded-3xl border border-white/[0.08] bg-[#0d0d11] shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top glow bar */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF4D00]/60 to-transparent" />

            {/* Orange glow blob */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[360px] h-[200px] rounded-full"
              style={{ background: 'radial-gradient(ellipse, rgba(255,77,0,0.18) 0%, transparent 70%)' }}
            />

            <div className="relative p-7 sm:p-8">

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-white/20 hover:text-white/50 hover:bg-white/[0.05] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Emoji + badge */}
              <motion.div
                className="flex items-center gap-3 mb-5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              >
                <motion.span
                  className="text-4xl select-none"
                  animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
                  transition={{ delay: 0.5, duration: 0.7, ease: 'easeInOut' }}
                >
                  😅
                </motion.span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4D00]/30 bg-[#FF4D00]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#FF8C5A]">
                  Coming Soon
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h2
                className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                Orieon{platformLabel} is on the way.<br />
                <span className="text-[#FF4D00]">we're almost there.</span>
              </motion.h2>

              {/* Body */}
              <motion.p
                className="text-[14px] text-white/45 leading-relaxed mb-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.27, duration: 0.4 }}
              >
                This platform build isn't out yet. Drop us a message and we'll notify you the moment it ships.
              </motion.p>

              <motion.p
                className="text-[13px] text-white/30 leading-relaxed mb-6"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.4 }}
              >
                Or email us directly at{' '}
                <a
                  href="mailto:hello@orieon.in"
                  className="text-[#FF6A2A] hover:text-[#FF4D00] transition-colors underline underline-offset-2"
                >
                  hello@orieon.in
                </a>
              </motion.p>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.4 }}
              >
                <button
                  onClick={goContact}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF4D00] text-white font-semibold text-[13px] hover:bg-[#E04400] transition-all hover:shadow-[0_0_24px_rgba(255,77,0,0.35)] active:scale-95"
                >
                  <Mail className="w-4 h-4" />
                  Notify me
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/50 font-semibold text-[13px] hover:text-white/80 hover:bg-white/[0.06] transition-all active:scale-95"
                >
                  Browse the site
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

              <motion.p
                className="text-[11px] text-white/18 text-center mt-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                Windows is available now · macOS &amp; Linux coming soon
              </motion.p>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
