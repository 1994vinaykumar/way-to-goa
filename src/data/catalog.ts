import {
  BlogPost,
  FullSiteSettings,
  NavItem,
  PackageItem,
  ThemePreset,
} from '../types/travel';

const BASE = import.meta.env.BASE_URL;

export const GOA_GALLERY_IMAGES: string[] = [
  `${BASE}images/goa-gallery/beach-huts.webp`,
  `${BASE}images/goa-gallery/beach-sunset.webp`,
  `${BASE}images/goa-gallery/bom-jesus.webp`,
  `${BASE}images/goa-gallery/chapora-fort.webp`,
  `${BASE}images/goa-gallery/dudhsagar-falls.webp`,
  `${BASE}images/goa-gallery/dudhsagar-falls-2.webp`,
  `${BASE}images/goa-gallery/fort-aguada.webp`,
  `${BASE}images/goa-gallery/fort-aguada-aerial.webp`,
  `${BASE}images/goa-gallery/friends-trip.webp`,
  `${BASE}images/goa-gallery/goa-beach.webp`,
  `${BASE}images/goa-gallery/hotel-pool.webp`,
  `${BASE}images/goa-gallery/palm-beach.webp`,
  `${BASE}images/goa-gallery/pool-deck.webp`,
  `${BASE}images/goa-gallery/river-boats.webp`,
  `${BASE}images/goa-gallery/scuba.webp`,
  `${BASE}images/hero-offbeat.jpg`,
  `${BASE}images/hero-scuba.jpg`,
  `${BASE}images/sightseeing-oldgoa.jpg`,
  `${BASE}images/dudhsagar-falls.jpg`,
  `${BASE}images/north-goa-beach.jpg`,
  `${BASE}images/watersports-cruise.jpg`,
  `${BASE}images/hotel-resort.jpg`,
  `${BASE}images/yacht-sunset.jpg`,
  `${BASE}images/goa-cab-coastal.jpg`,
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'goan-sunset-obsidian',
    name: '1. Goan Sunset Obsidian',
    theme: {
      primary: '#0b0f14',
      accent: '#d99b26',
      secondary: '#0d5c63',
      background: '#faf9f6',
      surface: '#ffffff',
      text: '#1c2430',
    },
  },
  {
    id: 'arabian-sea-azure',
    name: '2. Arabian Sea Azure',
    theme: {
      primary: '#0a2540',
      accent: '#ff6b35',
      secondary: '#0077b6',
      background: '#f4f9fc',
      surface: '#ffffff',
      text: '#102a43',
    },
  },
  {
    id: 'fontainhas-terracotta',
    name: '3. Fontainhas Terracotta',
    theme: {
      primary: '#2c1810',
      accent: '#e07a5f',
      secondary: '#3d405b',
      background: '#fdf8f3',
      surface: '#ffffff',
      text: '#2b211c',
    },
  },
  {
    id: 'tropical-palm-emerald',
    name: '4. Tropical Palm Emerald',
    theme: {
      primary: '#0f2d22',
      accent: '#eab308',
      secondary: '#15803d',
      background: '#f5faf7',
      surface: '#ffffff',
      text: '#14291f',
    },
  },
  {
    id: 'royal-konkan-indigo',
    name: '5. Royal Konkan Indigo',
    theme: {
      primary: '#1e1b4b',
      accent: '#f59e0b',
      secondary: '#4338ca',
      background: '#f8f8fc',
      surface: '#ffffff',
      text: '#1e293b',
    },
  },
  {
    id: 'baga-beach-coral',
    name: '6. Baga Beach Coral',
    theme: {
      primary: '#18181b',
      accent: '#f43f5e',
      secondary: '#0891b2',
      background: '#fffafa',
      surface: '#ffffff',
      text: '#27272a',
    },
  },
  {
    id: 'luxury-champagne',
    name: '7. Luxury Resort Champagne',
    theme: {
      primary: '#1c1917',
      accent: '#b48a3e',
      secondary: '#57534e',
      background: '#faf7f2',
      surface: '#ffffff',
      text: '#292524',
    },
  },
  {
    id: 'monsoon-forest-mist',
    name: '8. Monsoon Forest Mist',
    theme: {
      primary: '#132a13',
      accent: '#90be6d',
      secondary: '#31572c',
      background: '#f7faf5',
      surface: '#ffffff',
      text: '#1b2d1b',
    },
  },
  {
    id: 'anjuna-twilight',
    name: '9. Anjuna Twilight Plum',
    theme: {
      primary: '#2e1065',
      accent: '#fbbf24',
      secondary: '#7c3aed',
      background: '#faf7ff',
      surface: '#ffffff',
      text: '#1f1638',
    },
  },
  {
    id: 'coastal-cobalt',
    name: '10. Coastal Cobalt Classic',
    theme: {
      primary: '#0f172a',
      accent: '#2563eb',
      secondary: '#0284c7',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#0f172a',
    },
  },
  {
    id: 'mandovi-crimson',
    name: '11. Mandovi Dusk Crimson',
    theme: {
      primary: '#2b0912',
      accent: '#f59e0b',
      secondary: '#9f1239',
      background: '#fdf7f8',
      surface: '#ffffff',
      text: '#261217',
    },
  },
  {
    id: 'golden-lagoon-teal',
    name: '12. Golden Sand & Lagoon',
    theme: {
      primary: '#042f2e',
      accent: '#f59e0b',
      secondary: '#0f766e',
      background: '#f3fbfa',
      surface: '#ffffff',
      text: '#132a29',
    },
  },
];

export const DEFAULT_FULL_SETTINGS: FullSiteSettings = {
  homepage: {
    eyebrow: 'PURE GOA EXPERIENCES · GAME OF TRIPS',
    heroTitle: 'Goa, Curated the Way Locals Live It.',
    heroSubtitle:
      'From Grand Island scuba reefs and Dudhsagar jungle safaris to Fontainhas heritage walks and luxury sunset yachts.',
    heroImage: `${BASE}images/goa-gallery/beach-huts.webp`,
    ctaPrimaryText: 'Explore Goa Packages',
    ctaSecondaryText: 'Help Me Pick',
    packagesSectionEyebrow: 'GOA COMPLETE PACKAGES',
    packagesSectionTitle: 'All-Inclusive Goa Holiday Packages',
    packagesSectionSubtitle:
      'Curated North & South Goa stays, airport transfers, and sightseeing bundled together.',
    activitiesSectionEyebrow: 'GOA ACTIVITY PACKAGES',
    activitiesSectionTitle: 'Top Goa Water Sports, Cruises & Trails',
    activitiesSectionSubtitle:
      'Direct jetty prices, verified Goa operators, and instant online booking.',
    regionsTitle: 'Explore Pure Goa Regions',
    regionsSubtitle:
      'Every corner of Goa — coastal parties, heritage lanes, coral islands & serene south.',
    regions: [
      {
        id: 'north-goa',
        title: 'North Goa Coast',
        subtitle: 'Aguada, Chapora, Baga, Anjuna & Vagator',
        image: `${BASE}images/goa-gallery/fort-aguada-aerial.webp`,
        filterRegion: 'North Goa',
      },
      {
        id: 'south-goa',
        title: 'South Goa & Dudhsagar',
        subtitle: 'Old Goa cathedrals, Colva, Palolem & waterfalls',
        image: `${BASE}images/goa-gallery/dudhsagar-falls.webp`,
        filterRegion: 'South Goa',
      },
      {
        id: 'islands-sea',
        title: 'Grand Island & Water Sports',
        subtitle: 'Scuba diving, parasailing, yachts & river cruises',
        image: `${BASE}images/goa-gallery/scuba.webp`,
        filterRegion: 'Islands & Sea',
      },
      {
        id: 'offbeat-goa',
        title: 'Offbeat & Heritage Goa',
        subtitle: 'Fontainhas Latin Quarter, Divar Island & spice farms',
        image: `${BASE}images/goa-gallery/bom-jesus.webp`,
        filterRegion: 'Offbeat Goa',
      },
    ],
    trustStats: [
      { value: '45,000+', label: 'Happy Goa Travellers' },
      { value: '4.9 / 5', label: 'Verified Guest Rating' },
      { value: '100% GOA', label: 'Pure Goa Specialists' },
      { value: 'RAZORPAY', label: 'Secure Online Booking' },
    ],
    aboutHeadline: 'Your Dedicated Pure-Goa Travel Partner',
    aboutBody:
      'Way To Goa is the dedicated Goa experiences division of Game of Trips, connecting travellers directly with vetted Goa boat captains, PADI dive teams, heritage guides, and handpicked resorts.',
    footerTagline: 'Pure Goa complete holidays & activity packages powered by Game of Trips.',
  },
  theme: {
    presetId: 'goan-sunset-obsidian',
    primary: '#0b0f14',
    accent: '#d99b26',
    secondary: '#0d5c63',
    background: '#faf9f6',
    surface: '#ffffff',
    text: '#1c2430',
  },
  contact: {
    brandName: 'Way To Goa',
    parentCompany: 'Game of Trips',
    parentUrl: 'https://gameoftrips.in',
    proprietor: 'Vinay',
    gstin: '07ASTPV1560B2ZI',
    phone: '+91 96502 22355',
    secondaryPhone: '+91 999 777 8948',
    supportPhone: '+91 99534 20404',
    whatsappNumber: '919650222355',
    mainWhatsappNumber: '918851870062',
    email: 'admin@gameoftrips.in',
    hours: '10 AM – 8 PM IST · 24×7 On-Trip Support',
    headOfficeTitle: 'Head Office — Delhi',
    headOfficeAddress:
      'Office 10, 1st Floor, RZ-121C, Opposite ICICI Bank, Sanjay Nagar, Sector 2, Rohini, Delhi 110085, India',
    headOfficeMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=RZ-121C+Sanjay+Nagar+Sector+2+Rohini+Delhi+110085',
    branchOfficeTitle: 'Branch Office — Surat',
    branchOfficeAddress:
      'M-23, Hira Panna Shopping Centre, Opposite HDFC Bank, Beside Maheshwari Bhavan, City Light, Surat, Gujarat 395007, India',
    branchOfficeMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Hira+Panna+Shopping+Centre+City+Light+Surat+395007',
    goaDeskNote: 'On-ground Goa operations desk coordinated via +91 96502 22355.',
  },
  payment: {
    razorpayMode: 'test',
    razorpayTestKeyId: '',
    razorpayTestKeySecret: '',
    razorpayLiveKeyId: '',
    razorpayLiveKeySecret: '',
    currency: 'INR',
    allowPartialDeposit: true,
    defaultDepositPercent: 50,
    allPackagesSellable: true,
  },
  emailAlerts: {
    enabled: true,
    notifyEmail: 'admin@gameoftrips.in',
    ccEmail: '',
    fromName: 'Way To Goa · Game of Trips',
    subjectPrefix: '[Way To Goa]',
    notifyOnInquiry: true,
    notifyOnBooking: true,
    notifyOnPayment: true,
  },
  whatsappAlerts: {
    enabled: false,
    provider: 'meta_cloud',
    apiUrl: 'https://graph.facebook.com/v20.0/',
    phoneNumberId: '',
    accessToken: '',
    adminAlertNumber: '919650222355',
    autoSendToCustomer: true,
    inquiryTemplate:
      'Hi {{name}}, thanks for enquiring with Way To Goa about {{package}}! Our Goa team will reach out shortly.',
    bookingTemplate:
      'Confirmed! Booking {{ref}} for {{package}} on {{date}}. Paid: ₹{{paid}}. Support: +91 99534 20404.',
    paymentTemplate:
      'Payment of ₹{{paid}} received for {{package}} ({{ref}}). Balance due at check-in: ₹{{balance}}.',
  },
};

// Initial storefront packages intentionally empty — managed from Admin Panel
export const INITIAL_PACKAGES: PackageItem[] = [];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Complete Packages', to: '/collections/goa-complete-packages' },
  { label: 'Activity Packages', to: '/collections/goa-activity-packages' },
  {
    label: 'Contact',
    to: '/contact-us',
    children: [
      { label: 'Contact Us', to: '/contact-us' },
      { label: 'About Us', to: '/about-us' },
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'best-time-for-scuba-diving-in-goa',
    title: 'First-Timer’s Guide to Scuba Diving at Grand Island, Goa',
    date: 'November 18, 2026',
    category: 'Goa Water Sports',
    readTime: '4 min read',
    image: `${BASE}images/goa-gallery/scuba.webp`,
    excerpt:
      'Water visibility windows, why non-swimmers can dive safely, and what to pack for your morning boat trip.',
    content: [
      'From October through May, Goa’s Arabian Sea settles into calm, clear currents ideal for beginner and certified divers alike.',
      'With Way To Goa, every Grand Island dive starts with a patient shallow-water briefing by PADI-certified instructors, ensuring even complete non-swimmers feel relaxed underwater.',
      'Pack swimwear, a quick-dry towel, and reef-safe sunscreen—the boat crew takes care of gear, GoPro filming, and lunch.',
    ],
  },
  {
    slug: 'exploring-fontainhas-and-divar-island',
    title: 'Beyond the Beaches: Fontainhas & Divar Island in One Day',
    date: 'October 29, 2026',
    category: 'Goa Heritage',
    readTime: '5 min read',
    image: `${BASE}images/goa-gallery/bom-jesus.webp`,
    excerpt:
      'Discover pastel Portuguese lanes, wood-fired bakeries, and sleepy river-island trails 15 minutes from Panjim.',
    content: [
      'While North Goa beaches buzz with shacks, a short drive into Panjim’s Fontainhas quarter reveals 18th-century ochre lanes and quiet chapels.',
      'Pair a morning ferry ride across Divar Island with an afternoon bakery walk in Fontainhas for the most soulful day in Goa.',
    ],
  },
];
