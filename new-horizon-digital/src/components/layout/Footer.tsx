"use client";

import Link from "next/link";
import { SITE, NAV_LINKS, STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-[var(--border-subtle)] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-1">
              <span className="font-display font-bold text-xl text-text-primary">New Horizon</span>
              <span className="font-display font-bold text-xl text-accent">Digital</span>
            </Link>
            <p className="mt-2 text-sm text-text-secondary font-mono">{SITE.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary">
            <a href={`mailto:${SITE.email}`} className="hover:text-accent transition-colors">
              {SITE.email}
            </a>
            <span>WhatsApp: {SITE.whatsapp}</span>
          </div>
          <div className="font-mono text-label text-text-secondary">
            <AnimatedCounter value={STATS.projectsThisMonth} /> projects completed this month
          </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-text-secondary">
          <p>© {new Date().getFullYear()} New Horizon Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
