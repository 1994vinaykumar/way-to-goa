import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  DatabaseBackup,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutTemplate,
  LogOut,
  MapPin,
  Package,
  Palette,
  Plus,
  Settings,
  Shield,
  Sparkles,
  Tag,
  Upload,
  Users,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useSite } from '../context/SiteContext';
import { GOA_GALLERY_IMAGES, THEME_PRESETS } from '../data/catalog';
import {
  AdminUser,
  AnalyticsSummary,
  AudienceTag,
  BackupMeta,
  FullSiteSettings,
  GoaRegion,
  InquiryRecord,
  InquiryStatus,
  PackageItem,
  PackageType,
  PaymentRecord,
  PromoCode,
  ThemeBodyFont,
  ThemeCardStyle,
  ThemeHeaderTone,
  ThemeHeadingFont,
  ThemeRadiusStyle,
  ThemeSettings,
  UserRole,
} from '../types/travel';

type AdminTab =
  | 'analytics'
  | 'complete_packages'
  | 'activity_packages'
  | 'promos'
  | 'inquiries'
  | 'payments'
  | 'homepage'
  | 'colors'
  | 'contact'
  | 'team'
  | 'settings'
  | 'media'
  | 'backups';

const ALL_PERMISSIONS = [
  'packages',
  'promos',
  'inquiries',
  'payments',
  'analytics',
  'homepage',
  'theme',
  'settings',
  'team',
  'backups',
  'media',
];

function emptyPackage(type: PackageType, defaultImage: string): PackageItem {
  return {
    id: '',
    slug: '',
    type,
    title: '',
    hook: '',
    region: 'North Goa',
    location: 'North Goa',
    duration: type === 'complete_package' ? '3 Nights 4 Days' : '4 Hours',
    badge: type === 'complete_package' ? 'COMPLETE GOA' : 'GOA ACTIVITY',
    rating: 4.9,
    reviewCount: 120,
    audienceTags: ['couples', 'family'],
    categoryChips: [type === 'complete_package' ? 'STAY + TOURS' : 'WATER & FUN'],
    price: type === 'complete_package' ? 8999 : 1499,
    originalPrice: type === 'complete_package' ? 11999 : 1999,
    priceSuffix: type === 'complete_package' ? 'Per Couple' : 'Per Person',
    depositPercent: 50,
    sellable: true,
    featured: true,
    image: defaultImage,
    gallery: [defaultImage],
    overview: [''],
    highlights: [''],
    inclusions: [''],
    exclusions: [''],
    itinerary: [{ time: 'Day 1 / 09:00 AM', title: 'Arrival & Welcome', description: '' }],
    faqs: [{ question: '', answer: '' }],
  };
}

export function AdminPage() {
  const { refreshPublic, applyThemeToDom } = useSite();
  const [token, setToken] = useState<string>(() => localStorage.getItem('wtg_admin_token') || '');
  const [loginEmail, setLoginEmail] = useState('admin@gameoftrips.in');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loadingDash, setLoadingDash] = useState(false);

  const [tab, setTab] = useState<AdminTab>('analytics');
  const [toast, setToast] = useState('');

  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [siteSettings, setSiteSettings] = useState<FullSiteSettings | null>(null);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [backups, setBackups] = useState<BackupMeta[]>([]);
  const [media, setMedia] = useState<string[]>(GOA_GALLERY_IMAGES);

  // Editors
  const [editingPkg, setEditingPkg] = useState<PackageItem | null>(null);
  const [editingPromo, setEditingPromo] = useState<PromoCode | null>(null);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [inqFilter, setInqFilter] = useState<'all' | InquiryStatus>('all');
  const [backupLabel, setBackupLabel] = useState('Manual Checkpoint');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const apiCall = useCallback(
    async (action: string, options: RequestInit = {}) => {
      const headers = new Headers(options.headers || {});
      if (token) headers.set('X-Auth-Token', token);
      if (!(options.body instanceof FormData) && !headers.has('Content-Type') && options.method === 'POST') {
        headers.set('Content-Type', 'application/json');
      }
      const res = await fetch(`/api/index.php?action=${encodeURIComponent(action)}`, {
        ...options,
        headers,
      });
      const rawText = await res.text();
      let data: Record<string, any> = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = { ok: false, error: `Server error (${res.status})` };
      }
      if (res.status === 401) {
        localStorage.removeItem('wtg_admin_token');
        setToken('');
        throw new Error(data.error || 'Session expired — please sign in again');
      }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Request failed');
      }
      return data;
    },
    [token]
  );

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoadingDash(true);
    try {
      const data = await apiCall('admin_dashboard');
      setCurrentUser(data.currentUser);
      setSiteSettings(data.siteSettings);
      setPackages(data.packages || []);
      setPromoCodes(data.promoCodes || []);
      setUsers(data.users || []);
      setInquiries(data.inquiries || []);
      setPayments(data.payments || []);
      setAnalytics(data.analytics || null);
      setBackups(data.backups || []);
      if (Array.isArray(data.media) && data.media.length > 0) setMedia(data.media);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Unable to load dashboard');
    } finally {
      setLoadingDash(false);
    }
  }, [token, apiCall]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/index.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const rawText = await res.text();
      let data: Record<string, any> = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = { ok: false, error: `Server error (${res.status})` };
      }
      if (!res.ok || !data.ok) {
        setLoginError(data.error || 'Login failed');
        return;
      }
      localStorage.setItem('wtg_admin_token', data.token);
      setToken(data.token);
      setLoginPassword('');
    } catch {
      setLoginError('Cannot reach /api/index.php — make sure you are on the deployed PHP site.');
    }
  };

  const handleLogout = async () => {
    try {
      await apiCall('logout');
    } catch {
      // ignore
    }
    localStorage.removeItem('wtg_admin_token');
    setToken('');
    setCurrentUser(null);
  };

  const savePartialSettings = async (patch: Partial<FullSiteSettings>, msg = 'Settings saved!') => {
    if (!siteSettings) return;
    const next = { ...siteSettings, ...patch };
    setSiteSettings(next);
    if (patch.theme) applyThemeToDom(patch.theme);
    const data = await apiCall('save_settings', {
      method: 'POST',
      body: JSON.stringify(patch),
    });
    setSiteSettings(data.siteSettings);
    await refreshPublic();
    notify(msg);
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPkg) return;
    const cleanPkg: PackageItem = {
      ...editingPkg,
      overview: editingPkg.overview.filter((s) => s.trim() !== ''),
      highlights: editingPkg.highlights.filter((s) => s.trim() !== ''),
      inclusions: editingPkg.inclusions.filter((s) => s.trim() !== ''),
      exclusions: editingPkg.exclusions.filter((s) => s.trim() !== ''),
      itinerary: editingPkg.itinerary.filter((s) => s.title.trim() !== ''),
      faqs: editingPkg.faqs.filter((f) => f.question.trim() !== ''),
      gallery: editingPkg.gallery.length > 0 ? editingPkg.gallery : [editingPkg.image],
    };
    const data = await apiCall('save_package', {
      method: 'POST',
      body: JSON.stringify({ package: cleanPkg }),
    });
    setPackages(data.packages);
    setEditingPkg(null);
    await refreshPublic();
    notify('Package published to way2goa!');
  };

  const handleDeletePackage = async (id: string) => {
    const data = await apiCall('delete_package', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
    setPackages(data.packages);
    await refreshPublic();
    notify('Package removed.');
  };

  const handleSavePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPromo) return;
    const data = await apiCall('save_promo', {
      method: 'POST',
      body: JSON.stringify({ promo: editingPromo }),
    });
    setPromoCodes(data.promoCodes);
    setEditingPromo(null);
    notify('Promo code saved!');
  };

  const handleDeletePromo = async (id: string) => {
    const data = await apiCall('delete_promo', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
    setPromoCodes(data.promoCodes);
    notify('Promo code deleted.');
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    const data = await apiCall('save_user', {
      method: 'POST',
      body: JSON.stringify({ user: editingUser }),
    });
    setUsers(data.users);
    setEditingUser(null);
    notify('Team member saved!');
  };

  const handleDeleteUser = async (id: string) => {
    const data = await apiCall('delete_user', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
    setUsers(data.users);
    notify('Team member removed.');
  };

  const handleImageUpload = async (file: File, onUploaded?: (url: string) => void) => {
    const fd = new FormData();
    fd.append('file', file);
    const data = await apiCall('upload_image', { method: 'POST', body: fd });
    setMedia(data.media || media);
    if (onUploaded && data.url) onUploaded(data.url);
    await refreshPublic();
    notify('Image uploaded to server!');
  };

  const handleCreateBackup = async () => {
    const data = await apiCall('create_backup', {
      method: 'POST',
      body: JSON.stringify({ label: backupLabel || 'Manual Snapshot' }),
    });
    setBackups(data.backups);
    notify('Backup snapshot created!');
  };

  const handleRestoreBackup = async (backupId: string) => {
    await apiCall('restore_backup', {
      method: 'POST',
      body: JSON.stringify({ backupId }),
    });
    await loadDashboard();
    await refreshPublic();
    notify('Website restored from backup!');
  };

  const handleDownloadBackup = async (backupId: string) => {
    const res = await fetch(
      `/api/index.php?action=download_backup&id=${encodeURIComponent(backupId)}`,
      { headers: { 'X-Auth-Token': token } }
    );
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      notify(errData.error || 'Failed to download backup snapshot');
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${backupId}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleUploadBackupFile = async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text);
    await apiCall('restore_backup', {
      method: 'POST',
      body: JSON.stringify({ snapshot: parsed }),
    });
    await loadDashboard();
    await refreshPublic();
    notify('Restored from uploaded JSON backup!');
  };

  const completePackages = useMemo(
    () => packages.filter((p) => p.type === 'complete_package'),
    [packages]
  );
  const activityPackages = useMemo(
    () => packages.filter((p) => p.type === 'activity_package'),
    [packages]
  );
  const filteredInquiries = useMemo(
    () => (inqFilter === 'all' ? inquiries : inquiries.filter((i) => i.status === inqFilter)),
    [inquiries, inqFilter]
  );
  const totalRevenue = useMemo(
    () => payments.reduce((sum, p) => sum + (p.paidAmount || 0), 0),
    [payments]
  );

  // Login Screen
  if (!token) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'var(--wtg-dark)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <div className="modal-card" style={{ maxWidth: 430 }}>
          <div style={{ marginBottom: 18 }}>
            <BrandLogo variant="dark" />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Admin &amp; Team Login</h1>
          <p style={{ color: 'var(--wtg-muted)', fontSize: 13.5, marginBottom: 18 }}>
            Sign in to manage Goa Complete Packages, Activity Packages, Razorpay, Colors, Inquiries &amp; Backups.
          </p>

          {loginError && (
            <div style={{ background: '#fef2f2', color: '#b91c1c', padding: 10, borderRadius: 8, fontSize: 13, marginBottom: 14 }}>
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-field">
              <label htmlFor="adm-email">Email</label>
              <input
                id="adm-email"
                type="email"
                className="form-control"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="adm-pass">Password</label>
              <input
                id="adm-pass"
                type="password"
                className="form-control"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary-dark" style={{ width: '100%', marginTop: 6 }}>
              Sign In to Admin Panel
            </button>
          </form>

          <div style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
            <Link to="/" style={{ color: 'var(--wtg-teal)', fontWeight: 700 }}>
              ← Back to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loadingDash || !siteSettings) {
    return (
      <div style={{ padding: 60, textAlign: 'center', fontFamily: 'var(--wtg-font-sans)' }}>
        Loading way2goa Admin Panel...
      </div>
    );
  }

  const navButtons: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'analytics', label: 'Analytics & Visitors', icon: <BarChart3 size={17} /> },
    {
      id: 'complete_packages',
      label: 'Goa Complete Packages',
      icon: <Package size={17} />,
      badge: completePackages.length,
    },
    {
      id: 'activity_packages',
      label: 'Goa Activity Packages',
      icon: <Sparkles size={17} />,
      badge: activityPackages.length,
    },
    { id: 'promos', label: 'Promo Codes', icon: <Tag size={17} />, badge: promoCodes.length },
    {
      id: 'inquiries',
      label: 'Inquiries',
      icon: <Inbox size={17} />,
      badge: inquiries.filter((i) => i.status === 'new').length || undefined,
    },
    { id: 'payments', label: 'Payments & Orders', icon: <CreditCard size={17} />, badge: payments.length },
    { id: 'homepage', label: 'Homepage Editor', icon: <LayoutTemplate size={17} /> },
    { id: 'colors', label: 'Themes & Color Vibes', icon: <Palette size={17} /> },
    { id: 'contact', label: 'Contact & Addresses', icon: <MapPin size={17} /> },
    { id: 'team', label: 'Admins & Employees', icon: <Users size={17} />, badge: users.length },
    { id: 'settings', label: 'Razorpay, Email & WhatsApp', icon: <Settings size={17} /> },
    { id: 'media', label: 'Goa Image Library', icon: <ImageIcon size={17} />, badge: media.length },
    { id: 'backups', label: 'Backup & Restore', icon: <DatabaseBackup size={17} /> },
  ];

  const renderPackageEditor = (pkgType: PackageType) => {
    const list = pkgType === 'complete_package' ? completePackages : activityPackages;
    const titleLabel =
      pkgType === 'complete_package' ? 'Goa Complete Packages' : 'Goa Activity Packages';

    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>{titleLabel}</h2>
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13.5 }}>
              Every package published here is pure-Goa and sellable online via Razorpay.
            </p>
          </div>
          <button
            type="button"
            className="btn-primary-dark"
            onClick={() => setEditingPkg(emptyPackage(pkgType, media[0] || GOA_GALLERY_IMAGES[0]))}
          >
            <Plus size={15} style={{ display: 'inline', marginRight: 5 }} />
            Add {pkgType === 'complete_package' ? 'Complete Package' : 'Activity Package'}
          </button>
        </div>

        {editingPkg && (
          <form onSubmit={handleSavePackage} className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800 }}>
                {editingPkg.id ? `Edit: ${editingPkg.title}` : `New ${titleLabel.slice(0, -1)}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: 6, padding: '6px 12px', fontSize: 12.5 }}
              >
                Cancel
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
              <div className="form-field">
                <label>Package Title*</label>
                <input
                  className="form-control"
                  value={editingPkg.title}
                  onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-field">
                <label>Goa Region</label>
                <select
                  className="form-control"
                  value={editingPkg.region}
                  onChange={(e) => setEditingPkg({ ...editingPkg, region: e.target.value as GoaRegion })}
                >
                  <option value="North Goa">North Goa</option>
                  <option value="South Goa">South Goa</option>
                  <option value="Islands & Sea">Islands &amp; Sea</option>
                  <option value="Offbeat Goa">Offbeat Goa</option>
                </select>
              </div>
              <div className="form-field">
                <label>Location (e.g. Grand Island / Calangute)</label>
                <input
                  className="form-control"
                  value={editingPkg.location}
                  onChange={(e) => setEditingPkg({ ...editingPkg, location: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label>Duration</label>
                <input
                  className="form-control"
                  value={editingPkg.duration}
                  onChange={(e) => setEditingPkg({ ...editingPkg, duration: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label>Selling Price (₹)*</label>
                <input
                  type="number"
                  className="form-control"
                  value={editingPkg.price}
                  onChange={(e) => setEditingPkg({ ...editingPkg, price: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="form-field">
                <label>Original MRP / Strikethrough (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  value={editingPkg.originalPrice || 0}
                  onChange={(e) => setEditingPkg({ ...editingPkg, originalPrice: Number(e.target.value) })}
                />
              </div>
              <div className="form-field">
                <label>Price Suffix</label>
                <input
                  className="form-control"
                  value={editingPkg.priceSuffix || ''}
                  onChange={(e) => setEditingPkg({ ...editingPkg, priceSuffix: e.target.value })}
                  placeholder="Per Person / Per Couple"
                />
              </div>
              <div className="form-field">
                <label>Advance Deposit %</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  className="form-control"
                  value={editingPkg.depositPercent}
                  onChange={(e) => setEditingPkg({ ...editingPkg, depositPercent: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Short Hook (shown on card)*</label>
              <input
                className="form-control"
                value={editingPkg.hook}
                onChange={(e) => setEditingPkg({ ...editingPkg, hook: e.target.value })}
                required
              />
            </div>

            {/* Package Categories & Tier Prices Editor */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 14, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong style={{ fontSize: 13.5 }}>Package Categories &amp; Tier Prices (e.g. Economy, Comfort, Premium)</strong>
                <button
                  type="button"
                  onClick={() =>
                    setEditingPkg({
                      ...editingPkg,
                      ticketTiers: [
                        ...(editingPkg.ticketTiers || []),
                        { id: 'tier_' + Date.now(), label: '', description: 'Per person', price: editingPkg.price },
                      ],
                    })
                  }
                  style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: 6, padding: '5px 10px', fontSize: 12, fontWeight: 700 }}
                >
                  + Add Category Tier
                </button>
              </div>
              {(editingPkg.ticketTiers || []).map((tier, idx) => (
                <div
                  key={tier.id + idx}
                  style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.3fr 120px 70px', gap: 8, marginBottom: 8, alignItems: 'center' }}
                >
                  <input
                    className="form-control"
                    placeholder="Category (e.g. Economy / Comfort)"
                    value={tier.label}
                    onChange={(e) => {
                      const next = [...(editingPkg.ticketTiers || [])];
                      next[idx] = { ...tier, label: e.target.value };
                      setEditingPkg({ ...editingPkg, ticketTiers: next });
                    }}
                  />
                  <input
                    className="form-control"
                    placeholder="Subtitle (e.g. Min 2 people)"
                    value={tier.description}
                    onChange={(e) => {
                      const next = [...(editingPkg.ticketTiers || [])];
                      next[idx] = { ...tier, description: e.target.value };
                      setEditingPkg({ ...editingPkg, ticketTiers: next });
                    }}
                  />
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Price ₹"
                    value={tier.price}
                    onChange={(e) => {
                      const next = [...(editingPkg.ticketTiers || [])];
                      next[idx] = { ...tier, price: Number(e.target.value) };
                      setEditingPkg({ ...editingPkg, ticketTiers: next });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = (editingPkg.ticketTiers || []).filter((_, i) => i !== idx);
                      setEditingPkg({ ...editingPkg, ticketTiers: next });
                    }}
                    style={{ border: 'none', background: '#fee2e2', color: '#b91c1c', borderRadius: 6, padding: '8px 6px', fontSize: 11.5 }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="form-field">
              <label>Pick Cover Image from Goa Gallery (or Upload New)</label>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
                <input
                  className="form-control"
                  style={{ flex: 1 }}
                  value={editingPkg.image}
                  onChange={(e) => setEditingPkg({ ...editingPkg, image: e.target.value })}
                />
                <label className="outline-pill-link" style={{ cursor: 'pointer' }}>
                  <Upload size={14} /> Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImageUpload(f, (url) => setEditingPkg((p) => (p ? { ...p, image: url } : p)));
                    }}
                  />
                </label>
              </div>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }}>
                {media.map((imgUrl) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() =>
                      setEditingPkg({
                        ...editingPkg,
                        image: imgUrl,
                        gallery: Array.from(new Set([imgUrl, ...editingPkg.gallery])),
                      })
                    }
                    style={{
                      padding: 2,
                      borderRadius: 8,
                      border: editingPkg.image === imgUrl ? '3px solid #d99b26' : '1px solid #cbd5e1',
                      background: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    <img src={imgUrl} alt="" style={{ width: 80, height: 54, objectFit: 'cover', borderRadius: 6 }} />
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
              <div className="form-field">
                <label>Overview (one paragraph per line)</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={editingPkg.overview.join('\n')}
                  onChange={(e) => setEditingPkg({ ...editingPkg, overview: e.target.value.split('\n') })}
                />
              </div>
              <div className="form-field">
                <label>Highlights (one per line)</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={editingPkg.highlights.join('\n')}
                  onChange={(e) => setEditingPkg({ ...editingPkg, highlights: e.target.value.split('\n') })}
                />
              </div>
              <div className="form-field">
                <label>Inclusions (one per line)</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={editingPkg.inclusions.join('\n')}
                  onChange={(e) => setEditingPkg({ ...editingPkg, inclusions: e.target.value.split('\n') })}
                />
              </div>
              <div className="form-field">
                <label>Exclusions (one per line)</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={editingPkg.exclusions.join('\n')}
                  onChange={(e) => setEditingPkg({ ...editingPkg, exclusions: e.target.value.split('\n') })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 18, alignItems: 'center', margin: '10px 0 16px', flexWrap: 'wrap' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
                <input
                  type="checkbox"
                  checked={editingPkg.sellable}
                  onChange={(e) => setEditingPkg({ ...editingPkg, sellable: e.target.checked })}
                />
                Sellable Online via Razorpay
              </label>

              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>Audience:</span>
                {(['family', 'couples', 'solo', 'friends', 'adventure', 'offbeat'] as AudienceTag[]).map((tag) => {
                  const has = editingPkg.audienceTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setEditingPkg({
                          ...editingPkg,
                          audienceTags: has
                            ? editingPkg.audienceTags.filter((t) => t !== tag)
                            : [...editingPkg.audienceTags, tag],
                        })
                      }
                      className={`audience-pill ${has ? 'active' : ''}`}
                      style={{ padding: '4px 10px', fontSize: 11 }}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="btn-primary-dark">
              Save &amp; Publish Package
            </button>
          </form>
        )}

        <div className="admin-card">
          {list.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 28, color: '#64748b' }}>
              No {titleLabel} added yet. Click &ldquo;Add&rdquo; above to publish your first Goa package!
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th>Region</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Sellable</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={p.image} alt="" style={{ width: 52, height: 38, objectFit: 'cover', borderRadius: 6 }} />
                        <div>
                          <strong>{p.title}</strong>
                          <div style={{ fontSize: 12, color: '#64748b' }}>/tours/{p.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.region}</td>
                    <td>{p.duration}</td>
                    <td><strong>₹{p.price.toLocaleString('en-IN')}</strong></td>
                    <td>{p.sellable ? '✅ Yes' : 'Inquiry Only'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          onClick={() => setEditingPkg(p)}
                          style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: 6, padding: '5px 10px', fontSize: 12 }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePackage(p.id)}
                          style={{ border: 'none', background: '#fee2e2', color: '#b91c1c', borderRadius: 6, padding: '5px 10px', fontSize: 12 }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div style={{ padding: '6px 8px 14px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 8 }}>
          <BrandLogo variant="light" />
          <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 8 }}>
            Signed in as <strong style={{ color: '#fbbf24' }}>{currentUser?.name}</strong> ({currentUser?.role})
          </div>
        </div>

        {navButtons.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setTab(b.id)}
            className={`admin-nav-btn ${tab === b.id ? 'active' : ''}`}
          >
            {b.icon}
            <span style={{ flex: 1 }}>{b.label}</span>
            {typeof b.badge === 'number' && (
              <span
                style={{
                  background: tab === b.id ? '#0b0f14' : 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  fontSize: 11,
                  padding: '2px 7px',
                  borderRadius: 999,
                }}
              >
                {b.badge}
              </span>
            )}
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link to="/" className="admin-nav-btn" style={{ color: '#93c5fd' }}>
            <ExternalLink size={16} />
            <span>View Live Website</span>
          </Link>
          <button type="button" className="admin-nav-btn" onClick={handleLogout} style={{ color: '#fca5a5' }}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        {toast && (
          <div
            style={{
              position: 'fixed',
              top: 18,
              right: 24,
              zIndex: 300,
              background: '#0b0f14',
              color: '#ffffff',
              padding: '12px 20px',
              borderRadius: 10,
              boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontWeight: 700,
              fontSize: 13.5,
            }}
          >
            <CheckCircle2 size={17} color="#4ade80" />
            <span>{toast}</span>
          </div>
        )}

        {/* 1. Analytics Tab */}
        {tab === 'analytics' && (
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 18 }}>
              Traffic, Clicks, Inquiries &amp; Revenue
            </h2>

            <div className="admin-kpi-grid">
              <div className="admin-kpi">
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>UNIQUE VISITORS</div>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{analytics?.totalVisitors ?? 0}</div>
              </div>
              <div className="admin-kpi">
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>PAGE VIEWS</div>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{analytics?.totalPageViews ?? 0}</div>
              </div>
              <div className="admin-kpi">
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>CLICKS</div>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{analytics?.totalClicks ?? 0}</div>
              </div>
              <div className="admin-kpi">
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>ACCEPTED / CONFIRMED</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: '#15803d' }}>
                  {analytics?.acceptedCount ?? 0}
                </div>
              </div>
              <div className="admin-kpi">
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700 }}>COLLECTED REVENUE</div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#0d5c63' }}>
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
              <div className="admin-card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>Daily Performance</h3>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Date</th><th>Visitors</th><th>Views</th><th>Clicks</th><th>Accepted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(analytics?.daily || {}).length === 0 ? (
                      <tr><td colSpan={5} style={{ color: '#64748b' }}>No daily traffic recorded yet.</td></tr>
                    ) : (
                      Object.entries(analytics?.daily || {})
                        .reverse()
                        .slice(0, 14)
                        .map(([day, m]) => (
                          <tr key={day}>
                            <td>{day}</td>
                            <td>{m.visitors}</td>
                            <td>{m.pageViews}</td>
                            <td>{m.clicks}</td>
                            <td><strong>{m.accepted}</strong></td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="admin-card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>Top Pages &amp; Package Clicks</h3>
                <table className="admin-table">
                  <thead>
                    <tr><th>Page / Item</th><th>Count</th></tr>
                  </thead>
                  <tbody>
                    {Object.entries(analytics?.pageCounts || {})
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 8)
                      .map(([path, count]) => (
                        <tr key={path}>
                          <td>{path}</td>
                          <td><strong>{count}</strong></td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'complete_packages' && renderPackageEditor('complete_package')}
        {tab === 'activity_packages' && renderPackageEditor('activity_package')}

        {/* 4. Promo Codes */}
        {tab === 'promos' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Promo Codes</h2>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() =>
                  setEditingPromo({
                    id: '',
                    code: '',
                    discountType: 'percent',
                    discountValue: 10,
                    minOrderAmount: 0,
                    maxDiscount: 2000,
                    appliesTo: 'all',
                    active: true,
                    usageCount: 0,
                  })
                }
              >
                + Add Promo Code
              </button>
            </div>

            {editingPromo && (
              <form onSubmit={handleSavePromo} className="admin-card">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                  <div className="form-field">
                    <label>Code*</label>
                    <input
                      className="form-control"
                      placeholder="GOA10"
                      value={editingPromo.code}
                      onChange={(e) => setEditingPromo({ ...editingPromo, code: e.target.value.toUpperCase() })}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Discount Type</label>
                    <select
                      className="form-control"
                      value={editingPromo.discountType}
                      onChange={(e) => setEditingPromo({ ...editingPromo, discountType: e.target.value as 'percent' | 'flat' })}
                    >
                      <option value="percent">Percentage (%)</option>
                      <option value="flat">Flat Amount (₹)</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Value*</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingPromo.discountValue}
                      onChange={(e) => setEditingPromo({ ...editingPromo, discountValue: Number(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Min Order (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={editingPromo.minOrderAmount}
                      onChange={(e) => setEditingPromo({ ...editingPromo, minOrderAmount: Number(e.target.value) })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Applies To</label>
                    <select
                      className="form-control"
                      value={editingPromo.appliesTo}
                      onChange={(e) => setEditingPromo({ ...editingPromo, appliesTo: e.target.value as PromoCode['appliesTo'] })}
                    >
                      <option value="all">All Goa Packages</option>
                      <option value="complete_package">Goa Complete Packages Only</option>
                      <option value="activity_package">Goa Activity Packages Only</option>
                    </select>
                  </div>
                </div>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 14, fontWeight: 700, fontSize: 13.5 }}>
                  <input
                    type="checkbox"
                    checked={editingPromo.active}
                    onChange={(e) => setEditingPromo({ ...editingPromo, active: e.target.checked })}
                  />
                  Active
                </label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn-primary-dark">Save Promo Code</button>
                  <button type="button" onClick={() => setEditingPromo(null)} style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: 8, padding: '10px 16px' }}>Cancel</button>
                </div>
              </form>
            )}

            <div className="admin-card">
              <table className="admin-table">
                <thead>
                  <tr><th>Code</th><th>Discount</th><th>Applies To</th><th>Used</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {promoCodes.length === 0 ? (
                    <tr><td colSpan={6} style={{ color: '#64748b' }}>No promo codes yet.</td></tr>
                  ) : (
                    promoCodes.map((p) => (
                      <tr key={p.id}>
                        <td><strong>{p.code}</strong></td>
                        <td>{p.discountType === 'percent' ? `${p.discountValue}%` : `₹${p.discountValue}`}</td>
                        <td>{p.appliesTo}</td>
                        <td>{p.usageCount}</td>
                        <td>{p.active ? '✅ Active' : 'Paused'}</td>
                        <td>
                          <button type="button" onClick={() => setEditingPromo(p)} style={{ marginRight: 6 }}>Edit</button>
                          <button type="button" onClick={() => handleDeletePromo(p.id)} style={{ color: '#b91c1c' }}>Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. Inquiries */}
        {tab === 'inquiries' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Customer Inquiries Stack</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                {(['all', 'new', 'contacted', 'accepted', 'closed'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setInqFilter(st)}
                    className={`audience-pill ${inqFilter === st ? 'active' : ''}`}
                    style={{ padding: '6px 14px', fontSize: 11.5 }}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="admin-card">
              {filteredInquiries.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', color: '#64748b' }}>
                  No inquiries in this view yet.
                </div>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr><th>Customer</th><th>Package / Topic</th><th>Date &amp; Guests</th><th>Status</th><th>Assigned To</th></tr>
                  </thead>
                  <tbody>
                    {filteredInquiries.map((inq) => (
                      <tr key={inq.id}>
                        <td>
                          <strong>{inq.name}</strong>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{inq.phone} · {inq.email}</div>
                        </td>
                        <td>
                          <div>{inq.packageTitle}</div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{inq.message}</div>
                        </td>
                        <td>{inq.travelDate || '-'} ({inq.guests || '-'} guests)</td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '5px 8px', fontSize: 12.5 }}
                            value={inq.status}
                            onChange={async (e) => {
                              const data = await apiCall('update_inquiry', {
                                method: 'POST',
                                body: JSON.stringify({ id: inq.id, status: e.target.value }),
                              });
                              setInquiries(data.inquiries);
                              notify('Inquiry status updated!');
                            }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="accepted">Accepted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '5px 8px', fontSize: 12.5 }}
                            value={inq.assignedTo}
                            onChange={async (e) => {
                              const data = await apiCall('update_inquiry', {
                                method: 'POST',
                                body: JSON.stringify({ id: inq.id, assignedTo: e.target.value }),
                              });
                              setInquiries(data.inquiries);
                              notify('Inquiry assigned!');
                            }}
                          >
                            <option value="">Unassigned</option>
                            {users.map((u) => (
                              <option key={u.id} value={u.name}>{u.name}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* 6. Payments & Orders */}
        {tab === 'payments' && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18 }}>
              Payments &amp; Bookings Ledger
            </h2>
            <div className="admin-card">
              <table className="admin-table">
                <thead>
                  <tr><th>Ref</th><th>Customer</th><th>Package &amp; Date</th><th>Paid / Total</th><th>Razorpay Mode &amp; ID</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {payments.length === 0 ? (
                    <tr><td colSpan={6} style={{ color: '#64748b' }}>No payments received yet.</td></tr>
                  ) : (
                    payments.map((pay) => (
                      <tr key={pay.id}>
                        <td><strong>{pay.bookingRef}</strong></td>
                        <td>
                          <strong>{pay.customerName}</strong>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{pay.customerPhone} · {pay.customerEmail}</div>
                        </td>
                        <td>
                          <div>{pay.packageTitle}</div>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{pay.departureDate} · {pay.guestsSummary}</div>
                        </td>
                        <td>
                          <strong style={{ color: '#15803d' }}>₹{pay.paidAmount.toLocaleString('en-IN')}</strong> / ₹{pay.totalAmount.toLocaleString('en-IN')}
                        </td>
                        <td>
                          <span style={{ textTransform: 'uppercase', fontWeight: 700, fontSize: 11 }}>{pay.paymentMode}</span>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{pay.razorpayPaymentId}</div>
                        </td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: '5px 8px', fontSize: 12.5 }}
                            value={pay.status}
                            onChange={async (e) => {
                              const data = await apiCall('update_payment', {
                                method: 'POST',
                                body: JSON.stringify({ id: pay.id, status: e.target.value }),
                              });
                              setPayments(data.payments);
                              notify('Payment status updated!');
                            }}
                          >
                            <option value="paid">Paid</option>
                            <option value="partial">Partial</option>
                            <option value="accepted">Accepted</option>
                            <option value="refunded">Refunded</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. Homepage Customizer */}
        {tab === 'homepage' && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Homepage Text &amp; Pictures</h2>
            <div className="admin-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
                <div className="form-field">
                  <label>Hero Eyebrow</label>
                  <input
                    className="form-control"
                    value={siteSettings.homepage.eyebrow}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        homepage: { ...siteSettings.homepage, eyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Hero Main Headline</label>
                  <input
                    className="form-control"
                    value={siteSettings.homepage.heroTitle}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        homepage: { ...siteSettings.homepage, heroTitle: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Primary CTA Button</label>
                  <input
                    className="form-control"
                    value={siteSettings.homepage.ctaPrimaryText}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        homepage: { ...siteSettings.homepage, ctaPrimaryText: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Secondary CTA Button</label>
                  <input
                    className="form-control"
                    value={siteSettings.homepage.ctaSecondaryText}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        homepage: { ...siteSettings.homepage, ctaSecondaryText: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Hero Subtitle</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={siteSettings.homepage.heroSubtitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homepage: { ...siteSettings.homepage, heroSubtitle: e.target.value },
                    })
                  }
                />
              </div>

              <div className="form-field">
                <label>Hero Background Picture (click any Goa photo or upload)</label>
                <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8 }}>
                  {media.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() =>
                        setSiteSettings({
                          ...siteSettings,
                          homepage: { ...siteSettings.homepage, heroImage: url },
                        })
                      }
                      style={{
                        padding: 2,
                        borderRadius: 8,
                        border: siteSettings.homepage.heroImage === url ? '3px solid #d99b26' : '1px solid #cbd5e1',
                        flexShrink: 0,
                      }}
                    >
                      <img src={url} alt="" style={{ width: 92, height: 60, objectFit: 'cover', borderRadius: 6 }} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label>About Section Copy</label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={siteSettings.homepage.aboutBody}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homepage: { ...siteSettings.homepage, aboutBody: e.target.value },
                    })
                  }
                />
              </div>

              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => savePartialSettings({ homepage: siteSettings.homepage }, 'Homepage updated!')}
              >
                Save Homepage Changes
              </button>
            </div>
          </div>
        )}

        {/* 8. Unified Website Theme & Color Vibes (12 Complete Vibes + Live Mixer) */}
        {tab === 'colors' && (() => {
          const t = siteSettings.theme;
          const updateTheme = (patch: Partial<ThemeSettings>, keepPreset = false) => {
            const nextTheme: ThemeSettings = {
              ...t,
              ...patch,
              presetId: keepPreset ? (patch.presetId || t.presetId) : 'custom',
            };
            setSiteSettings({ ...siteSettings, theme: nextTheme });
            applyThemeToDom(nextTheme);
          };

          const previewIsDark = Boolean(t.isDark);
          const previewHeaderBg = t.headerBg || (t.headerTone === 'light' ? '#ffffff' : t.primary);
          const previewHeaderIsLight = t.headerTone === 'light';
          const previewCardRadius =
            t.radiusStyle === 'sharp'
              ? 6
              : t.radiusStyle === 'rounded'
              ? 18
              : t.radiusStyle === 'pill'
              ? 22
              : 14;
          const previewBtnRadius =
            t.radiusStyle === 'sharp'
              ? 4
              : t.radiusStyle === 'rounded'
              ? 12
              : t.radiusStyle === 'pill'
              ? 999
              : 8;

          return (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 16,
                  flexWrap: 'wrap',
                  marginBottom: 18,
                }}
              >
                <div>
                  <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>
                    Website Themes &amp; Color Vibes
                  </h2>
                  <p style={{ color: '#64748b', margin: 0 }}>
                    Pick any of the 12 curated Goa themes to transform the entire website vibe—colors, header tone, light/dark canvas, typography &amp; card style—or mix your own below.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary-dark"
                  onClick={() => savePartialSettings({ theme: siteSettings.theme }, 'Theme & color vibe published live!')}
                >
                  Save &amp; Publish Live
                </button>
              </div>

              {/* Live Storefront Vibe Preview */}
              <div className="admin-card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800 }}>
                    Live Storefront Vibe Preview:{' '}
                    <span style={{ color: '#0e7490' }}>
                      {t.vibeName || (THEME_PRESETS.find((p) => p.id === t.presetId)?.name ?? 'Custom Goa Mix')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, fontSize: 11.5, fontWeight: 700, color: '#64748b' }}>
                    <span>Font: {t.headingFont || 'Plus Jakarta Sans'}</span>
                    <span>·</span>
                    <span>Header: {(t.headerTone || 'dark').toUpperCase()}</span>
                    <span>·</span>
                    <span>Canvas: {previewIsDark ? 'DARK MODE' : 'LIGHT'}</span>
                    <span>·</span>
                    <span>Shape: {(t.radiusStyle || 'balanced').toUpperCase()}</span>
                  </div>
                </div>

                <div
                  style={{
                    background: t.background,
                    border: `1px solid ${t.border || '#e2e8f0'}`,
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      background: previewHeaderBg,
                      color: previewHeaderIsLight ? '#0f172a' : '#f8fafc',
                      padding: '10px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: previewHeaderIsLight ? '1px solid #e2e8f0' : '1px solid rgba(255,255,255,0.1)',
                      fontFamily: `'${t.bodyFont || 'Plus Jakarta Sans'}', sans-serif`,
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: 14 }}>
                      way<span style={{ color: t.accent }}>2</span>goa.in
                    </div>
                    <div style={{ display: 'flex', gap: 14, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>
                      <span>Complete Packages</span>
                      <span>Activity Packages</span>
                      <span
                        style={{
                          background: t.accent,
                          color: previewIsDark || t.accent === '#fbbf24' || t.accent === '#facc15' || t.accent === '#eab308' ? '#0b0f14' : '#ffffff',
                          padding: '3px 9px',
                          borderRadius: previewBtnRadius,
                        }}
                      >
                        Get Custom Quote
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: 16, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 14, alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.12em', color: t.accent, textTransform: 'uppercase' }}>
                        PURE GOA HOLIDAYS
                      </div>
                      <div
                        style={{
                          fontFamily: `'${t.headingFont || 'Plus Jakarta Sans'}', sans-serif`,
                          fontSize: 20,
                          fontWeight: 800,
                          color: previewIsDark ? '#f8fafc' : t.text,
                          margin: '4px 0 6px',
                        }}
                      >
                        Goa, Curated the Way Locals Live It.
                      </div>
                      <div style={{ fontSize: 12, color: t.muted || '#64748b', marginBottom: 10 }}>
                        Hotels, Grand Island scuba &amp; Dudhsagar tours bookable online.
                      </div>
                      <span
                        style={{
                          display: 'inline-block',
                          background: t.primary,
                          color: previewIsDark ? '#0b0f14' : '#ffffff',
                          padding: '7px 14px',
                          borderRadius: previewBtnRadius,
                          fontSize: 11,
                          fontWeight: 800,
                          textTransform: 'uppercase',
                        }}
                      >
                        Explore Packages →
                      </span>
                    </div>

                    <div
                      style={{
                        background: t.surface,
                        border: `1px solid ${t.border || '#e2e8f0'}`,
                        borderRadius: previewCardRadius,
                        padding: 12,
                        boxShadow: t.cardStyle === 'elevated' ? '0 10px 24px rgba(15,23,42,0.1)' : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 800, color: t.secondary, textTransform: 'uppercase' }}>
                          North Goa · 3N/4D
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 800, color: t.accent }}>★ 4.9</span>
                      </div>
                      <div
                        style={{
                          fontFamily: `'${t.headingFont || 'Plus Jakarta Sans'}', sans-serif`,
                          fontWeight: 800,
                          fontSize: 14,
                          color: previewIsDark ? '#f8fafc' : t.text,
                          marginBottom: 8,
                        }}
                      >
                        Goa Honeymoon &amp; Sunset Retreat
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: 15, color: previewIsDark ? '#f8fafc' : t.text }}>₹10,499</strong>
                        <span
                          style={{
                            background: t.primary,
                            color: previewIsDark ? '#0b0f14' : '#ffffff',
                            padding: '5px 10px',
                            borderRadius: previewBtnRadius,
                            fontSize: 10.5,
                            fontWeight: 800,
                          }}
                        >
                          Book Now
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 12 Full Goa Theme & Vibe Presets */}
              <div className="admin-card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>
                  12 Complete Website Themes &amp; Color Vibes
                </h3>
                <div className="theme-preset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                  {THEME_PRESETS.map((preset) => {
                    const isActive = t.presetId === preset.id;
                    const pTheme = preset.theme;
                    const miniHeaderBg = pTheme.headerBg || pTheme.primary;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className={`theme-preset-card ${isActive ? 'active' : ''}`}
                        style={{
                          padding: 0,
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                        onClick={() => {
                          const nextTheme: ThemeSettings = {
                            presetId: preset.id,
                            ...preset.theme,
                          };
                          void savePartialSettings({ theme: nextTheme }, `${preset.name} applied live!`);
                        }}
                      >
                        {/* Mini theme header strip */}
                        <div
                          style={{
                            background: miniHeaderBg,
                            color: pTheme.headerTone === 'light' ? '#0f172a' : '#ffffff',
                            padding: '8px 12px',
                            borderBottom: '1px solid rgba(0,0,0,0.08)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            width: '100%',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: `'${pTheme.headingFont || 'Plus Jakarta Sans'}', sans-serif`,
                              fontWeight: 800,
                              fontSize: 12,
                            }}
                          >
                            {preset.name}
                          </span>
                          <span
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: 999,
                              background: pTheme.accent,
                              flexShrink: 0,
                            }}
                          />
                        </div>

                        <div style={{ padding: '11px 12px 12px', background: pTheme.background, width: '100%', flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                            <span
                              style={{
                                fontSize: 10.5,
                                fontWeight: 700,
                                color: pTheme.isDark ? '#f8fafc' : '#334155',
                                background: pTheme.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.07)',
                                padding: '2px 7px',
                                borderRadius: 999,
                              }}
                            >
                              {preset.vibeBadge}
                            </span>
                            {isActive && (
                              <span style={{ fontSize: 10.5, fontWeight: 800, color: pTheme.accent }}>
                                ✓ Selected
                              </span>
                            )}
                          </div>
                          <p
                            style={{
                              fontSize: 11.5,
                              lineHeight: 1.4,
                              color: pTheme.muted || '#64748b',
                              margin: '0 0 10px',
                              textAlign: 'left',
                            }}
                          >
                            {preset.description}
                          </p>
                          <div style={{ display: 'flex', gap: 6 }}>
                            {[miniHeaderBg, pTheme.primary, pTheme.accent, pTheme.secondary, pTheme.surface].map(
                              (hex, i) => (
                                <span
                                  key={i}
                                  style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: 6,
                                    background: hex,
                                    border: '1px solid rgba(148,163,184,0.55)',
                                  }}
                                />
                              )
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mix Theme Feel + Custom Colors */}
              <div className="admin-card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                  Mix &amp; Customize Theme Style + Colors
                </h3>
                <p style={{ color: '#64748b', fontSize: 13, marginBottom: 16 }}>
                  Blend any header mode, dark/light canvas, font pairing, button shape, or custom brand colors.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14, marginBottom: 20 }}>
                  <div className="form-field">
                    <label>Header Vibe</label>
                    <select
                      className="form-control"
                      value={t.headerTone || 'light'}
                      onChange={(e) => {
                        const tone = e.target.value as ThemeHeaderTone;
                        updateTheme({
                          headerTone: tone,
                          headerBg: tone === 'light' ? '#ffffff' : tone === 'dark' ? '#0b0f14' : t.primary,
                        });
                      }}
                    >
                      <option value="light">Clean White / Light Header</option>
                      <option value="primary">Match Theme Primary Color</option>
                      <option value="dark">Deep Midnight Dark Header</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Page Mode (Light / Dark)</label>
                    <select
                      className="form-control"
                      value={t.isDark ? 'dark' : 'light'}
                      onChange={(e) => {
                        const nextDark = e.target.value === 'dark';
                        updateTheme({
                          isDark: nextDark,
                          background: nextDark ? '#090d14' : '#f4f9fc',
                          sectionAlt: nextDark ? '#0f1622' : '#ffffff',
                          surface: nextDark ? '#151e2c' : '#ffffff',
                          text: nextDark ? '#f1f5f9' : '#0f293a',
                          muted: nextDark ? '#94a3b8' : '#527082',
                          border: nextDark ? '#253247' : '#dbeaf1',
                        });
                      }}
                    >
                      <option value="light">Sunny Coastal Light Mode</option>
                      <option value="dark">Luxury Midnight Dark Mode</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Heading Font Personality</label>
                    <select
                      className="form-control"
                      value={t.headingFont || 'Inter'}
                      onChange={(e) =>
                        updateTheme({ headingFont: e.target.value as ThemeHeadingFont })
                      }
                    >
                      <option value="Inter">Inter (Peakline Swiss Neo-Grotesque)</option>
                      <option value="DM Sans">DM Sans (Clean Contemporary)</option>
                      <option value="Outfit">Outfit (Breezy Coastal Modern)</option>
                      <option value="Plus Jakarta Sans">Plus Jakarta Sans (Clean Editorial)</option>
                      <option value="Playfair Display">Playfair Display (Luxury Magazine Serif)</option>
                      <option value="Cormorant Garamond">Cormorant Garamond (Heritage Villa Serif)</option>
                      <option value="Space Grotesk">Space Grotesk (Bold Fiesta Vibe)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Body Font</label>
                    <select
                      className="form-control"
                      value={t.bodyFont || 'DM Sans'}
                      onChange={(e) =>
                        updateTheme({ bodyFont: e.target.value as ThemeBodyFont })
                      }
                    >
                      <option value="DM Sans">DM Sans (Peakline UI)</option>
                      <option value="Inter">Inter</option>
                      <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                      <option value="Outfit">Outfit</option>
                      <option value="Space Grotesk">Space Grotesk</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Corners &amp; Button Shape</label>
                    <select
                      className="form-control"
                      value={t.radiusStyle || 'rounded'}
                      onChange={(e) =>
                        updateTheme({ radiusStyle: e.target.value as ThemeRadiusStyle })
                      }
                    >
                      <option value="sharp">Sharp Architectural (4px–6px)</option>
                      <option value="balanced">Balanced Modern (8px–14px)</option>
                      <option value="rounded">Soft Resort Curves (12px–18px)</option>
                      <option value="pill">Pill &amp; Playful Coastal (Full Pill)</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label>Card Elevation Vibe</label>
                    <select
                      className="form-control"
                      value={t.cardStyle || 'elevated'}
                      onChange={(e) =>
                        updateTheme({ cardStyle: e.target.value as ThemeCardStyle })
                      }
                    >
                      <option value="elevated">Soft Floating Shadows</option>
                      <option value="clean">Clean Light Lift</option>
                      <option value="bordered">Crisp Framed Borders</option>
                      <option value="glass">Velvet / Deep Contrast</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                  {(
                    [
                      ['primary', 'Primary Buttons & Accents'],
                      ['accent', 'Highlights / Coral / Gold'],
                      ['secondary', 'Secondary / Hover Links'],
                      ['headerBg', 'Header Background'],
                      ['footerBg', 'Footer Background'],
                      ['background', 'Page Canvas Background'],
                      ['surface', 'Card Surface Color'],
                      ['text', 'Body Text Color'],
                    ] as const
                  ).map(([key, label]) => {
                    const currentVal = (t[key] as string | undefined) || '#ffffff';
                    return (
                      <div key={key} className="form-field">
                        <label>{label}</label>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <input
                            type="color"
                            value={/^#[0-9a-fA-F]{6}$/.test(currentVal) ? currentVal : '#0e7490'}
                            onChange={(e) => updateTheme({ [key]: e.target.value })}
                            style={{ width: 46, height: 38, border: '1px solid #cbd5e1', borderRadius: 8, padding: 2 }}
                          />
                          <input
                            className="form-control"
                            value={currentVal}
                            onChange={(e) => updateTheme({ [key]: e.target.value })}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="btn-primary-dark"
                  style={{ marginTop: 8 }}
                  onClick={() => savePartialSettings({ theme: siteSettings.theme }, 'Theme & color vibe published live!')}
                >
                  Save &amp; Publish Theme &amp; Colors
                </button>
              </div>
            </div>
          );
        })()}

        {/* 9. Contact & Offices */}
        {tab === 'contact' && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Contact Numbers &amp; Addresses</h2>
            <div className="admin-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
                <div className="form-field">
                  <label>Brand Name</label>
                  <input className="form-control" value={siteSettings.contact.brandName} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, brandName: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>Parent Company</label>
                  <input className="form-control" value={siteSettings.contact.parentCompany} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, parentCompany: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>GSTIN</label>
                  <input className="form-control" value={siteSettings.contact.gstin} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, gstin: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>Primary Goa Desk Phone</label>
                  <input className="form-control" value={siteSettings.contact.phone} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, phone: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>Bookings / Billing Phone</label>
                  <input className="form-control" value={siteSettings.contact.secondaryPhone} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, secondaryPhone: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>24×7 On-Trip Support Phone</label>
                  <input className="form-control" value={siteSettings.contact.supportPhone} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, supportPhone: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>Contact Email</label>
                  <input className="form-control" value={siteSettings.contact.email} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, email: e.target.value } })} />
                </div>
                <div className="form-field">
                  <label>WhatsApp Number (digits only)</label>
                  <input className="form-control" value={siteSettings.contact.whatsappNumber} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, whatsappNumber: e.target.value } })} />
                </div>
              </div>

              <div className="form-field">
                <label>Head Office Address</label>
                <input className="form-control" value={siteSettings.contact.headOfficeAddress} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, headOfficeAddress: e.target.value } })} />
              </div>
              <div className="form-field">
                <label>Branch Office Address</label>
                <input className="form-control" value={siteSettings.contact.branchOfficeAddress} onChange={(e) => setSiteSettings({ ...siteSettings, contact: { ...siteSettings.contact, branchOfficeAddress: e.target.value } })} />
              </div>

              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => savePartialSettings({ contact: siteSettings.contact }, 'Contact details updated!')}
              >
                Save Contact Info
              </button>
            </div>
          </div>
        )}

        {/* 10. Admins & Employees */}
        {tab === 'team' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Admins &amp; Employees</h2>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() =>
                  setEditingUser({
                    id: '',
                    name: '',
                    email: '',
                    phone: '',
                    role: 'employee',
                    department: 'Sales',
                    permissions: ['packages', 'inquiries', 'payments'],
                    active: true,
                    password: '',
                  })
                }
              >
                + Add Admin / Employee
              </button>
            </div>

            {editingUser && (
              <form onSubmit={handleSaveUser} className="admin-card">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
                  <div className="form-field">
                    <label>Full Name*</label>
                    <input className="form-control" value={editingUser.name} onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })} required />
                  </div>
                  <div className="form-field">
                    <label>Email*</label>
                    <input type="email" className="form-control" value={editingUser.email} onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })} required />
                  </div>
                  <div className="form-field">
                    <label>Phone</label>
                    <input className="form-control" value={editingUser.phone} onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })} />
                  </div>
                  <div className="form-field">
                    <label>Role</label>
                    <select className="form-control" value={editingUser.role} onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as UserRole })}>
                      <option value="super_admin">Super Admin</option>
                      <option value="admin">Admin</option>
                      <option value="employee">Employee</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Department</label>
                    <select className="form-control" value={editingUser.department} onChange={(e) => setEditingUser({ ...editingUser, department: e.target.value })}>
                      <option value="Management">Management</option>
                      <option value="Sales">Sales</option>
                      <option value="Operations">Operations</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>{editingUser.id ? 'Reset Password (optional)' : 'Password*'}</label>
                    <input
                      type="password"
                      className="form-control"
                      value={editingUser.password || ''}
                      onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                      required={!editingUser.id}
                    />
                  </div>
                </div>

                <div style={{ margin: '10px 0 14px' }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>Permissions</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {ALL_PERMISSIONS.map((perm) => {
                      const has = editingUser.permissions.includes(perm);
                      return (
                        <button
                          key={perm}
                          type="button"
                          onClick={() =>
                            setEditingUser({
                              ...editingUser,
                              permissions: has
                                ? editingUser.permissions.filter((x) => x !== perm)
                                : [...editingUser.permissions, perm],
                            })
                          }
                          className={`audience-pill ${has ? 'active' : ''}`}
                          style={{ padding: '5px 12px', fontSize: 11.5 }}
                        >
                          {perm}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 14, fontWeight: 700, fontSize: 13.5 }}>
                  <input type="checkbox" checked={editingUser.active} onChange={(e) => setEditingUser({ ...editingUser, active: e.target.checked })} />
                  Account Active
                </label>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn-primary-dark">Save Member</button>
                  <button type="button" onClick={() => setEditingUser(null)} style={{ border: '1px solid #cbd5e1', background: '#fff', borderRadius: 8, padding: '10px 16px' }}>Cancel</button>
                </div>
              </form>
            )}

            <div className="admin-card">
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Role &amp; Dept</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td><Shield size={13} style={{ display: 'inline', marginRight: 4 }} />{u.role} · {u.department}</td>
                      <td>{u.active ? '✅ Active' : 'Disabled'}</td>
                      <td>
                        <button type="button" onClick={() => setEditingUser({ ...u, password: '' })} style={{ marginRight: 8 }}>Edit</button>
                        {u.id !== currentUser?.id && (
                          <button type="button" onClick={() => handleDeleteUser(u.id)} style={{ color: '#b91c1c' }}>Delete</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 11. Settings: Razorpay (Test & Live), Email Alerts & WhatsApp API */}
        {tab === 'settings' && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18 }}>
              Payment, Email Alert &amp; WhatsApp API Settings
            </h2>

            {/* Razorpay Card */}
            <div className="admin-card">
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>
                Razorpay Payment Gateway (Test &amp; Live Keys)
              </h3>
              <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={() =>
                    setSiteSettings({
                      ...siteSettings,
                      payment: { ...siteSettings.payment, razorpayMode: 'test' },
                    })
                  }
                  className={`audience-pill ${siteSettings.payment.razorpayMode === 'test' ? 'active' : ''}`}
                  style={{ padding: '7px 16px', fontSize: 12 }}
                >
                  Test Mode (rzp_test_...)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSiteSettings({
                      ...siteSettings,
                      payment: { ...siteSettings.payment, razorpayMode: 'live' },
                    })
                  }
                  className={`audience-pill ${siteSettings.payment.razorpayMode === 'live' ? 'active' : ''}`}
                  style={{ padding: '7px 16px', fontSize: 12 }}
                >
                  Live Mode (rzp_live_...)
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
                <div className="form-field">
                  <label>Razorpay Test Key ID</label>
                  <input
                    className="form-control"
                    placeholder="rzp_test_xxxxxxxxxxxxx"
                    value={siteSettings.payment.razorpayTestKeyId}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, razorpayTestKeyId: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Razorpay Test Key Secret</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Test Key Secret"
                    value={siteSettings.payment.razorpayTestKeySecret}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, razorpayTestKeySecret: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Razorpay Live Key ID</label>
                  <input
                    className="form-control"
                    placeholder="rzp_live_xxxxxxxxxxxxx"
                    value={siteSettings.payment.razorpayLiveKeyId}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, razorpayLiveKeyId: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Razorpay Live Key Secret</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Live Key Secret"
                    value={siteSettings.payment.razorpayLiveKeySecret}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, razorpayLiveKeySecret: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', margin: '8px 0 16px' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5 }}>
                  <input
                    type="checkbox"
                    checked={siteSettings.payment.allowPartialDeposit}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, allowPartialDeposit: e.target.checked },
                      })
                    }
                  />
                  Allow Partial Advance Deposit ({siteSettings.payment.defaultDepositPercent}%)
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5 }}>
                  <input
                    type="checkbox"
                    checked={siteSettings.payment.allPackagesSellable}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        payment: { ...siteSettings.payment, allPackagesSellable: e.target.checked },
                      })
                    }
                  />
                  All Goa Packages Sellable Online
                </label>
              </div>

              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => savePartialSettings({ payment: siteSettings.payment }, 'Razorpay settings saved!')}
              >
                Save Payment Settings
              </button>
            </div>

            {/* Email Alerts Card */}
            <div className="admin-card">
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Email Alert Settings</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
                <div className="form-field">
                  <label>Notification Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={siteSettings.emailAlerts.notifyEmail}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        emailAlerts: { ...siteSettings.emailAlerts, notifyEmail: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>CC Email (optional)</label>
                  <input
                    type="email"
                    className="form-control"
                    value={siteSettings.emailAlerts.ccEmail}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        emailAlerts: { ...siteSettings.emailAlerts, ccEmail: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Sender Name</label>
                  <input
                    className="form-control"
                    value={siteSettings.emailAlerts.fromName}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        emailAlerts: { ...siteSettings.emailAlerts, fromName: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginBottom: 14 }}>
                <label style={{ fontSize: 13.5, fontWeight: 700 }}>
                  <input
                    type="checkbox"
                    checked={siteSettings.emailAlerts.notifyOnInquiry}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        emailAlerts: { ...siteSettings.emailAlerts, notifyOnInquiry: e.target.checked },
                      })
                    }
                  />{' '}
                  Alert on New Inquiry
                </label>
                <label style={{ fontSize: 13.5, fontWeight: 700 }}>
                  <input
                    type="checkbox"
                    checked={siteSettings.emailAlerts.notifyOnPayment}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        emailAlerts: { ...siteSettings.emailAlerts, notifyOnPayment: e.target.checked },
                      })
                    }
                  />{' '}
                  Alert on Razorpay Payment
                </label>
              </div>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => savePartialSettings({ emailAlerts: siteSettings.emailAlerts }, 'Email alert settings saved!')}
              >
                Save Email Settings
              </button>
            </div>

            {/* WhatsApp API Card */}
            <div className="admin-card">
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>
                WhatsApp API Alert Settings (Future-Ready)
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
                <div className="form-field">
                  <label>WhatsApp API Provider</label>
                  <select
                    className="form-control"
                    value={siteSettings.whatsappAlerts.provider}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        whatsappAlerts: {
                          ...siteSettings.whatsappAlerts,
                          provider: e.target.value as FullSiteSettings['whatsappAlerts']['provider'],
                        },
                      })
                    }
                  >
                    <option value="meta_cloud">Meta WhatsApp Cloud API</option>
                    <option value="interakt">Interakt</option>
                    <option value="wati">WATI</option>
                    <option value="twilio">Twilio WhatsApp</option>
                    <option value="custom_webhook">Custom Webhook</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>API Endpoint / Webhook URL</label>
                  <input
                    className="form-control"
                    value={siteSettings.whatsappAlerts.apiUrl}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        whatsappAlerts: { ...siteSettings.whatsappAlerts, apiUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Phone Number ID</label>
                  <input
                    className="form-control"
                    value={siteSettings.whatsappAlerts.phoneNumberId}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        whatsappAlerts: { ...siteSettings.whatsappAlerts, phoneNumberId: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>API Bearer Token</label>
                  <input
                    type="password"
                    className="form-control"
                    value={siteSettings.whatsappAlerts.accessToken}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        whatsappAlerts: { ...siteSettings.whatsappAlerts, accessToken: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Admin WhatsApp Alert Number</label>
                  <input
                    className="form-control"
                    value={siteSettings.whatsappAlerts.adminAlertNumber}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        whatsappAlerts: { ...siteSettings.whatsappAlerts, adminAlertNumber: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Inquiry Auto-Reply Template</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={siteSettings.whatsappAlerts.inquiryTemplate}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      whatsappAlerts: { ...siteSettings.whatsappAlerts, inquiryTemplate: e.target.value },
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label>Payment Confirmation Template</label>
                <textarea
                  rows={2}
                  className="form-control"
                  value={siteSettings.whatsappAlerts.paymentTemplate}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      whatsappAlerts: { ...siteSettings.whatsappAlerts, paymentTemplate: e.target.value },
                    })
                  }
                />
              </div>
              <label style={{ display: 'block', marginBottom: 14, fontWeight: 700, fontSize: 13.5 }}>
                <input
                  type="checkbox"
                  checked={siteSettings.whatsappAlerts.enabled}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      whatsappAlerts: { ...siteSettings.whatsappAlerts, enabled: e.target.checked },
                    })
                  }
                />{' '}
                Enable WhatsApp API Dispatch
              </label>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => savePartialSettings({ whatsappAlerts: siteSettings.whatsappAlerts }, 'WhatsApp API settings saved!')}
              >
                Save WhatsApp Settings
              </button>
            </div>
          </div>
        )}

        {/* 12. Goa Media Gallery */}
        {tab === 'media' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Goa Image Library ({media.length} Photos)</h2>
              <label className="btn-primary-dark" style={{ cursor: 'pointer' }}>
                <Upload size={15} style={{ display: 'inline', marginRight: 6 }} />
                Upload New Goa Photo
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageUpload(f);
                  }}
                />
              </label>
            </div>
            <div className="admin-card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 }}>
                {media.map((url) => (
                  <div key={url} style={{ border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
                    <img src={url} alt="" style={{ width: '100%', height: 120, objectFit: 'cover' }} />
                    <div style={{ padding: 8, fontSize: 11.5, color: '#475569', wordBreak: 'break-all' }}>{url}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 13. Backup & Restore */}
        {tab === 'backups' && (
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18 }}>Backup &amp; Restore</h2>
            <div className="admin-card">
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>Create Full Website Backup</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  className="form-control"
                  style={{ maxWidth: 320 }}
                  placeholder="Backup label (e.g. Before Summer Edit)"
                  value={backupLabel}
                  onChange={(e) => setBackupLabel(e.target.value)}
                />
                <button type="button" className="btn-primary-dark" onClick={handleCreateBackup}>
                  Create Server Snapshot
                </button>
                <label className="outline-pill-link" style={{ cursor: 'pointer' }}>
                  <Upload size={14} /> Restore from JSON File
                  <input
                    type="file"
                    accept="application/json,.json"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUploadBackupFile(f);
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="admin-card">
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 12 }}>Server Snapshots</h3>
              <table className="admin-table">
                <thead>
                  <tr><th>Snapshot</th><th>Created By</th><th>Packages</th><th>Size</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {backups.length === 0 ? (
                    <tr><td colSpan={5} style={{ color: '#64748b' }}>No snapshots created yet.</td></tr>
                  ) : (
                    backups.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <strong>{b.label}</strong>
                          <div style={{ fontSize: 12, color: '#64748b' }}>{b.createdAt}</div>
                        </td>
                        <td>{b.createdBy}</td>
                        <td>{b.packageCount}</td>
                        <td>{(b.sizeBytes / 1024).toFixed(1)} KB</td>
                        <td>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              onClick={() => handleDownloadBackup(b.id)}
                              className="outline-pill-link"
                              style={{ padding: '4px 10px', fontSize: 11.5 }}
                            >
                              <Download size={13} /> Download
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRestoreBackup(b.id)}
                              className="btn-primary-amber"
                              style={{ padding: '5px 12px', fontSize: 11.5 }}
                            >
                              Restore
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
