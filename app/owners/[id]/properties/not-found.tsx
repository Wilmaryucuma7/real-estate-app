/**
 * Not Found Page for Owner
 */

import Link from 'next/link';
import { Button } from '@/components/ui';
import { ROUTES } from '@/lib/config/constants';

export default function OwnerNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6 animate-slide-up">
        <div className="mb-8">
          <svg
            className="mx-auto h-24 w-24 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold text-foreground">
          Owner Not Found
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          The owner you're looking for doesn't exist or has been removed.
        </p>
        
        <div className="pt-4">
          <Link href={ROUTES.OWNERS}>
            <Button size="lg">
              Back to Owners
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
