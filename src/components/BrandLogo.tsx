import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: number;
}

/** way2goa.in mark: crisp cobalt crest & wave dynamically following active theme colors. */
export function BrandMark({ size = 38 }: { size?: number }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--wtg-primary-btn-bg, #2354D1)' }} />
          <stop offset="1" style={{ stopColor: 'var(--wtg-teal, #173B8F)' }} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradId})`} />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fontFamily="var(--wtg-font-heading, Inter, sans-serif)"
        fontWeight="800"
        fontSize="17"
        letterSpacing="-0.5"
        fill="#FFFFFF"
      >
        w<tspan fill="#93C5FD">2</tspan>g
      </text>
      <path
        d="M9 35c3-2 6-2 9 0s6 2 9 0 6-2 9 0 3 1.4 3 1.4"
        stroke="#93C5FD"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({ variant = 'light', size = 38 }: BrandLogoProps) {
  const titleColor = variant === 'light' ? '#ffffff' : 'var(--wtg-heading, #0c1322)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <BrandMark size={size} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
        <span
          style={{
            fontFamily: 'var(--wtg-font-heading, var(--wtg-font-sans))',
            fontWeight: 800,
            fontSize: 19,
            color: titleColor,
            letterSpacing: '-0.03em',
          }}
        >
          way<span style={{ color: 'var(--wtg-amber, #2558D9)' }}>2</span>goa
        </span>
        <span
          style={{
            fontFamily: 'var(--wtg-font-sans)',
            fontSize: 9.5,
            fontWeight: 700,
            color: variant === 'light' ? '#93C5FD' : 'var(--wtg-amber, #2354D1)',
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
