'use client';

import { Button } from '@/components/ui/Button';

export function TournamentsHero() {
  return (
    <section
      className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-4 py-20"
      aria-label="Tournaments hero"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#1a0d2e] via-[var(--bg-dark)] to-[var(--bg-dark)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 30%, rgba(0, 240, 255, 0.1) 0%, transparent 50%)`,
        }}
        aria-hidden
      />
      <div className="relative z-10 max-w-3xl text-center">
        <h1 className="font-heading text-[var(--text-h1)] font-bold text-[var(--text-primary)]">
          Select Start Gaming Tournaments
        </h1>
        <p className="mt-4 text-xl font-medium text-[var(--accent-cyan)]">
          Where Legends Are Made
        </p>
        <p className="mt-4 text-[var(--text-secondary)]">
          Compete in the Caribbean&apos;s most exciting gaming tournaments. Win cash prizes,
          earn bragging rights, and join our gaming community.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/tournaments#register" variant="primary">
            Register for Next Tournament
          </Button>
          <Button href="/tournaments#past" variant="secondary">
            View Past Champions
          </Button>
        </div>
      </div>
    </section>
  );
}
