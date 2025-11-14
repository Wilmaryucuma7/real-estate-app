/**
 * Properties Filter Component
 * Client-side filter controls for property search
 */

'use client';

import { useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input, Button } from '@/components/ui';
import { debounce } from '@/lib/utils/helpers';

export function PropertiesFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useState({
    name: searchParams.get('name') || '',
    address: searchParams.get('address') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  const updateURL = debounce((newFilters: typeof filters) => {
    const params = new URLSearchParams();
    
    if (newFilters.name) params.set('name', newFilters.name);
    if (newFilters.address) params.set('address', newFilters.address);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice);
    
    // Reset to page 1 when filters change
    params.set('page', '1');

    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });
  }, 500);

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      name: '',
      address: '',
      minPrice: '',
      maxPrice: '',
    };
    setFilters(resetFilters);
    startTransition(() => {
      router.push('/', { scroll: false });
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Filter Properties
        </h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            disabled={isPending}
          >
            Clear all
          </Button>
        )}
      </div>

      <Input
        label="Property Name"
        placeholder="Search by name..."
        value={filters.name}
        onChange={(e) => handleFilterChange('name', e.target.value)}
        disabled={isPending}
      />

      <Input
        label="Address"
        placeholder="Search by address..."
        value={filters.address}
        onChange={(e) => handleFilterChange('address', e.target.value)}
        disabled={isPending}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Min Price"
          type="number"
          placeholder="0"
          value={filters.minPrice}
          onChange={(e) => handleFilterChange('minPrice', e.target.value)}
          disabled={isPending}
        />

        <Input
          label="Max Price"
          type="number"
          placeholder="No limit"
          value={filters.maxPrice}
          onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
          disabled={isPending}
        />
      </div>

      {isPending && (
        <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Filtering...
        </div>
      )}
    </div>
  );
}
