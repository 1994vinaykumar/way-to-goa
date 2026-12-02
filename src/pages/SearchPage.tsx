import { Link, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { COLLECTIONS, TOURS } from '../data/catalog';

export function SearchPage() {
  const [params] = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const q = query.toLowerCase();

  const matchingTours = q
    ? TOURS.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.location && t.location.toLowerCase().includes(q)) ||
          t.overview.some((o) => o.toLowerCase().includes(q)) ||
          t.collectionSlugs.some((s) => s.includes(q))
      )
    : TOURS;

  const matchingCollections = q
    ? COLLECTIONS.filter((c) => c.title.toLowerCase().includes(q))
    : [];

  return (
    <div>
      <Header />

      <div className="container" style={{ padding: '36px 20px 64px' }}>
        <div className="breadcrumb-bar" style={{ paddingTop: 0 }}>
          <Link to="/">Home</Link> &gt; <span>Search</span>
        </div>

        <h1 style={{ fontSize: 30, marginBottom: 8 }}>
          {query ? `Search results for "${query}"` : 'All Goa Tours & Packages'}
        </h1>
        <p style={{ color: '#666', marginBottom: 26 }}>
          Found {matchingTours.length} {matchingTours.length === 1 ? 'experience' : 'experiences'}
          {matchingCollections.length > 0 ? ` and ${matchingCollections.length} collections` : ''}.
        </p>

        {matchingCollections.length > 0 && (
          <div style={{ marginBottom: 30, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {matchingCollections.map((c) => (
              <Link
                key={c.slug}
                to={`/collections/${c.slug}`}
                style={{
                  border: '1px solid var(--wtg-primary)',
                  padding: '8px 16px',
                  borderRadius: 4,
                  fontWeight: 700,
                }}
              >
                {c.title} ({c.tourCountDisplay} Tours) →
              </Link>
            ))}
          </div>
        )}

        {matchingTours.length === 0 ? (
          <div style={{ padding: '40px 20px', textAlign: 'center', background: '#f8fafc' }}>
            <h3>No exact matches found</h3>
            <p style={{ color: '#555', marginBottom: 18 }}>
              Try searching for &ldquo;scuba&rdquo;, &ldquo;honeymoon&rdquo;, &ldquo;dudhsagar&rdquo;,
              &ldquo;taxi&rdquo;, or browse our top activities.
            </p>
            <Link to="/collections/activities" className="btn-primary">
              Browse All Activities
            </Link>
          </div>
        ) : (
          <div className="tour-cards-grid-3">
            {matchingTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
