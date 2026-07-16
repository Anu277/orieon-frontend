import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Languages', href: '#languages' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    // Transparent once scrolled past 10% of the page height; solid near the top.
    const handler = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const threshold = scrollable * 0.1
      setScrolled(window.scrollY > threshold)
    }
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    window.addEventListener('resize', handler, { passive: true })
    return () => {
      window.removeEventListener('scroll', handler)
      window.removeEventListener('resize', handler)
    }
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const handleNav = (href: string) => {
    if (href.startsWith('#')) {
      if (!isHome) {
        navigate('/', { state: { scrollTo: href } })
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setOpen(false)
  }

  return (
    <header
      className={`top-0 left-0 right-0 z-50 transition-all duration-300 ${
        // On the homepage the navbar floats OVER the hero (fixed) so a transparent
        // top state actually shows the hero behind it. Elsewhere it's a normal
        // sticky bar so page content is never hidden underneath.
        isHome ? 'fixed' : 'sticky'
      } ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/60'
          : isHome
            ? 'bg-transparent border-b border-transparent'
            : 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/60'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src="/orieon-logo-black-200.png" alt="Orieon" className="h-10 w-auto" />
          <span className="text-[15px] font-bold text-slate-900 tracking-tight">Orieon</span>
          <span className="hidden sm:inline-block rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">Beta</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="px-3.5 py-2 text-[13px] font-medium text-slate-600 rounded-md transition-colors hover:text-slate-900 hover:bg-slate-50"
            >
              {link.label}
            </button>
          ))}
          <Link
            to="/downloads"
            className="px-3.5 py-2 text-[13px] font-medium text-slate-600 rounded-md transition-colors hover:text-slate-900 hover:bg-slate-50"
          >
            Download
          </Link>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://user.orieon.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-accent-600 hover:shadow-md"
          >
            Sign In
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(v => !v)}
          className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {link.label}
                </button>
              ))}
              <Link to="/downloads" className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Download
              </Link>
              <div className="mt-2 pt-2 border-t border-slate-100">
                <a
                  href="https://user.orieon.in"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-lg bg-accent py-2.5 text-sm font-semibold text-white"
                >
                  Sign In
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
