/**
 * Property Detail Page
 * Dynamic route: /properties/[slug]
 * Shows property details, owner info, and transaction traces
 */
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { BackButton } from '@/components/ui/back-button';
import { getPropertyBySlug, getPropertyTraces } from '@/lib/api';
import { OwnerCard, PropertyTraces } from '@/components/properties';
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

  
  const mainImage = property.images?.find(img => img.enabled)?.file || property.images?.[0]?.file || property.image;

  return (
    <main className="min-h-screen pb-16">
      <nav className="container-custom py-4!" aria-label="breadcrumb">
        <BackButton href={ROUTES.HOME}>Back to properties</BackButton>
      </nav>

      <section className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <article className="lg:col-span-2 space-y-8">
            
            <section className="space-y-4 animate-slide-up" aria-labelledby="property-images-heading">
              
              {mainImage && (
                <figure className="glass rounded-3xl overflow-hidden">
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
                </figure>
              )}
              
              
              {property.images.length > 1 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.images.filter(img => img.enabled).slice(1, 4).map((image) => (
                    <figure 
                      key={image.idPropertyImage} 
                      className="glass rounded-2xl overflow-hidden relative h-40 md:h-48 hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                    >
                      <Image
                        src={image.file}
                        alt={property.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                    </figure>
                  ))}
                </div>
              )}
            </section>

            
            <section className="glass rounded-3xl p-8 space-y-6 animate-slide-up" aria-labelledby="property-info-heading">
              <header>
                <h1 id="property-info-heading" className="text-4xl font-bold text-foreground mb-3">
                  {property.name}
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {property.address}
                </p>
              </header>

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
            </section>

            
            <section className="glass rounded-3xl p-8 space-y-6 animate-slide-up" aria-labelledby="property-traces-heading">
              <header>
                <h2 id="property-traces-heading" className="text-2xl font-bold text-foreground flex items-center gap-2">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Transaction History
                </h2>
              </header>
              <Suspense fallback={
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <TraceSkeleton key={i} />
                  ))}
                </div>
              }>
                <PropertyTracesWrapper slug={slug} />
              </Suspense>
            </section>
          </article>

          
          <aside className="lg:col-span-1" aria-label="Owner Information">
            <div className="sticky top-24 space-y-6">
              <Suspense fallback={<OwnerCardSkeleton />}>
                <OwnerCard ownerId={property.idOwner} />
              </Suspense>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

async function PropertyTracesWrapper({ slug }: { slug: string }) {
  const traces = await getPropertyTraces(slug);
  return <PropertyTraces traces={traces} />;
}
