import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { settings } = useSite();
  const { contact, homepage } = settings;

  return (
    <footer className="wtg-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="light" />
            <p style={{ fontSize: 14, color: 'var(--wtg-footer-muted)', marginTop: 14, maxWidth: 320 }}>
              {homepage.footerTagline} <strong>{contact.brandName} (way2goa.in)</strong> is a subsidiary of{' '}
              <a
                href={contact.parentUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--wtg-amber)', fontWeight: 700 }}
              >
                {contact.parentCompany} (gameoftrips.in)
              </a>
              .
            </p>
            <div style={{ fontSize: 12.5, color: '#94a3b8', marginTop: 10 }}>
              GSTIN: <strong style={{ color: '#e2e8f0' }}>{contact.gstin}</strong>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Goa Offerings</div>
            <div className="footer-links-col">
              <Link to="/collections/goa-packages">Goa Packages</Link>
              <Link to="/collections/goa-activities">Goa Activities</Link>
              <Link to="/collections/goa-sightseeing">Goa Sightseeing</Link>
              <Link to="/collections/goa-taxi">Goa Taxi Tours</Link>
              <Link to="/search?q=North%20Goa">North Goa</Link>
              <Link to="/search?q=South%20Goa">South Goa</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Company &amp; Policies</div>
            <div className="footer-links-col">
              <Link to="/about-us">About {contact.brandName}</Link>
              <Link to="/blog">Goa Journal</Link>
              <Link to="/contact-us">Contact Us</Link>
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/cancellation-policy">Cancellation &amp; Refunds</Link>
              <Link to="/service-delivery">Service Delivery</Link>
              <Link to="/disclaimer">Disclaimer &amp; Risk Waiver</Link>
              <Link to="/admin" style={{ color: 'var(--wtg-amber)', fontWeight: 700 }}>
                Admin Panel →
              </Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">{contact.parentCompany} Offices &amp; Desk</div>
            <div className="footer-links-col" style={{ fontSize: 13.5 }}>
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} style={{ display: 'flex', gap: 8 }}>
                <Phone size={15} color="var(--wtg-amber)" />
                <span>Goa Desk: {contact.phone}</span>
              </a>
              <a
                href={`tel:${contact.secondaryPhone.replace(/\s+/g, '')}`}
                style={{ display: 'flex', gap: 8 }}
              >
                <Phone size={15} color="var(--wtg-amber)" />
                <span>Bookings: {contact.secondaryPhone}</span>
              </a>
              <a href={`mailto:${contact.email}`} style={{ display: 'flex', gap: 8 }}>
                <Mail size={15} color="var(--wtg-amber)" />
                <span>{contact.email}</span>
              </a>
              <a
                href={contact.headOfficeMapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', gap: 8, color: '#94a3b8' }}
              >
                <MapPin size={16} color="var(--wtg-amber)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{contact.headOfficeTitle}: {contact.headOfficeAddress}</span>
              </a>
              <a
                href={contact.branchOfficeMapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', gap: 8, color: '#94a3b8' }}
              >
                <MapPin size={16} color="var(--wtg-amber)" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{contact.branchOfficeTitle}: {contact.branchOfficeAddress}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {contact.brandName} (way2goa.in), a subsidiary of {contact.parentCompany} (gameoftrips.in · Proprietor: {contact.proprietor})
            · GSTIN {contact.gstin}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link to="/terms-and-conditions">Terms</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/cancellation-policy">Refunds</Link>
            <Link to="/service-delivery">Delivery</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>

        <div className="footer-monumental-wrap" aria-hidden="true">
          <div className="footer-monumental-brand">
            way2goa
          </div>
          <div className="footer-monumental-sticker">
            <img src={homepage.heroImage} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </footer>
  );
}
