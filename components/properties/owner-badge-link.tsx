/**
 * Owner Badge Link Component
 * Client component wrapper for owner badge with click handling
 */

'use client';

import { useRouter } from 'next/navigation';
import { ReactNode, MouseEvent } from 'react';

interface OwnerBadgeLinkProps {
  href: string;
  children: ReactNode;
}

export function OwnerBadgeLink({ href, children }: OwnerBadgeLinkProps) {
  const router = useRouter();

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(href);
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-3 p-3 glass rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-smooth group cursor-pointer"
    >
      {children}
    </div>
  );
}
