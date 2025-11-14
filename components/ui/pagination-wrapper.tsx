/**
 * Pagination Wrapper Component
 * Generic client-side pagination that works with any route
 * Consolidates pagination-client, owners-pagination-client, and owner-properties-pagination-client
 */

'use client';

import { useCallback, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Pagination } from './pagination';

interface PaginationWrapperProps {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  /**
   * Base path for navigation (e.g., '/', '/owners', '/owners/123/properties')
   * If not provided, uses current pathname
   */
  basePath?: string;
}

export function PaginationWrapper({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  basePath,
}: PaginationWrapperProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const handlePageChange = useCallback((newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    
    const path = basePath || '';
    const url = path ? `${path}?${params.toString()}` : `?${params.toString()}`;
    
    startTransition(() => {
      router.push(url, { scroll: false });
      
      // Scroll to top after navigation with a small delay to ensure DOM is ready
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    });
  }, [basePath, router, searchParams]);

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      hasNextPage={hasNextPage}
      hasPreviousPage={hasPreviousPage}
    />
  );
}
