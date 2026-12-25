export type CurrencyCode = 'AED' | 'USD' | 'EUR' | 'GBP' | 'SAR';
export type LanguageCode = 'en' | 'ar';

export type PropertyCategory =
  | 'Apartment'
  | 'Villa'
  | 'Townhouse'
  | 'Penthouse'
  | 'Duplex'
  | 'Commercial';

export type ListingType = 'Off-Plan' | 'Resale' | 'Rental' | 'Commercial';

export type PropertyStatus =
  | 'Draft'
  | 'Published'
  | 'Upcoming'
  | 'Available'
  | 'Sold Out'
  | 'Completed'
  | 'Archived';

export type FurnishingStatus = 'Unfurnished' | 'Semi-Furnished' | 'Furnished';

export interface FloorPlan {
  id: string;
  title: string;
  bedrooms: string;
  areaSqFt: number;
  priceAED: number;
  image: string;
}

export interface PaymentMilestone {
  label: string;
  percentage: number;
  timing: string;
}

export interface PaymentPlan {
  name: string;
  bookingPct: number;
  constructionPct: number;
  handoverPct: number;
  postHandoverPct?: number;
  milestones: PaymentMilestone[];
}

export interface PropertyUnit {
  id: string;
  unitType: string;
  bedrooms: number;
  sizeSqFt: number;
  startingPriceAED: number;
  availability: 'Available' | 'Limited' | 'Sold Out';
}

export interface Property {
  id: string;
  referenceId: string;
  name: string;
  slug: string;
  developerId: string;
  country: string;
  city: string;
  communityId: string;
  neighborhood?: string;
  address?: string;
  category: PropertyCategory;
  listingType: ListingType;
  startingPrice: number;
  currency: CurrencyCode;
  originalPrice?: number;
  bedrooms: number;
  maxBedrooms?: number;
  bathrooms: number;
  areaSqFt: number;
  plotAreaSqFt?: number;
  handover: string;
  completionYear: number;
  completionStatus: 'Off-Plan' | 'Under Construction' | 'Ready';
  furnishing: FurnishingStatus;
  parking: number;
  availability: 'Available' | 'Limited' | 'Sold Out';
  status: PropertyStatus;
  featured: boolean;
  newLaunch: boolean;
  shortDescription: string;
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
  videoUrl?: string;
  virtualTourUrl?: string;
  floorPlans: FloorPlan[];
  units: PropertyUnit[];
  paymentPlan: PaymentPlan;
  coordinates: { lat: number; lng: number; label: string };
  seo: {
    title: string;
    metaDescription: string;
    focusKeyword: string;
  };
  updatedAt: string;
  views: number;
}

export interface Developer {
  id: string;
  name: string;
  slug: string;
  logoText: string;
  established: number;
  headquarters: string;
  shortDescription: string;
  overview: string;
  philosophy: string;
  featured: boolean;
  heroImage: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  city: string;
  country: string;
  featured: boolean;
  image: string;
  shortDescription: string;
  overview: string;
  lifestyle: string;
  connectivity: string;
  investmentHighlight: string;
  amenities: string[];
  avgYield: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Converted' | 'Closed';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  propertyId?: string;
  propertyName?: string;
  source: 'Property Enquiry' | 'Property Quiz' | 'Contact Page' | 'WhatsApp' | 'Newsletter';
  message: string;
  status: LeadStatus;
  createdAt: string;
  notes?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'Market Insights' | 'Investment Guide' | 'Community Spotlight' | 'Buying Guide';
  author: string;
  date: string;
  readingTime: string;
  image: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
}
