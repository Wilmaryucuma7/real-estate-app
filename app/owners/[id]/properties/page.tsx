/**
 * Owner Properties Page
 * Dynamic route: /owners/[id]/properties
 * Shows all properties owned by a specific owner
 */

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getOwnerById, getOwnerProperties } from '@/lib/api';
import { PropertiesGrid } from '@/components/properties';
import { Pagination } from '@/components/ui';
import { PropertyCardSkeleton } from '@/components/ui/skeletons';
import { PAGINATION, ROUTES } from '@/lib/config/constants';
import { formatDate } from '@/lib/utils/helpers';
import type { Metadata } from 'next';

interface OwnerPropertiesPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    page?: string;
  }>;
}

export async function generateMetadata({ params }: OwnerPropertiesPageProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const owner = await getOwnerById(id);
    
    return {
      title: `${owner.name}'s Properties - Real Estate App`,
      description: `Browse all properties owned by ${owner.name}.`,
    };
  } catch {
    return {
      title: 'Owner Not Found - Real Estate App',
    };
  }
}

export default async function OwnerPropertiesPage({ params, searchParams }: OwnerPropertiesPageProps) {
  const { id } = await params;
  const searchParamsResolved = await searchParams;
  const page = parseInt(searchParamsResolved.page || '1', 10);

  let owner;
  try {
    owner = await getOwnerById(id);
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Back Button */}
      <div className="container-custom py-4">
        <Link
          href={ROUTES.OWNERS}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to owners
        </Link>
      </div>

      <div className="container-custom">
        {/* Owner Header */}
        <div className="glass rounded-3xl p-8 mb-12 animate-slide-up">
          <div className="flex items-start gap-6">
            <div className="relative h-24 w-24 rounded-full overflow-hidden shrink-0">
              {owner.photo ? (
                <Image
                  src={owner.photo}
                  alt={owner.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                  {owner.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-3">
                {owner.name}
              </h1>
              
              <div className="space-y-2">
                <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {owner.address}
                </p>
                
                {owner.birthday && (
                  <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Born: {formatDate(owner.birthday)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Properties Section */}
        <Suspense
          key={page}
          fallback={
            <div className="space-y-8">
              <div className="h-8 w-48 skeleton rounded" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            </div>
          }
        >
          <PropertiesContent ownerId={id} page={page} />
        </Suspense>
      </div>
    </div>
  );
}

interface PropertiesContentProps {
  ownerId: string;
  page: number;
}

async function PropertiesContent({ ownerId, page }: PropertiesContentProps) {
  const response = await getOwnerProperties(ownerId, {
    page,
    pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
  });

  return (
    <div className="space-y-8">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">
          {response.totalCount} {response.totalCount === 1 ? 'Property' : 'Properties'}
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
        ownerId={ownerId}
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
  ownerId,
}: {
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  ownerId: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`/owners/${ownerId}/properties?${params.toString()}`, { scroll: false });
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
