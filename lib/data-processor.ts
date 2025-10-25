import type { Company, ProcessedCompany, WebsiteStatus, OpportunityLevel, DashboardStats } from './types';

// Social media and booking platform patterns
const SOCIAL_MEDIA_DOMAINS = [
  'facebook.com',
  'instagram.com',
  'twitter.com',
  'linkedin.com',
  'tiktok.com',
  'youtube.com',
  'snapchat.com',
  'pinterest.com',
];

const BOOKING_PLATFORMS = [
  'booksy.com',
  'book.app',
  'setmore.com',
  'calendly.com',
  'acuityscheduling.com',
  'square.site',
  'booking.com',
  'airbnb.com',
];

export function detectWebsiteStatus(website: string | null): WebsiteStatus {
  if (!website) {
    return 'no-website';
  }

  const lowerWebsite = website.toLowerCase();

  // Check for social media
  if (SOCIAL_MEDIA_DOMAINS.some(domain => lowerWebsite.includes(domain))) {
    return 'social-media-only';
  }

  // Check for booking platforms
  if (BOOKING_PLATFORMS.some(platform => lowerWebsite.includes(platform))) {
    return 'booking-platform';
  }

  return 'has-website';
}

export function calculateOpportunityScore(company: Company, websiteStatus: WebsiteStatus): number {
  let score = 0;

  // Website status scoring (highest weight)
  if (websiteStatus === 'no-website') score += 40;
  else if (websiteStatus === 'social-media-only') score += 35;
  else if (websiteStatus === 'booking-platform') score += 20;

  // Review count (shows engagement)
  if (company.reviewsCount >= 20) score += 20;
  else if (company.reviewsCount >= 10) score += 15;
  else if (company.reviewsCount >= 5) score += 10;

  // Rating (shows quality)
  if (company.totalScore && company.totalScore >= 4.5) score += 15;
  else if (company.totalScore && company.totalScore >= 4.0) score += 10;
  else if (company.totalScore && company.totalScore >= 3.5) score += 5;

  // Has phone (can contact)
  if (company.phone) score += 10;

  // Has complete address (established business)
  if (company.street && company.city) score += 10;

  // Category boost (service-based businesses often need websites)
  const serviceCategories = [
    'salon',
    'barber',
    'restaurant',
    'cafe',
    'spa',
    'gym',
    'studio',
    'clinic',
    'dentist',
    'lawyer',
  ];
  if (serviceCategories.some(cat => company.categoryName.toLowerCase().includes(cat))) {
    score += 5;
  }

  return Math.min(score, 100);
}

export function determineOpportunityLevel(score: number): OpportunityLevel {
  if (score >= 70) return 'high';
  if (score >= 50) return 'medium';
  return 'low';
}

export function processCompanies(companies: Company[]): ProcessedCompany[] {
  return companies.map(company => {
    const websiteStatus = detectWebsiteStatus(company.website);
    const opportunityScore = calculateOpportunityScore(company, websiteStatus);
    const opportunityLevel = determineOpportunityLevel(opportunityScore);

    return {
      ...company,
      websiteStatus,
      opportunityScore,
      opportunityLevel,
    };
  });
}

export function calculateStats(companies: ProcessedCompany[]): DashboardStats {
  return {
    total: companies.length,
    noWebsite: companies.filter(c => c.websiteStatus === 'no-website').length,
    socialMediaOnly: companies.filter(c => c.websiteStatus === 'social-media-only').length,
    bookingPlatform: companies.filter(c => c.websiteStatus === 'booking-platform').length,
    hasWebsite: companies.filter(c => c.websiteStatus === 'has-website').length,
    highOpportunity: companies.filter(c => c.opportunityLevel === 'high').length,
    mediumOpportunity: companies.filter(c => c.opportunityLevel === 'medium').length,
    lowOpportunity: companies.filter(c => c.opportunityLevel === 'low').length,
  };
}

export function getUniqueCategories(companies: ProcessedCompany[]): string[] {
  const categories = new Set(companies.map(c => c.categoryName));
  return Array.from(categories).sort();
}

export function filterCompanies(
  companies: ProcessedCompany[],
  filters: {
    websiteStatus?: WebsiteStatus[];
    opportunityLevel?: OpportunityLevel[];
    categories?: string[];
    searchQuery?: string;
    minReviews?: number;
    minRating?: number;
  }
): ProcessedCompany[] {
  return companies.filter(company => {
    // Website status filter
    if (filters.websiteStatus && filters.websiteStatus.length > 0) {
      if (!filters.websiteStatus.includes(company.websiteStatus)) {
        return false;
      }
    }

    // Opportunity level filter
    if (filters.opportunityLevel && filters.opportunityLevel.length > 0) {
      if (!filters.opportunityLevel.includes(company.opportunityLevel)) {
        return false;
      }
    }

    // Category filter
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(company.categoryName)) {
        return false;
      }
    }

    // Search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchableFields = [
        company.title,
        company.categoryName,
        company.city,
        company.street,
      ].filter(Boolean);

      if (!searchableFields.some(field => field?.toLowerCase().includes(query))) {
        return false;
      }
    }

    // Min reviews
    if (filters.minReviews !== undefined && company.reviewsCount < filters.minReviews) {
      return false;
    }

    // Min rating
    if (filters.minRating !== undefined) {
      if (!company.totalScore || company.totalScore < filters.minRating) {
        return false;
      }
    }

    return true;
  });
}

export function sortCompanies(
  companies: ProcessedCompany[],
  sortBy: 'name' | 'score' | 'reviews' | 'rating',
  sortOrder: 'asc' | 'desc' = 'desc'
): ProcessedCompany[] {
  const sorted = [...companies].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'name':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'score':
        comparison = a.opportunityScore - b.opportunityScore;
        break;
      case 'reviews':
        comparison = a.reviewsCount - b.reviewsCount;
        break;
      case 'rating':
        comparison = (a.totalScore || 0) - (b.totalScore || 0);
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return sorted;
}
