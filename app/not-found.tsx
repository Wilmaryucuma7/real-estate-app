
import Link from 'next/link';
import { Button } from '@/components/ui';
import { ROUTES } from '@/lib/config/constants';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <section className="text-center space-y-6 animate-slide-up px-4" aria-labelledby="not-found-heading">
        <header className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600 dark:text-blue-400">
            404
          </h1>
        </header>
        <h2 id="not-found-heading" className="text-4xl font-bold text-foreground">
          Page Not Found
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link href={ROUTES.HOME}>
            <Button size="lg">
              Go to Home
            </Button>
          </Link>
          <Link href={ROUTES.OWNERS}>
            <Button variant="outline" size="lg">
              View Owners
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
