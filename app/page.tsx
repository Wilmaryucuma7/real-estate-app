
import { Suspense } from 'react';
import { getProperties } from '@/lib/api';
import { PropertiesFilter, PropertiesGrid } from '@/components/properties';
import { PaginationClient } from '@/components/properties/pagination-client';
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
    <main className="container-custom py-8">
      
      <section className="mb-12 text-center animate-slide-up" aria-labelledby="home-hero-heading">
        <header>
          <h1 id="home-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Discover Your Dream Property
          </h1>
        </header>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Browse through our curated collection of premium properties.
          Find the perfect place that matches your lifestyle.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        <aside className="lg:col-span-1" aria-label="Property Filters">
          <div className="sticky top-24">
            <PropertiesFilter />
          </div>
        </aside>

        
        <section className="lg:col-span-3" aria-labelledby="properties-list-heading">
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
        </section>
      </div>
    </main>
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
  let response;
  
  try {
    response = await getProperties({
      name,
      address,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      page,
      pageSize: PAGINATION.DEFAULT_PAGE_SIZE,
    });
  } catch (error) {
    console.error('Error fetching properties:', error);
    
    
    const { ApiError } = await import('@/lib/types/api.types');
    
    let errorMessage = 'Please try again later.';
    
    if (error instanceof ApiError) {
      errorMessage = error.getUserFriendlyMessage();
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    return (
      <ErrorMessage
        title="Failed to load properties"
        message={errorMessage}
      />
    );
  }

  return (
    <section className="space-y-8" aria-labelledby="properties-list-heading">
      
      <header className="flex items-center justify-between">
        <h2 id="properties-list-heading" className="text-2xl font-semibold text-foreground">
          {response.totalCount} {response.totalCount === 1 ? 'Property' : 'Properties'} Found
        </h2>
      </header>

      
      <PropertiesGrid properties={response.data} />

      
      <PaginationClient
        currentPage={response.page}
        totalPages={response.totalPages}
        hasNextPage={response.hasNextPage}
        hasPreviousPage={response.hasPreviousPage}
      />
    </section>
  );
}
