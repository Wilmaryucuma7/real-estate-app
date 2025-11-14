/**
 * Not Found Page for Properties
 */

import Link from 'next/link';
import { Button } from '@/components/ui';
import { ROUTES } from '@/lib/config/constants';

export default function PropertyNotFound() {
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
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold text-foreground">
          Property Not Found
        </h1>
        
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          The property you're looking for doesn't exist or has been removed.
        </p>
        
        <div className="pt-4">
          <Link href={ROUTES.HOME}>
            <Button size="lg">
              Back to Properties
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
