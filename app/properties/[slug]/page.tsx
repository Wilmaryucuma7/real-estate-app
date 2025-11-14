/**
 * Property Detail Page
 * Dynamic route: /properties/[slug]
 * Shows property details, owner info, and transaction traces
 */

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPropertyBySlug, getPropertyTraces } from '@/lib/api';
import { OwnerCard } from '@/components/properties/owner-card';
import { PropertyTraces } from '@/components/properties/property-traces';
import { OwnerCardSkeleton, TraceSkeleton } from '@/components/ui/skeletons';
import { Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils/helpers';
import { ROUTES } from '@/lib/config/constants';
import type { Metadata } from 'next';

interface PropertyDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const property = await getPropertyBySlug(slug);
    
    return {
      title: `${property.name} - Real Estate App`,
      description: `${property.name} located at ${property.address}. Price: ${formatCurrency(property.price)}`,
    };
  } catch {
    return {
      title: 'Property Not Found - Real Estate App',
    };
  }
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;

  let property;
  try {
    property = await getPropertyBySlug(slug);
  } catch {
    notFound();
  }

  // Get the main image (first enabled image or fallback)
  const mainImage = property.images.find(img => img.enabled)?.file || property.images[0]?.file;

  return (
    <div className="min-h-screen pb-16">
      {/* Back Button */}
      <div className="container-custom py-4">
        <Link
          href={ROUTES.HOME}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to properties
        </Link>
      </div>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="glass rounded-3xl overflow-hidden animate-slide-up">
              {mainImage && (
                <div className="relative h-96 lg:h-[500px] w-full">
                  <Image
                    src={mainImage}
                    alt={property.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                    priority
                  />
                </div>
              )}
              
              {/* Thumbnail Gallery */}
              {property.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-4">
                  {property.images.filter(img => img.enabled).slice(0, 4).map((image) => (
                    <div key={image.idPropertyImage} className="relative h-24 rounded-lg overflow-hidden">
                      <Image
                        src={image.file}
                        alt={property.name}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Property Information */}
            <div className="glass rounded-3xl p-8 space-y-6 animate-slide-up">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-3">
                  {property.name}
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {property.address}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Badge variant="primary">
                  Year: {property.year}
                </Badge>
                <Badge variant="default">
                  Code: {property.codeInternal}
                </Badge>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Price</p>
                <p className="text-5xl font-bold text-blue-600 dark:text-blue-400">
                  {formatCurrency(property.price)}
                </p>
              </div>
            </div>

            {/* Property Traces */}
            <div className="glass rounded-3xl p-8 space-y-6 animate-slide-up">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Transaction History
              </h2>
              
              <Suspense fallback={
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <TraceSkeleton key={i} />
                  ))}
                </div>
              }>
                <PropertyTracesWrapper slug={slug} />
              </Suspense>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Owner Information */}
              <Suspense fallback={<OwnerCardSkeleton />}>
                <OwnerCard ownerId={property.idOwner} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function PropertyTracesWrapper({ slug }: { slug: string }) {
  const traces = await getPropertyTraces(slug);
  return <PropertyTraces traces={traces} />;
}
