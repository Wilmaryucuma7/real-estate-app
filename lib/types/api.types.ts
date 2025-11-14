/**
 * API Response Types based on Swagger Schema
 * These types represent the data structures returned by the Real Estate API
 */

// ============================================
// Owner Types
// ============================================

export interface OwnerDto {
  idOwner: string;
  name: string;
  address: string;
  photo: string | null;
  birthday: string | null;
}

export interface OwnerDtoPagedResponse {
  data: OwnerDto[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// ============================================
// Property Types
// ============================================

export interface PropertyDto {
  slug: string;
  idOwner: string;
  name: string;
  address: string;
  price: number;
  image: string;
}

export interface PropertyImageDto {
  idPropertyImage: string;
  file: string;
  enabled: boolean;
}

export interface PropertyDetailDto {
  id: string;
  slug: string;
  idOwner: string;
  name: string;
  address: string;
  price: number;
  codeInternal: string;
  year: number;
  images: PropertyImageDto[];
}

export interface PropertyDtoPagedResponse {
  data: PropertyDto[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// ============================================
// Property Trace Types
// ============================================

export interface PropertyTraceDto {
  idPropertyTrace: string;
  dateSale: string;
  name: string;
  value: number;
  tax: number;
}

// ============================================
// Error Types
// ============================================

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  [key: string]: unknown;
}

// ============================================
// Query Parameter Types
// ============================================

export interface PropertyFilters {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

// ============================================
// API Error Type
// ============================================

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: ProblemDetails
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
