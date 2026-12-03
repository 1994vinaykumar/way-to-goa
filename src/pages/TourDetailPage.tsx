import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Minus,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { QuoteModal } from '../components/QuoteModal';
import { TourCard } from '../components/TourCard';
import { useSite } from '../context/SiteContext';
import { useWishlist } from '../context/WishlistContext';

export function TourDetailPage() {
  const { slug = '' } = useParams();
  const { packages, settings } = useSite();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useWishlist();

  const tour = packages.find((p) => p.slug === slug);
  const tiers = tour?.ticketTiers && tour.ticketTiers.length > 0 ? tour.ticketTiers : [];

  const [selectedTierId, setSelectedTierId] = useState<string>('');
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [guests, setGuests] = useState(2);
  const [payMode, setPayMode] = useState<'partial' | 'full'>('partial');

  useEffect(() => {
    if (tiers.length > 0) {
      setSelectedTierId(tiers[0].id);
    } else {
      setSelectedTierId('');
    }
  }, [slug, tiers.length]);

  if (!tour) {
    return (
      <div>
        <Header />
        <div className="container" style={{ padding: '72px 24px', textAlign: 'center' }}>
          <h1 className="section-title">Goa Package Not Found</h1>
          <p style={{ color: 'var(--wtg-muted)', marginBottom: 22 }}>
            This package may have been removed or hasn&apos;t been published yet.
          </p>
          <Link to="/" className="btn-primary-dark">
            Back to {settings.contact.brandName}
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const activeTier = tiers.find((t) => t.id === selectedTierId) || tiers[0] || null;
  const activeUnitPrice = activeTier ? activeTier.price : tour.price;
  const relatedTours = packages.filter((t) => t.id !== tour.id).slice(0, 3);
  const photos = tour.gallery.length >= 3 ? tour.gallery : [tour.image, tour.image, tour.image];
  const totalEstimate = activeUnitPrice * guests;
  const depositPercent = tour.depositPercent || settings.paymentPublic.defaultDepositPercent || 50;
  const dueNow =
    payMode === 'partial' && settings.paymentPublic.allowPartialDeposit
      ? Math.round((totalEstimate * depositPercent) / 100)
      : totalEstimate;
  const savings =
    tour.originalPrice && tour.originalPrice > activeUnitPrice
      ? tour.originalPrice - activeUnitPrice
      : 0;

  return (
    <div>
      <Header />

      <div className="container" style={{ padding: '24px 24px 72px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 16,
            fontSize: 13.5,
            color: 'var(--wtg-muted)',
          }}
        >
          <div>
            <Link to="/">Home</Link> /{' '}
            <Link
              to={
                tour.type === 'complete_package'
                  ? '/collections/goa-complete-packages'
                  : '/collections/goa-activity-packages'
              }
            >
              {tour.type === 'complete_package' ? 'Goa Complete Packages' : 'Goa Activity Packages'}
            </Link>{' '}
            / <span style={{ color: '#0f172a', fontWeight: 600 }}>{tour.title}</span>
          </div>
          <button
            type="button"
            onClick={() => toggleSaved(tour.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              border: '1px solid #d4d4d8',
              background: '#ffffff',
              borderRadius: 999,
              padding: '6px 14px',
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <Heart
              size={14}
              color={isSaved(tour.id) ? '#ef4444' : '#374151'}
              fill={isSaved(tour.id) ? '#ef4444' : 'none'}
            />
            <span>{isSaved(tour.id) ? 'Saved to Wishlist' : 'Save'}</span>
          </button>
        </div>

        <div className="detail-hero-grid">
          <img
            src={photos[0]}
            alt={tour.title}
            className="detail-hero-main"
            onClick={() => {
              setLightboxIdx(0);
              setLightboxOpen(true);
            }}
            style={{ cursor: 'pointer' }}
          />
          <div className="detail-hero-side">
            <img
              src={photos[1]}
              alt={`${tour.title} 2`}
              onClick={() => {
                setLightboxIdx(1);
                setLightboxOpen(true);
              }}
              style={{ cursor: 'pointer' }}
            />
            <img
              src={photos[2]}
              alt={`${tour.title} 3`}
              onClick={() => {
                setLightboxIdx(2);
                setLightboxOpen(true);
              }}
              style={{ cursor: 'pointer' }}
            />
          </div>

          <button
            type="button"
            className="detail-gallery-pill"
            onClick={() => {
              setLightboxIdx(0);
              setLightboxOpen(true);
            }}
          >
            <Camera size={15} />
            <span>Gallery ({photos.length})</span>
          </button>
        </div>

        <div style={{ marginTop: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
            <span
              style={{
                background: '#15803d',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: 13,
                padding: '4px 10px',
                borderRadius: 6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Star size={13} fill="#ffffff" /> {tour.rating.toFixed(1)} / 5
            </span>
            <span style={{ fontSize: 13.5, color: 'var(--wtg-muted)', fontWeight: 600 }}>
              ({tour.reviewCount} Reviews)
            </span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <span style={{ fontSize: 13.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={14} color="var(--wtg-amber)" /> {tour.location} ({tour.region})
            </span>
            <span style={{ color: '#cbd5e1' }}>•</span>
            <span style={{ fontSize: 13.5, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={14} color="var(--wtg-teal)" /> {tour.duration}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', fontWeight: 800, marginBottom: 6 }}>
            {tour.title}
          </h1>
          <p style={{ fontFamily: 'var(--wtg-font-serif)', fontStyle: 'italic', fontSize: 17.5, color: 'var(--wtg-muted)', margin: 0 }}>
            {tour.hook}
          </p>
        </div>

        <div className="detail-main-layout">
          <div>
            <div className="detail-tabs-bar">
              <a href="#overview" className="detail-tab-link">Overview</a>
              <a href="#inclusions" className="detail-tab-link">Inclusions</a>
              <a href="#highlights" className="detail-tab-link">Highlights</a>
              <a href="#itinerary" className="detail-tab-link">Itinerary</a>
              <a href="#faqs" className="detail-tab-link">FAQs</a>
            </div>

            <section id="overview" className="detail-section-card">
              <h2>Overview</h2>
              {tour.overview.map((p, idx) => (
                <p key={idx} style={{ color: '#334155', marginBottom: idx === tour.overview.length - 1 ? 0 : 12 }}>
                  {p}
                </p>
              ))}
            </section>

            <section id="inclusions" className="detail-section-card">
              <h2>What&apos;s Included &amp; Excluded</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 24 }}>
                <div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#15803d', marginBottom: 10 }}>
                    Included
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {tour.inclusions.map((item, i) => (
                      <li key={i} style={{ display: 'flex', gap: 8, fontSize: 14 }}>
                        <Check size={17} color="#16a34a" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#b91c1c', marginBottom: 10 }}>
                    Not Included
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {tour.exclusions.map((item, i) => (
                      <li key={i} style={{ display: 'flex', gap: 8, fontSize: 14 }}>
                        <Minus size={17} color="#dc2626" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="highlights" className="detail-section-card">
              <h2>Highlights</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tour.highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14.5 }}>
                    <Star size={16} fill="var(--wtg-amber)" color="var(--wtg-amber)" style={{ flexShrink: 0, marginTop: 4 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="itinerary" className="detail-section-card">
              <h2>Itinerary</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {tour.itinerary.map((step, idx) => (
                  <div key={idx} style={{ paddingLeft: 16, borderLeft: '2px solid #e2e8f0' }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--wtg-amber)', textTransform: 'uppercase' }}>
                      {step.time}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 15.5 }}>{step.title}</div>
                    <p style={{ margin: '3px 0 0', fontSize: 14, color: 'var(--wtg-muted)' }}>{step.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="faqs" className="detail-section-card">
              <h2>FAQs</h2>
              {tour.faqs.length === 0 ? (
                <p style={{ color: 'var(--wtg-muted)', margin: 0 }}>
                  Have questions about pickup or custom dates? Click &ldquo;Request Callback&rdquo; on the right!
                </p>
              ) : (
                tour.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={idx}
                      style={{
                        border: '1px solid #e2e8f0',
                        borderRadius: 10,
                        marginBottom: 8,
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          background: '#f8fafc',
                          border: 'none',
                          padding: '13px 16px',
                          fontWeight: 700,
                          fontSize: 14.5,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={17}
                          style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                        />
                      </button>
                      {isOpen && (
                        <div style={{ padding: '12px 16px', fontSize: 14, color: '#334155', background: '#fff' }}>
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </section>
          </div>

          <aside className="sticky-booking-sidebar">
            {savings > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ textDecoration: 'line-through', color: '#9ca3af', fontSize: 14 }}>
                  ₹{tour.originalPrice?.toLocaleString('en-IN')}
                </span>
                <span className="card-savings-pill">Save ₹{savings.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 16 }}>
              <span style={{ fontSize: 30, fontWeight: 800, color: '#0f172a' }}>
                ₹{activeUnitPrice.toLocaleString('en-IN')}
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--wtg-muted)' }}>
                {activeTier?.description ? `/ ${activeTier.description}` : tour.priceSuffix ? `/ ${tour.priceSuffix}` : '/ Person'}
              </span>
            </div>

            {tiers.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 8 }}>
                  CHOOSE PACKAGE CATEGORY / OPTION
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {tiers.map((tier) => {
                    const selected = activeTier?.id === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: 10,
                          border: selected ? '2px solid var(--wtg-dark)' : '1px solid #d1d5db',
                          background: selected ? '#f8fafc' : '#ffffff',
                          textAlign: 'left',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a' }}>
                            {tier.label}
                          </div>
                          {tier.description && (
                            <div style={{ fontSize: 11.5, color: 'var(--wtg-muted)' }}>
                              {tier.description}
                            </div>
                          )}
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 14.5, color: 'var(--wtg-teal)', whiteSpace: 'nowrap' }}>
                          ₹{tier.price.toLocaleString('en-IN')}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderTop: '1px solid #f1f5f9',
                borderBottom: '1px solid #f1f5f9',
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Guests / Units</div>
                <div style={{ fontSize: 12, color: 'var(--wtg-muted)' }}>Select count</div>
              </div>
              <div className="stepper-control">
                <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                <span>{guests}</span>
                <button type="button" onClick={() => setGuests((g) => Math.min(30, g + 1))}>+</button>
              </div>
            </div>

            {settings.paymentPublic.allowPartialDeposit && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#475569', marginBottom: 6 }}>
                  PAYMENT OPTION
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setPayMode('partial')}
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: payMode === 'partial' ? '2px solid var(--wtg-dark)' : '1px solid #d1d5db',
                      background: payMode === 'partial' ? '#f8fafc' : '#fff',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 800 }}>Pay {depositPercent}% Now</div>
                    <div style={{ fontSize: 11, color: '#15803d', fontWeight: 700 }}>Rest at check-in</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayMode('full')}
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: payMode === 'full' ? '2px solid var(--wtg-dark)' : '1px solid #d1d5db',
                      background: payMode === 'full' ? '#f8fafc' : '#fff',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 800 }}>Pay 100% Full</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>Full Razorpay checkout</div>
                  </button>
                </div>
              </div>
            )}

            <div style={{ background: '#f8fafc', borderRadius: 10, padding: '12px 14px', marginBottom: 16, fontSize: 13.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span>Total ({guests}× ₹{activeUnitPrice.toLocaleString('en-IN')})</span>
                <strong>₹{totalEstimate.toLocaleString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--wtg-teal)', fontWeight: 800 }}>
                <span>Payable Today ({settings.paymentPublic.razorpayMode === 'live' ? 'Live' : 'Test'})</span>
                <span>₹{dueNow.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {tour.sellable && (
              <button
                type="button"
                className="btn-primary-dark"
                style={{ width: '100%', marginBottom: 10 }}
                onClick={() =>
                  navigate(
                    `/book/${tour.slug}?tier=${encodeURIComponent(activeTier?.id || '')}&guests=${guests}&pay=${payMode}`
                  )
                }
              >
                Book Online · ₹{dueNow.toLocaleString('en-IN')}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowQuoteModal(true)}
              style={{
                width: '100%',
                background: '#ffffff',
                border: '1px solid #d1d5db',
                borderRadius: 8,
                padding: '10px 14px',
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              Request Custom Callback
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, fontSize: 12, color: 'var(--wtg-muted)' }}>
              <ShieldCheck size={14} color="#15803d" />
              <span>Powered by Razorpay · {settings.contact.parentCompany}</span>
            </div>
          </aside>
        </div>

        {relatedTours.length > 0 && (
          <div style={{ marginTop: 60 }}>
            <h2 className="section-title" style={{ fontSize: 26, marginBottom: 22 }}>
              More Pure Goa Experiences
            </h2>
            <div className="cards-grid-3">
              {relatedTours.map((rt) => (
                <TourCard key={rt.id} tour={rt} />
              ))}
            </div>
          </div>
        )}
      </div>

      {showQuoteModal && (
        <QuoteModal tourTitle={`${tour.title}${activeTier ? ` (${activeTier.label})` : ''}`} onClose={() => setShowQuoteModal(false)} />
      )}

      {lightboxOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Gallery">
          <div style={{ position: 'relative', maxWidth: 900, width: '100%' }}>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              style={{
                position: 'absolute',
                top: -38,
                right: 0,
                background: 'transparent',
                border: 'none',
                color: '#fff',
              }}
            >
              <X size={28} />
            </button>
            <img
              src={photos[lightboxIdx]}
              alt={`${tour.title} gallery ${lightboxIdx + 1}`}
              style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', borderRadius: 10, background: '#000' }}
            />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="card-slide-arrow left"
                  style={{ opacity: 1, width: 38, height: 38 }}
                  onClick={() => setLightboxIdx((i) => (i - 1 + photos.length) % photos.length)}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="card-slide-arrow right"
                  style={{ opacity: 1, width: 38, height: 38 }}
                  onClick={() => setLightboxIdx((i) => (i + 1) % photos.length)}
                  aria-label="Next photo"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
