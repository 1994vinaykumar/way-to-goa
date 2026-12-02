import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { COLLECTIONS, TOURS, getCollectionBySlug, getToursByCollection } from '../data/catalog';
import { RegionTag } from '../types/travel';

type SortOption =
  | 'recommended'
  | 'top_rated'
  | 'price_asc'
  | 'price_desc'
  | 'duration_asc';

export function CollectionPage() {
  const { slug = 'activities' } = useParams();
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [regionFilter, setRegionFilter] = useState<'all' | RegionTag>('all');

  const collection = getCollectionBySlug(slug) ?? COLLECTIONS[0];

  const baseTours = useMemo(() => {
    const list = getToursByCollection(collection.slug);
    return list.length > 0 ? list : TOURS;
  }, [collection.slug]);

  const filteredTours = useMemo(() => {
    const filtered =
      regionFilter === 'all'
        ? baseTours
        : baseTours.filter((t) => t.region === regionFilter);

    const copy = [...filtered];
    switch (sortBy) {
      case 'top_rated':
        return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      case 'price_asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'duration_asc':
        return copy.sort((a, b) => a.durationMinutes - b.durationMinutes);
      default:
        return copy.sort((a, b) => b.popularityScore - a.popularityScore);
    }
  }, [baseTours, regionFilter, sortBy]);

  return (
    <div>
      <Header />

      {/* Editorial Collection Hero */}
      <div
        style={{
          position: 'relative',
          minHeight: 280,
          background: '#0b0f14',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <img
          src={collection.heroImage}
          alt={collection.title}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.48,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(11,15,20,0.92), rgba(11,15,20,0.5))',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '44px 24px' }}>
          <div style={{ fontSize: 12.5, color: '#cbd5e1', marginBottom: 10 }}>
            <Link to="/" style={{ color: '#fbbf24' }}>
              Home
            </Link>{' '}
            / <span>{collection.title}</span>
          </div>
          <h1 style={{ color: '#ffffff', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 8 }}>
            {collection.title}
          </h1>
          {collection.subtitle && (
            <p
              style={{
                fontFamily: 'var(--wtg-font-serif)',
                fontStyle: 'italic',
                fontSize: 18,
                color: '#e2e8f0',
                margin: 0,
                maxWidth: 680,
              }}
            >
              {collection.subtitle}
            </p>
          )}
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
            {(['all', 'North Goa', 'South Goa', 'Islands & Sea', 'Offbeat Goa', 'Karnataka'] as const).map(
              (region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`audience-pill ${regionFilter === region ? 'active' : ''}`}
                  style={{ padding: '7px 14px', fontSize: 11.5 }}
                >
                  {region === 'all' ? 'All Regions' : region}
                </button>
              )
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13.5, color: 'var(--wtg-muted)' }}>
              <strong>{filteredTours.length}</strong> results
            </span>
            <select
              className="form-control"
              style={{ width: 'auto', padding: '8px 12px', fontSize: 13.5 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort activities"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="top_rated">Sort: Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="duration_asc">Shortest Duration</option>
            </select>
          </div>
        </div>

        {filteredTours.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--wtg-border)',
              borderRadius: 14,
              padding: 40,
              textAlign: 'center',
            }}
          >
            <h3>No activities in this region filter yet</h3>
            <p style={{ color: 'var(--wtg-muted)', marginBottom: 16 }}>
              Switch to &ldquo;All Regions&rdquo; to see all {baseTours.length} experiences in{' '}
              {collection.title}.
            </p>
            <button
              type="button"
              className="btn-primary-dark"
              onClick={() => setRegionFilter('all')}
            >
              Show All Regions
            </button>
          </div>
        ) : (
          <div className="cards-grid-3">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        )}

        <div
          style={{
            marginTop: 44,
            background: '#ffffff',
            border: '1px solid var(--wtg-border)',
            borderRadius: 14,
            padding: '24px 28px',
            color: 'var(--wtg-muted)',
            fontSize: 14.5,
          }}
        >
          {collection.descriptionTop.map((p, i) => (
            <p key={i} style={{ marginTop: i === 0 ? 0 : 10 }}>
              {p}
            </p>
          ))}
          {collection.descriptionBottom?.map((p, i) => (
            <p key={i} style={{ marginBottom: 0 }}>
              {p}
            </p>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
