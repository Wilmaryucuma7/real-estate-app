/**
 * Property Traces Component
 * Displays transaction history for a property
 */

import { formatCurrency, formatDateShort } from '@/lib/utils/helpers';
import { EmptyState } from '@/components/ui';
import type { PropertyTraceDto } from '@/lib/types/api.types';

interface PropertyTracesProps {
  traces: PropertyTraceDto[];
}

export function PropertyTraces({ traces }: PropertyTracesProps) {
  if (traces.length === 0) {
    return (
      <EmptyState
        icon={
          <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
        title="No transaction history"
        description="There are no recorded transactions for this property yet."
      />
    );
  }

  return (
    <div className="space-y-4">
      {traces.map((trace) => (
        <div
          key={trace.idPropertyTrace}
          className="glass rounded-xl p-5 hover:shadow-lg transition-smooth"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-foreground text-lg">
                {trace.name}
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {formatDateShort(trace.dateSale)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Sale Value</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {formatCurrency(trace.value)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Tax</p>
              <p className="text-xl font-bold text-slate-700 dark:text-slate-300">
                {formatCurrency(trace.tax)}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">Total Amount</span>
              <span className="text-lg font-bold text-foreground">
                {formatCurrency(trace.value + trace.tax)}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
