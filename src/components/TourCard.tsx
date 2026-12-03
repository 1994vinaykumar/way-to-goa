import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock, Heart, MapPin, Star } from 'lucide-react';
import { PackageItem } from '../types/travel';
import { useWishlist } from '../context/WishlistContext';
import { useSite } from '../context/SiteContext';

interface TourCardProps {
  tour: PackageItem;
}

export function TourCard({ tour }: TourCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const { isSaved, toggleSaved } = useWishlist();
  const { trackEvent } = useSite();
  const saved = isSaved(tour.id);

  const photos = tour.gallery.length > 0 ? tour.gallery : [tour.image];
  const tiers = tour.ticketTiers || [];
  const savings =
    tour.originalPrice && tour.originalPrice > tour.price
      ? tour.originalPrice - tour.price
      : 0;

  return (
    <article className="modern-card">
      <div className="modern-card-media">
        <Link
          to={`/tours/${tour.slug}`}
          style={{ display: 'block', height: '100%' }}
          onClick={() => trackEvent('click', `/tours/${tour.slug}`, tour.title)}
        >
          <img src={photos[imgIdx]} alt={tour.title} loading="lazy" />
        </Link>

        {tour.badge && <span className="card-badge-tl">{tour.badge}</span>}

        <button
          type="button"
          className="card-wish-btn"
          onClick={() => toggleSaved(tour.id)}
          aria-label={saved ? `Remove ${tour.title} from saved` : `Save ${tour.title}`}
        >
          <Heart
            size={16}
            color={saved ? '#ef4444' : '#374151'}
            fill={saved ? '#ef4444' : 'none'}
          />
        </button>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className="card-slide-arrow left"
              onClick={() => setImgIdx((i) => (i - 1 + photos.length) % photos.length)}
              aria-label="Previous tour photo"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="card-slide-arrow right"
              onClick={() => setImgIdx((i) => (i + 1) % photos.length)}
              aria-label="Next tour photo"
            >
              <ChevronRight size={15} />
            </button>
          </>
        )}

        <span className="card-duration-bl">
          <Clock size={12} />
          <span>{tour.duration}</span>
        </span>

        <span className="card-rating-br">
          <Star size={12} fill="#15803d" color="#15803d" />
          <span>{tour.rating.toFixed(1)}</span>
          <span style={{ color: '#9ca3af', fontWeight: 500 }}>| {tour.reviewCount}</span>
        </span>
      </div>

      <div className="modern-card-body">
        <div className="card-meta-row">
          <span className="card-location-txt">
            <MapPin size={12} color="var(--wtg-amber)" />
            <span>{tour.location}</span>
          </span>

          <div className="card-chips">
            <span className="card-chip">
              {tour.type === 'complete_package' ? 'COMPLETE PKG' : 'ACTIVITY'}
            </span>
            {tour.categoryChips.slice(0, 1).map((chip) => (
              <span key={chip} className="card-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <h3 className="modern-card-title">
          <Link
            to={`/tours/${tour.slug}`}
            onClick={() => trackEvent('click', `/tours/${tour.slug}`, tour.title)}
          >
            {tour.title}
          </Link>
        </h3>

        <p className="modern-card-hook">{tour.hook}</p>

        {tiers.length > 1 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
              marginBottom: 12,
            }}
          >
            {tiers.slice(0, 3).map((tier) => (
              <span
                key={tier.id}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  background: 'var(--wtg-sand)',
                  border: '1px solid var(--wtg-border)',
                  borderRadius: 8,
                  padding: '3px 8px',
                  color: 'var(--wtg-text)',
                }}
              >
                {tier.label}: ₹{tier.price.toLocaleString('en-IN')}
              </span>
            ))}
          </div>
        )}

        <div className="modern-card-footer">
          <div className="card-price-block">
            {savings > 0 && (
              <div className="card-price-top">
                <span className="card-price-strike">
                  ₹{tour.originalPrice?.toLocaleString('en-IN')}
                </span>
                <span className="card-savings-pill">
                  ₹{savings.toLocaleString('en-IN')} OFF
                </span>
              </div>
            )}
            <div>
              {tiers.length > 1 && (
                <span style={{ fontSize: 11, color: 'var(--wtg-muted)', fontWeight: 600, marginRight: 4 }}>
                  From
                </span>
              )}
              <span className="card-price-now">₹{tour.price.toLocaleString('en-IN')}</span>{' '}
              <span className="card-price-suffix">
                {tour.priceSuffix ? `/ ${tour.priceSuffix}` : '/ Guest'}
              </span>
            </div>
          </div>

          <Link
            to={`/tours/${tour.slug}`}
            className="card-cta-dark"
            onClick={() => trackEvent('click', `/tours/${tour.slug}`, tour.title)}
          >
            <span>{tour.sellable ? 'Book Now' : 'View Details'}</span>
            <span className="card-cta-arrow">
              <ArrowUpRight size={13} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
