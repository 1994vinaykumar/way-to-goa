import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Star, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { AudienceTag } from '../types/travel';

interface HelpMePickModalProps {
  onClose: () => void;
}

export function HelpMePickModal({ onClose }: HelpMePickModalProps) {
  const { packages } = useSite();
  const [who, setWho] = useState<AudienceTag>('couples');
  const [pkgType, setPkgType] = useState<'all' | 'complete_package' | 'activity_package'>('all');

  const recommendations = useMemo(() => {
    return packages
      .filter((p) => {
        const matchesWho = p.audienceTags.length === 0 || p.audienceTags.includes(who);
        const matchesType = pkgType === 'all' || p.type === pkgType;
        return matchesWho && matchesType;
      })
      .slice(0, 3);
  }, [packages, who, pkgType]);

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
          <span>PURE GOA MATCHMAKER</span>
        </div>
        <h3 style={{ fontSize: 25, fontWeight: 800, marginBottom: 4 }}>
          Find Your Ideal Goa Plan
        </h3>
        <p style={{ color: 'var(--wtg-muted)', fontSize: 14.5, marginBottom: 20 }}>
          Filter live Goa Complete Packages and Goa Activity Packages tailored to your group.
        </p>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
            1. Who is travelling to Goa?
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
            2. Package Category
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'Everything in Goa' },
              { id: 'complete_package', label: 'Goa Complete Packages' },
              { id: 'activity_package', label: 'Goa Activity Packages' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPkgType(item.id as typeof pkgType)}
                className={`audience-pill ${pkgType === item.id ? 'active' : ''}`}
                style={{ padding: '7px 16px', fontSize: 12 }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 10 }}>
          Matching Goa Packages
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {recommendations.length === 0 ? (
            <div style={{ padding: 18, background: '#f8fafc', borderRadius: 10, fontSize: 14 }}>
              <Compass size={18} style={{ display: 'inline', marginRight: 6 }} />
              {packages.length === 0
                ? 'No Goa packages have been published yet. Add packages inside the Admin Panel!'
                : 'Try switching filters to see more Goa packages.'}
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
