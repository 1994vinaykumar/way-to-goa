import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Mail, Menu, Phone, Search, X } from 'lucide-react';
import { BRAND, COLLECTIONS, NAV_ITEMS, TOURS } from '../data/catalog';
import { useWishlist } from '../context/WishlistContext';
import { BrandLogo } from './BrandLogo';
import { HelpMePickModal } from './HelpMePickModal';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { savedIds, toggleSaved } = useWishlist();

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchedTours = q
      ? TOURS.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.location.toLowerCase().includes(q) ||
            t.hook.toLowerCase().includes(q) ||
            t.collectionSlugs.some((s) => s.includes(q))
        ).slice(0, 5)
      : TOURS.slice(0, 4);

    const matchedCollections = q
      ? COLLECTIONS.filter((c) => c.title.toLowerCase().includes(q)).slice(0, 3)
      : COLLECTIONS.slice(0, 3);

    return { matchedTours, matchedCollections };
  }, [searchQuery]);

  const savedTours = useMemo(
    () => TOURS.filter((t) => savedIds.includes(t.id)),
    [savedIds]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className="wtg-header">
        <div className="wtg-top-micro">
          <div className="wtg-top-micro-inner">
            <div className="wtg-micro-links">
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>
                <Phone size={12} />
                <span>{BRAND.phone}</span>
              </a>
              <a href={`mailto:${BRAND.email}`}>
                <Mail size={12} />
                <span>{BRAND.email}</span>
              </a>
            </div>
            <div style={{ color: '#94a3b8' }}>
              Pay just <strong style={{ color: '#fbbf24' }}>50% advance</strong> · Instant Goa confirmation
            </div>
          </div>
        </div>

        <div className="wtg-nav-main">
          <Link to="/" aria-label="Way To Goa Home">
            <BrandLogo variant="light" />
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className={`wtg-nav-links ${mobileOpen ? 'open' : ''}`}>
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="wtg-nav-item">
                  <Link
                    to={item.to}
                    className="wtg-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{item.label}</span>
                    {item.children && item.children.length > 0 && <ChevronDown size={13} />}
                  </Link>
                  {item.children && item.children.length > 0 && (
                    <div className="wtg-dropdown">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to + sub.label}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="wtg-header-actions">
            <div className="wtg-search-wrap" ref={searchBoxRef}>
              <form onSubmit={handleSearchSubmit} className="wtg-search-box">
                <Search size={15} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="Where in Goa?"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  aria-label="Search Goa activities and tours"
                />
              </form>

              {searchFocused && (
                <div className="search-popover" role="listbox">
                  <div className="search-popover-head">
                    {searchQuery.trim() ? 'Matching Experiences' : 'Popular Goa Picks'}
                  </div>
                  {searchResults.matchedTours.length === 0 ? (
                    <div style={{ padding: '12px 14px', fontSize: 13.5, color: '#64748b' }}>
                      No direct match — press Enter to browse all Goa trips.
                    </div>
                  ) : (
                    searchResults.matchedTours.map((tour) => (
                      <Link
                        key={tour.id}
                        to={`/tours/${tour.slug}`}
                        className="search-popover-row"
                        onClick={() => setSearchFocused(false)}
                      >
                        <img src={tour.image} alt={tour.title} className="search-popover-thumb" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a' }}>
                            {tour.title}
                          </div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>
                            {tour.location} · {tour.duration}
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 13.5, color: '#0d5c63' }}>
                          ₹{tour.price.toLocaleString('en-IN')}
                        </div>
                      </Link>
                    ))
                  )}

                  <div className="search-popover-head">Explore Collections</div>
                  {searchResults.matchedCollections.map((col) => (
                    <Link
                      key={col.slug}
                      to={`/collections/${col.slug}`}
                      className="search-popover-row"
                      onClick={() => setSearchFocused(false)}
                    >
                      <div style={{ flex: 1, fontWeight: 700, fontSize: 13.5 }}>{col.title}</div>
                      <span style={{ fontSize: 12, color: '#64748b' }}>
                        From ₹{col.startingFrom.toLocaleString('en-IN')}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="wtg-wishlist-pill"
              onClick={() => setShowSavedModal(true)}
              aria-label="Saved Goa experiences"
              title="Saved Trips"
            >
              <Heart size={16} fill={savedIds.length > 0 ? '#ef4444' : 'none'} color={savedIds.length > 0 ? '#ef4444' : '#ffffff'} />
              {savedIds.length > 0 && <span className="wtg-wishlist-count">{savedIds.length}</span>}
            </button>

            <button
              type="button"
              className="wtg-help-btn"
              onClick={() => setShowHelpModal(true)}
            >
              Help Me Pick
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {showHelpModal && <HelpMePickModal onClose={() => setShowHelpModal(false)} />}

      {showSavedModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Saved Trips">
          <div className="modal-card">
            <button
              type="button"
              onClick={() => setShowSavedModal(false)}
              aria-label="Close saved trips"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                border: 'none',
                background: '#f1f5f9',
                width: 32,
                height: 32,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={17} />
            </button>
            <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Saved Goa Wishlist</h3>
            <p style={{ color: 'var(--wtg-muted)', fontSize: 14, marginBottom: 18 }}>
              Shortlist activities and packages while planning your Goa itinerary.
            </p>
            {savedTours.length === 0 ? (
              <div style={{ padding: 20, background: '#f8fafc', borderRadius: 10, textAlign: 'center' }}>
                Tap the heart icon on any experience card to save it here.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {savedTours.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: 10,
                      border: '1px solid #e5e7eb',
                      borderRadius: 10,
                    }}
                  >
                    <img
                      src={t.image}
                      alt={t.title}
                      style={{ width: 72, height: 54, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <div style={{ flex: 1 }}>
                      <Link
                        to={`/tours/${t.slug}`}
                        onClick={() => setShowSavedModal(false)}
                        style={{ fontWeight: 700, fontSize: 14.5 }}
                      >
                        {t.title}
                      </Link>
                      <div style={{ fontSize: 12.5, color: '#64748b' }}>
                        ₹{t.price.toLocaleString('en-IN')} · {t.duration}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaved(t.id)}
                      style={{
                        border: 'none',
                        background: '#fee2e2',
                        color: '#b91c1c',
                        borderRadius: 6,
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
