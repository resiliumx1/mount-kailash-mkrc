"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type ServiceCardProps = {
  icon: string;
  headline: string;
  copy: string;
  speed: string;
  cta: string;
  index: number;
};

const iconMap: Record<string, React.ReactNode> = {
  message: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  map: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  globe: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  instagram: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  zap: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  trending: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
};

export function ServiceCard({ icon, headline, copy, speed, cta, index }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group rounded-card-lg bg-bg-elevated border border-white/[0.06] p-6 md:p-7 hover:border-accent/25 hover:shadow-glow transition-shadow"
    >
      <div className="text-accent mb-4 [&_svg]:w-7 [&_svg]:h-7">
        {iconMap[icon] ?? iconMap.globe}
      </div>
      <h3 className="font-display font-semibold text-xl text-text-primary mb-2">{headline}</h3>
      <p className="text-text-secondary text-body mb-4">{copy}</p>
      <p className="font-mono text-label text-accent mb-4">{speed}</p>
      <Link
        href="#final-cta"
        className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
      >
        {cta}
      </Link>
    </motion.article>
  );
}
