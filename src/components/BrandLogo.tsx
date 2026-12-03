interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: number;
}

/** way2goa.in mark: sun over the sea, with a winding route that doubles as the "2". */
export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="w2g-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0D5C63" />
          <stop offset="1" stopColor="#083B40" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#w2g-bg)" />
      <text x="24" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="17" letterSpacing="-0.5" fill="#FFFFFF">
        w<tspan fill="#D99B26">2</tspan>g
      </text>
      <path d="M9 35c3-2 6-2 9 0s6 2 9 0 6-2 9 0 3 1.4 3 1.4" stroke="#5EEAD4" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLogo({ variant = 'light', size = 38 }: BrandLogoProps) {
  const titleColor = variant === 'light' ? '#ffffff' : '#0b0f14';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <BrandMark size={size} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
        <span
          style={{
            fontFamily: 'var(--wtg-font-sans)',
            fontWeight: 800,
            fontSize: 19,
            color: titleColor,
            letterSpacing: '-0.02em',
          }}
        >
          way<span style={{ color: '#D99B26' }}>2</span>goa
        </span>
        <span
          style={{
            fontFamily: 'var(--wtg-font-sans)',
            fontSize: 9.5,
            fontWeight: 700,
            color: variant === 'light' ? '#d99b26' : '#0d5c63',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          Curated Goa Experiences
        </span>
      </div>
    </div>
  );
}
