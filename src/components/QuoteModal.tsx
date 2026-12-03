import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface QuoteModalProps {
  tourTitle: string;
  source?: string;
  onClose: () => void;
}

export function QuoteModal({ tourTitle, source = 'quote_modal', onClose }: QuoteModalProps) {
  const { settings, trackEvent } = useSite();
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      await fetch('/api/index.php?action=submit_inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: `${countryCode} ${phone.trim()}`,
          email: email.trim(),
          travelDate,
          guests,
          packageTitle: tourTitle,
          source,
          message: notes.trim(),
        }),
      });
    } catch {
      // ignore offline dev fallback
    }
    trackEvent('click', '/inquiry', `Inquiry: ${tourTitle}`);
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Request Goa Quote">
      <div className="modal-card">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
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
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <CheckCircle2 size={46} color="#15803d" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Inquiry Submitted!</h3>
            <p style={{ color: '#475569', marginBottom: 18 }}>
              Thank you, <strong>{name}</strong>. Our {settings.contact.brandName} team (
              {settings.contact.parentCompany}) has logged your inquiry and will contact{' '}
              <strong>
                {countryCode} {phone}
              </strong>{' '}
              shortly.
            </p>
            <button type="button" className="btn-primary-dark" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="section-eyebrow">PURE GOA CONCIERGE</div>
            <h3 style={{ fontSize: 23, fontWeight: 800, marginBottom: 4 }}>
              Request a Goa Trip Quote
            </h3>
            <p style={{ color: 'var(--wtg-muted)', fontSize: 14.5, marginTop: 0, marginBottom: 18 }}>
              {tourTitle}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="quote-name">Full name*</label>
                <input
                  id="quote-name"
                  className="form-control"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '84px 1fr', gap: 10 }}>
                <div className="form-field">
                  <label htmlFor="quote-code">Code</label>
                  <input
                    id="quote-code"
                    className="form-control"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="quote-phone">Phone / WhatsApp*</label>
                  <input
                    id="quote-phone"
                    className="form-control"
                    placeholder="10-digit WhatsApp number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="quote-email">Email</label>
                <input
                  id="quote-email"
                  type="email"
                  className="form-control"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 10 }}>
                <div className="form-field">
                  <label htmlFor="quote-date">Preferred travel date</label>
                  <input
                    id="quote-date"
                    type="date"
                    className="form-control"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="quote-guests">Guests</label>
                  <input
                    id="quote-guests"
                    type="number"
                    min={1}
                    className="form-control"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="quote-notes">Goa hotel area / special requests</label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  className="form-control"
                  placeholder="North or South Goa stay, activities, pickup notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn-primary-dark"
                style={{ width: '100%', marginTop: 8 }}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Send Inquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
