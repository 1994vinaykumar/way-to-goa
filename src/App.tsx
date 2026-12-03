import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteProvider, useSite } from './context/SiteContext';
import { WishlistProvider } from './context/WishlistContext';
import { FloatingWidgets } from './components/FloatingWidgets';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CollectionPage } from './pages/CollectionPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { BookingPage } from './pages/BookingPage';
import { SearchPage } from './pages/SearchPage';
import { AdminPage } from './pages/AdminPage';
import { AboutPage, BlogPage, ContactPage } from './pages/StaticPages';
import {
  CancellationPage,
  DisclaimerPage,
  PrivacyPage,
  ServiceDeliveryPage,
  TermsPage,
} from './pages/LegalPages';

function RouteTracker() {
  const { pathname } = useLocation();
  const { trackEvent } = useSite();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!pathname.startsWith('/admin')) {
      trackEvent('pageview', pathname);
    }
  }, [pathname, trackEvent]);

  return null;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <RouteTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/tours/:slug" element={<TourDetailPage />} />
        <Route path="/book/:slug" element={<BookingPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/cancellation-policy" element={<CancellationPage />} />
        <Route path="/service-delivery" element={<ServiceDeliveryPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isAdmin && <FloatingWidgets />}
    </>
  );
}

export function App() {
  return (
    <SiteProvider>
      <WishlistProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
        </BrowserRouter>
      </WishlistProvider>
    </SiteProvider>
  );
}

export default App;
