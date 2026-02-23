"use client";

import { motion } from "framer-motion";

type TestimonialCardProps = {
  quote: string;
  attribution: string;
  stars: number;
  index: number;
};

export function TestimonialCard({ quote, attribution, stars, index }: TestimonialCardProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-card-lg bg-bg-elevated border border-white/[0.06] p-6 md:p-7 flex flex-col"
    >
      <span className="text-4xl text-accent/40 font-serif leading-none">&quot;</span>
      <p className="text-text-primary mt-2 flex-1">{quote}</p>
      <footer className="mt-4 pt-4 border-t border-white/[0.06]">
        <p className="text-text-secondary text-sm italic">{attribution}</p>
        <p className="text-accent mt-1 text-sm" aria-hidden>
          {"★".repeat(stars)}
        </p>
      </footer>
    </motion.blockquote>
  );
}
