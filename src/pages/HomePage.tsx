import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Search,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { QuoteModal } from '../components/QuoteModal';
import { useSite } from '../context/SiteContext';
import { AudienceTag } from '../types/travel';
import {
  isCompleteHolidayPackage,
  isPureActivityPackage,
  isSightseeingPackage,
  isTaxiPackage,
} from '../utils/packageFilters';

type AudienceFilter = 'all' | AudienceTag;

function renderTwoToneTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 3) return title;
  const splitAt = Math.max(1, words.length - 2);
  return (
    <>
      {words.slice(0, splitAt).join(' ')}{' '}
      <span className="muted-tail">{words.slice(splitAt).join(' ')}</span>
    </>
  );
}

export function HomePage() {
  const { settings, packages, trackEvent } = useSite();
  const { homepage, contact } = settings;
  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState('');
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (els.length === 0) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [packages.length, audience]);

  const completePackages = useMemo(
    () => packages.filter(isCompleteHolidayPackage),
    [packages]
  );

  const activityPackages = useMemo(
    () => packages.filter(isPureActivityPackage),
    [packages]
  );

  const sightseeingPackages = useMemo(
    () => packages.filter(isSightseeingPackage),
    [packages]
  );

  const taxiPackages = useMemo(
    () => packages.filter(isTaxiPackage),
    [packages]
  );

  const heroSlides = useMemo(
    () => [
      '/images/india-2026/paragliding-keri-beach__querim-beach-paragliding-goa__scuba-querim-with-watersports__v1.jpg',
      '/images/india-2026/north-goa-ac-coach-tour__fort-aguada-lighthouse__north-goa-private-taxi__north-goa-beaches-forts-taxi__v1.jpg',
      '/images/india-2026/goa-bliss__goa-watersports-parasailing__banner-goa-activities__v1.jpg',
      '/images/india-2026/baga-5-watersports-combo__goa-baga-jetski-watersports__v2.jpg',
      '/images/india-2026/scuba-watersports-combo__goa-grand-island-scuba-coral__scuba-diving-grand-island__v1.jpg',
    ],
    []
  );
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlideIdx((idx) => (idx + 1) % heroSlides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const filteredExperiences = useMemo(() => {
    const list =
      audience === 'all'
        ? packages
        : packages.filter(
            (t) => t.audienceTags.length === 0 || t.audienceTags.includes(audience)
          );
    return list.slice(0, 6);
  }, [packages, audience]);

  const statIcons = [
    <Users key="u" size={19} />,
    <Star key="s" size={19} fill="var(--wtg-primary-btn-bg)" />,
    <Compass key="c" size={19} />,
    <ShieldCheck key="sh" size={19} />,
  ];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    trackEvent('click', '/search', `Hero Search: ${q || 'all'}`);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/collections/goa-complete-packages');
  };

  return (
    <div>
      <Header />

      {/* 1. Bright Sunny Animated Goa Hero + Search Bar + Clean Trust Bar */}
      <div className="editorial-hero-wrapper">
        <div className="editorial-hero-frame">
          <section className="editorial-hero" aria-label="way2goa Hero">
            {heroSlides.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt={homepage.heroTitle}
                className={`editorial-hero-bg ${idx === heroSlideIdx ? 'is-active' : ''}`}
              />
            ))}
            <div className="editorial-hero-scrim" />

            <div className="hero-grid-inner">
              <div className="editorial-hero-content">
                <h1 className="editorial-hero-title">{homepage.heroTitle}</h1>
                <p className="editorial-hero-desc">{homepage.heroSubtitle}</p>

                <div className="hero-search-row">
                  <form onSubmit={handleHeroSearchSubmit} className="hero-search-form" role="search">
                    <Search size={17} color="#64748b" />
                    <input
                      type="text"
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      placeholder="Search Goa packages, scuba, Baga, yacht..."
                      aria-label="Search Goa packages and activities"
                    />
                    <button type="submit" className="hero-search-submit">
                      <span>Search</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </form>
                </div>
              </div>

              <div className="hero-glass-stack">
                {(completePackages[0] || packages[0]) && (() => {
                  const featuredDrop = completePackages[0] || packages[0];
                  return (
                    <Link
                      to={`/tours/${featuredDrop.slug}`}
                      className="hero-glass-widget"
                      onClick={() => trackEvent('click', `/tours/${featuredDrop.slug}`, 'Hero Featured Drop')}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e2e8f0' }}>
                          TOP GOA PACKAGE
                        </span>
                        <ArrowUpRight size={15} color="#ffffff" />
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.25, marginBottom: 4 }}>
                        {featuredDrop.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'rgba(241, 245, 249, 0.9)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{featuredDrop.duration}</span>
                        <strong style={{ color: '#ffffff' }}>From ₹{featuredDrop.price.toLocaleString('en-IN')}</strong>
                      </div>
                    </Link>
                  );
                })()}

                <div className="hero-glass-widget delayed">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.03em' }}>4.9/5</div>
                    <div style={{ fontSize: 12, lineHeight: 1.35, color: 'rgba(241, 245, 249, 0.92)' }}>
                      <div style={{ fontWeight: 700, color: '#ffffff' }}>Verified Goa Guests</div>
                      <div>100% Pure Goa · Razorpay</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="hero-trust-bar">
            {homepage.trustStats.slice(0, 4).map((stat, idx) => (
              <div key={stat.label + idx} className="trust-stat-item">
                <div className="trust-stat-icon">{statIcons[idx % statIcons.length]}</div>
                <div>
                  <div className="trust-stat-num">{stat.value}</div>
                  <div className="trust-stat-lbl">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Packages Marquee Strip (Featuring All Packages) */}
      {packages.length > 0 && (
        <div style={{ background: 'var(--wtg-sand)', paddingTop: 4, paddingBottom: 14 }}>
          <div className="peakline-marquee-wrap">
            <div className="peakline-marquee-pill" aria-label="All live Goa packages">
              <div className="peakline-marquee-track" style={{ animationDuration: `${Math.max(36, packages.length * 2.8)}s` }}>
                {[...packages, ...packages].map((pkg, i) => (
                  <Link
                    key={`${pkg.id}_${i}`}
                    to={`/tours/${pkg.slug}`}
                    className="peakline-marquee-item"
                    onClick={() => trackEvent('click', `/tours/${pkg.slug}`, `Marquee: ${pkg.title}`)}
                  >
                    <span>{pkg.title}</span>
                    <span style={{ color: '#93c5fd', fontWeight: 800 }}>
                      ₹{pkg.price.toLocaleString('en-IN')}
                    </span>
                    <span className="peakline-marquee-sep">▲</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Packages → 3. Activities → 4. Sightseeing → 5. Taxi */}
      {[
        {
          key: 'packages',
          title: homepage.packagesSectionTitle || 'Goa Holiday Packages',
          subtitle: homepage.packagesSectionSubtitle,
          to: '/collections/goa-packages',
          cta: 'All Packages →',
          items: completePackages,
          bg: 'white',
        },
        {
          key: 'activities',
          title: homepage.activitiesSectionTitle || 'Goa Water Sports, Cruises & Adventures',
          subtitle: homepage.activitiesSectionSubtitle,
          to: '/collections/goa-activities',
          cta: 'All Activities →',
          items: activityPackages,
          bg: 'sand',
        },
        {
          key: 'sightseeing',
          title: 'Goa Sightseeing & Waterfall Tours',
          subtitle: 'Shared A/C coach tours, Dudhsagar Falls expeditions & heritage landmarks.',
          to: '/collections/goa-sightseeing',
          cta: 'All Sightseeing →',
          items: sightseeingPackages,
          bg: 'white',
        },
        {
          key: 'taxi',
          title: 'Goa Private Taxi Tours',
          subtitle: 'Private A/C cabs across North Goa, South Goa beaches, forts & Dudhsagar.',
          to: '/collections/goa-taxi',
          cta: 'All Taxi Tours →',
          items: taxiPackages,
          bg: 'sand',
        },
      ].map(
        (sec) =>
          sec.items.length > 0 && (
            <section key={sec.key} className={`section-wrap ${sec.bg}`}>
              <div className="container">
                <div className="section-head-row" data-reveal>
                  <div>
                    <h2 className="section-title">{renderTwoToneTitle(sec.title)}</h2>
                    <p className="section-serif-sub">{sec.subtitle}</p>
                  </div>
                  <Link to={sec.to} className="outline-pill-link">
                    {sec.cta}
                  </Link>
                </div>
                <div className="cards-grid-3" data-reveal>
                  {sec.items.slice(0, 3).map((tour) => (
                    <TourCard key={tour.id} tour={tour} />
                  ))}
                </div>
              </div>
            </section>
          )
      )}

      {/* 6. Explore Goa Your Way (Filter by Traveller Type) */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center" data-reveal>
            <h2 className="section-title">{renderTwoToneTitle('Explore Goa Your Way.')}</h2>
            <p className="section-serif-sub" style={{ margin: '0 auto' }}>
              Every package and activity is curated exclusively for Goa and bookable online.
            </p>
          </div>

          <div className="audience-pills-row" role="tablist" aria-label="Filter by traveller type">
            {(
              [
                ['all', 'All Goa'],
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

          {packages.length === 0 ? (
            <div
              style={{
                background: 'var(--wtg-sand)',
                border: '1px dashed #cbd5e1',
                borderRadius: 16,
                padding: '48px 28px',
                textAlign: 'center',
                maxWidth: 740,
                margin: '0 auto',
              }}
            >
              <Compass size={38} color="var(--wtg-amber)" style={{ margin: '0 auto 12px' }} />
              <h3 style={{ fontSize: 23, fontWeight: 800, marginBottom: 8 }}>
                Custom Goa Experiences Available on Request
              </h3>
              <p style={{ color: 'var(--wtg-muted)', fontSize: 15, marginBottom: 22 }}>
                Looking for North &amp; South Goa stays, scuba diving combos, dinner cruises, or
                private group itineraries? Request a bespoke Goa trip quote below!
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(true)}
                  className="btn-primary-dark"
                >
                  Request Custom Goa Quote
                </button>
              </div>
            </div>
          ) : (
            <div className="cards-grid-3">
              {filteredExperiences.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Pure Goa Regions Showcase */}
      <section className="section-wrap sand">
        <div className="container">
          <div className="section-head-row" data-reveal>
            <div>
              <h2 className="section-title">{renderTwoToneTitle(homepage.regionsTitle)}</h2>
              <p className="section-serif-sub">{homepage.regionsSubtitle}</p>
            </div>
            <Link to="/collections/goa-activities" className="outline-pill-link">
              Browse Goa
            </Link>
          </div>

          <div className="region-grid" data-reveal>
            {homepage.regions.map((rc) => {
              const regionCount = packages.filter((p) => p.region === rc.filterRegion).length;
              return (
                <Link
                  key={rc.id}
                  to={`/search?q=${encodeURIComponent(rc.filterRegion)}`}
                  className="region-card"
                >
                  <img src={rc.image} alt={rc.title} />
                  <div className="region-card-overlay">
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: 'var(--wtg-amber)',
                        textTransform: 'uppercase',
                        marginBottom: 4,
                      }}
                    >
                      {regionCount > 0 ? `${regionCount} Packages Live` : 'Pure Goa Region'}
                    </div>
                    <h3>{rc.title}</h3>
                    <div style={{ fontSize: 13, color: '#e2e8f0' }}>{rc.subtitle}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. About & Why Book With way2goa */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center" data-reveal>
            <h2 className="section-title">{renderTwoToneTitle(homepage.aboutHeadline)}</h2>
            <p style={{ color: 'var(--wtg-muted)', fontSize: 15.5 }}>{homepage.aboutBody}</p>
          </div>

          <div className="why-grid" data-reveal>
            <div className="why-card cobalt-bento">
              <div className="why-icon">
                <CheckCircle2 size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Razorpay Instant Checkout
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Book Goa packages &amp; activities online safely with UPI, cards, or NetBanking.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <ShieldCheck size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Flexible Advance Deposit
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Reserve your dates online and settle any remaining balance smoothly in Goa.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Award size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                Verified {contact.parentCompany} Support
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                Backed by GSTIN {contact.gstin} with 24×7 on-trip assistance at {contact.supportPhone}.
              </p>
            </div>

            <div className="why-card">
              <div className="why-icon">
                <Clock size={22} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                100% Pure Goa Focus
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: 0 }}>
                No distractions—dedicated specialists exclusively for North, South &amp; Island Goa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {showQuoteModal && (
        <QuoteModal
          tourTitle="Custom Pure Goa Holiday / Activity Inquiry"
          source="homepage_lead_cta"
          onClose={() => setShowQuoteModal(false)}
        />
      )}

      <Footer />
    </div>
  );
}
