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

const stats = [
  { value: '99', label: 'Transcription languages' },
  { value: '21', label: 'Translation targets' },
  { value: '100%', label: 'On-device AI processing' },
]

export default function Languages() {
  return (
    <section id="languages" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-badge inline-flex gap-1.5">
              <LangIcon className="h-3.5 w-3.5" />
              Language Support
            </span>
            <h2 className="mt-4 max-w-md text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Speak the world's languages.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-500">
              Transcribe in <strong className="text-slate-800">99 languages</strong> and translate subtitles into <strong className="text-slate-800">21 target languages</strong>, all processed locally on your device.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 px-5 py-5 sm:px-4">
                <span className="block text-3xl font-bold tracking-tight text-slate-900">{stat.value}</span>
                <span className="mt-1.5 block text-[12px] leading-snug text-slate-500">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_0.9fr]">
          <motion.div
            className="rounded-2xl border border-slate-200 p-5 sm:p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="section-label">Transcription: 99 languages (sample)</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {languages.map((language) => (
                <span key={language} className="rounded-full border border-slate-200 px-3 py-1.5 text-[12px] font-medium text-slate-600">
                  {language}
                </span>
              ))}
              <span className="rounded-full border border-dashed border-slate-300 px-3 py-1.5 text-[12px] text-slate-400">+59 more...</span>
            </div>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-accent/25 bg-accent/[0.03] p-5 sm:p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <p className="section-label text-accent">Translation targets: 21 languages</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {translateTargets.map((language) => (
                <span key={language} className="rounded-full border border-accent/20 bg-white px-3 py-1.5 text-[12px] font-medium text-accent">
                  {language}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
