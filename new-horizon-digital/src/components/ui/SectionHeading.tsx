"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow?: string;
  headline: string;
  subhead?: string;
  className?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  headline,
  subhead,
  className = "",
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      {eyebrow && (
        <motion.p
          className="font-mono text-label text-accent uppercase tracking-widest mb-3"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        className="font-display font-bold text-3xl sm:text-4xl md:text-section text-text-primary tracking-tight"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
      >
        {headline}
      </motion.h2>
      {subhead && (
        <motion.p
          className="mt-4 text-body-lg text-text-secondary max-w-2xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {subhead}
        </motion.p>
      )}
    </div>
  );
}
