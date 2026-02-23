'use client';

import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from '@/components/ui/Button';

const bundles = [
  {
    title: 'Streamer Starter Pack',
    description: 'Gaming PC + Webcam + Microphone + LED Lights',
    saveUsd: 200,
    priceUsd: 1299,
    slug: 'streamer-starter',
  },
  {
    title: 'Console Complete',
    description: 'PS5 + 2 Controllers + 3 Games + Headset',
    saveUsd: 150,
    priceUsd: 799,
    slug: 'console-complete',
  },
];

export function BundleDeals() {
  const { currency, showBoth } = useCurrency();

  return (
    <section
      id="bundles"
      className="mx-auto max-w-7xl px-4 py-8"
      aria-labelledby="bundles-heading"
    >
      <h2
        id="bundles-heading"
        className="mb-6 font-heading text-xl font-bold uppercase text-[var(--accent-purple)]"
      >
        Exclusive Bundles
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {bundles.map((b) => (
          <div
            key={b.slug}
            className="rounded-[var(--radius-card)] border-2 border-[var(--accent-purple)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent-cyan)] hover:shadow-[0_0_24px_rgba(0,240,255,0.15)]"
          >
            <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
              {b.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{b.description}</p>
            <p className="mt-3 text-sm font-semibold text-[var(--accent-green)]">
              Save {formatPrice(b.saveUsd, currency, showBoth)}
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-[var(--accent-cyan)]">
              {formatPrice(b.priceUsd, currency, showBoth)}
            </p>
            <Button href={`/shop?bundle=${b.slug}`} variant="primary" className="mt-4">
              View Bundle
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
