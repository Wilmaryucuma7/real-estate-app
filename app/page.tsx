/**
 * Home Page - Properties List
 * Server-side rendered page with property filtering and pagination
 */

import { Suspense } from 'react';
import { getProperties } from '@/lib/api';
import { PropertiesFilter, PropertiesGrid } from '@/components/properties';
import { Pagination } from '@/components/ui';
import { PropertyCardSkeleton } from '@/components/ui/skeletons';
import { ErrorMessage } from '@/components/ui';
import { PAGINATION } from '@/lib/config/constants';

interface HomePageProps {
  searchParams: Promise<{
    name?: string;
    address?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const page = parseInt(params.page || '1', 10);

  return (
    <div className="container-custom py-8">
      {/* Hero Section */}
      <section className="mb-12 text-center animate-slide-up">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
          Discover Your Dream Property
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Browse through our curated collection of premium properties.
          Find the perfect place that matches your lifestyle.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <PropertiesFilter />
          </div>
        </aside>

        {/* Properties Grid */}
        <div className="lg:col-span-3">
          <Suspense
            key={JSON.stringify(params)}
            fallback={
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="h-8 w-48 skeleton rounded" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <PropertyCardSkeleton key={i} />
                  ))}
                </div>
              </div>
            }
          >
            <PropertiesContent
              name={params.name}
              address={params.address}
              minPrice={params.minPrice}
              maxPrice={params.maxPrice}
              page={page}
            />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

interface PropertiesContentProps {
  name?: string;
  address?: string;
  minPrice?: string;
  maxPrice?: string;
  page: number;
}

async function PropertiesContent({
  name,
  address,
  minPrice,
  maxPrice,
  page,
}: PropertiesContentProps) {
  try {
    const response = await getProperties({
      name,
      address,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      page,
      pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
    });

    return (
      <div className="space-y-8">
        {/* Results Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground">
            {response.totalCount} {response.totalCount === 1 ? 'Property' : 'Properties'} Found
          </h2>
        </div>

        {/* Properties Grid */}
        <PropertiesGrid properties={response.data} />

        {/* Pagination */}
        <PaginationClient
          currentPage={response.page}
          totalPages={response.totalPages}
          hasNextPage={response.hasNextPage}
          hasPreviousPage={response.hasPreviousPage}
        />
      </div>
    );
  } catch (error) {
    console.error('Error fetching properties:', error);
    return (
      <ErrorMessage
        title="Failed to load properties"
        message={error instanceof Error ? error.message : 'Please try again later.'}
      />
    );
  }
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
    router.push(`?${params.toString()}`, { scroll: false });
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
