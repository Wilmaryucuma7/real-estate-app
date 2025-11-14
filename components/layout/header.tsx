/**
 * Header Component
 * Main navigation header
 */

import Link from 'next/link';
import { ROUTES } from '@/lib/config/constants';

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200 dark:border-slate-800">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href={ROUTES.HOME} className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
              RE
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground group-hover:text-blue-600 transition-colors">
                Real Estate
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Find your dream property
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href={ROUTES.HOME}
              className="text-sm font-medium text-foreground hover:text-blue-600 transition-colors"
            >
              Properties
            </Link>
            <Link
              href={ROUTES.OWNERS}
              className="text-sm font-medium text-foreground hover:text-blue-600 transition-colors"
            >
              Owners
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
