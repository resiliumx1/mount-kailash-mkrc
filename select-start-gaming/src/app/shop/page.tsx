'use client';

import { useCallback, useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShopHero } from '@/components/shop/ShopHero';
import { ShopFilters } from '@/components/shop/ShopFilters';
import { BundleDeals } from '@/components/shop/BundleDeals';
import { ProductCard } from '@/components/ui/ProductCard';
import { QuickViewModal } from '@/components/ui/QuickViewModal';
import { getAllProducts } from '@/lib/mock-products';
import type { Product } from '@/components/ui/ProductCard';

const categoriesByIndex: Record<number, string> = {
  0: 'gaming-pcs',
  1: 'consoles',
  2: 'peripherals',
  3: 'peripherals',
  4: 'peripherals',
  5: 'peripherals',
  6: 'consoles',
  7: 'consoles',
  8: 'components',
  9: 'peripherals',
  10: 'components',
  11: 'components',
};


function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams?.get('category') ?? '';
  const brand = searchParams?.get('brand') ?? '';
  const sort = searchParams?.get('sort') ?? '';
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const activeFilters = useMemo(
    () => ({ category: category || undefined, brand: brand || undefined, sort: sort || undefined }),
    [category, brand, sort]
  );

  const products = useMemo(() => {
    let list = getAllProducts();
    if (category) {
      list = list.filter((_, i) => categoriesByIndex[i] === category);
    }
    if (brand) {
      list = list.filter((p) => p.brand?.toLowerCase() === brand);
    }
    if (sort === 'newest') {
      list = [...list].reverse();
    }
    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sort === 'rating') {
      list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return list;
  }, [category, brand, sort]);

  const clearAll = useCallback(() => {
    window.history.replaceState({}, '', '/shop');
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    setQuickViewProduct(null);
  }, []);

  return (
    <>
      <ShopHero />
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-2 font-heading text-sm font-semibold uppercase text-[var(--text-primary)]"
          >
            Filters
          </button>
          <p className="text-sm text-[var(--text-secondary)]">
            Showing {products.length} products
          </p>
        </div>

        {filterDrawerOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            onClick={() => setFilterDrawerOpen(false)}
            aria-hidden
          />
        )}
        <div
          className={`fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] overflow-y-auto bg-[var(--surface)] shadow-xl transition-transform duration-300 lg:hidden ${
            filterDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <ShopFilters
            productCount={products.length}
            activeFilters={activeFilters}
            onClearAll={clearAll}
            onClose={() => setFilterDrawerOpen(false)}
          />
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden shrink-0 lg:block lg:w-64">
            <ShopFilters
              productCount={products.length}
              activeFilters={activeFilters}
              onClearAll={clearAll}
            />
          </aside>
          <div className="min-w-0 flex-1">
            <BundleDeals />
            <div className="grid grid-cols-2 gap-4 py-8 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--surface-border)] py-6">
          <p className="text-center text-sm text-[var(--text-secondary)]">
            Free shipping on orders over $200 USD / $540 XCD · 30-day returns · Secure payment
          </p>
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-[var(--text-secondary)]">Loading...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
