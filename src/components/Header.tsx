import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Mail, Menu, Phone, Search, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/catalog';
import { useSite } from '../context/SiteContext';
import { useWishlist } from '../context/WishlistContext';
import { BrandLogo } from './BrandLogo';
import { QuoteModal } from './QuoteModal';

export function Header() {
  const { settings, packages, trackEvent } = useSite();
  const { contact, theme } = settings;
  const isLightHeader = theme.headerTone === 'light';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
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
    return q
      ? packages
          .filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.location.toLowerCase().includes(q) ||
              p.region.toLowerCase().includes(q) ||
              p.hook.toLowerCase().includes(q)
          )
          .slice(0, 6)
      : packages.slice(0, 5);
  }, [packages, searchQuery]);

  const savedPackages = useMemo(
    () => packages.filter((p) => savedIds.includes(p.id)),
    [packages, savedIds]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    trackEvent('click', '/search', `Search: ${searchQuery.trim()}`);
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className="wtg-header">
        <div className="wtg-top-micro">
          <div className="wtg-top-micro-inner">
            <div className="wtg-micro-links">
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
                <Phone size={12} />
                <span>{contact.phone}</span>
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail size={12} />
                <span>{contact.email}</span>
              </a>
            </div>
            <div style={{ color: 'var(--wtg-header-muted)' }}>
              Pure Goa Experiences by <strong style={{ color: 'var(--wtg-amber)' }}>{contact.parentCompany}</strong> · {contact.hours}
            </div>
          </div>
        </div>

        <div className="wtg-nav-main">
          <Link to="/" aria-label={`${contact.brandName} Home`}>
            <BrandLogo variant={isLightHeader ? 'dark' : 'light'} />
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
                <Search size={15} color="var(--wtg-header-muted)" />
                <input
                  type="text"
                  placeholder="Search Goa..."
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  aria-label="Search Goa packages and activities"
                />
              </form>

              {searchFocused && (
                <div className="search-popover" role="listbox">
                  <div className="search-popover-head">
                    {searchQuery.trim() ? 'Matching Goa Packages' : 'Live Goa Packages'}
                  </div>
                  {searchResults.length === 0 ? (
                    <div style={{ padding: '14px', fontSize: 13.5, color: '#64748b' }}>
                      {packages.length === 0
                        ? 'No packages published yet — add Goa packages inside the Admin Panel.'
                        : 'No matching Goa package — try another keyword.'}
                    </div>
                  ) : (
                    searchResults.map((pkg) => (
                      <Link
                        key={pkg.id}
                        to={`/tours/${pkg.slug}`}
                        className="search-popover-row"
                        onClick={() => setSearchFocused(false)}
                      >
                        <img src={pkg.image} alt={pkg.title} className="search-popover-thumb" />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a' }}>
                            {pkg.title}
                          </div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>
                            {pkg.location} · {pkg.duration}
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--wtg-teal)' }}>
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="wtg-wishlist-pill"
              onClick={() => setShowSavedModal(true)}
              aria-label="Saved Goa wishlist"
              title="Saved Trips"
            >
              <Heart
                size={16}
                fill={savedIds.length > 0 ? '#ef4444' : 'none'}
                color={savedIds.length > 0 ? '#ef4444' : 'var(--wtg-header-text)'}
              />
              {savedIds.length > 0 && <span className="wtg-wishlist-count">{savedIds.length}</span>}
            </button>

            <button
              type="button"
              className="wtg-help-btn"
              onClick={() => setShowQuoteModal(true)}
            >
              Get Custom Quote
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

      {showQuoteModal && (
        <QuoteModal
          tourTitle="Custom Goa Trip Inquiry"
          source="header_cta"
          onClose={() => setShowQuoteModal(false)}
        />
      )}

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
              Shortlist Goa packages and activities while planning your trip.
            </p>
            {savedPackages.length === 0 ? (
              <div style={{ padding: 20, background: '#f8fafc', borderRadius: 10, textAlign: 'center' }}>
                Tap the heart icon on any Goa package card to save it here.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {savedPackages.map((t) => (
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
