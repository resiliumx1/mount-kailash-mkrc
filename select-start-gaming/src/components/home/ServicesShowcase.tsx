'use client';

import { ServiceCard } from '@/components/ui/ServiceCard';

const services = [
  {
    title: 'Gaming PCs & Laptops',
    description: 'Custom builds & pre-configured gaming rigs',
    href: '/shop?category=gaming-pcs',
    cta: 'Browse PCs',
    icon: <PcIcon />,
    hoverEffect: 'lift' as const,
  },
  {
    title: 'Console & Accessories',
    description: 'PS5, Xbox, Nintendo Switch + all accessories',
    href: '/shop?category=consoles',
    cta: 'Shop Consoles',
    icon: <ControllerIcon />,
    hoverEffect: 'rotate' as const,
  },
  {
    title: 'Repair Services',
    description: 'Expert repairs for PCs, consoles & mobile devices',
    href: '/#services',
    cta: 'Book Repair',
    icon: <RepairIcon />,
    hoverEffect: 'pulse' as const,
  },
  {
    title: 'Starlink Mini Rentals',
    description: 'Portable high-speed internet for events & travel',
    href: '/#services',
    cta: 'Rent Now',
    icon: <SatelliteIcon />,
    hoverEffect: 'orbit' as const,
  },
];

export function ServicesShowcase() {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-4 py-[var(--section-padding)]"
      aria-labelledby="services-heading"
    >
      <h2 id="services-heading" className="sr-only">
        Our Services
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}

function PcIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="8" y="12" width="48" height="32" rx="2" />
      <line x1="16" y1="48" x2="48" y2="48" />
      <line x1="28" y1="48" x2="32" y2="56" />
      <line x1="36" y1="48" x2="32" y2="56" />
      <rect x="28" y="20" width="8" height="6" rx="1" />
    </svg>
  );
}

function ControllerIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 32a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M44 28a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
      <path d="M32 20v-4" />
      <path d="M24 24h-4" />
      <path d="M40 24h4" />
      <path d="M20 40h24a8 8 0 0 0 8-8v-8a8 8 0 0 0-8-8H20a8 8 0 0 0-8 8v8a8 8 0 0 0 8 8Z" />
    </svg>
  );
}

function RepairIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M32 12 20 24l12 12 12-12L32 12Z" />
      <path d="M20 24H12a4 4 0 0 0-4 4v20a4 4 0 0 0 4 4h40a4 4 0 0 0 4-4V28a4 4 0 0 0-4-4h-8" />
      <path d="M32 36v16" />
      <path d="M24 44h16" />
    </svg>
  );
}

function SatelliteIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="32" cy="20" r="8" />
      <path d="M32 28v8" />
      <path d="m24 36-8 8" />
      <path d="m40 36 8 8" />
      <path d="M20 44h24" />
      <path d="M28 44v12" />
      <path d="M36 44v12" />
    </svg>
  );
}
