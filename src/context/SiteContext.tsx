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

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<PublicSiteSettings>(DEFAULT_PUBLIC);
  const [packages, setPackages] = useState<PackageItem[]>(INITIAL_PACKAGES);
  const [media, setMedia] = useState<string[]>(GOA_GALLERY_IMAGES);
  const [loading, setLoading] = useState(true);

  const applyThemeToDom = useCallback((theme: ThemeSettings) => {
    const root = document.documentElement;
    root.style.setProperty('--wtg-dark', theme.primary);
    root.style.setProperty('--wtg-amber', theme.accent);
    root.style.setProperty('--wtg-amber-hover', theme.accent);
    root.style.setProperty('--wtg-teal', theme.secondary);
    root.style.setProperty('--wtg-sand', theme.background);
    root.style.setProperty('--wtg-surface', theme.surface);
    root.style.setProperty('--wtg-text', theme.text);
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
            setSettings(data.settings);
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
          setSettings(nextPublic);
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

export function useSite() {
  return useContext(SiteContext);
}
