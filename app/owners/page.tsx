/**
 * Owners Page
 * Displays all property owners with pagination
 */

import { Suspense } from 'react';
import { getOwners } from '@/lib/api';
import { OwnersGrid } from '@/components/owners';
import { Pagination } from '@/components/ui';
import { OwnerCardSkeleton } from '@/components/ui/skeletons';
import { PAGINATION } from '@/lib/config/constants';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Property Owners - Real Estate App',
  description: 'Browse all property owners and view their real estate portfolios.',
};

interface OwnersPageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function OwnersPage({ searchParams }: OwnersPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  return (
    <div className="container-custom py-8">
      {/* Hero Section */}
      <section className="mb-12 text-center animate-slide-up">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
          Property Owners
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Meet the property owners and explore their real estate portfolios.
        </p>
      </section>

      <Suspense
        key={page}
        fallback={
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="h-8 w-48 skeleton rounded" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <OwnerCardSkeleton key={i} />
              ))}
            </div>
          </div>
        }
      >
        <OwnersContent page={page} />
      </Suspense>
    </div>
  );
}

interface OwnersContentProps {
  page: number;
}

async function OwnersContent({ page }: OwnersContentProps) {
  const response = await getOwners({
    page,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
  });

  return (
    <div className="space-y-8">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">
          {response.totalCount} {response.totalCount === 1 ? 'Owner' : 'Owners'}
        </h2>
      </div>

      {/* Owners Grid */}
      <OwnersGrid owners={response.data} />

      {/* Pagination */}
      <PaginationClient
        currentPage={response.page}
        totalPages={response.totalPages}
        hasNextPage={response.hasNextPage}
        hasPreviousPage={response.hasPreviousPage}
      />
    </div>
  );
}

'use client';

import { useRouter, useSearchParams } from 'next/navigation';

function PaginationClient({
  currentPage,
  totalPages,
  hasNextPage,
  hasPreviousPage,
}: {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`/owners?${params.toString()}`, { scroll: false });
  };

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
