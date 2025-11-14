
import { apiGet } from './client';
import { createSearchParams } from '@/lib/utils/helpers';
import type {
  PropertyDtoPagedResponse,
  PropertyDetailDto,
  PropertyTraceDto,
  PropertyFilters,
} from '@/lib/types/api.types';

export async function getProperties(
  filters: PropertyFilters = {}
): Promise<PropertyDtoPagedResponse> {
  const queryString = createSearchParams(filters);
  const endpoint = `/Properties${queryString ? `?${queryString}` : ''}`;
  
  return apiGet<PropertyDtoPagedResponse>(endpoint);
}

export async function getPropertyById(id: string): Promise<PropertyDetailDto> {
  return apiGet<PropertyDetailDto>(`/Properties/${id}`);
}

export async function getPropertyBySlug(slug: string): Promise<PropertyDetailDto> {
  return apiGet<PropertyDetailDto>(`/Properties/by-name/${slug}`);
}

export async function getPropertyTraces(slug: string): Promise<PropertyTraceDto[]> {
  return apiGet<PropertyTraceDto[]>(`/Properties/${slug}/traces`);
}
