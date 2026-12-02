import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { BRAND, TOURS, getTourBySlug } from '../data/catalog';
import { TicketTier } from '../types/travel';

type BookingStep = 1 | 2 | 3 | 4;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function BookingPage() {
  const { slug = 'south-goa-tour' } = useParams();
  const tour = getTourBySlug(slug) ?? TOURS[0];

  const [step, setStep] = useState<BookingStep>(1);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [selectedDay, setSelectedDay] = useState<number>(5);

  const tiers: TicketTier[] = useMemo(() => {
    if (tour.ticketTiers && tour.ticketTiers.length > 0) return tour.ticketTiers;
    return [
      { id: 'adult', label: 'Adult', description: 'Standard adult pass', price: tour.price },
      { id: 'child', label: 'Child', description: 'Ages 4 - 11', price: Math.round(tour.price * 0.8) },
      { id: 'couple', label: 'Couple', description: '2 Guests together', price: Math.round(tour.price * 1.95) },
    ];
  }, [tour]);

  const [quantities, setQuantities] = useState<Record<string, number>>(() => ({
    [tiers[0]?.id ?? 'adult']: 1,
  }));
  const [addonPickup, setAddonPickup] = useState(0);
  const [payOption, setPayOption] = useState<'partial' | 'full'>('partial');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState('');

  const [salutation, setSalutation] = useState('Mr');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [bookingRef] = useState(() => `WTG-${Math.floor(100000 + Math.random() * 900000)}`);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  const calendarWeeks = useMemo(() => {
    const cells: (number | null)[] = [
      ...Array(firstDayOffset).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    const weeks: (number | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }, [daysInMonth, firstDayOffset]);

  const getDayStatus = (day: number) => {
    if (viewYear === 2026 && viewMonth === 11 && day < 3) return 'past';
    if (day % 11 === 0) return 'filling';
    return 'available';
  };

  const formattedSelectedDate = `${String(selectedDay).padStart(2, '0')} ${MONTHS[viewMonth].slice(0, 3)}`;

  const subtotal = useMemo(() => {
    const tierTotal = tiers.reduce((sum, t) => sum + (quantities[t.id] || 0) * t.price, 0);
    return tierTotal + addonPickup * 250;
  }, [tiers, quantities, addonPickup]);

  const discount = appliedCoupon === 'GOA10' ? Math.round(subtotal * 0.1) : 0;
  const totalAmount = Math.max(0, subtotal - discount);
  const depositPercent = tour.depositPercent ?? 50;
  const payableNow =
    payOption === 'partial' ? Math.round((totalAmount * depositPercent) / 100) : totalAmount;
  const balanceLater = totalAmount - payableNow;

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'GOA10') {
      setAppliedCoupon('GOA10');
      setCouponMessage('GOA10 applied — 10% instant discount!');
    } else if (!code) {
      setAppliedCoupon(null);
      setCouponMessage('');
    } else {
      setAppliedCoupon(null);
      setCouponMessage('Try code GOA10 for 10% instant discount.');
    }
  };

  return (
    <div className="booking-shell">
      <div style={{ background: '#0b0f14', padding: '14px 24px', color: '#ffffff' }}>
        <div
          style={{
            maxWidth: 1020,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <Link to="/" aria-label="Way To Goa Home">
            <BrandLogo variant="light" />
          </Link>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: '#e2e8f0' }}>{tour.title}</div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '34px auto', padding: '0 20px 64px' }}>
        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--wtg-border)',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div
            style={{
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              padding: '18px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <h1 style={{ fontSize: 21, fontWeight: 800, margin: 0 }}>
              {step === 1 && '1. Select Departure Date'}
              {step === 2 && '2. Guests & Contact Details'}
              {step === 3 && '3. Review & Confirm'}
              {step === 4 && 'Booking Confirmed!'}
            </h1>

            <div style={{ display: 'flex', gap: 10, fontSize: 12.5, fontWeight: 700 }}>
              {[
                { num: 1, label: 'Dates' },
                { num: 2, label: 'Details' },
                { num: 3, label: 'Payment' },
              ].map((s) => (
                <span
                  key={s.num}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: step >= s.num ? '#0b0f14' : '#e2e8f0',
                    color: step >= s.num ? '#ffffff' : '#64748b',
                  }}
                >
                  {s.num}. {s.label}
                </span>
              ))}
            </div>
          </div>

          <div style={{ padding: '28px' }}>
            {step === 1 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 28,
                }}
              >
                <div>
                  <div
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: 12,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        background: '#0b0f14',
                        color: '#ffffff',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 14px',
                        fontWeight: 700,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          viewMonth === 0
                            ? (setViewMonth(11), setViewYear((y) => y - 1))
                            : setViewMonth((m) => m - 1)
                        }
                        style={{ background: 'transparent', border: 'none', color: '#fff' }}
                        aria-label="Previous month"
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <span>
                        {MONTHS[viewMonth]} {viewYear}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          viewMonth === 11
                            ? (setViewMonth(0), setViewYear((y) => y + 1))
                            : setViewMonth((m) => m + 1)
                        }
                        style={{ background: 'transparent', border: 'none', color: '#fff' }}
                        aria-label="Next month"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>
                    <table className="cal-grid">
                      <thead>
                        <tr>
                          <th>Mo</th>
                          <th>Tu</th>
                          <th>We</th>
                          <th>Th</th>
                          <th>Fr</th>
                          <th>Sa</th>
                          <th>Su</th>
                        </tr>
                      </thead>
                      <tbody>
                        {calendarWeeks.map((week, wi) => (
                          <tr key={wi}>
                            {week.map((day, di) => {
                              if (!day) return <td key={di} />;
                              const status = getDayStatus(day);
                              return (
                                <td key={di}>
                                  <button
                                    type="button"
                                    disabled={status === 'past'}
                                    onClick={() => setSelectedDay(day)}
                                    className={`cal-btn ${status} ${
                                      day === selectedDay ? 'selected' : ''
                                    }`}
                                  >
                                    {day}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>
                    Available options for {formattedSelectedDate}
                  </h2>

                  <div
                    style={{
                      border: '1px solid #e2e8f0',
                      borderRadius: 12,
                      padding: 18,
                      background: '#fafaf9',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                      <strong style={{ fontSize: 16 }}>{tour.title}</strong>
                      <strong style={{ fontSize: 17, color: '#0d5c63' }}>
                        ₹{tour.price.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        color: '#15803d',
                        fontSize: 13.5,
                        margin: '10px 0 16px',
                      }}
                    >
                      <Clock size={14} />
                      <span>{tour.departureTimeRange ?? `9:00 am · ${tour.duration}`}</span>
                    </div>

                    <button
                      type="button"
                      className="btn-primary-dark"
                      onClick={() => setStep(2)}
                    >
                      Reserve Slot →
                    </button>

                    <div style={{ fontSize: 12.5, color: 'var(--wtg-muted)', marginTop: 10 }}>
                      Pay just {depositPercent}% advance · Instant confirmation
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (totalAmount > 0 && fullName.trim() && email.trim() && phone.trim()) {
                    setStep(3);
                  }
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: 14,
                    marginBottom: 18,
                    borderBottom: '1px solid #e2e8f0',
                  }}
                >
                  <div>
                    <strong>Departure:</strong> {formattedSelectedDate} {viewYear} · {tour.duration}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      border: '1px solid #d1d5db',
                      background: '#fff',
                      borderRadius: 6,
                      padding: '5px 12px',
                      fontSize: 12.5,
                      fontWeight: 700,
                    }}
                  >
                    Change Date
                  </button>
                </div>

                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '1px solid #f1f5f9',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>{tier.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--wtg-muted)' }}>{tier.description}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>
                        ₹{tier.price.toLocaleString('en-IN')}
                      </span>
                      <select
                        className="form-control"
                        style={{ width: 72, padding: '6px 8px' }}
                        value={quantities[tier.id] || 0}
                        onChange={(e) =>
                          setQuantities((p) => ({ ...p, [tier.id]: Number(e.target.value) }))
                        }
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 8].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700 }}>Optional Hotel Pick-up &amp; Drop</div>
                    <div style={{ fontSize: 13, color: 'var(--wtg-muted)' }}>
                      ₹250 per guest
                    </div>
                  </div>
                  <select
                    className="form-control"
                    style={{ width: 72, padding: '6px 8px' }}
                    value={addonPickup}
                    onChange={(e) => setAddonPickup(Number(e.target.value))}
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ margin: '18px 0', display: 'flex', gap: 8, maxWidth: 320 }}>
                  <input
                    className="form-control"
                    placeholder="Coupon code (try GOA10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="btn-primary-dark"
                    style={{ padding: '0 14px' }}
                    aria-label="Apply coupon"
                  >
                    <Check size={16} />
                  </button>
                </div>
                {couponMessage && (
                  <div style={{ fontSize: 13, color: appliedCoupon ? '#15803d' : '#64748b', marginBottom: 12 }}>
                    {couponMessage}
                  </div>
                )}

                <div style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
                  <button
                    type="button"
                    onClick={() => setPayOption('partial')}
                    className={`audience-pill ${payOption === 'partial' ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: 12 }}
                  >
                    Pay {depositPercent}% Advance
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayOption('full')}
                    className={`audience-pill ${payOption === 'full' ? 'active' : ''}`}
                    style={{ padding: '7px 14px', fontSize: 12 }}
                  >
                    Pay 100% Full
                  </button>
                </div>

                <div
                  style={{
                    background: '#f0fdfa',
                    border: '1px solid #ccfbf1',
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 22,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                    <span>Total Package Amount</span>
                    <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ fontSize: 13.5, color: '#0d5c63', marginTop: 4 }}>
                    Pay <strong>₹{payableNow.toLocaleString('en-IN')}</strong> now to confirm ·
                    Balance <strong>₹{balanceLater.toLocaleString('en-IN')}</strong> at check-in.
                  </div>
                </div>

                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Lead Traveller</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 10, marginBottom: 12 }}>
                  <select
                    className="form-control"
                    value={salutation}
                    onChange={(e) => setSalutation(e.target.value)}
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Ms">Ms</option>
                  </select>
                  <input
                    className="form-control"
                    placeholder="Full name*"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email address*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <input
                    className="form-control"
                    placeholder="WhatsApp / Mobile number*"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <textarea
                    rows={2}
                    className="form-control"
                    placeholder="Hotel name or pickup notes (optional)"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      background: '#fff',
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      padding: '10px 16px',
                      fontWeight: 700,
                    }}
                  >
                    ← Back
                  </button>
                  <button type="submit" className="btn-primary-dark" disabled={totalAmount <= 0}>
                    Continue to Payment →
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div>
                <div
                  style={{
                    background: '#f8fafc',
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 20,
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 16.5 }}>{tour.title}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: '4px 0 10px' }}>
                    {formattedSelectedDate} {viewYear} · {salutation}. {fullName} ({phone})
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#0d5c63' }}>
                    <span>Amount Due Now</span>
                    <span>₹{payableNow.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 22 }}>
                  {[
                    { id: 'upi', label: 'UPI (GPay / PhonePe)' },
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'netbanking', label: 'NetBanking' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as 'upi' | 'card' | 'netbanking')}
                      className={`audience-pill ${paymentMethod === m.id ? 'active' : ''}`}
                      style={{ padding: '8px 16px', fontSize: 12.5 }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    style={{
                      background: '#fff',
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      padding: '10px 16px',
                      fontWeight: 700,
                    }}
                  >
                    ← Edit Details
                  </button>
                  <button type="button" className="btn-primary-amber" onClick={() => setStep(4)}>
                    Pay ₹{payableNow.toLocaleString('en-IN')} &amp; Confirm
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 12, color: 'var(--wtg-muted)' }}>
                  <ShieldCheck size={14} color="#15803d" />
                  <span>Instant e-ticket voucher generated upon confirmation</span>
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ textAlign: 'center', padding: '18px 10px' }}>
                <CheckCircle2 size={54} color="#15803d" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>You&apos;re Going to Goa!</h2>
                <p style={{ fontSize: 15.5, marginBottom: 14 }}>
                  Booking Reference: <strong style={{ color: '#0d5c63' }}>{bookingRef}</strong>
                </p>
                <p style={{ maxWidth: 520, margin: '0 auto 24px', color: 'var(--wtg-muted)' }}>
                  Thank you, <strong>{fullName}</strong>. Your reservation for{' '}
                  <strong>{tour.title}</strong> on{' '}
                  <strong>
                    {formattedSelectedDate} {viewYear}
                  </strong>{' '}
                  is confirmed (₹{payableNow.toLocaleString('en-IN')} paid).
                </p>
                <Link to="/" className="btn-primary-dark" style={{ display: 'inline-block' }}>
                  Back to {BRAND.name}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
