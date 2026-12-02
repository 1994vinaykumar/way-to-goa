import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="wtg-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="light" />
            <p style={{ fontSize: 14, color: '#94a3b8', marginTop: 14, maxWidth: 320 }}>
              A dedicated Goa experiences division of{' '}
              <a
                href={BRAND.parentUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#fbbf24', fontWeight: 700 }}
              >
                {BRAND.parentCompany}
              </a>
              — crafting scuba dives, Fontainhas walks, yacht charters, and resort stays with
              transparent pricing.
            </p>
            <div style={{ fontSize: 12.5, color: '#94a3b8', marginTop: 10 }}>
              GSTIN: <strong style={{ color: '#e2e8f0' }}>{BRAND.gstin}</strong>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Experiences</div>
            <div className="footer-links-col">
              <Link to="/collections/activities">All Goa Activities</Link>
              <Link to="/collections/scuba-diving">Scuba &amp; Water Sports</Link>
              <Link to="/collections/offbeat-goa-trip">Offbeat Goa Trails</Link>
              <Link to="/collections/3n-4d-goa-packages">3N/4D Resort Packages</Link>
              <Link to="/collections/yacht">Luxury Yacht Charters</Link>
              <Link to="/collections/explore-karnataka">Karnataka Extensions</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Company</div>
            <div className="footer-links-col">
              <Link to="/about-us">About {BRAND.name}</Link>
              <Link to="/blog">Travel Journal</Link>
              <Link to="/contact-us">Contact Us</Link>
              <Link to="/become-an-agent">Partner With Us</Link>
              <Link to="/cancellation-policy">Cancellation Policy</Link>
              <Link to="/privacy-policy">Privacy &amp; Terms</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">{BRAND.parentCompany} Offices &amp; Desk</div>
            <div className="footer-links-col" style={{ fontSize: 13.5 }}>
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} style={{ display: 'flex', gap: 8 }}>
                <Phone size={15} color="#d99b26" />
                <span>Goa Desk: {BRAND.phone}</span>
              </a>
              <a
                href={`tel:${BRAND.secondaryPhone.replace(/\s+/g, '')}`}
                style={{ display: 'flex', gap: 8 }}
              >
                <Phone size={15} color="#d99b26" />
                <span>Bookings: {BRAND.secondaryPhone}</span>
              </a>
              <a href={`mailto:${BRAND.email}`} style={{ display: 'flex', gap: 8 }}>
                <Mail size={15} color="#d99b26" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.headOffice.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', gap: 8, color: '#94a3b8' }}
              >
                <MapPin size={16} color="#d99b26" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Delhi HQ: {BRAND.headOffice.address}</span>
              </a>
              <a
                href={BRAND.branchOffice.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', gap: 8, color: '#94a3b8' }}
              >
                <MapPin size={16} color="#d99b26" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Surat Branch: {BRAND.branchOffice.address}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {BRAND.year} {BRAND.name} · {BRAND.parentCompany} (Proprietor: {BRAND.proprietor}) ·
            GSTIN {BRAND.gstin}
          </span>
          <div style={{ display: 'flex', gap: 18 }}>
            <Link to="/terms-and-conditions">Terms</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/cancellation-policy">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
