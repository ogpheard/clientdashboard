export interface Company {
  title: string;
  totalScore: number | null;
  reviewsCount: number;
  street: string | null;
  city: string | null;
  state: string | null;
  countryCode: string | null;
  website: string | null;
  phone: string | null;
  categoryName: string;
  url: string;
}

export type WebsiteStatus =
  | 'no-website'
  | 'social-media-only'
  | 'booking-platform'
  | 'has-website';

export type OpportunityLevel = 'high' | 'medium' | 'low';

export interface ProcessedCompany extends Company {
  websiteStatus: WebsiteStatus;
  opportunityLevel: OpportunityLevel;
  opportunityScore: number;
}

export interface DashboardStats {
  total: number;
  noWebsite: number;
  socialMediaOnly: number;
  bookingPlatform: number;
  hasWebsite: number;
  highOpportunity: number;
  mediumOpportunity: number;
  lowOpportunity: number;
}
