/**
 * Pagination Client Component
 * Client-side pagination controls for the home page
 * Now uses the generic PaginationWrapper component
 */

import { PaginationWrapper } from '@/components/ui';

interface PaginationClientProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export function PaginationClient(props: PaginationClientProps) {
  return <PaginationWrapper {...props} />;
}
