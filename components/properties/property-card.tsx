/**
 * Property Card Component
 * Displays property information with owner data loaded via Suspense
 */

import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { Card } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/helpers';
import { ROUTES } from '@/lib/config/constants';
import type { PropertyDto } from '@/lib/types/api.types';
import { OwnerBadge } from '@/components/properties/owner-badge';
import { OwnerBadgeSkeleton } from '@/components/properties/owner-badge-skeleton';

interface PropertyCardProps {
  property: PropertyDto;
  hideOwner?: boolean;
}

export function PropertyCard({ property, hideOwner = false }: PropertyCardProps) {
  return (
    <Link href={ROUTES.PROPERTY_DETAIL(property.slug)}>
      <Card hover className="h-full flex flex-col">
        <div className="relative h-64 w-full overflow-hidden">
          <Image
            src={property.image}
            alt={property.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 hover:scale-110"
            priority={false}
          />
        </div>
        
        <div className="flex-1 p-6 flex flex-col">
          <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2">
            {property.name}
          </h3>
          
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-1 flex items-center gap-2">
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {property.address}
          </p>

          <div className="mt-auto space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {formatCurrency(property.price)}
                </p>
              </div>
            </div>

            {!hideOwner && (
              <Suspense fallback={<OwnerBadgeSkeleton />}>
                <OwnerBadge ownerId={property.idOwner} />
              </Suspense>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
