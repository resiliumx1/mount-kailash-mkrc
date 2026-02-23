'use client';

import { useSearchParams } from 'next/navigation';
import { categories, brands } from '@/lib/mock-products';

type ShopFiltersProps = {
  onClose?: () => void;
  productCount: number;
  activeFilters: { category?: string; brand?: string; minPrice?: string; maxPrice?: string; sort?: string };
  onClearAll: () => void;
};

export function ShopFilters({
  onClose,
  productCount,
  activeFilters,
  onClearAll,
}: ShopFiltersProps) {
  const searchParams = useSearchParams();
  const hasActive = Object.values(activeFilters).some(Boolean);

  const buildUrl = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams?.toString() ?? '');
    Object.entries(updates).forEach(([k, v]) => {
      if (v == null || v === '') params.delete(k);
      else params.set(k, v);
    });
    return `?${params.toString()}`;
  };

  return (
    <aside
      className="flex flex-col gap-6 border-r border-[var(--surface-border)] bg-[var(--surface)] p-6 lg:min-w-[260px]"
      aria-label="Filter products"
    >
      {onClose && (
        <div className="flex items-center justify-between lg:hidden">
          <h2 className="font-heading text-lg font-semibold text-[var(--text-primary)]">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-2 text-[var(--text-secondary)] hover:bg-[var(--surface-border)] hover:text-[var(--text-primary)]"
            aria-label="Close filters"
          >
            <CloseIcon />
          </button>
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-[var(--text-secondary)]">Showing {productCount} products</p>
        {hasActive && (
          <button
            type="button"
            onClick={onClearAll}
            className="mt-2 text-sm text-[var(--accent-cyan)] hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      <div>
        <h3 className="mb-2 font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
          Category
        </h3>
        <ul className="space-y-1">
          <li>
            <a
              href={buildUrl({ ...activeFilters, category: undefined })}
              className={`block py-1 text-sm ${!activeFilters.category ? 'font-semibold text-[var(--accent-cyan)]' : 'text-[var(--text-primary)] hover:text-[var(--accent-cyan)]'}`}
            >
              All
            </a>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <a
                href={buildUrl({ ...activeFilters, category: c.id })}
                className={`block py-1 text-sm ${activeFilters.category === c.id ? 'font-semibold text-[var(--accent-cyan)]' : 'text-[var(--text-primary)] hover:text-[var(--accent-cyan)]'}`}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
          Brand
        </h3>
        <ul className="space-y-1">
          {brands.slice(0, 8).map((b) => (
            <li key={b}>
              <a
                href={buildUrl({ ...activeFilters, brand: activeFilters.brand === b.toLowerCase() ? undefined : b.toLowerCase() })}
                className={`block py-1 text-sm ${activeFilters.brand === b.toLowerCase() ? 'font-semibold text-[var(--accent-cyan)]' : 'text-[var(--text-primary)] hover:text-[var(--accent-cyan)]'}`}
              >
                {b}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
          Sort by
        </h3>
        <ul className="space-y-1">
          {[
            { value: '', label: 'Featured' },
            { value: 'newest', label: 'Newest' },
            { value: 'price-asc', label: 'Price: Low to High' },
            { value: 'price-desc', label: 'Price: High to Low' },
            { value: 'rating', label: 'Highest Rated' },
          ].map(({ value, label }) => (
            <li key={value || 'featured'}>
              <a
                href={buildUrl({ ...activeFilters, sort: value })}
                className={`block py-1 text-sm ${activeFilters.sort === value ? 'font-semibold text-[var(--accent-cyan)]' : 'text-[var(--text-primary)] hover:text-[var(--accent-cyan)]'}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
