'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from './Button';
import type { Product } from './ProductCard';

type QuickViewModalProps = {
  product: Product | null;
  onClose: () => void;
  onAddToCart?: (product: Product) => void;
};

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const { currency, showBoth } = useCurrency();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const priceDisplay = formatPrice(product.priceUsd, currency, showBoth);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-dark)]">
          <Image
            src={product.image}
            alt={product.imageAlt ?? product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
            aria-label="Close quick view"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="p-6">
          {product.brand && (
            <p className="text-sm text-[var(--text-secondary)]">{product.brand}</p>
          )}
          <h2 id="quick-view-title" className="mt-1 font-heading text-2xl font-bold text-[var(--text-primary)]">
            {product.name}
          </h2>
          {(product.rating != null || product.reviewCount != null) && (
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {'★'.repeat(Math.round(product.rating ?? 0))}
              {'☆'.repeat(5 - Math.round(product.rating ?? 0))}{' '}
              {product.reviewCount != null && `(${product.reviewCount} reviews)`}
            </p>
          )}
          <p className="mt-3 font-mono text-2xl font-bold text-[var(--accent-cyan)]">
            {priceDisplay}
          </p>
          {product.onSale && product.wasPriceUsd != null && (
            <p className="text-sm text-[var(--text-disabled)] line-through">
              Was {formatPrice(product.wasPriceUsd, currency)}
            </p>
          )}
          {product.quickSpecs && (
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{product.quickSpecs}</p>
          )}
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {product.inStock ? (
              product.stockLeft != null && product.stockLeft <= 5 ? (
                <>Only {product.stockLeft} left in stock!</>
              ) : (
                'In Stock'
              )
            ) : (
              'Out of Stock'
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {onAddToCart && product.inStock && (
              <Button variant="addToCart" onClick={() => onAddToCart(product)}>
                Add to Cart
              </Button>
            )}
            <a
              href={`/shop/${product.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-button)] border-2 border-[var(--accent-cyan)] px-6 py-3 font-heading font-bold uppercase text-[var(--accent-cyan)] transition-colors hover:bg-[var(--accent-cyan)] hover:text-[var(--text-on-accent)]"
            >
              View Full Details
            </a>
          </div>
        </div>
      </div>
    </div>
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
