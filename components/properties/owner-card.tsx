/**
 * Owner Card Component
 * Displays detailed owner information (used in property detail page)
 */

import Image from 'next/image';
import Link from 'next/link';
import { getOwnerById } from '@/lib/api';
import { ROUTES } from '@/lib/config/constants';
import { formatDate } from '@/lib/utils/helpers';
import { Card } from '@/components/ui';

interface OwnerCardProps {
  ownerId: string;
}

export async function OwnerCard({ ownerId }: OwnerCardProps) {
  const owner = await getOwnerById(ownerId);

  return (
    <Card className="p-6 animate-slide-up">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        Property Owner
      </h3>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 rounded-full overflow-hidden shrink-0">
            {owner.photo ? (
              <Image
                src={owner.photo}
                alt={owner.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {owner.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-xl font-semibold text-foreground truncate">
              {owner.name}
            </p>
            {owner.birthday && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Born: {formatDate(owner.birthday)}
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
          <div className="flex items-start gap-2">
            <svg className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {owner.address}
            </p>
          </div>
        </div>

        <Link
          href={ROUTES.OWNER_PROPERTIES(owner.idOwner)}
          className="block w-full mt-4 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-xl font-medium transition-smooth"
        >
          View All Properties
        </Link>
      </div>
    </Card>
  );
}
