/**
 * Properties API Service
 * Handles all property-related API calls
 */

import { apiGet } from './client';
import { createSearchParams } from '@/lib/utils/helpers';
import type {
  PropertyDtoPagedResponse,
  PropertyDetailDto,
  PropertyTraceDto,
  PropertyFilters,
} from '@/lib/types/api.types';

/**
 * Fetch paginated properties with optional filters
 */
export async function getProperties(
  filters: PropertyFilters = {}
): Promise<PropertyDtoPagedResponse> {
  const queryString = createSearchParams(filters);
  const endpoint = `/Properties${queryString ? `?${queryString}` : ''}`;
  
  return apiGet<PropertyDtoPagedResponse>(endpoint);
}

/**
 * Fetch property by ID
 */
export async function getPropertyById(id: string): Promise<PropertyDetailDto> {
  return apiGet<PropertyDetailDto>(`/Properties/${id}`);
}

/**
 * Fetch property by slug
 */
export async function getPropertyBySlug(slug: string): Promise<PropertyDetailDto> {
  return apiGet<PropertyDetailDto>(`/Properties/by-name/${slug}`);
}

/**
 * Fetch property traces (transaction history)
 */
export async function getPropertyTraces(slug: string): Promise<PropertyTraceDto[]> {
  return apiGet<PropertyTraceDto[]>(`/Properties/${slug}/traces`);
}
