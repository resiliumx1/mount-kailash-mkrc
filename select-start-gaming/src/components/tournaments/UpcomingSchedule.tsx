'use client';

import Image from 'next/image';
import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from '@/components/ui/Button';
import { upcomingTournaments } from '@/lib/mock-tournaments';

export function UpcomingSchedule() {
  const { currency, showBoth } = useCurrency();

  return (
    <section
      id="schedule"
      className="mx-auto max-w-5xl px-4 py-[var(--section-padding)]"
      aria-labelledby="schedule-heading"
    >
      <h2
        id="schedule-heading"
        className="mb-8 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Upcoming Tournaments
      </h2>
      <ul className="space-y-6">
        {upcomingTournaments.map((t) => (
          <li
            key={t.id}
            className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] md:flex-row"
          >
            <div className="relative h-40 w-full shrink-0 bg-[var(--bg-dark)] md:h-auto md:w-48">
              <Image
                src={t.image}
                alt={t.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 192px"
              />
              <span
                className={`absolute right-2 top-2 rounded px-2 py-0.5 text-xs font-bold uppercase ${
                  t.status === 'open'
                    ? 'bg-[var(--accent-green)] text-[var(--text-on-accent)]'
                    : 'bg-[var(--text-disabled)] text-[var(--text-primary)]'
                }`}
              >
                {t.status === 'open' ? 'Open' : 'Opens Soon'}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-4 md:p-6">
              <div>
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  {t.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {t.date} · {t.game} · {t.format}
                </p>
                <p className="mt-2 font-mono font-bold text-[var(--accent-cyan)]">
                  Prize: {formatPrice(t.prizeUsd, currency, showBoth)}
                </p>
              </div>
              <div className="mt-4">
                {t.status === 'open' ? (
                  <Button href="/tournaments#register" variant="primary">
                    Register
                  </Button>
                ) : (
                  <span className="inline-block rounded border border-[var(--surface-border)] px-4 py-2 text-sm text-[var(--text-secondary)]">
                    Opens Soon
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
