'use client';

import Image from 'next/image';
import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from './Button';

export type Product = {
  id: string;
  name: string;
  slug: string;
  brand?: string;
  priceUsd: number;
  image: string;
  imageAlt?: string;
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
  stockLeft?: number;
  onSale?: boolean;
  wasPriceUsd?: number;
  quickSpecs?: string;
};

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
};

export function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  const { currency, showBoth } = useCurrency();
  const priceDisplay = formatPrice(product.priceUsd, currency, showBoth);

  return (
    <article
      className="group relative rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--accent-cyan)] hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
      data-product-id={product.id}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[var(--bg-dark)]">
        <Image
          src={product.image}
          alt={product.imageAlt ?? product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.onSale && (
          <span className="absolute left-2 top-2 rounded bg-[var(--error)] px-2 py-0.5 text-xs font-bold uppercase text-white">
            Sale
          </span>
        )}
        {product.inStock && product.stockLeft != null && product.stockLeft <= 5 && (
          <span className="absolute right-2 top-2 rounded bg-[var(--warning)] px-2 py-0.5 text-xs font-bold text-[var(--text-on-accent)]">
            {product.stockLeft} left
          </span>
        )}
        {product.inStock && (product.stockLeft == null || product.stockLeft > 5) && (
          <span className="absolute right-2 top-2 rounded bg-[var(--success)]/90 px-2 py-0.5 text-xs font-medium text-[var(--text-on-accent)]">
            In Stock
          </span>
        )}
      </div>

      {product.brand && (
        <p className="mt-3 text-sm text-[var(--text-secondary)]">{product.brand}</p>
      )}
      <h3 className="mt-1 line-clamp-2 font-heading text-lg font-semibold text-[var(--text-primary)]">
        {product.name}
      </h3>

      {(product.rating != null || product.reviewCount != null) && (
        <p className="mt-1 text-sm text-[var(--text-secondary)]" aria-label={`Rating: ${product.rating ?? 0} out of 5`}>
          {'★'.repeat(Math.round(product.rating ?? 0))}
          {'☆'.repeat(5 - Math.round(product.rating ?? 0))}{' '}
          {product.reviewCount != null && `(${product.reviewCount})`}
        </p>
      )}

      <p className="mt-2 font-mono text-lg font-bold text-[var(--accent-cyan)]">
        {priceDisplay}
      </p>
      {product.onSale && product.wasPriceUsd != null && (
        <p className="text-sm text-[var(--text-disabled)] line-through">
          Was {formatPrice(product.wasPriceUsd, currency)}
        </p>
      )}

      {product.quickSpecs && (
        <p className="mt-1 text-xs text-[var(--text-secondary)] opacity-0 transition-opacity group-hover:opacity-100">
          {product.quickSpecs}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="rounded border border-[var(--surface-border)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
          >
            Quick View
          </button>
        )}
        {onAddToCart && (
          <Button variant="addToCart" onClick={() => onAddToCart(product)}>
            Add to Cart
          </Button>
        )}
      </div>
    </article>
  );
}
