/**
 * Properties Grid Component
 * Displays paginated grid of property cards
 */

import { PropertyCard } from './property-card';
import { PropertyCardSkeleton } from '@/components/ui/skeletons';
import { EmptyState, ErrorBoundary } from '@/components/ui';
import type { PropertyDto } from '@/lib/types/api.types';

interface PropertiesGridProps {
  properties: PropertyDto[];
  isLoading?: boolean;
  hideOwner?: boolean;
}

export function PropertiesGrid({ properties, isLoading, hideOwner = false }: PropertiesGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <EmptyState
        icon={
          <svg
            className="h-16 w-16"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        }
        title="No properties found"
        description="Try adjusting your filters to see more results"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {properties.map((property) => (
        <ErrorBoundary key={property.slug}>
          <PropertyCard property={property} hideOwner={hideOwner} />
        </ErrorBoundary>
      ))}
    </div>
  );
}
