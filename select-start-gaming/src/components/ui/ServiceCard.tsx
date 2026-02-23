'use client';

import Link from 'next/link';
import { type ReactNode } from 'react';

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: ReactNode;
  hoverEffect?: 'lift' | 'pulse' | 'orbit' | 'rotate';
};

export function ServiceCard({
  title,
  description,
  href,
  cta,
  icon,
  hoverEffect = 'lift',
}: ServiceCardProps) {
  const effectClass =
    hoverEffect === 'pulse'
      ? 'hover:animate-pulse'
      : hoverEffect === 'orbit'
        ? 'hover:[animation:orbit_3s_ease-in-out_infinite]'
        : hoverEffect === 'rotate'
          ? 'hover:rotate-3'
          : 'hover:-translate-y-2';

  return (
    <Link
      href={href}
      className={`group relative flex flex-col items-center rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)]/80 p-6 backdrop-blur transition-all duration-300 hover:border-[var(--accent-cyan)] hover:shadow-[0_0_24px_rgba(0,240,255,0.15)] ${effectClass}`}
    >
      <div
        className="mb-4 flex h-16 w-16 items-center justify-center text-[var(--accent-cyan)] transition-colors group-hover:text-[var(--accent-green)]"
        aria-hidden
      >
        {icon}
      </div>
      <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-center text-sm text-[var(--text-secondary)]">
        {description}
      </p>
      <span className="mt-4 text-sm font-semibold uppercase tracking-wide text-[var(--accent-cyan)] group-hover:text-[var(--accent-green)]">
        {cta}
      </span>
    </Link>
  );
}
