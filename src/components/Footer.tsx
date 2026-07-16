import { Link } from 'react-router-dom'

const links = {
  Product: [
    { label: 'About', href: '/about' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Languages', href: '/#languages' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Download', href: '/downloads' },
    { label: 'Changelog', href: '/changelog' },
  ],
  Support: [
    { label: 'How to Use', href: '/how-to-use' },
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Report Issue', href: '/report' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy', href: '/refund' },
    { label: 'EULA', href: '/eula' },
    { label: 'Licenses', href: '/license' },
  ],
}

export default function Footer() {
  return (
    <footer
      className="bg-black bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/footer-bg.webp')" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <img src="/orieon-logo-black-200.png" alt="Orieon" className="h-10 w-auto invert" />
              <span className="text-[15px] font-bold text-white">Orieon</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              The world's first offline AI video player. Your videos, your device, your privacy.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              © {new Date().getFullYear()} Orieon. All rights reserved.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">{group}</h3>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-sm text-slate-300 transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-400">
            Built with privacy first. No telemetry. No cloud. No compromise.
          </p>
        </div>
      </div>
    </footer>
  )
}
