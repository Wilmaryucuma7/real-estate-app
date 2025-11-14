/**
 * Owner Card Component
 * Displays owner information in a card format
 */

import Image from 'next/image';
import Link from 'next/link';
import { ROUTES } from '@/lib/config/constants';
import { formatDate } from '@/lib/utils/helpers';
import { Card } from '@/components/ui';
import type { OwnerDto } from '@/lib/types/api.types';

interface OwnerCardListProps {
  owner: OwnerDto;
}

export function OwnerCardList({ owner }: OwnerCardListProps) {
  return (
    <Link href={ROUTES.OWNER_PROPERTIES(owner.idOwner)}>
      <Card hover className="p-6 h-full">
        <div className="flex items-start gap-4">
          <div className="relative h-20 w-20 rounded-full overflow-hidden shrink-0">
            {owner.photo ? (
              <Image
                src={owner.photo}
                alt={owner.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                {owner.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-foreground mb-2 truncate">
              {owner.name}
            </h3>
            
            <div className="space-y-2">
              <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="truncate">{owner.address}</span>
              </p>
              
              {owner.birthday && (
                <p className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(owner.birthday)}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-end text-blue-600 dark:text-blue-400 text-sm font-medium">
              View properties
              <svg className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
