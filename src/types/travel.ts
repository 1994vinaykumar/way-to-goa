export type BookingMode = 'book' | 'enquire';
export type AudienceTag = 'family' | 'couples' | 'solo' | 'friends' | 'adventure' | 'offbeat';
export type RegionTag = 'North Goa' | 'South Goa' | 'Islands & Sea' | 'Offbeat Goa' | 'Karnataka';
export type InclusionIconKey = 'transport' | 'meals' | 'guide' | 'gear' | 'instant' | 'stay';

export interface TicketTier {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface TourReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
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

export interface Tour {
  id: string;
  slug: string;
  title: string;
  hook: string;
  duration: string;
  durationMinutes: number;
  location: string;
  region: RegionTag;
  badge?: string;
  rating: number;
  reviewCount: number;
  audienceTags: AudienceTag[];
  categoryChips: string[];
  quickInclusions: { icon: InclusionIconKey; label: string }[];
  price: number;
  originalPrice?: number;
  priceSuffix?: string;
  image: string;
  gallery: string[];
  bookingMode: BookingMode;
  depositPercent?: number;
  collectionSlugs: string[];
  popularityScore: number;
  overview: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: TourItineraryStep[];
  faqs: TourFAQ[];
  reviews: TourReview[];
  ticketTiers?: TicketTier[];
  departureTimeRange?: string;
  didYouKnow?: string;
}

export interface Collection {
  slug: string;
  title: string;
  shortTitle?: string;
  subtitle?: string;
  descriptionTop: string[];
  descriptionBottom?: string[];
  heroImage: string;
  tourCountDisplay: number;
  startingFrom: number;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  trip: string;
  rating: number;
  quote: string;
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

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}
