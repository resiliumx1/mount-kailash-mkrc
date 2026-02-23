'use client';

import { useRef, useState, useEffect } from 'react';
import { ProductCard, type Product } from '@/components/ui/ProductCard';
import { featuredProducts } from '@/lib/mock-products';

type FeaturedProductsCarouselProps = {
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
};

export function FeaturedProductsCarousel({
  onQuickView,
  onAddToCart,
}: FeaturedProductsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section
      className="mx-auto max-w-7xl px-4 py-[var(--section-padding)]"
      aria-labelledby="featured-products-heading"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="featured-products-heading"
          className="font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
        >
          Featured Products
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] disabled:opacity-40 disabled:hover:border-[var(--surface-border)]"
            aria-label="Scroll carousel left"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] disabled:opacity-40 disabled:hover:border-[var(--surface-border)]"
            aria-label="Scroll carousel right"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="mt-6 flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-thin md:gap-8"
        style={{ scrollbarWidth: 'thin' }}
        role="region"
        aria-label="Featured products carousel"
      >
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="min-w-[280px] flex-shrink-0 md:min-w-[300px] lg:min-w-[320px]"
          >
            <ProductCard
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function ChevronLeft() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
