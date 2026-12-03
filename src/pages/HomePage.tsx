import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { HelpMePickModal } from '../components/HelpMePickModal';
import { QuoteModal } from '../components/QuoteModal';
import { useSite } from '../context/SiteContext';
import { AudienceTag } from '../types/travel';

type AudienceFilter = 'all' | AudienceTag;

export function HomePage() {
  const { settings, packages, trackEvent } = useSite();
  const { homepage, contact } = settings;
  const [audience, setAudience] = useState<AudienceFilter>('all');
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  const completePackages = useMemo(
    () => packages.filter((p) => p.type === 'complete_package'),
    [packages]
  );

  const activityPackages = useMemo(
    () => packages.filter((p) => p.type === 'activity_package'),
    [packages]
  );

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
    <Star key="s" size={19} fill="var(--wtg-amber)" />,
    <Compass key="c" size={19} />,
    <ShieldCheck key="sh" size={19} />,
  ];

  return (
    <div>
      <Header />

      {/* 1. Customizable Pure-Goa Editorial Hero + Trust Bar */}
      <div className="editorial-hero-wrapper">
        <section className="editorial-hero" aria-label="Way To Goa Hero">
          <img
            src={homepage.heroImage}
            alt={homepage.heroTitle}
            className="editorial-hero-bg"
          />
          <div className="editorial-hero-scrim" />

          <div className="editorial-hero-content">
            <div className="editorial-hero-eyebrow">{homepage.eyebrow}</div>
            <h1 className="editorial-hero-title">{homepage.heroTitle}</h1>
            <div className="editorial-hero-rule" />
            <p className="editorial-hero-desc">{homepage.heroSubtitle}</p>

            <div className="editorial-hero-ctas">
              <Link
                to="/collections/goa-complete-packages"
                className="cta-solid-white"
                onClick={() => trackEvent('click', '/', 'Hero Primary CTA')}
              >
                {homepage.ctaPrimaryText}
              </Link>
              <button
                type="button"
                className="cta-ghost-white"
                onClick={() => {
                  trackEvent('click', '/', 'Hero Help Me Pick');
                  setShowHelpModal(true);
                }}
              >
                <Sparkles size={15} color="var(--wtg-amber)" />
                <span>{homepage.ctaSecondaryText}</span>
              </button>
            </div>

            <div className="hero-jump-links">
              <span>Jump to:</span>
              <Link to="/collections/goa-complete-packages">Goa Complete Packages</Link>
              <Link to="/collections/goa-activity-packages">Goa Activity Packages</Link>
              <Link to="/contact-us">Contact {contact.parentCompany}</Link>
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

      {/* 2. Dynamic Packages & Activities Showcase */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center">
            <div className="section-eyebrow">100% PURE GOA</div>
            <h2 className="section-title">Explore Goa Your Way</h2>
            <p className="section-serif-sub">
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
                Pure Goa Catalog Ready for Your Packages
              </h3>
              <p style={{ color: 'var(--wtg-muted)', fontSize: 15, marginBottom: 22 }}>
                All sample activities and packages have been cleared. Open the{' '}
                <strong>Admin Panel</strong> to publish your own{' '}
                <strong>Goa Complete Packages</strong> and{' '}
                <strong>Goa Activity Packages</strong> with Razorpay checkout, promo codes, and
                custom colors—or request a custom Goa trip below!
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/admin" className="btn-primary-dark">
                  Open Admin Panel →
                </Link>
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(true)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: 8,
                    padding: '12px 20px',
                    fontSize: 13.5,
                    fontWeight: 700,
                  }}
                >
                  Request Custom Goa Quote
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="cards-grid-3">
                {filteredExperiences.map((tour) => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3. Dedicated Goa Complete Packages Section (when populated) */}
      {completePackages.length > 0 && (
        <section className="section-wrap sand">
          <div className="container">
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">{homepage.packagesSectionEyebrow}</div>
                <h2 className="section-title">{homepage.packagesSectionTitle}</h2>
                <p className="section-serif-sub">{homepage.packagesSectionSubtitle}</p>
              </div>
              <Link to="/collections/goa-complete-packages" className="outline-pill-link">
                All Complete Packages →
              </Link>
            </div>
            <div className="cards-grid-3">
              {completePackages.slice(0, 3).map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Dedicated Goa Activity Packages Section (when populated) */}
      {activityPackages.length > 0 && (
        <section className="section-wrap white">
          <div className="container">
            <div className="section-head-row">
              <div>
                <div className="section-eyebrow">{homepage.activitiesSectionEyebrow}</div>
                <h2 className="section-title">{homepage.activitiesSectionTitle}</h2>
                <p className="section-serif-sub">{homepage.activitiesSectionSubtitle}</p>
              </div>
              <Link to="/collections/goa-activity-packages" className="outline-pill-link">
                All Activity Packages →
              </Link>
            </div>
            <div className="cards-grid-3">
              {activityPackages.slice(0, 3).map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Pure Goa Regions Showcase */}
      <section className="section-wrap sand">
        <div className="container">
          <div className="section-head-row">
            <div>
              <div className="section-eyebrow">PURE GOA REGIONS</div>
              <h2 className="section-title">{homepage.regionsTitle}</h2>
              <p className="section-serif-sub">{homepage.regionsSubtitle}</p>
            </div>
            <Link to="/collections/goa-activity-packages" className="outline-pill-link">
              Browse Goa
            </Link>
          </div>

          <div className="region-grid">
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

      {/* 6. About & Why Book With Way To Goa */}
      <section className="section-wrap white">
        <div className="container">
          <div className="section-head-center">
            <div className="section-eyebrow">BY {contact.parentCompany.toUpperCase()}</div>
            <h2 className="section-title">{homepage.aboutHeadline}</h2>
            <p style={{ color: 'var(--wtg-muted)', fontSize: 15.5 }}>{homepage.aboutBody}</p>
          </div>

          <div className="why-grid">
            <div className="why-card">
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

      {showHelpModal && <HelpMePickModal onClose={() => setShowHelpModal(false)} />}
      {showQuoteModal && (
        <QuoteModal
          tourTitle="Custom Pure Goa Holiday / Activity Inquiry"
          source="homepage_empty_cta"
          onClose={() => setShowQuoteModal(false)}
        />
      )}

      <Footer />
    </div>
  );
}
