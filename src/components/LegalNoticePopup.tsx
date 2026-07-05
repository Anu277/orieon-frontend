import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Shield, ExternalLink, X } from 'lucide-react'

const STORAGE_KEY = 'orieon_legal_notice_v1'

export default function LegalNoticePopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true)
  }, [])

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={dismiss} />

          <div
            className="relative z-10 w-full max-w-4xl rounded-2xl border border-slate-200 bg-white shadow-2xl"
            style={{ maxHeight: '90vh', overflowY: 'auto', WebkitOverflowScrolling: 'touch' } as React.CSSProperties}
          >
            {/* Orange top strip */}
            <div className="h-1 w-full bg-accent rounded-t-2xl sticky top-0" />

            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-accent">Legal Notice</p>
                    <h3 className="text-[15px] font-bold text-slate-900 leading-tight">Intellectual Property &amp; Copyright</h3>
                  </div>
                </div>
                <button
                  onClick={dismiss}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex flex-col sm:flex-row gap-6 sm:items-stretch">

                {/* Legal text */}
                <div className="flex-1 space-y-3 text-[13px] text-slate-500 leading-relaxed">
                  <p>
                    Orieon is an original work protected under the{' '}
                    <a
                      href="https://www.indiacode.nic.in/handle/123456789/1367"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-700 font-medium underline underline-offset-2 hover:text-accent transition-colors"
                    >
                      Indian Copyright Act, 1957
                    </a>.
                    {' '}All source code, designs, and content are the exclusive intellectual property of Anurag Bheemani.
                  </p>
                  <p>
                    Unauthorized{' '}
                    <span className="text-slate-700 font-medium">resale, redistribution, modification, reverse engineering,
                    or creation of derivative builds</span>{' '}
                    (including fake license generation and cracked versions)
                    is strictly prohibited and may result in civil and criminal legal action.
                  </p>
                  <p>
                    This software is{' '}
                    <span className="text-slate-700 font-medium">not open source</span>.
                    {' '}No license is granted to copy, modify, or redistribute any part of this product without explicit written permission.
                  </p>
                  <p className="text-[12px] text-slate-400 border-t border-slate-100 pt-3">
                    Orieon utilises certain third-party AI models (including Whisper and MarianMT) independently
                    licensed under their respective open-source licences. This notice applies solely to{' '}
                    <span className="text-slate-500 font-medium">Orieon's original source code, UI, backend, and integration layer</span>,
                    not those models.
                  </p>
                </div>

                {/* Meme */}
                <div className="shrink-0 w-full sm:w-[45%] flex flex-col gap-2">
                  <div className="relative rounded-xl overflow-hidden border border-slate-100">
                    <img
                      src="/m5.webp"
                      alt="built alone shipped anyway"
                      className="w-full h-auto block"
                    />
                    <div className="absolute inset-0 flex items-end justify-center pb-3 px-2 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                      <p className="text-[15px] text-white font-black italic text-center leading-snug drop-shadow-[0_1px_6px_rgba(0,0,0,1)]" style={{ fontFamily: 'Georgia, serif' }}>
                        Built alone.<br />Shipped anyway.
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">pixel art · AI generated · not affiliated with original</p>
                </div>

              </div>

              {/* Footer */}
              <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-[12px] text-slate-400 flex items-center gap-1.5 flex-wrap">
                  Made with <span className="text-accent">♥</span>, from scratch by{' '}
                  <a
                    href="https://www.linkedin.com/in/anurag-bheemani/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    Anurag Bheemani
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </p>
                <button
                  onClick={dismiss}
                  className="shrink-0 px-6 py-2.5 rounded-xl bg-accent text-white font-semibold text-[13px] hover:bg-orange-600 transition-colors shadow-sm"
                >
                  I understand
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
