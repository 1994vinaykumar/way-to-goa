interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const titleColor = variant === 'light' ? '#ffffff' : '#0b0f14';
  const subColor = variant === 'light' ? '#d99b26' : '#0d5c63';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg
        width="38"
        height="36"
        viewBox="0 0 44 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="29" cy="11" r="7.5" fill="#D99B26" />
        <path
          d="M23 26C23.5 20 25.5 14 28.5 10.5"
          stroke={variant === 'light' ? '#F8FAFC' : '#0B0F14'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M28.5 10.5C24.5 8 20.5 9.5 18.5 12M28.5 10.5C26.5 6.5 30.5 4.5 34 6.5M28.5 10.5C32.5 9.5 36 12 37 15"
          stroke="#22C55E"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M3 34C10 30 18 37 26 33.5C33 30.5 38 33.5 41 32.5"
          stroke="#D99B26"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
        <span
          style={{
            fontFamily: 'var(--wtg-font-sans)',
            fontWeight: 800,
            fontSize: 18.5,
            color: titleColor,
            letterSpacing: '-0.02em',
          }}
        >
          Way To Goa
        </span>
        <span
          style={{
            fontFamily: 'var(--wtg-font-sans)',
            fontSize: 9.5,
            fontWeight: 700,
            color: subColor,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          Curated Experiences
        </span>
      </div>
    </div>
  );
}
