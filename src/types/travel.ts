export type PackageType = 'complete_package' | 'activity_package';
export type GoaRegion = 'North Goa' | 'South Goa' | 'Islands & Sea' | 'Offbeat Goa';
export type AudienceTag = 'family' | 'couples' | 'solo' | 'friends' | 'adventure' | 'offbeat';

export interface TicketTier {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface TourItineraryStep {
  time: string;
  title: string;
  description: string;
}

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface PackageItem {
  id: string;
  slug: string;
  type: PackageType;
  title: string;
  hook: string;
  region: GoaRegion;
  location: string;
  duration: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  audienceTags: AudienceTag[];
  categoryChips: string[];
  price: number;
  originalPrice?: number;
  priceSuffix?: string;
  depositPercent: number;
  sellable: boolean;
  featured: boolean;
  image: string;
  gallery: string[];
  overview: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: TourItineraryStep[];
  faqs: TourFAQ[];
  ticketTiers?: TicketTier[];
  createdAt?: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  appliesTo: 'all' | PackageType;
  active: boolean;
  usageCount: number;
  expiresAt?: string;
}

export interface RegionHighlight {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  filterRegion: GoaRegion;
}

export interface TrustStat {
  value: string;
  label: string;
}

export interface HomepageSettings {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  packagesSectionEyebrow: string;
  packagesSectionTitle: string;
  packagesSectionSubtitle: string;
  activitiesSectionEyebrow: string;
  activitiesSectionTitle: string;
  activitiesSectionSubtitle: string;
  regionsTitle: string;
  regionsSubtitle: string;
  regions: RegionHighlight[];
  trustStats: TrustStat[];
  aboutHeadline: string;
  aboutBody: string;
  footerTagline: string;
}

export type ThemeHeaderTone = 'dark' | 'light' | 'primary';
export type ThemeHeadingFont =
  | 'Inter'
  | 'DM Sans'
  | 'Plus Jakarta Sans'
  | 'Outfit'
  | 'Playfair Display'
  | 'Cormorant Garamond'
  | 'Space Grotesk';
export type ThemeBodyFont = 'Inter' | 'DM Sans' | 'Plus Jakarta Sans' | 'Outfit' | 'Space Grotesk';
export type ThemeRadiusStyle = 'sharp' | 'balanced' | 'rounded' | 'pill';
export type ThemeCardStyle = 'clean' | 'elevated' | 'bordered' | 'glass';

export interface ThemeSettings {
  presetId: string;
  vibeName?: string;
  vibeTagline?: string;
  primary: string;
  accent: string;
  secondary: string;
  background: string;
  sectionAlt?: string;
  surface: string;
  text: string;
  muted?: string;
  border?: string;
  headerBg?: string;
  footerBg?: string;
  heroTint?: string;
  headerTone?: ThemeHeaderTone;
  isDark?: boolean;
  headingFont?: ThemeHeadingFont;
  bodyFont?: ThemeBodyFont;
  radiusStyle?: ThemeRadiusStyle;
  cardStyle?: ThemeCardStyle;
}

export interface ThemePreset {
  id: string;
  name: string;
  vibeBadge: string;
  description: string;
  theme: Omit<ThemeSettings, 'presetId'>;
}

export interface ContactSettings {
  brandName: string;
  parentCompany: string;
  parentUrl: string;
  proprietor: string;
  gstin: string;
  phone: string;
  secondaryPhone: string;
  supportPhone: string;
  whatsappNumber: string;
  mainWhatsappNumber: string;
  email: string;
  hours: string;
  headOfficeTitle: string;
  headOfficeAddress: string;
  headOfficeMapsUrl: string;
  branchOfficeTitle: string;
  branchOfficeAddress: string;
  branchOfficeMapsUrl: string;
  goaDeskNote: string;
}

export interface PaymentPublicSettings {
  razorpayMode: 'test' | 'live';
  razorpayKeyId: string;
  currency: string;
  allowPartialDeposit: boolean;
  defaultDepositPercent: number;
  allPackagesSellable: boolean;
}

export interface PaymentSettings {
  razorpayMode: 'test' | 'live';
  razorpayTestKeyId: string;
  razorpayTestKeySecret: string;
  razorpayLiveKeyId: string;
  razorpayLiveKeySecret: string;
  currency: string;
  allowPartialDeposit: boolean;
  defaultDepositPercent: number;
  allPackagesSellable: boolean;
}

export interface EmailAlertSettings {
  enabled: boolean;
  notifyEmail: string;
  ccEmail: string;
  fromName: string;
  subjectPrefix: string;
  notifyOnInquiry: boolean;
  notifyOnBooking: boolean;
  notifyOnPayment: boolean;
}

export interface WhatsAppAlertSettings {
  enabled: boolean;
  provider: 'meta_cloud' | 'twilio' | 'interakt' | 'wati' | 'custom_webhook';
  apiUrl: string;
  phoneNumberId: string;
  accessToken: string;
  adminAlertNumber: string;
  autoSendToCustomer: boolean;
  inquiryTemplate: string;
  bookingTemplate: string;
  paymentTemplate: string;
}

export interface PublicSiteSettings {
  homepage: HomepageSettings;
  theme: ThemeSettings;
  contact: ContactSettings;
  paymentPublic: PaymentPublicSettings;
}

export interface FullSiteSettings {
  homepage: HomepageSettings;
  theme: ThemeSettings;
  contact: ContactSettings;
  payment: PaymentSettings;
  emailAlerts: EmailAlertSettings;
  whatsappAlerts: WhatsAppAlertSettings;
}

export type UserRole = 'super_admin' | 'admin' | 'employee';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  permissions: string[];
  active: boolean;
  password?: string;
  createdAt?: string;
}

export type InquiryStatus = 'new' | 'contacted' | 'accepted' | 'closed';

export interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  travelDate?: string;
  guests?: string;
  packageTitle: string;
  source: string;
  message: string;
  status: InquiryStatus;
  assignedTo: string;
  notes: string;
  createdAt: string;
}

export type PaymentStatus = 'paid' | 'partial' | 'pending' | 'accepted' | 'refunded';

export interface PaymentRecord {
  id: string;
  bookingRef: string;
  packageId: string;
  packageTitle: string;
  packageType: string;
  departureDate: string;
  guestsSummary: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  specialRequests?: string;
  promoCode?: string;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  paymentMode: 'test' | 'live';
  razorpayKeyUsed: string;
  razorpayPaymentId: string;
  razorpayOrderId?: string;
  status: PaymentStatus;
  createdAt: string;
}

export interface DailyMetric {
  visitors: number;
  pageViews: number;
  clicks: number;
  accepted: number;
}

export interface AnalyticsSummary {
  totalVisitors: number;
  totalPageViews: number;
  totalClicks: number;
  acceptedCount: number;
  daily: Record<string, DailyMetric>;
  pageCounts: Record<string, number>;
  packageClicks: Record<string, number>;
  recentEvents: {
    time: string;
    type: string;
    path: string;
    label: string;
  }[];
}

export interface BackupMeta {
  id: string;
  label: string;
  createdAt: string;
  createdBy: string;
  packageCount: number;
  sizeBytes: number;
}

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  content: string[];
}
