
import { apiGet } from './client';
import { createSearchParams } from '@/lib/utils/helpers';
import type {
  OwnerDto,
  OwnerDtoPagedResponse,
  PropertyDtoPagedResponse,
  PaginationParams,
} from '@/lib/types/api.types';

export async function getOwners(
  params: PaginationParams = {}
): Promise<OwnerDtoPagedResponse> {
  const queryString = createSearchParams(params);
  const endpoint = `/Owners${queryString ? `?${queryString}` : ''}`;
  
  return apiGet<OwnerDtoPagedResponse>(endpoint);
}

export async function getOwnerById(id: string): Promise<OwnerDto> {
  return apiGet<OwnerDto>(`/Owners/${id}`);
}

export async function getOwnerProperties(
  id: string,
  params: PaginationParams = {}
): Promise<PropertyDtoPagedResponse> {
  const queryString = createSearchParams(params);
  const endpoint = `/Owners/${id}/properties${queryString ? `?${queryString}` : ''}`;
  
  return apiGet<PropertyDtoPagedResponse>(endpoint);
}
