/**
 * Owner Badge Skeleton
 * Loading state for owner badge
 */

export function OwnerBadgeSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 glass rounded-xl animate-pulse">
      <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded" />
      </div>
    </div>
  );
}
