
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
  image: string;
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


export interface PropertyTraceDto {
  idPropertyTrace: string;
  dateSale: string;
  name: string;
  value: number;
  tax: number;
}


export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  [key: string]: unknown;
}


export interface PropertyFilters extends Record<string, string | number | boolean | undefined> {
  name?: string;
  address?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export interface PaginationParams extends Record<string, string | number | boolean | undefined> {
  page?: number;
  pageSize?: number;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: ProblemDetails
  ) {
    super(message);
    this.name = 'ApiError';
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }
  get isNetworkError(): boolean {
    return this.status === 0 || this.status === 408;
  }
  get isServerError(): boolean {
    return this.status >= 500;
  }
  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }
  getUserFriendlyMessage(): string {
    if (this.isNetworkError) {
      return 'Network error. Please check your internet connection.';
    }
    if (this.isServerError) {
      return 'Server error. Please try again later.';
    }
    if (this.status === 404) {
      return 'The requested resource was not found.';
    }
    return this.message || 'An error occurred. Please try again.';
  }
}
