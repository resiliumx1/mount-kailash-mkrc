'use client';

import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: wire to Mailchimp/Klaviyo or API route
  };

  return (
    <section
      className="relative overflow-hidden py-[var(--section-padding)]"
      aria-labelledby="newsletter-heading"
    >
      <div
        className="absolute inset-0 bg-gradient-to-r from-[var(--surface)] via-[var(--surface)]/95 to-[var(--surface)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%)`,
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h2
          id="newsletter-heading"
          className="font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
        >
          Join the Player&apos;s Club
        </h2>
        <p className="mt-3 text-[var(--text-secondary)]">
          Get exclusive deals, tournament alerts & gaming news
        </p>
        <p className="mt-2 text-sm font-semibold text-[var(--accent-green)]">
          Sign up & get 10% off your first purchase
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            className="min-h-[48px] flex-1 rounded-[var(--radius-button)] border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:border-[var(--accent-cyan)] focus:outline-none"
            aria-label="Email for newsletter"
          />
          <button
            type="submit"
            className="rounded-[var(--radius-button)] bg-[var(--accent-cyan)] px-8 py-3 font-heading font-bold uppercase text-[var(--text-on-accent)] transition-transform hover:scale-105"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-xs text-[var(--text-disabled)]">
          Unsubscribe anytime. We respect your privacy.
        </p>
      </div>
    </section>
  );
}
