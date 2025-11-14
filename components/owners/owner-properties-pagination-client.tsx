/**
 * Owner Properties Pagination Client Component
 * Client-side pagination controls for the owner properties page
 * Now uses the generic PaginationWrapper component
 */

import { PaginationWrapper } from '@/components/ui';

interface OwnerPropertiesPaginationClientProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  ownerId: string;
}

export function OwnerPropertiesPaginationClient({
  ownerId,
  ...props
}: OwnerPropertiesPaginationClientProps) {
  return <PaginationWrapper {...props} basePath={`/owners/${ownerId}/properties`} />;
}
