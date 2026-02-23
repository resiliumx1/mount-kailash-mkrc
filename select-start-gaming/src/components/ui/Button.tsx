'use client';

import Link from 'next/link';
import { type ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'addToCart';

const base =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-heading font-bold uppercase transition-all duration-300 min-h-[44px] min-w-[44px]';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-cyan-dark)] text-[var(--text-on-accent)] px-12 py-4 text-[var(--text-cta)] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 hover:shadow-[0_0_28px_rgba(0,240,255,0.5)]',
  secondary:
    'border-2 border-[var(--accent-green)] text-[var(--accent-green)] px-[46px] py-3.5 text-[var(--text-cta)] hover:bg-[var(--accent-green)] hover:text-[var(--text-on-accent)]',
  addToCart:
    'bg-[var(--accent-green)] text-[var(--text-on-accent)] px-6 py-3 text-[var(--text-cta)] hover:animate-pulse',
};

type Props = {
  variant?: ButtonVariant;
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
};

export function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  onClick,
  type = 'button',
}: Props) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
