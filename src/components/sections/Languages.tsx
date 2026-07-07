import { motion } from 'framer-motion'
import { Languages as LangIcon } from 'lucide-react'

const languages = [
  'English', 'Hindi', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
  'Japanese', 'Korean', 'Chinese', 'Russian', 'Arabic', 'Turkish', 'Dutch',
  'Polish', 'Swedish', 'Norwegian', 'Danish', 'Finnish', 'Greek', 'Ukrainian',
  'Romanian', 'Czech', 'Hungarian', 'Indonesian', 'Malay', 'Vietnamese',
  'Thai', 'Tagalog', 'Bengali', 'Urdu', 'Tamil', 'Telugu', 'Swahili',
  'Catalan', 'Croatian', 'Slovak', 'Slovenian', 'Hebrew', 'Persian',
]

const translateTargets = [
  'English', 'Hindi', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
  'Japanese', 'Korean', 'Chinese (Simplified)', 'Russian', 'Arabic', 'Turkish',
  'Dutch', 'Polish', 'Swedish', 'Romanian', 'Czech', 'Ukrainian', 'Bengali', 'Vietnamese',
]

export default function Languages() {
  return (
    <section id="languages" className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge inline-flex gap-1.5">
            <LangIcon className="h-3.5 w-3.5" />
            Language Support
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Speak the world's languages.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-slate-500">
            Transcribe in <strong className="text-slate-800">99 languages</strong> and translate subtitles into <strong className="text-slate-800">21 target languages</strong>, all processed locally on your device.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {[
            { value: '99', label: 'Transcription languages' },
            { value: '21', label: 'Translation targets' },
            { value: '100%', label: 'On-device AI processing' },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 px-8 py-5 text-center shadow-sm">
              <span className="text-3xl font-bold text-slate-900">{s.value}</span>
              <span className="mt-1 text-[12px] text-slate-500">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Transcription pills */}
        <div className="mt-12">
          <p className="mb-4 text-center section-label">Transcription: 99 languages (sample)</p>
          <motion.div
            className="flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {languages.map((lang, i) => (
              <motion.span
                key={lang}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.015 }}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-medium text-slate-600 shadow-sm hover:border-accent/30 hover:text-accent transition-colors cursor-default"
              >
                {lang}
              </motion.span>
            ))}
            <span className="rounded-full border border-dashed border-slate-300 bg-slate-50 px-3.5 py-1.5 text-[12px] text-slate-400">
              +59 more…
            </span>
          </motion.div>
        </div>

        {/* Translation targets */}
        <div className="mt-10">
          <p className="mb-4 text-center section-label">Translation targets: 21 languages</p>
          <motion.div
            className="flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {translateTargets.map(lang => (
              <span
                key={lang}
                className="rounded-full border border-accent/20 bg-accent/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-accent cursor-default"
              >
                {lang}
              </span>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
