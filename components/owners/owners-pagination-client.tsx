/**
 * Owners Pagination Client Component
 * Client-side pagination controls for the owners page
 * Now uses the generic PaginationWrapper component
 */

import { PaginationWrapper } from '@/components/ui';

interface OwnersPaginationClientProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export function OwnersPaginationClient(props: OwnersPaginationClientProps) {
  return <PaginationWrapper {...props} basePath="/owners" />;
}
