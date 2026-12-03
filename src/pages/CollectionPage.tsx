import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { QuoteModal } from '../components/QuoteModal';
import { useSite } from '../context/SiteContext';
import { GoaRegion } from '../types/travel';

type SortOption = 'recommended' | 'top_rated' | 'price_asc' | 'price_desc';

export function CollectionPage() {
  const { slug = 'goa-complete-packages' } = useParams();
  const { settings, packages } = useSite();
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [regionFilter, setRegionFilter] = useState<'all' | GoaRegion>('all');
  const [showQuote, setShowQuote] = useState(false);

  const isComplete = slug === 'goa-complete-packages';
  const isActivity = slug === 'goa-activity-packages';

  const title = isComplete
    ? settings.homepage.packagesSectionTitle || 'Goa Complete Packages'
    : isActivity
    ? settings.homepage.activitiesSectionTitle || 'Goa Activity Packages'
    : 'All Goa Packages & Activities';

  const subtitle = isComplete
    ? settings.homepage.packagesSectionSubtitle
    : isActivity
    ? settings.homepage.activitiesSectionSubtitle
    : 'Curated stays, water sports, cruises & trails exclusively in Goa';

  const basePackages = useMemo(() => {
    if (isComplete) return packages.filter((p) => p.type === 'complete_package');
    if (isActivity) return packages.filter((p) => p.type === 'activity_package');
    return packages;
  }, [packages, isComplete, isActivity]);

  const filtered = useMemo(() => {
    const list =
      regionFilter === 'all'
        ? basePackages
        : basePackages.filter((p) => p.region === regionFilter);

    const copy = [...list];
    switch (sortBy) {
      case 'top_rated':
        return copy.sort((a, b) => b.rating - a.rating);
      case 'price_asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return copy.sort((a, b) => b.price - a.price);
      default:
        return copy;
    }
  }, [basePackages, regionFilter, sortBy]);

  return (
    <div>
      <Header />

      <div
        style={{
          position: 'relative',
          minHeight: 250,
          background: 'var(--wtg-dark)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <img
          src={settings.homepage.heroImage}
          alt={title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.4,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(11,15,20,0.9), rgba(11,15,20,0.45))',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '44px 24px' }}>
          <div style={{ fontSize: 12.5, color: '#cbd5e1', marginBottom: 10 }}>
            <Link to="/" style={{ color: 'var(--wtg-amber)' }}>
              Home
            </Link>{' '}
            / <span>{title}</span>
          </div>
          <h1 style={{ color: '#ffffff', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 8 }}>
            {title}
          </h1>
          <p
            style={{
              fontFamily: 'var(--wtg-font-serif)',
              fontStyle: 'italic',
              fontSize: 18,
              color: '#e2e8f0',
              margin: 0,
            }}
          >
            {subtitle}
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px 72px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 26,
            paddingBottom: 18,
            borderBottom: '1px solid var(--wtg-border)',
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['all', 'North Goa', 'South Goa', 'Islands & Sea', 'Offbeat Goa'] as const).map(
              (region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`audience-pill ${regionFilter === region ? 'active' : ''}`}
                  style={{ padding: '7px 14px', fontSize: 11.5 }}
                >
                  {region === 'all' ? 'All Goa' : region}
                </button>
              )
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13.5, color: 'var(--wtg-muted)' }}>
              <strong>{filtered.length}</strong> results
            </span>
            <select
              className="form-control"
              style={{ width: 'auto', padding: '8px 12px', fontSize: 13.5 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort Goa packages"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="top_rated">Sort: Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--wtg-border)',
              borderRadius: 14,
              padding: 44,
              textAlign: 'center',
            }}
          >
            <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
              No {isComplete ? 'Goa Complete Packages' : isActivity ? 'Goa Activity Packages' : 'Packages'} Published Yet
            </h3>
            <p style={{ color: 'var(--wtg-muted)', marginBottom: 20 }}>
              Add packages directly from the Admin Panel or send us an inquiry for a customized Goa plan.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/admin" className="btn-primary-dark">
                Add in Admin Panel
              </Link>
              <button
                type="button"
                onClick={() => setShowQuote(true)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #d1d5db',
                  borderRadius: 8,
                  padding: '12px 20px',
                  fontWeight: 700,
                }}
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        ) : (
          <div className="cards-grid-3">
            {filtered.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        )}
      </div>

      {showQuote && <QuoteModal tourTitle={title} onClose={() => setShowQuote(false)} />}

      <Footer />
    </div>
  );
}
