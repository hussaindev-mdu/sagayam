import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { LangProvider, useLang } from './i18n'
import { BookingProvider } from './hooks/useBooking'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Intro } from './components/layout/Intro'
import { MobileActionBar } from './components/layout/MobileActionBar'
import { ScrollManager } from './components/layout/ScrollManager'
import { EnquiryModal } from './components/booking/EnquiryModal'
import Home from './pages/Home'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const ExplorePage = lazy(() => import('./pages/ExplorePage'))
const RoomsPage = lazy(() => import('./pages/RoomsPage'))
const RoomDetail = lazy(() => import('./pages/RoomDetail'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Shell() {
  const { t } = useLang()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-burgundy">{t('nav.skip')}</a>
      <Intro />
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-[100svh] bg-burgundy" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:slug" element={<RoomDetail />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      {/* spacer so the fixed mobile action bar never covers the footer */}
      <div className="h-[calc(3.5rem+var(--sab))] bg-wine md:hidden" aria-hidden />
      <MobileActionBar />
      <EnquiryModal />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <BookingProvider>
        <Shell />
      </BookingProvider>
    </LangProvider>
  )
}
