/**
 * Global Error Boundary
 * Handles errors at the root level
 */

'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">
          <div className="glass rounded-3xl p-8 max-w-lg w-full text-center space-y-6 animate-slide-up">
            <div className="mb-4">
              <svg
                className="mx-auto h-16 w-16 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-foreground">
              Something Went Wrong
            </h1>

            <p className="text-slate-600 dark:text-slate-400">
              We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
            </p>

            {error.digest && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Error ID: {error.digest}
              </p>
            )}

            <div className="flex items-center justify-center gap-4 pt-4">
              <Button onClick={reset} size="lg">
                Try Again
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.location.href = '/'}
              >
                Go Home
              </Button>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
