/**
 * Application Constants
 * Centralized configuration values
 */

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
} as const;

export const ROUTES = {
  HOME: '/',
  PROPERTIES: '/properties',
  PROPERTY_DETAIL: (slug: string) => `/properties/${slug}`,
  OWNERS: '/owners',
  OWNER_PROPERTIES: (id: string) => `/owners/${id}/properties`,
} as const;

export const MESSAGES = {
  ERROR: {
    GENERIC: 'Something went wrong. Please try again later.',
    NOT_FOUND: 'Resource not found.',
    NETWORK: 'Network error. Please check your connection.',
    TIMEOUT: 'Request timed out. Please try again.',
  },
  LOADING: {
    PROPERTIES: 'Loading properties...',
    PROPERTY: 'Loading property details...',
    OWNERS: 'Loading owners...',
    OWNER: 'Loading owner information...',
    TRACES: 'Loading transaction history...',
  },
  EMPTY: {
    PROPERTIES: 'No properties found.',
    OWNERS: 'No owners found.',
    TRACES: 'No transaction history available.',
    RESULTS: 'No results match your filters.',
  },
} as const;

export const ANIMATION = {
  TRANSITION: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  DURATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },
} as const;
