import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { WishlistProvider } from './context/WishlistContext';
import { FloatingWidgets } from './components/FloatingWidgets';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { BookingPage } from './pages/BookingPage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage, BlogPage, ContactPage, PolicyPage } from './pages/StaticPages';
import { BRAND } from './data/catalog';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <WishlistProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:slug" element={<CollectionPage />} />
          <Route path="/tours/:slug" element={<TourDetailPage />} />
          <Route path="/book/:slug" element={<BookingPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/privacy-policy"
            element={
              <PolicyPage
                title="Privacy Policy"
                paragraphs={[
                  `${BRAND.name} (operated by ${BRAND.parentCompany}, Proprietor: ${BRAND.proprietor}, GSTIN ${BRAND.gstin}) respects your privacy and collects only the contact and itinerary details necessary to confirm your Goa tours, hotel stays, and private transfers.`,
                  `Grievance Officer: ${BRAND.parentCompany}, ${BRAND.headOffice.address}. Email ${BRAND.email} (subject: "Privacy request") or call ${BRAND.secondaryPhone}.`,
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
                  `All tours and packages booked via ${BRAND.name} (${BRAND.parentCompany}) require valid government photo ID at check-in or boarding.`,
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
                  `Cancellations within 48 hours of departure are non-refundable unless the activity is cancelled due to weather conditions. Reach our billing desk at ${BRAND.secondaryPhone} or ${BRAND.email}.`,
                ]}
              />
            }
          />
          <Route
            path="/become-an-agent"
            element={
              <PolicyPage
                title={`Partner with ${BRAND.name}`}
                paragraphs={[
                  `Travel agencies, resort concierges, and tour curators across India can partner with ${BRAND.name} (${BRAND.parentCompany}) for B2B rates on Goa water sports, yacht charters, sightseeing coaches, and 3N/4D stay packages.`,
                  `Write to ${BRAND.email} or call ${BRAND.phone} / ${BRAND.secondaryPhone} to activate your partner desk.`,
                ]}
              />
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <FloatingWidgets />
      </BrowserRouter>
    </WishlistProvider>
  );
}

export default App;
