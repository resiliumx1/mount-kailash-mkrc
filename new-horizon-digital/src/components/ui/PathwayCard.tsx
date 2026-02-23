"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type PathwayCardProps = {
  icon: string;
  title: string;
  subtext: string;
  href: string;
  index: number;
};

const icons: Record<string, React.ReactNode> = {
  calendar: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  clock: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  eye: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

export function PathwayCard({ icon, title, subtext, href, index }: PathwayCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
    >
      <Link href={href}>
        <motion.div
          className="group relative rounded-card-lg bg-bg-elevated border border-white/[0.06] p-5 md:p-6 h-full flex flex-col transition-colors hover:border-accent/30 hover:shadow-glow"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
        >
          <div className="text-accent mb-3 [&_svg]:w-6 [&_svg]:h-6">
            {icons[icon] ?? icons.calendar}
          </div>
          <h3 className="font-display font-semibold text-lg text-text-primary group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-sm text-text-secondary mt-1">{subtext}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent font-medium">
            Choose
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </motion.div>
      </Link>
    </motion.div>
  );
}
