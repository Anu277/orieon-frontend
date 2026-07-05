import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

const pages = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Refund Policy', to: '/refund' },
  { label: 'EULA', to: '/eula' },
  { label: 'Software License', to: '/license' },
]

interface SectionProps { title: string; children: ReactNode }
export function Section({ title, children }: SectionProps) {
  return (
    <section className="space-y-2">
      <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent/80">{title}</h2>
      <div className="text-[14px] text-slate-500 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

interface LegalLayoutProps {
  title: string
  label?: string
  date?: string
  subtitle?: string
  lastUpdated?: string
  children: ReactNode
}

export default function LegalLayout({ title, label, date, subtitle, lastUpdated, children }: LegalLayoutProps) {
  const { pathname } = useLocation()
  const dateStr = date || lastUpdated

  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-1">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-400 mb-4">Legal</p>
              {pages.map(p => (
                <Link
                  key={p.to}
                  to={p.to}
                  className={`block px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                    pathname === p.to
                      ? 'bg-accent/10 text-accent border border-accent/15'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="mb-10 border-b border-slate-100 pb-8">
              {label && (
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-accent mb-3">{label}</p>
              )}
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
              {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
              {dateStr && <p className="text-slate-400 text-[13px] mt-2">{dateStr}</p>}
            </div>
            <div className="space-y-10">{children}</div>
          </div>

        </div>
      </div>
    </div>
  )
}
