"use client";

import { motion } from "framer-motion";

type WinCardProps = {
  date: string;
  description: string;
  tag: string;
  index: number;
};

export function WinCard({ date, description, tag, index }: WinCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="flex-shrink-0 flex items-start gap-3 rounded-card bg-bg-elevated border border-white/[0.06] p-4 min-w-[260px] max-w-[320px]"
    >
      <span className="relative flex h-2 w-2 mt-1.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <div>
        <p className="font-mono text-label text-text-secondary">{date}</p>
        <p className="text-text-primary text-sm mt-0.5">{description}</p>
        <span className="inline-block mt-2 text-xs text-accent font-mono">{tag}</span>
      </div>
    </motion.article>
  );
}
