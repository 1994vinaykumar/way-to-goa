import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Star, X } from 'lucide-react';
import { TOURS } from '../data/catalog';
import { AudienceTag } from '../types/travel';

interface HelpMePickModalProps {
  onClose: () => void;
}

export function HelpMePickModal({ onClose }: HelpMePickModalProps) {
  const [who, setWho] = useState<AudienceTag>('couples');
  const [vibe, setVibe] = useState<'water' | 'offbeat' | 'allround'>('allround');

  const recommendations = useMemo(() => {
    return TOURS.filter((tour) => {
      const matchesWho = tour.audienceTags.includes(who);
      if (vibe === 'water') {
        return (
          matchesWho &&
          (tour.collectionSlugs.includes('scuba-diving') ||
            tour.collectionSlugs.includes('cruises-in-goa') ||
            tour.collectionSlugs.includes('yacht'))
        );
      }
      if (vibe === 'offbeat') {
        return (
          matchesWho &&
          (tour.collectionSlugs.includes('offbeat-goa-trip') ||
            tour.collectionSlugs.includes('explore-karnataka'))
        );
      }
      return matchesWho;
    })
      .sort((a, b) => b.popularityScore - a.popularityScore)
      .slice(0, 3);
  }, [who, vibe]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Help Me Pick">
      <div className="modal-card" style={{ maxWidth: 640 }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trip finder"
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            border: 'none',
            background: '#f1f5f9',
            width: 34,
            height: 34,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>

        <div className="section-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={14} />
          <span>GOA TRIP MATCHMAKER</span>
        </div>
        <h3 style={{ fontSize: 25, fontWeight: 800, marginBottom: 4 }}>
          Find Your Ideal Goa Experience
        </h3>
        <p style={{ color: 'var(--wtg-muted)', fontSize: 14.5, marginBottom: 20 }}>
          Pick your group and mood to see our highest-rated matches instantly.
        </p>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            1. Who is travelling?
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                ['couples', 'Couples'],
                ['family', 'Family'],
                ['friends', 'Friends'],
                ['solo', 'Solo'],
              ] as [AudienceTag, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setWho(key)}
                className={`audience-pill ${who === key ? 'active' : ''}`}
                style={{ padding: '7px 16px', fontSize: 12 }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            2. What&apos;s your Goa mood?
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'allround', label: 'Best of Everything' },
              { id: 'water', label: 'Scuba, Yachts & Water' },
              { id: 'offbeat', label: 'Offbeat & Culture' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setVibe(item.id as 'water' | 'offbeat' | 'allround')}
                className={`audience-pill ${vibe === item.id ? 'active' : ''}`}
                style={{ padding: '7px 16px', fontSize: 12 }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 10 }}>
          Top Matches for You
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recommendations.length === 0 ? (
            <div style={{ padding: 16, background: '#f8fafc', borderRadius: 10 }}>
              <Compass size={20} /> Try &ldquo;Best of Everything&rdquo; for more curated Goa picks.
            </div>
          ) : (
            recommendations.map((tour) => (
              <Link
                key={tour.id}
                to={`/tours/${tour.slug}`}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 10,
                  border: '1px solid #e5e7eb',
                  borderRadius: 12,
                  background: '#fafaf9',
                }}
              >
                <img
                  src={tour.image}
                  alt={tour.title}
                  style={{ width: 84, height: 64, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>{tour.title}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b', display: 'flex', gap: 10 }}>
                    <span>{tour.duration}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Star size={12} fill="#d99b26" color="#d99b26" /> {tour.rating}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>
                    ₹{tour.price.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--wtg-teal)', fontWeight: 700 }}>
                    View →
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
