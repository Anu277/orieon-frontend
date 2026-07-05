import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import BuildingBanner from './components/BuildingBanner'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LegalNoticePopup from './components/LegalNoticePopup'
import HomePage from './pages/HomePage'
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

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Pages that render fullscreen without the site navbar/footer
function Layout() {
  const { pathname } = useLocation()

  if (pathname === '/dashboard') {
    return (
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    )
  }

  return (
    <>
      <LegalNoticePopup />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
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
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <BuildingBanner />
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  )
}
