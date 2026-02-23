'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/currency';
import { useCurrency } from '@/context/CurrencyContext';
import { Button } from '@/components/ui/Button';
import { currentTournament } from '@/lib/mock-tournaments';

export function TournamentSpotlight() {
  const { currency, showBoth } = useCurrency();
  const prizeDisplay = formatPrice(currentTournament.prizeUsd, currency, showBoth);

  return (
    <section
      className="mx-auto max-w-5xl px-4 py-[var(--section-padding)]"
      aria-labelledby="tournament-spotlight-heading"
    >
      <h2
        id="tournament-spotlight-heading"
        className="mb-6 text-center font-heading text-sm font-semibold uppercase tracking-widest text-[var(--accent-cyan)]"
      >
        Current Tournament
      </h2>
      <article className="overflow-hidden rounded-[var(--radius-card)] border-2 border-[var(--accent-cyan)] bg-[var(--surface)] shadow-xl">
        <div className="relative aspect-[2/1] w-full overflow-hidden bg-[var(--bg-dark)]">
          <Image
            src={currentTournament.image}
            alt={currentTournament.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 1024px"
          />
          <div className="absolute right-4 top-4 rounded bg-[var(--accent-green)] px-3 py-1 font-heading text-sm font-bold uppercase text-[var(--text-on-accent)]">
            {currentTournament.status === 'open' ? 'Open' : currentTournament.status}
          </div>
        </div>
        <div className="p-6 md:p-8">
          <h3 className="font-heading text-2xl font-bold uppercase text-[var(--text-primary)] md:text-3xl">
            {currentTournament.title}
          </h3>
          <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2">
            <div>
              <dt className="text-[var(--text-secondary)]">Format</dt>
              <dd className="font-medium text-[var(--text-primary)]">{currentTournament.format}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-secondary)]">Game</dt>
              <dd className="font-medium text-[var(--text-primary)]">{currentTournament.game}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-secondary)]">Date</dt>
              <dd className="font-medium text-[var(--text-primary)]">{currentTournament.date}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-secondary)]">Time</dt>
              <dd className="font-medium text-[var(--text-primary)]">{currentTournament.time}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-secondary)]">Location</dt>
              <dd className="font-medium text-[var(--text-primary)]">{currentTournament.location}</dd>
            </div>
          </dl>
          <div className="mt-6 rounded-lg bg-[var(--bg-dark)] p-4">
            <p className="font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
              Prize Pool: {prizeDisplay}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-[var(--text-primary)]">
              {currentTournament.placementPrizes.map(({ place, amountUsd }) => (
                <li key={place}>
                  {place === 1 ? '1st' : place === 2 ? '2nd' : '3rd'} Place: {formatPrice(amountUsd, currency)}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            Registration Status: <span className="font-semibold text-[var(--accent-green)]">OPEN</span>
            {' · '}
            Spots: {currentTournament.spotsRegistered}/{currentTournament.spotsTotal} · Deadline: {currentTournament.deadline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button href="/tournaments#register" variant="primary">
              Register Now
            </Button>
            <span className="flex gap-4 text-sm">
              <Link href="/tournaments#rules" className="text-[var(--accent-cyan)] hover:underline">
                Rules
              </Link>
              <Link href="/tournaments#discord" className="text-[var(--accent-cyan)] hover:underline">
                Discord Server
              </Link>
              <Link href="/tournaments#faq" className="text-[var(--accent-cyan)] hover:underline">
                FAQ
              </Link>
            </span>
          </div>
        </div>
      </article>
    </section>
  );
}
