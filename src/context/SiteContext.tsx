import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_FULL_SETTINGS, GOA_GALLERY_IMAGES, INITIAL_PACKAGES } from '../data/catalog';
import { PackageItem, PublicSiteSettings, ThemeSettings } from '../types/travel';

interface SiteContextValue {
  settings: PublicSiteSettings;
  packages: PackageItem[];
  media: string[];
  loading: boolean;
  refreshPublic: () => Promise<void>;
  trackEvent: (eventType: 'pageview' | 'click' | 'accepted', path: string, label?: string) => void;
  applyThemeToDom: (theme: ThemeSettings) => void;
}

const DEFAULT_PUBLIC: PublicSiteSettings = {
  homepage: DEFAULT_FULL_SETTINGS.homepage,
  theme: DEFAULT_FULL_SETTINGS.theme,
  contact: DEFAULT_FULL_SETTINGS.contact,
  paymentPublic: {
    razorpayMode: DEFAULT_FULL_SETTINGS.payment.razorpayMode,
    razorpayKeyId: '',
    currency: DEFAULT_FULL_SETTINGS.payment.currency,
    allowPartialDeposit: DEFAULT_FULL_SETTINGS.payment.allowPartialDeposit,
    defaultDepositPercent: DEFAULT_FULL_SETTINGS.payment.defaultDepositPercent,
    allPackagesSellable: DEFAULT_FULL_SETTINGS.payment.allPackagesSellable,
  },
};

const SiteContext = createContext<SiteContextValue>({
  settings: DEFAULT_PUBLIC,
  packages: INITIAL_PACKAGES,
  media: GOA_GALLERY_IMAGES,
  loading: true,
  refreshPublic: async () => {},
  trackEvent: () => {},
  applyThemeToDom: () => {},
});

function getOrCreateVisitorId(): string {
  try {
    let vid = localStorage.getItem('wtg_visitor_id');
    if (!vid) {
      vid = 'vis_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem('wtg_visitor_id', vid);
    }
    return vid;
  } catch {
    return 'vis_anon';
  }
}

function isHexDark(hex: string | undefined, fallbackDark = true): boolean {
  if (!hex || typeof hex !== 'string') return fallbackDark;
  const clean = hex.trim().replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return fallbackDark;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.56;
}

function hexToRgbString(hex: string | undefined, fallback = '11, 15, 20'): string {
  if (!hex || typeof hex !== 'string') return fallback;
  const clean = hex.trim().replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return fallback;
  return `${parseInt(full.slice(0, 2), 16)}, ${parseInt(full.slice(2, 4), 16)}, ${parseInt(full.slice(4, 6), 16)}`;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PublicSiteSettings>(DEFAULT_PUBLIC);
  const [packages, setPackages] = useState<PackageItem[]>(INITIAL_PACKAGES);
  const [media, setMedia] = useState<string[]>(GOA_GALLERY_IMAGES);
  const [loading, setLoading] = useState(true);

  const applyThemeToDom = useCallback((theme: ThemeSettings) => {
    const root = document.documentElement;
    const isDark = theme.isDark ?? isHexDark(theme.background, false);
    const headerTone = theme.headerTone || (isHexDark(theme.headerBg || theme.primary, true) ? 'dark' : 'light');
    const resolvedHeaderBg =
      theme.headerBg || (headerTone === 'light' ? '#ffffff' : theme.primary);
    const headerIsDark = isHexDark(resolvedHeaderBg, true);
    const resolvedFooterBg =
      theme.footerBg || (headerIsDark ? resolvedHeaderBg : isDark ? '#06090f' : '#0f172a');
    const footerIsDark = isHexDark(resolvedFooterBg, true);
    const primaryIsDark = isHexDark(theme.primary, true);
    const accentIsDark = isHexDark(theme.accent, false);

    const headingFontFamily = `'${theme.headingFont || 'Plus Jakarta Sans'}', -apple-system, BlinkMacSystemFont, sans-serif`;
    const bodyFontFamily = `'${theme.bodyFont || 'Plus Jakarta Sans'}', -apple-system, BlinkMacSystemFont, sans-serif`;

    const radiusMap = {
      sharp: { card: '6px', btn: '4px', pill: '6px' },
      balanced: { card: '14px', btn: '8px', pill: '999px' },
      rounded: { card: '18px', btn: '12px', pill: '999px' },
      pill: { card: '22px', btn: '999px', pill: '999px' },
    } as const;
    const rSpec = radiusMap[theme.radiusStyle || 'balanced'] || radiusMap.balanced;

    const shadowMap = {
      clean: isDark ? '0 10px 28px rgba(0, 0, 0, 0.35)' : '0 4px 16px rgba(15, 23, 42, 0.04)',
      elevated: isDark ? '0 18px 44px rgba(0, 0, 0, 0.5)' : '0 14px 36px rgba(15, 23, 42, 0.09)',
      bordered: 'none',
      glass: isDark ? '0 18px 46px rgba(0, 0, 0, 0.55)' : '0 12px 32px rgba(15, 23, 42, 0.08)',
    } as const;
    const cardShadow = shadowMap[theme.cardStyle || 'clean'] || shadowMap.clean;

    const heroRgb =
      theme.presetId !== 'custom' && theme.heroTint
        ? theme.heroTint
        : hexToRgbString(theme.primary || resolvedFooterBg, '23, 59, 143');
    const accentRgb = hexToRgbString(theme.accent, '217, 155, 38');

    root.style.setProperty('--wtg-dark', theme.primary);
    root.style.setProperty('--wtg-dark-2', resolvedFooterBg);
    root.style.setProperty('--wtg-amber', theme.accent);
    root.style.setProperty('--wtg-amber-hover', theme.secondary || theme.accent);
    root.style.setProperty('--wtg-amber-text', accentIsDark ? '#ffffff' : '#0b0f14');
    root.style.setProperty('--wtg-teal', theme.secondary);
    root.style.setProperty('--wtg-sand', theme.background);
    root.style.setProperty('--wtg-section-alt', theme.sectionAlt || (isDark ? theme.surface : '#ffffff'));
    root.style.setProperty('--wtg-surface', theme.surface);
    root.style.setProperty('--wtg-text', theme.text);
    root.style.setProperty('--wtg-heading', isDark ? '#f8fafc' : theme.text);
    root.style.setProperty('--wtg-heading-muted', isDark ? '#94a3b8' : '#8e98a8');
    root.style.setProperty('--wtg-muted', theme.muted || (isDark ? '#94a3b8' : '#5f6b7a'));
    root.style.setProperty('--wtg-border', theme.border || (isDark ? '#253247' : '#e7e5e0'));
    root.style.setProperty('--wtg-soft-tint', isDark ? `rgba(${accentRgb}, 0.16)` : `rgba(${accentRgb}, 0.1)`);
    root.style.setProperty('--wtg-accent-rgb', accentRgb);
    root.style.setProperty('--wtg-primary-rgb', hexToRgbString(theme.primary, '35, 84, 209'));

    // Header & Dropdown tokens
    root.style.setProperty('--wtg-header-bg', resolvedHeaderBg);
    root.style.setProperty('--wtg-header-text', headerIsDark ? '#f8fafc' : '#0f172a');
    root.style.setProperty('--wtg-header-muted', headerIsDark ? '#cbd5e1' : '#475569');
    root.style.setProperty('--wtg-header-border', headerIsDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)');
    root.style.setProperty('--wtg-header-hover', headerIsDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.06)');
    root.style.setProperty('--wtg-dropdown-bg', headerIsDark ? resolvedHeaderBg : '#ffffff');

    // Footer & Hero & Buttons
    root.style.setProperty('--wtg-footer-bg', resolvedFooterBg);
    root.style.setProperty('--wtg-footer-text', footerIsDark ? '#f8fafc' : '#0f172a');
    root.style.setProperty('--wtg-footer-muted', footerIsDark ? '#cbd5e1' : '#475569');
    root.style.setProperty('--wtg-hero-bg', `rgb(${heroRgb})`);
    root.style.setProperty(
      '--wtg-hero-scrim',
      `linear-gradient(90deg, rgba(${heroRgb}, 0.92) 0%, rgba(${heroRgb}, 0.78) 46%, rgba(${heroRgb}, 0.25) 100%)`
    );
    root.style.setProperty(
      '--wtg-trust-bg',
      `linear-gradient(135deg, rgba(${heroRgb}, 0.96), rgba(${heroRgb}, 0.88))`
    );
    root.style.setProperty('--wtg-primary-btn-bg', theme.primary);
    root.style.setProperty('--wtg-primary-btn-text', primaryIsDark ? '#ffffff' : '#0b0f14');

    // Typography, Shape & Elevation
    root.style.setProperty('--wtg-font-sans', bodyFontFamily);
    root.style.setProperty('--wtg-font-heading', headingFontFamily);
    root.style.setProperty('--wtg-radius-card', rSpec.card);
    root.style.setProperty('--wtg-radius-btn', rSpec.btn);
    root.style.setProperty('--wtg-radius-pill', rSpec.pill);
    root.style.setProperty('--wtg-card-shadow', cardShadow);
    root.style.setProperty('--wtg-card-border-width', theme.cardStyle === 'bordered' ? '1.5px' : '1px');
    root.dataset.wtgTheme = theme.presetId || 'custom';
    root.dataset.wtgDark = isDark ? '1' : '0';
  }, []);

  const refreshPublic = useCallback(async () => {
    try {
      const res = await fetch('/api/index.php?action=public_bootstrap', {
        cache: 'no-store',
      });
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const data = await res.json();
          if (data.ok) {
            setSettings(withBrand(data.settings));
            setPackages(Array.isArray(data.packages) ? data.packages : []);
            if (Array.isArray(data.media) && data.media.length > 0) {
              setMedia(data.media);
            }
            applyThemeToDom(data.settings.theme);
            setLoading(false);
            return;
          }
        }
      }
    } catch {
      // Fallback to localStorage if running offline on Vite dev server without PHP
    }

    try {
      const localRaw = localStorage.getItem('wtg_local_store');
      if (localRaw) {
        const parsed = JSON.parse(localRaw);
        if (parsed.siteSettings) {
          const pay = parsed.siteSettings.payment || DEFAULT_FULL_SETTINGS.payment;
          const mode = pay.razorpayMode === 'live' ? 'live' : 'test';
          const nextPublic: PublicSiteSettings = {
            homepage: parsed.siteSettings.homepage || DEFAULT_PUBLIC.homepage,
            theme: parsed.siteSettings.theme || DEFAULT_PUBLIC.theme,
            contact: parsed.siteSettings.contact || DEFAULT_PUBLIC.contact,
            paymentPublic: {
              razorpayMode: mode,
              razorpayKeyId: mode === 'live' ? pay.razorpayLiveKeyId : pay.razorpayTestKeyId,
              currency: pay.currency || 'INR',
              allowPartialDeposit: Boolean(pay.allowPartialDeposit),
              defaultDepositPercent: Number(pay.defaultDepositPercent || 50),
              allPackagesSellable: Boolean(pay.allPackagesSellable),
            },
          };
          setSettings(withBrand(nextPublic));
          applyThemeToDom(nextPublic.theme);
        }
        if (Array.isArray(parsed.packages)) {
          setPackages(parsed.packages);
        }
      } else {
        applyThemeToDom(DEFAULT_PUBLIC.theme);
      }
    } catch {
      applyThemeToDom(DEFAULT_PUBLIC.theme);
    }
    setLoading(false);
  }, [applyThemeToDom]);

  useEffect(() => {
    refreshPublic();
  }, [refreshPublic]);

  const trackEvent = useCallback(
    (eventType: 'pageview' | 'click' | 'accepted', path: string, label = '') => {
      const visitorId = getOrCreateVisitorId();
      fetch('/api/index.php?action=track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ visitorId, eventType, path, label }),
      }).catch(() => {});
    },
    []
  );

  return (
    <SiteContext.Provider
      value={{
        settings,
        packages,
        media,
        loading,
        refreshPublic,
        trackEvent,
        applyThemeToDom,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

// BRAND RULE: the brand is always "way2goa" (all lowercase, digit 2). Saved settings can't override it.
export const BRAND_NAME = 'way2goa';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function withBrand<T extends { contact?: any }>(s: T): T {
  return s?.contact ? { ...s, contact: { ...s.contact, brandName: BRAND_NAME } } : s;
}

export function useSite() {
  return useContext(SiteContext);
}
