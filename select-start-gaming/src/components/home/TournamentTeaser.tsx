'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from '@/components/ui/Button';

const featuredTournament = {
  title: 'Caribbean Fortnite Championship',
  date: 'March 15-16, 2026',
  prizeUsd: 1000,
  spotsTotal: 32,
  spotsLeft: 12,
  image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop',
  imageAlt: 'Gaming tournament',
};

export function TournamentTeaser() {
  const { currency, showBoth } = useCurrency();
  const prizeDisplay = formatPrice(featuredTournament.prizeUsd, currency, showBoth);

  return (
    <section
      className="relative overflow-hidden py-[var(--section-padding)]"
      aria-labelledby="tournament-teaser-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#2d1b4e] via-[#1a0d2e] to-[var(--bg-dark)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <h2
          id="tournament-teaser-heading"
          className="mb-8 text-center font-heading text-sm font-semibold uppercase tracking-widest text-[var(--accent-cyan)]"
        >
          Upcoming Tournament Spotlight
        </h2>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[var(--radius-card)] border-2 border-[var(--accent-purple)] bg-[var(--surface)] shadow-xl">
          <div className="relative aspect-[2/1] w-full overflow-hidden bg-[var(--bg-dark)]">
            <Image
              src={featuredTournament.image}
              alt={featuredTournament.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)]/90 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-[var(--text-primary)]">
              <h3 className="font-heading text-2xl font-bold uppercase md:text-3xl">
                {featuredTournament.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {featuredTournament.date} · Prize Pool: {prizeDisplay}
              </p>
              <p className="mt-2 text-sm font-semibold text-[var(--accent-green)]">
                Spots Left: {featuredTournament.spotsLeft}/{featuredTournament.spotsTotal}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 p-6">
            <Button href="/tournaments" variant="primary">
              Register Now
            </Button>
            <Link
              href="/tournaments#schedule"
              className="font-heading text-sm font-semibold uppercase text-[var(--accent-cyan)] hover:underline"
            >
              View Full Tournament Schedule
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
