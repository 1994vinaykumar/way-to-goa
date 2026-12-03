import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteProvider, useSite } from './context/SiteContext';
import { WishlistProvider } from './context/WishlistContext';
import { FloatingWidgets } from './components/FloatingWidgets';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { BookingPage } from './pages/BookingPage';
import { SearchPage } from './pages/SearchPage';
import { AdminPage } from './pages/AdminPage';
import { AboutPage, BlogPage, ContactPage, PolicyPage } from './pages/StaticPages';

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
  const { settings } = useSite();
  const { contact } = settings;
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
        <Route
          path="/privacy-policy"
          element={
            <PolicyPage
              title="Privacy Policy"
              paragraphs={[
                `${contact.brandName} (operated by ${contact.parentCompany}, Proprietor: ${contact.proprietor}, GSTIN ${contact.gstin}) respects your privacy and collects only the contact and itinerary details necessary to confirm your Goa tours, hotel stays, and transfers.`,
                `Grievance Officer: ${contact.parentCompany}, ${contact.headOfficeAddress}. Email ${contact.email} (subject: "Privacy request") or call ${contact.secondaryPhone}.`,
              ]}
            />
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <PolicyPage
              title="Terms & Conditions"
              paragraphs={[
                `All Goa packages and activities booked via ${contact.brandName} (${contact.parentCompany}) require valid government photo ID at check-in or boarding.`,
                `Water sports and Grand Island boat trips operate subject to coastal weather and Captain of Ports safety advisories.`,
              ]}
            />
          }
        />
        <Route
          path="/cancellation-policy"
          element={
            <PolicyPage
              title="Cancellation Policy"
              paragraphs={[
                `Cancellations made 7+ days prior to the departure date qualify for a 90% refund or free date reschedule.`,
                `Cancellations within 48 hours of departure are non-refundable unless the activity is cancelled due to weather conditions. Reach our billing desk at ${contact.secondaryPhone} or ${contact.email}.`,
              ]}
            />
          }
        />
        <Route path="*" element={<HomePage />} />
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
