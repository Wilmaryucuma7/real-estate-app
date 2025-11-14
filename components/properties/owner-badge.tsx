/**
 * Owner Badge Component
 * Displays owner information on property card (loaded with Suspense)
 */

import { getOwnerById } from '@/lib/api';
import { ROUTES } from '@/lib/config/constants';
import Link from 'next/link';
import Image from 'next/image';

interface OwnerBadgeProps {
  ownerId: string;
}

export async function OwnerBadge({ ownerId }: OwnerBadgeProps) {
  const owner = await getOwnerById(ownerId);

  return (
    <Link
      href={ROUTES.OWNER_PROPERTIES(owner.idOwner)}
      onClick={(e) => e.stopPropagation()}
      className="flex items-center gap-3 p-3 glass rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-smooth group"
    >
      <div className="relative h-10 w-10 rounded-full overflow-hidden flex-shrink-0">
        {owner.photo ? (
          <Image
            src={owner.photo}
            alt={owner.name}
            fill
            sizes="40px"
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
            {owner.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {owner.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          View properties
        </p>
      </div>

      <svg
        className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </Link>
  );
}
