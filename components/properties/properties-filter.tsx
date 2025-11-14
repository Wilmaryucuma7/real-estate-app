/**
 * Properties Filter Component
 * Client-side filter controls for property search
 */

'use client';

import { useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input, Button } from '@/components/ui';

export function PropertiesFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const [filters, setFilters] = useState({
    name: searchParams.get('name') || '',
    address: searchParams.get('address') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  const [priceError, setPriceError] = useState('');

  const applyFilters = () => {
    // Validar que maxPrice no sea menor que minPrice
    const min = parseFloat(filters.minPrice) || 0;
    const max = parseFloat(filters.maxPrice) || Infinity;
    
    if (max < min && filters.maxPrice !== '') {
      setPriceError('Max price cannot be less than min price');
      return;
    }
    
    setPriceError('');
    
    const params = new URLSearchParams();
    
    if (filters.name) params.set('name', filters.name);
    if (filters.address) params.set('address', filters.address);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    
    // Reset to page 1 when filters change
    params.set('page', '1');

    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });
  };

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters({ ...filters, [key]: value });
    setPriceError(''); // Limpiar error al cambiar valores
  };

  const handlePriceInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Solo permitir números positivos
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      handleFilterChange(e.target.name as keyof typeof filters, value);
    }
  };

  const handlePriceKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevenir signos negativos y caracteres especiales
    if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
    }
  };

  const handleNameInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Permite letras, números, espacios, puntos, comas y tildes
    // No permite caracteres especiales como * # @ $ % etc
    const value = e.target.value;
    const regex = /^[a-zA-Z0-9\s.,áéíóúÁÉÍÓÚñÑüÜ]*$/;
    if (value === '' || regex.test(value)) {
      handleFilterChange('name', value);
    }
  };

  const handleAddressInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Permite letras, números, espacios, puntos, comas, guiones, # y tildes
    // Típico para direcciones: "123 Main St #4, Apt. 2-B"
    const value = e.target.value;
    const regex = /^[a-zA-Z0-9\s.,#\-áéíóúÁÉÍÓÚñÑüÜ]*$/;
    if (value === '' || regex.test(value)) {
      handleFilterChange('address', value);
    }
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
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header con botón toggle para móvil */}
      <div className="flex items-center justify-between p-4 md:p-6">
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
          <span className="hidden sm:inline">Filter Properties</span>
          <span className="sm:hidden">Filters</span>
        </h2>
        
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              disabled={isPending}
              className="px-3 py-1.5 text-sm font-medium rounded-lg transition-all bg-red-500/20 text-red-600 hover:bg-red-500/30 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="hidden sm:inline">Clear all</span>
              <span className="sm:hidden">Clear</span>
            </button>
          )}
          
          {/* Toggle button - solo visible en móvil */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label={isOpen ? "Hide filters" : "Show filters"}
          >
            <svg
              className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Contenido de filtros - collapsible en móvil, siempre visible en desktop */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:block px-4 pb-4 md:px-6 md:pb-6 space-y-4`}>
        <Input
          label="Property Name"
          placeholder="Search by name..."
          value={filters.name}
          onChange={handleNameInput}
          disabled={isPending}
        />

        <Input
          label="Address"
          placeholder="Search by address..."
          value={filters.address}
          onChange={handleAddressInput}
          disabled={isPending}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Min Price"
            type="text"
            inputMode="numeric"
            name="minPrice"
            placeholder="0"
            prefix="$"
            value={filters.minPrice}
            onChange={handlePriceInput}
            onKeyDown={handlePriceKeyDown}
            disabled={isPending}
          />

          <Input
            label="Max Price"
            type="text"
            inputMode="numeric"
            name="maxPrice"
            placeholder="No limit"
            prefix="$"
            value={filters.maxPrice}
            onChange={handlePriceInput}
            onKeyDown={handlePriceKeyDown}
            disabled={isPending}
            error={priceError}
          />
        </div>

        {/* Botón de búsqueda */}
        <Button
          onClick={applyFilters}
          disabled={isPending}
          className="w-full"
        >
          {isPending ? (
            <div className="flex items-center justify-center gap-2">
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
          ) : (
            <div className="flex items-center justify-center gap-2">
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
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Search Properties
            </div>
          )}
        </Button>
      </div>
    </div>
  );
}
