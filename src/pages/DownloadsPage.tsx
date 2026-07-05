import { Mail, CheckCircle2 } from 'lucide-react'

const reasons = [
  { title: 'Security Hardening', desc: 'Implementing code signing and obfuscation for production release' },
  { title: 'Performance Optimization', desc: 'Fine-tuning GPU acceleration and ensuring stability across all hardware' },
  { title: 'Beta Testing', desc: 'Running extensive tests with real users to catch edge cases' },
  { title: 'Documentation', desc: 'Creating comprehensive guides and troubleshooting resources' },
  { title: 'Final Polish', desc: 'UI refinements, animation smoothing, and user experience improvements' },
]

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="mx-auto max-w-3xl">
        {/* Building illustration */}
        <div className="flex justify-center mb-8">
          <img
            src="/building.webp"
            alt="Still building"
            className="w-full max-w-[500px] h-auto object-contain"
          />
        </div>

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-2">
            Still Building
          </h1>
          <p className="text-sm text-[#FF4D00] font-medium mb-4">Coming Soon</p>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Orieon is under active development. Here's what we're working on:
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className={`flex gap-4 p-5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 transition-all ${
                idx === reasons.length - 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-[#FF4D00] mt-0.5" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-slate-900 text-sm">{reason.title}</h3>
                <p className="text-slate-500 text-[13px] mt-1">{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/"
            className="px-6 py-2.5 bg-slate-100 text-slate-900 text-sm font-semibold rounded-lg hover:bg-slate-200 transition-colors"
          >
            Go Home
          </a>
          <a
            href="mailto:hello@orieon.in"
            className="flex items-center justify-center gap-2 px-6 py-2.5 border border-slate-200 text-slate-600 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Contact Us
          </a>
        </div>
      </div>
    </div>
  )
}
