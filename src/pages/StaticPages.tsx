import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BLOG_POSTS, BRAND, IMAGES } from '../data/catalog';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <div>
      <Header />

      <div
        style={{
          position: 'relative',
          minHeight: 240,
          background: '#0b0f14',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <img
          src={IMAGES.northBeach}
          alt="Contact Way To Goa"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.4,
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '44px 24px' }}>
          <div className="section-eyebrow">OPERATED BY {BRAND.parentCompany.toUpperCase()}</div>
          <h1 style={{ color: '#ffffff', fontSize: 38, fontWeight: 800, margin: 0 }}>
            Contact {BRAND.name}
          </h1>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 24px 72px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 36,
          }}
        >
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--wtg-border)',
              borderRadius: 14,
              padding: 28,
            }}
          >
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 14 }}>
              Send Us a Message
            </h2>
            {sent ? (
              <div
                style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  padding: 20,
                  borderRadius: 10,
                }}
              >
                <CheckCircle2 size={32} color="#16a34a" style={{ marginBottom: 8 }} />
                <h3>Message Sent!</h3>
                <p style={{ margin: 0 }}>
                  Thanks {name}! Our {BRAND.parentCompany} Goa travel desk will reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="c-name">Full Name*</label>
                  <input
                    id="c-name"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-email">Email*</label>
                  <input
                    id="c-email"
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-phone">Phone / WhatsApp</label>
                  <input
                    id="c-phone"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="c-msg">Your Message</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    className="form-control"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Dates, group size, or experiences you're planning..."
                  />
                </div>
                <button type="submit" className="btn-primary-dark">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                background: '#ffffff',
                border: '1px solid var(--wtg-border)',
                borderRadius: 14,
                padding: 24,
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 800, marginBottom: 12 }}>
                Direct Contact Numbers &amp; Support
              </h3>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 8px', fontSize: 14.5 }}>
                <Phone size={15} color="#0d5c63" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>
                  <strong>Goa Activities Desk:</strong>{' '}
                  <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
                </span>
              </p>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 8px', fontSize: 14.5 }}>
                <Phone size={15} color="#0d5c63" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>
                  <strong>Bookings, Quotes &amp; Billing:</strong>{' '}
                  <a href={`tel:${BRAND.secondaryPhone.replace(/\s+/g, '')}`}>
                    {BRAND.secondaryPhone}
                  </a>
                </span>
              </p>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 8px', fontSize: 14.5 }}>
                <Phone size={15} color="#0d5c63" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>
                  <strong>On-Trip Support:</strong>{' '}
                  <a href={`tel:${BRAND.supportPhone.replace(/\s+/g, '')}`}>{BRAND.supportPhone}</a>
                </span>
              </p>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 8px', fontSize: 14.5 }}>
                <MessageCircle size={15} color="#15803d" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>
                  <strong>WhatsApp:</strong>{' '}
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    +91 96502 22355
                  </a>{' '}
                  / Main:{' '}
                  <a
                    href={`https://wa.me/${BRAND.mainWhatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    +91 88518 70062
                  </a>
                </span>
              </p>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 8px', fontSize: 14.5 }}>
                <Mail size={15} color="#0d5c63" style={{ flexShrink: 0, marginTop: 4 }} />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </p>
              <p style={{ display: 'flex', gap: 8, margin: 0, fontSize: 14, color: 'var(--wtg-muted)' }}>
                <Clock size={15} color="#d99b26" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.hours}</span>
              </p>
            </div>

            <div
              style={{
                background: '#ffffff',
                border: '1px solid var(--wtg-border)',
                borderRadius: 14,
                padding: 24,
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 800, marginBottom: 8 }}>
                {BRAND.headOffice.title}
              </h3>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 10px', fontSize: 14.5 }}>
                <MapPin size={17} color="#d99b26" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.headOffice.address}</span>
              </p>
              <a
                href={BRAND.headOffice.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 13.5, fontWeight: 700, color: '#0d5c63' }}
              >
                Open in Google Maps →
              </a>
            </div>

            <div
              style={{
                background: '#ffffff',
                border: '1px solid var(--wtg-border)',
                borderRadius: 14,
                padding: 24,
              }}
            >
              <h3 style={{ fontSize: 19, fontWeight: 800, marginBottom: 8 }}>
                {BRAND.branchOffice.title}
              </h3>
              <p style={{ display: 'flex', gap: 8, margin: '0 0 10px', fontSize: 14.5 }}>
                <MapPin size={17} color="#d99b26" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.branchOffice.address}</span>
              </p>
              <a
                href={BRAND.branchOffice.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 13.5, fontWeight: 700, color: '#0d5c63' }}
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export function AboutPage() {
  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '44px 24px 72px', maxWidth: 880 }}>
        <div className="section-eyebrow">A {BRAND.parentCompany.toUpperCase()} VENTURE</div>
        <h1 className="section-title" style={{ marginBottom: 18 }}>
          About {BRAND.name}
        </h1>
        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--wtg-border)',
            borderRadius: 14,
            padding: 32,
          }}
        >
          <p>
            <strong>{BRAND.name}</strong> is the dedicated Goa activities and coastal holidays
            division of{' '}
            <a
              href={BRAND.parentUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: '#0d5c63', fontWeight: 700 }}
            >
              {BRAND.parentCompany}
            </a>{' '}
            (Proprietor: {BRAND.proprietor} · GSTIN {BRAND.gstin}), connecting travellers directly
            with vetted local dive masters, boat captains, heritage storytellers, and boutique
            resorts.
          </p>
          <p>
            Supported by our Delhi Head Office ({BRAND.headOffice.address}) and Surat Branch Office
            ({BRAND.branchOffice.address}), our team offers 10 AM – 8 PM IST planning assistance
            alongside 24×7 on-trip support at {BRAND.supportPhone}.
          </p>
          <Link
            to="/collections/activities"
            className="btn-primary-dark"
            style={{ display: 'inline-block', marginTop: 10 }}
          >
            Explore Goa Experiences
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export function BlogPage() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activePost = BLOG_POSTS.find((b) => b.slug === selectedSlug);

  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '44px 24px 72px' }}>
        <div className="section-eyebrow">TRAVEL JOURNAL</div>
        <h1 className="section-title" style={{ marginBottom: 24 }}>
          {BRAND.name} Stories &amp; Guides
        </h1>

        {activePost ? (
          <article
            style={{
              background: '#ffffff',
              border: '1px solid var(--wtg-border)',
              borderRadius: 14,
              padding: 30,
              maxWidth: 840,
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedSlug(null)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#0d5c63',
                fontWeight: 700,
                padding: 0,
                marginBottom: 14,
              }}
            >
              ← Back to all articles
            </button>
            <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>{activePost.title}</h2>
            <div style={{ fontSize: 13, color: 'var(--wtg-muted)', marginBottom: 18 }}>
              {activePost.date} · {activePost.category} · {activePost.readTime}
            </div>
            <img
              src={activePost.image}
              alt={activePost.title}
              style={{
                width: '100%',
                maxHeight: 380,
                objectFit: 'cover',
                borderRadius: 12,
                marginBottom: 20,
              }}
            />
            {activePost.content.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </article>
        ) : (
          <div className="cards-grid-3">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="modern-card">
                <div className="modern-card-media">
                  <img src={post.image} alt={post.title} />
                  <span className="card-badge-tl">{post.category}</span>
                </div>
                <div className="modern-card-body">
                  <div style={{ fontSize: 12, color: 'var(--wtg-muted)', marginBottom: 6 }}>
                    {post.date} · {post.readTime}
                  </div>
                  <h2 className="modern-card-title">{post.title}</h2>
                  <p className="modern-card-hook">{post.excerpt}</p>
                  <button
                    type="button"
                    className="btn-primary-dark"
                    style={{ alignSelf: 'flex-start', padding: '9px 16px', fontSize: 12 }}
                    onClick={() => setSelectedSlug(post.slug)}
                  >
                    Read Article →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

interface PolicyPageProps {
  title: string;
  paragraphs: string[];
}

export function PolicyPage({ title, paragraphs }: PolicyPageProps) {
  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '44px 24px 72px', maxWidth: 860 }}>
        <h1 className="section-title" style={{ marginBottom: 18 }}>
          {title}
        </h1>
        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--wtg-border)',
            borderRadius: 14,
            padding: 28,
          }}
        >
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
