import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useSite } from '../context/SiteContext';
import { TicketTier } from '../types/travel';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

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
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const { packages, settings, trackEvent } = useSite();
  const tour = packages.find((p) => p.slug === slug);

  const [step, setStep] = useState<BookingStep>(1);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [selectedDay, setSelectedDay] = useState<number>(5);

  const tiers: TicketTier[] = useMemo(() => {
    if (!tour) return [];
    if (tour.ticketTiers && tour.ticketTiers.length > 0) return tour.ticketTiers;
    return [
      { id: 'adult', label: 'Adult / Standard', description: 'Per person', price: tour.price },
      {
        id: 'couple',
        label: 'Couple (2 Guests)',
        description: '2 guests together',
        price: tour.price * 2,
      },
    ];
  }, [tour]);

  const initialTierId = searchParams.get('tier') || tiers[0]?.id || 'adult';
  const initialGuests = Math.max(1, Number(searchParams.get('guests') || 1));
  const initialPayMode = searchParams.get('pay') === 'full' ? 'full' : 'partial';

  const [quantities, setQuantities] = useState<Record<string, number>>(() => ({
    [initialTierId]: initialGuests,
  }));
  const [payOption, setPayOption] = useState<'partial' | 'full'>(initialPayMode);
  const [couponCode, setCouponCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  const [salutation, setSalutation] = useState('Mr');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [processing, setProcessing] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState('');

  if (!tour) {
    return (
      <div className="booking-shell" style={{ padding: 60, textAlign: 'center' }}>
        <h2>Package Not Found</h2>
        <Link to="/" className="btn-primary-dark" style={{ display: 'inline-block', marginTop: 12 }}>
          Return Home
        </Link>
      </div>
    );
  }

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOffset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;

  const calendarWeeks = useMemo(() => {
    const cells: (number | null)[] = [
      ...Array(firstDayOffset).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    const weeks: (number | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
    return weeks;
  }, [daysInMonth, firstDayOffset]);

  const formattedSelectedDate = `${String(selectedDay).padStart(2, '0')} ${MONTHS[viewMonth].slice(0, 3)} ${viewYear}`;

  const subtotal = useMemo(() => {
    return tiers.reduce((sum, t) => sum + (quantities[t.id] || 0) * t.price, 0);
  }, [tiers, quantities]);

  const totalAmount = Math.max(0, subtotal - discountAmount);
  const depositPercent = tour.depositPercent || settings.paymentPublic.defaultDepositPercent || 50;
  const payableNow =
    payOption === 'partial' && settings.paymentPublic.allowPartialDeposit
      ? Math.round((totalAmount * depositPercent) / 100)
      : totalAmount;
  const balanceLater = totalAmount - payableNow;

  const handleApplyCoupon = async () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setAppliedPromo('');
      setDiscountAmount(0);
      setCouponMessage('');
      return;
    }
    try {
      const res = await fetch('/api/index.php?action=validate_promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal, packageType: tour.type }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setAppliedPromo(code);
        setDiscountAmount(Number(data.discountAmount || 0));
        setCouponMessage(`${code} applied — ₹${Number(data.discountAmount).toLocaleString('en-IN')} off!`);
      } else {
        setAppliedPromo('');
        setDiscountAmount(0);
        setCouponMessage(data.error || 'Invalid promo code');
      }
    } catch {
      setCouponMessage('Could not validate promo code');
    }
  };

  const finalizeBooking = async (
    razorpayPaymentId: string,
    razorpayOrderId = '',
    razorpaySignature = ''
  ) => {
    const items = tiers
      .filter((t) => (quantities[t.id] || 0) > 0)
      .map((t) => ({ tierId: t.id, qty: quantities[t.id] }));

    const res = await fetch('/api/index.php?action=complete_booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        packageId: tour.id,
        items,
        promoCode: appliedPromo,
        payOption,
        legalAccepted,
        departureDate: formattedSelectedDate,
        customerName: `${salutation}. ${fullName.trim()}`,
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        specialRequests: specialRequests.trim(),
        razorpayPaymentId,
        razorpayOrderId,
        razorpaySignature,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Failed to record booking');
    }
    trackEvent('accepted', `/book/${tour.slug}`, tour.title);
    setConfirmedRef(data.booking.bookingRef);
    setStep(4);
  };

  const handleRazorpayCheckout = async () => {
    if (!legalAccepted) {
      setPaymentError(
        'Please accept the Terms & Conditions, Cancellation Policy, and Adventure Risk Waiver before proceeding.'
      );
      return;
    }
    setProcessing(true);
    setPaymentError('');
    try {
      const items = tiers
        .filter((t) => (quantities[t.id] || 0) > 0)
        .map((t) => ({ tierId: t.id, qty: quantities[t.id] }));

      const orderRes = await fetch('/api/index.php?action=create_razorpay_order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: tour.id,
          items,
          promoCode: appliedPromo,
          payOption,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.ok) {
        throw new Error(orderData.error || 'Could not initiate payment order');
      }
      const activeKey = orderData.keyId || settings.paymentPublic.razorpayKeyId;
      const orderAmountPaise = Number(orderData.amountPaise || payableNow * 100);

      if (activeKey && window.Razorpay) {
        const rzp = new window.Razorpay({
          key: activeKey,
          amount: orderAmountPaise,
          currency: settings.paymentPublic.currency || 'INR',
          name: settings.contact.brandName,
          description: `${tour.title} (${formattedSelectedDate})`,
          order_id: orderData.orderId || undefined,
          prefill: {
            name: fullName.trim(),
            email: email.trim(),
            contact: phone.trim(),
          },
          theme: { color: settings.theme.primary || '#0b0f14' },
          handler: async (response: Record<string, string>) => {
            try {
              await finalizeBooking(
                response.razorpay_payment_id || '',
                response.razorpay_order_id || '',
                response.razorpay_signature || ''
              );
            } catch (err) {
              setPaymentError(err instanceof Error ? err.message : 'Verification failed');
            } finally {
              setProcessing(false);
            }
          },
          modal: {
            ondismiss: () => setProcessing(false),
          },
        });
        rzp.open();
        return;
      }

      // If running in Test Mode without a Razorpay Key ID yet, record clean Test Transaction
      if (settings.paymentPublic.razorpayMode === 'test') {
        await finalizeBooking(`rzp_test_sim_${Date.now().toString(36)}`);
        setProcessing(false);
        return;
      }

      setPaymentError('Live Razorpay Key ID is not configured yet in Admin → Settings.');
    } catch (err) {
      setPaymentError(err instanceof Error ? err.message : 'Payment error occurred');
    }
    setProcessing(false);
  };

  return (
    <div className="booking-shell">
      <div style={{ background: 'var(--wtg-dark)', padding: '14px 24px', color: '#ffffff' }}>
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
              {step === 1 && '1. Select Goa Travel Date'}
              {step === 2 && '2. Guests & Contact Details'}
              {step === 3 && '3. Razorpay Checkout'}
              {step === 4 && 'Booking Confirmed!'}
            </h1>

            <div style={{ display: 'flex', gap: 10, fontSize: 12.5, fontWeight: 700 }}>
              {['Dates', 'Details', 'Pay'].map((lbl, i) => (
                <span
                  key={lbl}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: step >= i + 1 ? 'var(--wtg-dark)' : '#e2e8f0',
                    color: step >= i + 1 ? '#ffffff' : '#64748b',
                  }}
                >
                  {i + 1}. {lbl}
                </span>
              ))}
            </div>
          </div>

          <div style={{ padding: '28px' }}>
            {step === 1 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
                  <div
                    style={{
                      background: 'var(--wtg-dark)',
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
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                  <table className="cal-grid">
                    <thead>
                      <tr>
                        <th>Mo</th><th>Tu</th><th>We</th><th>Th</th><th>Fr</th><th>Sa</th><th>Su</th>
                      </tr>
                    </thead>
                    <tbody>
                      {calendarWeeks.map((week, wi) => (
                        <tr key={wi}>
                          {week.map((day, di) =>
                            !day ? (
                              <td key={di} />
                            ) : (
                              <td key={di}>
                                <button
                                  type="button"
                                  onClick={() => setSelectedDay(day)}
                                  className={`cal-btn available ${day === selectedDay ? 'selected' : ''}`}
                                >
                                  {day}
                                </button>
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>
                    Selected Date: {formattedSelectedDate}
                  </h2>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 18, background: '#fafaf9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                      <strong style={{ fontSize: 16 }}>{tour.title}</strong>
                      <strong style={{ fontSize: 17, color: 'var(--wtg-teal)' }}>
                        ₹{tour.price.toLocaleString('en-IN')}
                      </strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontSize: 13.5, margin: '10px 0 16px' }}>
                      <Clock size={14} />
                      <span>{tour.duration} · {tour.location}</span>
                    </div>
                    <button type="button" className="btn-primary-dark" onClick={() => setStep(2)}>
                      Continue →
                    </button>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 14, marginBottom: 18, borderBottom: '1px solid #e2e8f0' }}>
                  <div>
                    <strong>Departure:</strong> {formattedSelectedDate} · {tour.duration}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{ border: '1px solid #d1d5db', background: '#fff', borderRadius: 6, padding: '5px 12px', fontSize: 12.5, fontWeight: 700 }}
                  >
                    Change Date
                  </button>
                </div>

                {tiers.map((tier) => (
                  <div key={tier.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{tier.label}</div>
                      <div style={{ fontSize: 13, color: 'var(--wtg-muted)' }}>{tier.description}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>₹{tier.price.toLocaleString('en-IN')}</span>
                      <select
                        className="form-control"
                        style={{ width: 72, padding: '6px 8px' }}
                        value={quantities[tier.id] || 0}
                        onChange={(e) => setQuantities((p) => ({ ...p, [tier.id]: Number(e.target.value) }))}
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                <div style={{ margin: '18px 0', display: 'flex', gap: 8, maxWidth: 340 }}>
                  <input
                    className="form-control"
                    placeholder="Have a promo code?"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button type="button" onClick={handleApplyCoupon} className="btn-primary-dark" style={{ padding: '0 14px' }}>
                    <Check size={16} />
                  </button>
                </div>
                {couponMessage && (
                  <div style={{ fontSize: 13, color: appliedPromo ? '#15803d' : '#dc2626', marginBottom: 12 }}>
                    {couponMessage}
                  </div>
                )}

                {settings.paymentPublic.allowPartialDeposit && (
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
                )}

                <div style={{ background: '#f0fdfa', border: '1px solid #ccfbf1', borderRadius: 10, padding: 14, marginBottom: 22 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                    <span>Total Amount</span>
                    <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--wtg-teal)', marginTop: 4 }}>
                    Payable now: <strong>₹{payableNow.toLocaleString('en-IN')}</strong> · Balance in Goa:{' '}
                    <strong>₹{balanceLater.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Traveller Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 10, marginBottom: 12 }}>
                  <select className="form-control" value={salutation} onChange={(e) => setSalutation(e.target.value)}>
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Ms">Ms</option>
                  </select>
                  <input className="form-control" placeholder="Full name*" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>
                <div className="form-field">
                  <input type="email" className="form-control" placeholder="Email address*" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-field">
                  <input className="form-control" placeholder="WhatsApp / Mobile number*" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
                <div className="form-field">
                  <textarea rows={2} className="form-control" placeholder="Goa hotel / pickup notes (optional)" value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button type="button" onClick={() => setStep(1)} style={{ background: '#fff', border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 16px', fontWeight: 700 }}>
                    ← Back
                  </button>
                  <button type="submit" className="btn-primary-dark" disabled={totalAmount <= 0}>
                    Review &amp; Pay →
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div>
                <div style={{ background: '#f8fafc', borderRadius: 12, padding: 18, marginBottom: 20 }}>
                  <div style={{ fontWeight: 800, fontSize: 17 }}>{tour.title}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--wtg-muted)', margin: '4px 0 12px' }}>
                    {formattedSelectedDate} · {salutation}. {fullName} ({phone})
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--wtg-teal)', fontSize: 18 }}>
                    <span>Payable Now via Razorpay ({settings.paymentPublic.razorpayMode.toUpperCase()})</span>
                    <span>₹{payableNow.toLocaleString('en-IN')}</span>
                  </div>
                  {!settings.paymentPublic.razorpayKeyId && settings.paymentPublic.razorpayMode === 'test' && (
                    <div style={{ marginTop: 10, fontSize: 12.5, color: '#b45309', background: '#fffbeb', padding: 10, borderRadius: 8 }}>
                      Razorpay Test Mode active (no Key ID entered yet — clicking below will record a simulated Test Mode payment in Admin → Payments).
                    </div>
                  )}
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    background: legalAccepted ? '#f0fdf4' : '#fffbeb',
                    border: `1px solid ${legalAccepted ? '#bbf7d0' : '#fde68a'}`,
                    borderRadius: 10,
                    padding: '12px 14px',
                    marginBottom: 18,
                    fontSize: 13,
                    lineHeight: 1.5,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={legalAccepted}
                    onChange={(e) => {
                      setLegalAccepted(e.target.checked);
                      if (e.target.checked) setPaymentError('');
                    }}
                    style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0 }}
                  />
                  <span>
                    I confirm I have read and agree to the{' '}
                    <Link to="/terms-and-conditions" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                      Terms &amp; Conditions
                    </Link>
                    ,{' '}
                    <Link to="/privacy-policy" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                      Privacy Policy
                    </Link>
                    ,{' '}
                    <Link to="/cancellation-policy" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                      Cancellation &amp; Refund Policy
                    </Link>
                    , and{' '}
                    <Link to="/disclaimer" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                      Risk Waiver
                    </Link>{' '}
                    of {settings.contact.brandName} (subsidiary of {settings.contact.parentCompany} / gameoftrips.in).
                  </span>
                </label>

                {paymentError && (
                  <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13.5 }}>
                    {paymentError}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button type="button" onClick={() => setStep(2)} style={{ background: '#fff', border: '1px solid #d1d5db', borderRadius: 8, padding: '10px 16px', fontWeight: 700 }}>
                    ← Edit Details
                  </button>
                  <button
                    type="button"
                    className="btn-primary-amber"
                    onClick={handleRazorpayCheckout}
                    disabled={processing}
                    style={!legalAccepted ? { opacity: 0.72 } : undefined}
                  >
                    {processing ? 'Processing...' : `Pay ₹${payableNow.toLocaleString('en-IN')} with Razorpay`}
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 12, color: 'var(--wtg-muted)' }}>
                  <ShieldCheck size={14} color="#15803d" />
                  <span>256-bit encrypted Razorpay checkout</span>
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ textAlign: 'center', padding: '18px 10px' }}>
                <CheckCircle2 size={54} color="#15803d" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>You&apos;re Going to Goa!</h2>
                <p style={{ fontSize: 15.5, marginBottom: 14 }}>
                  Booking Reference: <strong style={{ color: 'var(--wtg-teal)' }}>{confirmedRef}</strong>
                </p>
                <p style={{ maxWidth: 520, margin: '0 auto 24px', color: 'var(--wtg-muted)' }}>
                  Thank you, <strong>{fullName}</strong>. Your payment of{' '}
                  <strong>₹{payableNow.toLocaleString('en-IN')}</strong> for{' '}
                  <strong>{tour.title}</strong> ({formattedSelectedDate}) has been confirmed.
                </p>
                <Link to="/" className="btn-primary-dark" style={{ display: 'inline-block' }}>
                  Back to {settings.contact.brandName}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
