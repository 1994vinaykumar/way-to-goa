import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Scale, RefreshCw, Compass, AlertTriangle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useSite } from '../context/SiteContext';

function LegalShell({
  eyebrow,
  title,
  subtitle,
  icon,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <div>
      <Header />
      <div style={{ background: 'var(--wtg-dark)', color: '#ffffff', padding: '44px 0' }}>
        <div className="container">
          <div className="section-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {icon}
            <span>{eyebrow}</span>
          </div>
          <h1 style={{ color: '#ffffff', fontSize: 36, fontWeight: 800, margin: '8px 0 8px' }}>{title}</h1>
          <p style={{ color: '#cbd5e1', maxWidth: 760, margin: 0, fontSize: 15 }}>{subtitle}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 24px 72px' }}>
        <div
          style={{
            background: '#fffbeb',
            border: '1px solid #fde68a',
            borderRadius: 12,
            padding: '14px 18px',
            marginBottom: 24,
            fontSize: 13.5,
            color: '#78350f',
            lineHeight: 1.6,
          }}
        >
          <strong>Subsidiary &amp; Corporate Disclosure:</strong>{' '}
          <strong>way2goa.in</strong> ({contact.brandName}) is an official destination-focused subsidiary of{' '}
          <strong>{contact.parentCompany}</strong> (
          <a
            href={contact.parentUrl}
            target="_blank"
            rel="noreferrer"
            style={{ color: '#92400e', fontWeight: 700, textDecoration: 'underline' }}
          >
            gameoftrips.in
          </a>
          ), owned and operated as a sole proprietorship by <strong>{contact.proprietor}</strong> (GSTIN:{' '}
          <strong>{contact.gstin}</strong>). Last updated: December 2026.
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 24,
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <Link to="/terms-and-conditions" className="outline-pill-link">Terms &amp; Conditions</Link>
          <Link to="/privacy-policy" className="outline-pill-link">Privacy Policy (DPDP 2023)</Link>
          <Link to="/cancellation-policy" className="outline-pill-link">Cancellation &amp; Refunds</Link>
          <Link to="/service-delivery" className="outline-pill-link">Service Delivery</Link>
          <Link to="/disclaimer" className="outline-pill-link">Disclaimer &amp; Risk Waiver</Link>
        </div>

        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--wtg-border)',
            borderRadius: 14,
            padding: '32px 28px',
            maxWidth: 920,
            lineHeight: 1.78,
            color: 'var(--wtg-text)',
            fontSize: 15,
          }}
        >
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 26 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--wtg-dark)', marginBottom: 8 }}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

export function TermsPage() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <LegalShell
      eyebrow="LEGAL AGREEMENT"
      title="Terms & Conditions"
      subtitle="Governing all Goa holiday packages, water sports, day excursions, and bookings placed on way2goa.in."
      icon={<Scale size={14} />}
    >
      <Section heading="1. Entity Relationship & Acceptance of Terms">
        <p>
          These Terms &amp; Conditions constitute a legally binding agreement between you (&quot;Guest&quot;,
          &quot;Traveller&quot;, or &quot;User&quot;) and <strong>{contact.brandName}</strong> (
          <strong>way2goa.in</strong>), which operates exclusively as a wholly managed subsidiary of{' '}
          <strong>{contact.parentCompany}</strong> (<strong>gameoftrips.in</strong>), a sole proprietorship
          registered under Proprietor <strong>{contact.proprietor}</strong> with GSTIN{' '}
          <strong>{contact.gstin}</strong>. By browsing way2goa.in, submitting an inquiry, paying an advance
          deposit, or completing full checkout via Razorpay, you unconditionally accept these Terms together
          with our Privacy Policy, Cancellation &amp; Refund Policy, Service Delivery Policy, and Adventure Risk
          Disclaimer.
        </p>
      </Section>

      <Section heading="2. Scope of Goa-Only Services & Booking Requests">
        <p>
          way2goa.in acts strictly as a specialized Goa travel curator and facilitator coordinating hotels,
          private/shared airport transfers, local sightseeing fleets, boat operators, water-sports counters, and
          adventure vendors in Goa. Submitting an online payment or partial booking advance registers a confirmed{' '}
          <em>booking request</em> rather than instant supplier allotment. Final vouchers are issued only after
          written confirmation of room, cab, or vessel inventory. Should your chosen inventory be unavailable,{' '}
          {contact.brandName} and {contact.parentCompany} will offer a comparable category alternative or initiate a
          100% refund of the paid booking amount.
        </p>
      </Section>

      <Section heading="3. Category-Based Hotel Allotments & Identification">
        <p>
          Goa Complete Packages list accommodation tiers by star/hospitality category (such as Standard, Deluxe,
          3-Star, 4-Star, or Resort Category) rather than fixed single-property guarantees unless explicitly named on
          the final voucher. Final property allotment occurs ahead of check-in within the booked category in North
          or South Goa. Standard hotel check-in begins at 14:00 IST and check-out ends at 11:00 IST; early check-in
          or late check-out remains subject to property discretion and extra charges. Every adult guest must present a
          valid original Government-issued Photo ID (Passport, Aadhaar, Voter ID, or Driving Licence — PAN cards are
          not accepted for Goa hotel check-in or marine boarding).
        </p>
      </Section>

      <Section heading="4. Pricing, Deposits, Taxes & Operational Surcharges">
        <p>
          All displayed fares are quoted in Indian Rupees (INR) and remain subject to change prior to deposit
          clearance. GST (5% on tour packages or prevailing statutory tax slabs) and payment-gateway processing charges
          apply as specified on checkout. Peak-season supplements (Christmas, New Year 20 Dec – 05 Jan, Goa
          Carnival, Sunburn/festival weekends, and gazetted long weekends) may attract mandatory hotel gala dinner or
          fleet surcharges communicated prior to final confirmation. Where a partial booking deposit is accepted at
          checkout, the remaining Goa balance must be settled prior to arrival or upon check-in as noted on your
          confirmation voucher; non-payment of balance forfeits the reservation without refund.
        </p>
      </Section>

      <Section heading="5. Weather, Coastal Safety & Itinerary Adjustments">
        <p>
          Goa coastal, island, scuba, yacht, cruise, parasailing, and Dudhsagar forest/jeep activities depend heavily
          on sea state, tide charts, monsoon rules, and advisories from the Captain of Ports, Indian Coast Guard, or
          Goa Forest Department. Local coordinators reserve the right to reorder sightseeing days, substitute
          inaccessible beaches/water-sports, or cancel sea departures in the interest of guest safety. Delays caused
          by flight/train schedules, Goa highway traffic, state bandhs, or natural events do not make{' '}
          {contact.brandName} or {contact.parentCompany} liable for missed inclusions.
        </p>
      </Section>

      <Section heading="6. Traveller Responsibilities, Conduct & Indemnification">
        <p>
          Guests must maintain respectful conduct toward fellow travellers, hotel staff, drivers, boat crews, and
          local Goa communities. Vendors reserve the absolute right to refuse boarding or terminate services without
          refund for intoxication, abusive behavior, violation of safety briefings, or illegal substances. You agree
          to indemnify and hold harmless way2goa.in, {contact.parentCompany} (gameoftrips.in), {contact.proprietor},
          and our partners against any damages, fines, hotel property penalties, or third-party claims resulting
          from your breach of these Terms or statutory laws.
        </p>
      </Section>

      <Section heading="7. Limitation of Liability & Intellectual Property">
        <p>
          To the maximum extent permitted under Indian law, neither way2goa.in nor its parent company{' '}
          {contact.parentCompany} shall be liable for indirect, incidental, punitive, or consequential losses
          (including missed flights, personal belongings lost at beaches/hotels, or third-party negligence beyond
          our direct operational control). In every circumstance, aggregate liability arising out of or relating to
          any booking shall not exceed the total amount actually received by us for that specific booking. All
          website content, itineraries, pricing tables, and trademarks remain the proprietary intellectual property
          of {contact.parentCompany} and {contact.brandName}.
        </p>
      </Section>

      <Section heading="8. Governing Law & Exclusive Jurisdiction">
        <p>
          These Terms &amp; Conditions and any disputes arising out of bookings made through way2goa.in are governed
          exclusively by the laws of the Republic of India, with sole and exclusive jurisdiction vested in the
          competent courts of <strong>New Delhi, India</strong>. Notice of any service grievance must be emailed to{' '}
          <strong>{contact.email}</strong> within 7 days of trip completion.
        </p>
      </Section>
    </LegalShell>
  );
}

export function PrivacyPage() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <LegalShell
      eyebrow="DATA PROTECTION (DPDP ACT 2023)"
      title="Privacy Policy"
      subtitle="How way2goa.in and parent company gameoftrips.in collect, protect, and process your travel data."
      icon={<ShieldCheck size={14} />}
    >
      <Section heading="1. Data Fiduciary & Subsidiary Structure">
        <p>
          <strong>way2goa.in</strong> ({contact.brandName}) is operated as a subsidiary of{' '}
          <strong>{contact.parentCompany}</strong> (<strong>gameoftrips.in</strong>, Proprietor:{' '}
          <strong>{contact.proprietor}</strong>, GSTIN: <strong>{contact.gstin}</strong>). Personal data shared
          while inquiring or booking Goa holidays on way2goa.in is governed jointly by {contact.brandName} and{' '}
          {contact.parentCompany} in compliance with India&apos;s{' '}
          <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the Information Technology
          (Reasonable Security Practices and Procedures) Rules.
        </p>
      </Section>

      <Section heading="2. Categories of Information We Collect">
        <ul>
          <li>
            <strong>Booking &amp; Identity Details:</strong> Salutation, full legal name, email address, WhatsApp /
            mobile telephone number, travel dates, room occupancy preferences, and special Goa pickup or dietary
            notes.
          </li>
          <li>
            <strong>Regulatory &amp; Safety Manifest Data:</strong> Where required by Goa hotels, Captain of Ports
            boat manifests, scuba centres, or Dudhsagar forest entries, we may collect guest age bands, gender, or
            ID verification details.
          </li>
          <li>
            <strong>Payment Metadata:</strong> Online payments are processed directly over encrypted channels by{' '}
            <strong>Razorpay</strong> (PCI-DSS compliant). way2goa.in never stores card numbers, CVV codes, UPI
            PINs, or net-banking passwords; we retain only Razorpay Order IDs, Payment IDs, payment status, and GST
            billing amounts.
          </li>
          <li>
            <strong>Operational Analytics:</strong> Privacy-preserving first-party counters track page views, package
            interest clicks, and booking completions to keep Goa itineraries accurate without third-party behavioral
            advertising resale.
          </li>
        </ul>
      </Section>

      <Section heading="3. Purpose & Strict Need-to-Know Disclosure">
        <p>We process your personal information solely to:</p>
        <ul>
          <li>Verify room/activity inventory, issue vouchers, and send trip updates via email or WhatsApp;</li>
          <li>Share guest manifests with vetted Goa hotels, cab coordinators, cruise desks, and activity vendors;</li>
          <li>Prepare GST invoices, reconcile Razorpay settlements, process refunds, and respond to support queries;</li>
          <li>Comply with statutory tax, law enforcement, or maritime port regulations in India.</li>
        </ul>
        <p>
          <strong>We never sell, rent, or trade your phone number or email address</strong> to unrelated telemarketers
          or data brokers.
        </p>
      </Section>

      <Section heading="4. Technical Security & Data Retention">
        <p>
          way2goa.in implements HTTPS TLS encryption, strict HTTP security headers (CSP, HSTS, X-Frame-Options),
          server-side secret isolation, role-based staff access controls, IP brute-force rate limiting, and protected
          off-web-root storage for transaction logs. Booking and invoicing records are retained only as long as
          needed to fulfill your Goa trip and comply with Indian tax/GST statutory audit periods (up to 8 years for
          financial invoices).
        </p>
      </Section>

      <Section heading="5. Your DPDP Rights & Grievance Officer">
        <p>
          Under Indian data protection law, you may request access to, correction of, or erasure of personal contact
          details (subject to mandatory tax/accounting retention), or withdraw marketing consent at any time.
          Requests are handled within 15 days by our designated Grievance Officer:
        </p>
        <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, border: '1px solid #e2e8f0', marginTop: 10 }}>
          <div><strong>Grievance Officer:</strong> {contact.proprietor} ({contact.parentCompany} / {contact.brandName})</div>
          <div><strong>Email:</strong> {contact.email} (Subject: &quot;Privacy / Data Request&quot;)</div>
          <div><strong>Phone / WhatsApp:</strong> {contact.secondaryPhone}</div>
          <div><strong>Head Office:</strong> {contact.headOfficeAddress}</div>
          <div><strong>Goa Desk:</strong> {contact.branchOfficeAddress}</div>
        </div>
      </Section>
    </LegalShell>
  );
}

export function CancellationPage() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <LegalShell
      eyebrow="TRANSPARENT SLABS"
      title="Cancellation & Refund Policy"
      subtitle="Clear cancellation terms for Goa Complete Packages and Goa Activity Packages operated by way2goa.in (subsidiary of gameoftrips.in)."
      icon={<RefreshCw size={14} />}
    >
      <Section heading="1. Goa Complete Packages (Hotel + Transfers + Sightseeing)">
        <p>
          Written cancellation requests must be sent from your registered booking email to{' '}
          <strong>{contact.email}</strong> referencing your Booking Reference ID. Standard Goa package slabs apply
          based on calendar days prior to check-in date:
        </p>
        <ul>
          <li><strong>30 days or more before arrival:</strong> 90% refund (10% deduction toward administrative &amp; non-recoverable reservation handling) or complimentary one-time date reschedule (rate difference extra if moving into peak season).</li>
          <li><strong>15 to 29 days before arrival:</strong> 50% cancellation charge; 50% of package value eligible for refund.</li>
          <li><strong>Less than 15 days before arrival or No-Show:</strong> 100% cancellation fee (no refund due to committed Goa resort and transport blocks).</li>
          <li><strong>Festive &amp; Peak Windows (15 Dec – 10 Jan &amp; Long Weekends):</strong> Hotels enforce 100% non-refundable advance guarantees; such bookings cannot be refunded or amended once locked.</li>
        </ul>
      </Section>

      <Section heading="2. Goa Activity Packages, Watersports, Scuba & Day Tours">
        <ul>
          <li><strong>48+ hours before scheduled activity slot:</strong> 90% refund or free one-time slot reschedule subject to availability.</li>
          <li><strong>24 to 48 hours before scheduled activity slot:</strong> 50% refund.</li>
          <li><strong>Within 24 hours, late arrival at jetty/pickup, or No-Show:</strong> 100% non-refundable.</li>
          <li><strong>Weather, Sea State or Port Closure:</strong> If Captain of Ports, Coast Guard, or Goa Forest Department halts boats, water sports, scuba, or Dudhsagar jeeps due to rough weather, guests may opt for an alternate operating slot/activity or receive a 100% refund of the cancelled component.</li>
        </ul>
      </Section>

      <Section heading="3. Refund Method, Timelines & Deductions">
        <p>
          Eligible refunds initiated by {contact.brandName} ({contact.parentCompany}) are credited strictly back to the{' '}
          <strong>original payment instrument used on Razorpay</strong> (UPI, Card, or Net Banking) within{' '}
          <strong>5 to 7 working days</strong> of written approval. Issuing bank clearing timelines may add 2–3
          business days. Non-recoverable Razorpay payment-gateway transaction fees (typically 2%–3%) and already
          issued government/forest permits are deducted on guest-initiated cancellations.
        </p>
      </Section>
    </LegalShell>
  );
}

export function ServiceDeliveryPage() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <LegalShell
      eyebrow="DIGITAL FULFILLMENT"
      title="Service Delivery & Voucher Policy"
      subtitle="How booking confirmations, travel vouchers, and on-ground Goa support are delivered after checkout."
      icon={<FileText size={14} />}
    >
      <Section heading="1. Electronic Delivery Only">
        <p>
          All offerings listed on <strong>way2goa.in</strong> (a subsidiary of{' '}
          <strong>{contact.parentCompany} / gameoftrips.in</strong>) are digital holiday reservations, activity
          passes, and ground-transport services fulfilled exclusively within the State of Goa. No physical courier or
          postal shipment applies.
        </p>
      </Section>

      <Section heading="2. Step-by-Step Fulfillment Timeline">
        <ul>
          <li><strong>Instant Checkout Reference:</strong> Immediately upon successful Razorpay checkout, way2goa.in displays your unique Booking Reference ID (`WTG-...`) and records the verified transaction.</li>
          <li><strong>Voucher &amp; Coordinator Assignment (2–12 Business Hours):</strong> Our Goa Operations Team validates hotel/boat/fleet allotments and dispatches official confirmation vouchers—containing Goa hotel check-in details, driver/pickup coordinates, or jetty reporting time—to your registered email and WhatsApp number.</li>
          <li><strong>Same-Day / Last-Minute Bookings:</strong> Bookings made within 24 hours of travel are prioritized via our Goa Support Desk at <strong>{contact.phone}</strong>.</li>
        </ul>
      </Section>

      <Section heading="3. Partial Deposit Settlement">
        <p>
          Where a booking is locked using a partial advance deposit, your final voucher specifies the exact INR
          balance payable in Goa prior to activity boarding or hotel check-in. Please ensure correct email and active
          WhatsApp details are entered during checkout so operational alerts reach you without delay.
        </p>
      </Section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <LegalShell
      eyebrow="SAFETY & RISK DISCLOSURE"
      title="Disclaimer & Adventure Risk Waiver"
      subtitle="Essential health, coastal adventure, and third-party vendor disclosures for Goa guests."
      icon={<AlertTriangle size={14} />}
    >
      <Section heading="1. Parent Subsidiary Disclosure">
        <p>
          <strong>way2goa.in</strong> ({contact.brandName}) is an official subsidiary of{' '}
          <strong>{contact.parentCompany}</strong> (<strong>gameoftrips.in</strong>, Proprietor:{' '}
          <strong>{contact.proprietor}</strong>, GSTIN: <strong>{contact.gstin}</strong>). While we carefully vet
          licensed Goa hospitality, marine, and adventure suppliers, independent local properties, jeep unions, and
          boat captains deliver physical on-site services under Goa state licensing.
        </p>
      </Section>

      <Section heading="2. Marine, Water-Sports & Adventure Assumption of Risk">
        <p>
          Experiences including scuba diving, snorkeling, parasailing, jet skiing, bumper/banana rides, kayaking,
          sunset/island boat charters, Dudhsagar Falls jeep safaris, trek trails, and bungee jumping involve natural
          outdoor hazards including waves, currents, sun exposure, uneven terrain, and equipment motion. By
          booking any activity on way2goa.in, guests affirm they are physically fit to participate, voluntarily assume
          inherent adventure risks, and agree to follow every safety instruction from certified instructors and
          captains.
        </p>
      </Section>

      <Section heading="3. Medical Restrictions & Age/Weight Limits">
        <p>
          Guests with heart conditions, asthma, epilepsy, recent surgeries, neck/back injuries, ear/sinus pressure
          conditions, high blood pressure, or pregnancy must refrain from scuba diving, parasailing, intense water
          sports, or bungee jumping. Alcohol or intoxicating substances are strictly prohibited prior to or during
          marine/adventure sessions; instructors will deny participation without refund if impairment is suspected.
        </p>
      </Section>

      <Section heading="4. Visual Media & Force Majeure">
        <p>
          Photographs displayed across way2goa.in depict authentic Goa beaches, yachts, waterfalls, and hospitality
          tiers for illustrative inspiration; actual tidal clarity, vessel seating layouts, or room decor vary by
          season and allotted hotel. Neither {contact.brandName} nor {contact.parentCompany} guarantees uninterrupted
          access during force majeure events (cyclones, red weather alerts, flight disruptions, pandemics, or
          government lockdowns). For safety questions before booking, call <strong>{contact.phone}</strong> or write
          to <strong>{contact.email}</strong>.
        </p>
      </Section>

      <div style={{ marginTop: 20, fontSize: 13.5, color: 'var(--wtg-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Compass size={16} color="var(--wtg-teal)" />
        <span>Safe travels in Goa with {contact.brandName} — a subsidiary of {contact.parentCompany}.</span>
      </div>
    </LegalShell>
  );
}
