import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock, Heart, MapPin, Star } from 'lucide-react';
import { Tour } from '../types/travel';
import { useWishlist } from '../context/WishlistContext';

interface TourCardProps {
  tour: Tour;
}

export function TourCard({ tour }: TourCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const { isSaved, toggleSaved } = useWishlist();
  const saved = isSaved(tour.id);

  const photos = tour.gallery.length > 0 ? tour.gallery : [tour.image];
  const savings =
    tour.originalPrice && tour.originalPrice > tour.price
      ? tour.originalPrice - tour.price
      : 0;

  return (
    <article className="modern-card">
      <div className="modern-card-media">
        <Link to={`/tours/${tour.slug}`} style={{ display: 'block', height: '100%' }}>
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
            <MapPin size={12} color="#d99b26" />
            <span>{tour.location}</span>
          </span>

          <div className="card-chips">
            {tour.categoryChips.slice(0, 2).map((chip) => (
              <span key={chip} className="card-chip">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <h3 className="modern-card-title">
          <Link to={`/tours/${tour.slug}`}>{tour.title}</Link>
        </h3>

        <p className="modern-card-hook">{tour.hook}</p>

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
              <span className="card-price-now">₹{tour.price.toLocaleString('en-IN')}</span>{' '}
              <span className="card-price-suffix">
                {tour.priceSuffix ? `/ ${tour.priceSuffix}` : '/ Guest'}
              </span>
            </div>
          </div>

          <Link to={`/tours/${tour.slug}`} className="card-cta-dark">
            {tour.bookingMode === 'book' ? 'Book Now' : 'View Details'}
          </Link>
        </div>
      </div>
    </article>
  );
}
