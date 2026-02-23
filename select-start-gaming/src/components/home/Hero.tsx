'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg-dark)] px-4 py-20"
      aria-label="Hero"
    >
      {/* Background: dark gradient with subtle geometric pattern */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[var(--bg-dark)] via-[var(--bg-dark)] to-[#0d1220]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(0, 240, 255, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(57, 255, 20, 0.06) 0%, transparent 50%)`,
        }}
        aria-hidden
      />

      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        <p className="mb-2 font-heading text-sm font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
          Antigua&apos;s Ultimate Gaming & Tech Destination
        </p>
        <h1 className="font-heading text-[var(--text-h1)] font-bold leading-tight text-[var(--text-primary)]">
          Level Up Your Gaming Experience
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--text-secondary)] md:text-xl">
          Premium Gaming PCs | Latest Consoles | Pro Repairs | Epic Tournaments
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/shop" variant="primary">
            Shop Now
          </Button>
          <Button href="/tournaments" variant="secondary">
            Join Next Tournament
          </Button>
        </div>
        <a
          href="#trust-bar"
          className="mt-16 flex flex-col items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-cyan)]"
          aria-label="Scroll to explore"
        >
          <span>Scroll to Explore</span>
          <svg
            className="h-6 w-6 animate-bounce"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
