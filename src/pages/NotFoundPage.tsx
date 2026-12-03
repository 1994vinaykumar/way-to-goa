import { Link } from 'react-router-dom';
import { Compass, MessageCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BrandMark } from '../components/BrandLogo';
import { useSite } from '../context/SiteContext';

const POPULAR = [
  { to: '/collections/scuba-diving', title: 'Scuba Diving & Water Sports' },
  { to: '/collections/activities', title: 'Adventure & Sightseeing' },
  { to: '/contact-us', title: 'Talk to our Goa team' },
];

export function NotFoundPage() {
  const { settings } = useSite();
  const { contact } = settings;
  return (
    <div>
      <Header />
      <section style={{ background: 'linear-gradient(180deg,#0b0f14 0%,#0d5c63 100%)', color: '#fff', padding: '72px 24px 88px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', marginBottom: 18 }}><BrandMark size={64} /></div>
        <div style={{ fontFamily: 'var(--wtg-font-serif)', fontSize: 'clamp(72px,14vw,132px)', fontWeight: 700, lineHeight: 1, color: '#D99B26' }}>404</div>
        <h1 style={{ fontFamily: 'var(--wtg-font-serif)', fontSize: 'clamp(24px,4vw,36px)', margin: '12px 0 10px' }}>Looks like this tide went out.</h1>
        <p style={{ color: '#cbd5e1', maxWidth: 520, margin: '0 auto 28px', fontSize: 16 }}>
          The page you're looking for has drifted off the map. Let's get you back to the beach.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary-amber" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Compass size={17} /> Back to Home</Link>
          <a href={`https://wa.me/${contact.mainWhatsappNumber || contact.whatsappNumber}`} target="_blank" rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,.35)', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
            <MessageCircle size={17} /> Ask us on WhatsApp
          </a>
        </div>
      </section>
      <div className="container" style={{ padding: '48px 24px 72px' }}>
        <div className="section-eyebrow">POPULAR RIGHT NOW</div>
        <h2 className="section-title" style={{ marginBottom: 20 }}>Where would you like to go?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
          {POPULAR.map((p) => (
            <Link key={p.to} to={p.to} style={{ display: 'block', padding: 20, background: '#fff', border: '1px solid var(--wtg-border)', borderRadius: 16, textDecoration: 'none', color: 'var(--wtg-text)', fontWeight: 700 }}>
              {p.title} →
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
