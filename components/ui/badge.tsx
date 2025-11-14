/**
 * Badge Component
 * Small label for tags and status indicators
 */

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
      primary: 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100',
      success: 'bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100',
      warning: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100',
      danger: 'bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
