import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LegalNoticePopup from './components/LegalNoticePopup'
import ScrollToTopButton from './components/ScrollToTopButton'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import DownloadsPage from './pages/DownloadsPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import RefundPage from './pages/RefundPage'
import EulaPage from './pages/EulaPage'
import LicensePage from './pages/LicensePage'
import HelpPage from './pages/HelpPage'
import ReportPage from './pages/ReportPage'
import ChangelogPage from './pages/ChangelogPage'
import DashboardPage from './pages/DashboardPage'
import HowToUsePage from './pages/HowToUsePage'
import NotFoundPage from './pages/NotFoundPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import CheckoutPage from './pages/CheckoutPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const PAGE_TITLES: Record<string, string> = {
  '/': 'Orieon - Offline AI Video Player',
  '/about': 'About - Orieon',
  '/downloads': 'Download - Orieon',
  '/contact': 'Contact Us - Orieon',
  '/privacy': 'Privacy Policy - Orieon',
  '/terms': 'Terms of Service - Orieon',
  '/refund': 'Refund Policy - Orieon',
  '/eula': 'EULA - Orieon',
  '/license': 'Licenses - Orieon',
  '/help': 'Help Center - Orieon',
  '/support': 'Help Center - Orieon',
  '/report': 'Report an Issue - Orieon',
  '/changelog': 'Changelog - Orieon',
  '/how-to-use': 'How to Use - Orieon',
  '/payment-success': 'Payment Successful - Orieon',
  '/dashboard': 'Dashboard - Orieon',
  '/checkout': 'Checkout - Orieon',
}

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || 'Orieon'
  }, [pathname])
  return null
}

function PageCanonical() {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = `https://orieon.in${pathname === '/' ? '/' : pathname}`
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }, [pathname])
  return null
}

// Serving on the dedicated user.orieon.in subdomain -always the dashboard,
// regardless of path, same Cloudflare Pages deployment as orieon.in.
const IS_HOSTNAME_USER_SUBDOMAIN = window.location.hostname === 'user.orieon.in'
const IS_LOCALHOST = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'

// Pages that render fullscreen without the site navbar/footer
function Layout() {
  const { pathname } = useLocation()

  // Recomputed per-route (not a module-level constant) so navigating away from
  // /dashboard on localhost correctly falls back to the normal route tree and
  // 404s, instead of the dashboard catch-all staying "sticky" for the rest of
  // the session once it was true on the first page load.
  const isUserSubdomain = IS_HOSTNAME_USER_SUBDOMAIN
    || (IS_LOCALHOST && pathname.startsWith('/dashboard'))

  // /dashboard only exists on the dedicated subdomain now — on the main domain
  // it falls through to the normal route tree below and 404s like any other
  // undefined path. /checkout stays reachable from the main domain either way.
  if (isUserSubdomain || pathname === '/checkout') {
    return (
      <Routes>
        <Route path="/checkout" element={<CheckoutPage />} />
        {isUserSubdomain && <Route path="*" element={<DashboardPage />} />}
      </Routes>
    )
  }

  return (
    <>
      <LegalNoticePopup />
      <div className="relative flex min-h-screen flex-col" style={{ backgroundColor: 'rgba(255, 244, 240, 0.25)' }}>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/eula" element={<EulaPage />} />
            <Route path="/license" element={<LicensePage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/support" element={<HelpPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/changelog" element={<ChangelogPage />} />
            <Route path="/how-to-use" element={<HowToUsePage />} />
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ScrollToTopButton />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTitle />
      <PageCanonical />
      <Layout />
    </BrowserRouter>
  )
}
