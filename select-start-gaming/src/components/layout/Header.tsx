'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCurrency } from '@/context/CurrencyContext';
import type { Currency } from '@/lib/currency';

const shopCategories = [
  { label: 'Gaming PCs', href: '/shop?category=gaming-pcs' },
  { label: 'Consoles', href: '/shop?category=consoles' },
  { label: 'Components', href: '/shop?category=components' },
  { label: 'Peripherals', href: '/shop?category=peripherals' },
  { label: 'Games', href: '/shop?category=games' },
  { label: 'Accessories', href: '/shop?category=accessories' },
];

const shopBrands = [
  { label: 'ASUS', href: '/shop?brand=asus' },
  { label: 'MSI', href: '/shop?brand=msi' },
  { label: 'Razer', href: '/shop?brand=razer' },
  { label: 'Logitech', href: '/shop?brand=logitech' },
  { label: 'Corsair', href: '/shop?brand=corsair' },
];

const services = [
  { label: 'Computer Repairs', href: '/#services' },
  { label: 'Custom PC Builds', href: '/#services' },
  { label: 'Starlink Mini Rentals', href: '/#services' },
  { label: 'Trade-In Program', href: '/#services' },
  { label: 'Gift Cards', href: '/shop' },
];

export function Header() {
  const { currency, setCurrency } = useCurrency();
  const [shopOpen, setShopOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCurrency = () => setCurrency(currency === 'USD' ? 'XCD' : 'USD');

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--surface-border)] bg-[var(--bg-dark)]/95 backdrop-blur">
      <a href="#main" className="skip-to-main">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="font-heading text-xl font-bold uppercase tracking-wide text-[var(--text-primary)] md:text-2xl"
        >
          Select Start Gaming
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 font-heading font-semibold uppercase text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
              aria-expanded={shopOpen}
              aria-haspopup="true"
            >
              Shop
              <span className="text-sm">▼</span>
            </button>
            {shopOpen && (
              <div className="absolute left-0 top-full mt-1 w-[480px] rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] p-6 shadow-xl">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase text-[var(--text-secondary)]">
                      Categories
                    </p>
                    <ul className="space-y-1">
                      {shopCategories.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase text-[var(--text-secondary)]">
                      Brands
                    </p>
                    <ul className="space-y-1">
                      {shopBrands.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase text-[var(--text-secondary)]">
                      Featured
                    </p>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          href="/shop?sort=newest"
                          className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                        >
                          New Arrivals
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/shop?sort=bestsellers"
                          className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                        >
                          Best Sellers
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/shop?sale=1"
                          className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                        >
                          Sale Items
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/shop#bundles"
                          className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                        >
                          Bundle Deals
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/tournaments"
            className="font-heading font-semibold uppercase text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
          >
            Tournaments
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 font-heading font-semibold uppercase text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <span className="text-sm">▼</span>
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full mt-1 w-56 rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] py-2 shadow-xl">
                <ul className="space-y-0">
                  {services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="block px-4 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--surface-border)] hover:text-[var(--accent-cyan)]"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link
            href="/#about"
            className="font-heading font-semibold uppercase text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
          >
            About / Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            className="rounded p-2 text-[var(--text-primary)] hover:bg-[var(--surface)] hover:text-[var(--accent-cyan)]"
            aria-label="Search"
          >
            <SearchIcon />
          </Link>
          <Link
            href="/shop#cart"
            className="relative rounded p-2 text-[var(--text-primary)] hover:bg-[var(--surface)] hover:text-[var(--accent-cyan)]"
            aria-label="Cart"
          >
            <CartIcon />
          </Link>
          <Link
            href="/#account"
            className="rounded p-2 text-[var(--text-primary)] hover:bg-[var(--surface)] hover:text-[var(--accent-cyan)]"
            aria-label="Account"
          >
            <AccountIcon />
          </Link>
          <button
            type="button"
            onClick={toggleCurrency}
            className="rounded-lg border border-[var(--surface-border)] px-3 py-1.5 font-mono text-sm font-bold text-[var(--text-primary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
            aria-label={`Display prices in ${currency}. Click to switch to ${(currency === 'USD' ? 'XCD' : 'USD') as Currency}`}
          >
            {currency}
          </button>
        </div>

        <button
          type="button"
          className="rounded p-2 text-[var(--text-primary)] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Open menu"
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--surface-border)] bg-[var(--surface)] lg:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
            <Link
              href="/"
              className="py-2 font-heading font-semibold text-[var(--text-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className="py-2 font-heading font-semibold text-[var(--text-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/tournaments"
              className="py-2 font-heading font-semibold text-[var(--text-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              Tournaments
            </Link>
            <Link
              href="/#services"
              className="py-2 font-heading font-semibold text-[var(--text-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/#about"
              className="py-2 font-heading font-semibold text-[var(--text-primary)]"
              onClick={() => setMobileOpen(false)}
            >
              About / Contact
            </Link>
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--surface-border)] pt-4">
              <span className="text-sm text-[var(--text-secondary)]">Prices in:</span>
              <button
                type="button"
                onClick={() => {
                  setCurrency('USD');
                  setMobileOpen(false);
                }}
                className={currency === 'USD' ? 'font-bold text-[var(--accent-cyan)]' : 'text-[var(--text-secondary)]'}
              >
                USD
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrency('XCD');
                  setMobileOpen(false);
                }}
                className={currency === 'XCD' ? 'font-bold text-[var(--accent-cyan)]' : 'text-[var(--text-secondary)]'}
              >
                XCD
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
