import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { HelpMePickModal } from '../components/HelpMePickModal';
import {
  COLLECTIONS,
  IMAGES,
  TESTIMONIALS,
  TOURS,
  getToursByCollection,
} from '../data/catalog';
import { AudienceTag } from '../types/travel';

type AudienceFilter = 'all' | AudienceTag;

export function HomePage() {
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [showHelpModal, setShowHelpModal] = useState(false);

  const filteredExperiences = useMemo(() => {
    const list =
      audience === 'all'
        ? TOURS
        : TOURS.filter((t) => t.audienceTags.includes(audience));
    return [...list].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 6);
  }, [audience]);

  const spotlightTour = TOURS.find((t) => t.slug === 'scuba-diving-in-goa') ?? TOURS[0];
  const waterYachtTours = useMemo(
    () =>
      TOURS.filter(
        (t) =>
          t.collectionSlugs.includes('scuba-diving') ||
          t.collectionSlugs.includes('cruises-in-goa') ||
          t.collectionSlugs.includes('yacht')
      ).slice(0, 3),
    []
  );
  const staysAndCabsTours = useMemo(
    () =>
      [
        ...getToursByCollection('3n-4d-goa-packages').slice(0, 2),
        ...getToursByCollection('taxi-services-north-goa').slice(0, 1),
      ],
    []
  );

  const regionCards = [
    {
      title: 'North Goa Coast',
      subtitle: 'Forts, beaches & private cabs',
      count: '14 Experiences',
      from: '₹299',
      image: IMAGES.northBeach,
      to: '/collections/sightseeing-tours-goa',
    },
    {
      title: 'Grand Island & Sea',
      subtitle: 'Scuba, yachts & parasailing',
      count: '9 Experiences',
      from: '₹1,099',
      image: IMAGES.scuba,
      to: '/collections/scuba-diving',
    },
    {
      title: 'Offbeat & Culture',
      subtitle: 'Fontainhas & Divar e-bikes',
      count: '11 Trails',
      from: '₹799',
      image: IMAGES.offbeat,
      to: '/collections/offbeat-goa-trip',
    },
    {
      title: 'South Goa & Hampi',
      subtitle: 'Waterfalls, heritage & resorts',
      count: '12 Escapes',
      from: '₹299',
      image: IMAGES.hampi,
      to: '/collections/explore-karnataka',
    },
  ];

  return (
    <div>
      <Header />

      {/* 1. Editorial Dark-Scrim Hero + Floating Trust Bar */}
      <div className="editorial-hero-wrapper">
        <section className="editorial-hero" aria-label="Way To Goa Hero">
          <img
            src={IMAGES.offbeat}
            alt="Historic Fontainhas street in Goa"
            className="editorial-hero-bg"
          />
          <div className="editorial-hero-scrim" />

          <div className="editorial-hero-content">
            <div className="editorial-hero-eyebrow">EXPLORE GOA LIKE A LOCAL</div>
            <h1 className="editorial-hero-title">
              Goa, Curated the Way Locals Live It.
            </h1>
            <div className="editorial-hero-rule" />
            <p className="editorial-hero-desc">
              From coral reefs at Grand Island and misty Dudhsagar safaris to Fontainhas
              bakery trails and private sunset yachts.
            </p>

            <div className="editorial-hero-ctas">
              <Link to="/collections/activities" className="cta-solid-white">
                Explore All Activities
              </Link>
              <button
                type="button"
                className="cta-ghost-white"
                onClick={() => setShowHelpModal(true)}
              >
                <Sparkles size={15} color="#d99b26" />
                <span>Help Me Pick</span>
              </button>
            </div>

            <div className="hero-jump-links">
              <span>Jump to:</span>
              <Link to="/collections/scuba-diving">Scuba &amp; Water Sports</Link>
              <Link to="/collections/offbeat-goa-trip">Offbeat Goa Trails</Link>
              <Link to="/collections/3n-4d-goa-packages">3N/4D Resort Deals</Link>
              <Link to="/collections/taxi-services-north-goa">Airport Cabs</Link>
            </div>
          </div>
        </section>

        {/* Glassmorphic Floating Trust Bar */}
        <div className="hero-trust-bar">
          <div className="trust-stat-item">
            <div className="trust-stat-icon">
              <Users size={19} />
            </div>
            <div>
              <div className="trust-stat-num">45,000+</div>
              <div className="trust-stat-lbl">Happy Travellers</div>
            </div>
          </div>

          <div className="trust-stat-item">
            <div className="trust-stat-icon">
              <Star size={19} fill="#d99b26" />
            </div>
            <div>
              <div className="trust-stat-num">4.9 / 5</div>
              <div className="trust-stat-lbl">12,400+ Verified Reviews</div>
            </div>
          </div>

          <div className="trust-stat-item">
            <div className="trust-stat-icon">
              <Clock size={19} />
            </div>
            <div>
              <div className="trust-stat-num">10+ YEARS</div>
              <div className="trust-stat-lbl">Local Goa Operators</div>
            </div>
          </div>

          <div className="trust-stat-item">
            <div className="trust-stat-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <div className="trust-stat-num">50% ADVANCE</div>
              <div className="trust-stat-lbl">Reserve Now, Pay Rest Later</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. "Who Are You Travelling With?" Audience-First Discovery */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center">
            <div className="section-eyebrow">FIND YOUR KIND OF EXPERIENCE</div>
            <h2 className="section-title">Who Are You Travelling With?</h2>
            <p className="section-serif-sub">
              Because the best Goa memories depend on who you share them with.
            </p>
          </div>

          <div className="audience-pills-row" role="tablist" aria-label="Filter by traveller type">
            {(
              [
                ['all', 'All Picks'],
                ['family', 'Family'],
                ['couples', 'Couples'],
                ['solo', 'Solo'],
                ['friends', 'Friends'],
                ['adventure', 'Adventure'],
                ['offbeat', 'Offbeat'],
              ] as [AudienceFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={audience === key}
                className={`audience-pill ${audience === key ? 'active' : ''}`}
                onClick={() => setAudience(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Featured Editorial Spotlight Card */}
          {audience === 'all' && (
            <div className="spotlight-banner">
              <div className="spotlight-media">
                <img src={spotlightTour.image} alt={spotlightTour.title} />
              </div>
              <div className="spotlight-body">
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#fbbf24',
                    marginBottom: 8,
                  }}
                >
                  SIGNATURE GOA EXPERIENCE · ★ {spotlightTour.rating} ({spotlightTour.reviewCount}{' '}
                  REVIEWS)
                </div>
                <h3 style={{ color: '#ffffff', fontSize: 28, fontWeight: 800, marginBottom: 10 }}>
                  {spotlightTour.title}
                </h3>
                <p style={{ color: '#d1d5db', fontSize: 15, margin: 0 }}>{spotlightTour.hook}</p>

                {spotlightTour.didYouKnow && (
                  <div className="spotlight-didyouknow">
                    <strong style={{ color: '#fbbf24' }}>Did you know? </strong>
                    {spotlightTour.didYouKnow}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                  <Link to={`/tours/${spotlightTour.slug}`} className="cta-solid-white">
                    Book From ₹{spotlightTour.price.toLocaleString('en-IN')}
                  </Link>
                  <span style={{ fontSize: 13.5, color: '#cbd5e1' }}>
                    {spotlightTour.duration} · {spotlightTour.location}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="cards-grid-3">
            {filteredExperiences.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/collections/activities" className="outline-pill-link">
              Explore All {COLLECTIONS[0].tourCountDisplay} Goa Activities →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Explore Goa by Region & Vibe */}
      <section className="section-wrap sand">
        <div className="container">
          <div className="section-head-row">
            <div>
              <div className="section-eyebrow">CURATED REGIONS</div>
              <h2 className="section-title">Explore Goa Your Way</h2>
              <p className="section-serif-sub">
                From lively northern beaches to quiet river islands &amp; UNESCO ruins.
              </p>
            </div>
            <Link to="/collections/activities" className="outline-pill-link">
              View All Collections
            </Link>
          </div>

          <div className="region-grid">
            {regionCards.map((rc) => (
              <Link key={rc.title} to={rc.to} className="region-card">
                <img src={rc.image} alt={rc.title} />
                <div className="region-card-overlay">
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      color: '#fbbf24',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    {rc.count} · From {rc.from}
                  </div>
                  <h3>{rc.title}</h3>
                  <div style={{ fontSize: 13, color: '#e2e8f0' }}>{rc.subtitle}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Water Sports, Cruises & Yachts */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-row">
            <div>
              <div className="section-eyebrow">ARABIAN SEA &amp; MANDOVI</div>
              <h2 className="section-title">Water Sports, Cruises &amp; Luxury Yachts</h2>
              <p className="section-serif-sub">
                Direct jetty rates with zero beach-shack haggling.
              </p>
            </div>
            <Link to="/collections/scuba-diving" className="outline-pill-link">
              See All Sea Experiences
            </Link>
          </div>

          <div className="cards-grid-3">
            {waterYachtTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3N/4D Resort Stays & Private Airport Taxis */}
      <section className="section-wrap sand">
        <div className="container">
          <div className="section-head-row">
            <div>
              <div className="section-eyebrow">STAYS &amp; TRANSFERS</div>
              <h2 className="section-title">3N/4D Resort Packages &amp; Fixed-Fare Cabs</h2>
              <p className="section-serif-sub">
                Seamless airport pickups, honeymoon resorts, and private sightseeing drivers.
              </p>
            </div>
            <Link to="/collections/3n-4d-goa-packages" className="outline-pill-link">
              Browse Stay Deals
            </Link>
          </div>

          <div className="cards-grid-3">
            {staysAndCabsTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Way To Goa + Verified Guest Reviews */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center">
            <div className="section-eyebrow">THE WAY TO GOA PROMISE</div>
            <h2 className="section-title">Why Travellers Trust Us in Goa</h2>
          </div>

          <div className="why-grid" style={{ marginBottom: 56 }}>
            <div className="why-card">
              <div className="why-icon">
                <CheckCircle2 size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Instant Confirmation
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Lock in exact jetty slots, 4x4 safaris, and resort rooms online in under 2 minutes.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Pay Just 50% Advance
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Reserve with half upfront and pay the balance conveniently on arrival in Goa.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Award size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Vetted Local Captains
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                PADI dive masters, licensed boat crews, and verified local storytellers on every trip.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Compass size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Zero Hidden Markups
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Transparent pricing with clear inclusions—no surprise fees at pickup or jetty gates.
              </p>
            </div>
          </div>

          <div className="section-head-center" style={{ marginBottom: 28 }}>
            <div className="section-eyebrow">VERIFIED GUEST STORIES</div>
            <h2 className="section-title">Loved by 45,000+ Goa Explorers</h2>
          </div>

          <div className="reviews-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="review-card">
                <div>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 12, color: '#d99b26' }}>
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} size={15} fill="#d99b26" />
                    ))}
                  </div>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#334155', margin: '0 0 18px' }}>
                    {t.quote}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 12 }}>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{t.author}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--wtg-muted)' }}>
                    <MapPin size={11} style={{ display: 'inline', marginRight: 3 }} />
                    {t.location} · <strong style={{ color: '#0d5c63' }}>{t.trip}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showHelpModal && <HelpMePickModal onClose={() => setShowHelpModal(false)} />}

      <Footer />
    </div>
  );
}
