import { Link, useSearchParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TourCard } from '../components/TourCard';
import { useSite } from '../context/SiteContext';

export function SearchPage() {
  const [params] = useSearchParams();
  const { packages } = useSite();
  const query = (params.get('q') ?? '').trim();
  const q = query.toLowerCase();

  const matchingTours = q
    ? packages.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q) ||
          t.region.toLowerCase().includes(q) ||
          t.hook.toLowerCase().includes(q)
      )
    : packages;

  return (
    <div>
      <Header />

      <div className="container" style={{ padding: '38px 24px 72px' }}>
        <div style={{ fontSize: 13, color: 'var(--wtg-muted)', marginBottom: 10 }}>
          <Link to="/">Home</Link> / <span>Search Goa</span>
        </div>

        <h1 className="section-title" style={{ marginBottom: 6 }}>
          {query ? `Goa Results for "${query}"` : 'All Goa Packages & Activities'}
        </h1>
        <p style={{ color: 'var(--wtg-muted)', marginBottom: 26 }}>
          Showing {matchingTours.length} {matchingTours.length === 1 ? 'result' : 'results'}.
        </p>

        {matchingTours.length === 0 ? (
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--wtg-border)',
              borderRadius: 14,
              padding: 40,
              textAlign: 'center',
            }}
          >
            <h3>No Goa packages matched right now</h3>
            <p style={{ color: 'var(--wtg-muted)', marginBottom: 18 }}>
              {packages.length === 0
                ? 'No Goa packages are published yet—add Goa Complete Packages or Activity Packages from the Admin Panel.'
                : 'Try searching for North Goa, South Goa, Scuba, or Resort.'}
            </p>
            <Link to="/admin" className="btn-primary-dark">
              Manage Packages in Admin
            </Link>
          </div>
        ) : (
          <div className="cards-grid-3">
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
