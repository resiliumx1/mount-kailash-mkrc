'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: wire to Mailchimp/Klaviyo later
  };

  return (
    <footer className="border-t border-[var(--surface-border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-heading text-lg font-bold uppercase tracking-wide text-[var(--text-primary)]"
            >
              Select Start Gaming
            </Link>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Antigua&apos;s Ultimate Gaming & Tech Destination. Premium gear, pro repairs, epic tournaments.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
              Shop
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/shop" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=gaming-pcs" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  Gaming PCs
                </Link>
              </li>
              <li>
                <Link href="/shop?category=consoles" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  Consoles
                </Link>
              </li>
              <li>
                <Link href="/shop#bundles" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  Bundle Deals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
              Company
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/tournaments" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  Tournaments
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]">
                  About / Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
              Join the Player&apos;s Club
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Exclusive deals, tournament alerts & gaming news.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="min-h-[44px] flex-1 rounded-[var(--radius-button)] border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:border-[var(--accent-cyan)] focus:outline-none"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="rounded-[var(--radius-button)] bg-[var(--accent-cyan)] px-4 font-heading font-bold uppercase text-[var(--text-on-accent)] transition-transform hover:scale-105"
              >
                Sign Up
              </button>
            </form>
            <p className="mt-2 text-xs text-[var(--text-disabled)]">
              Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--surface-border)] pt-8">
          <div className="flex flex-wrap items-center gap-6">
            <span className="text-xs text-[var(--text-disabled)]">Secure payments</span>
            <span className="flex gap-2 text-[var(--text-secondary)]" aria-hidden>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>PayPal</span>
            </span>
          </div>
          <div className="flex gap-6">
            <Link href="/#privacy" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]">
              Privacy
            </Link>
            <Link href="/#terms" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]">
              Terms
            </Link>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[var(--text-disabled)]">
          © {new Date().getFullYear()} Select Start Gaming. Antigua & Barbuda.
        </p>
      </div>
    </footer>
  );
}
