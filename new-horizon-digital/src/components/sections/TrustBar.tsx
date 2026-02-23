"use client";

import { motion } from "framer-motion";

const LOGOS = Array.from({ length: 6 }, (_, i) => `Sector ${i + 1}`);

export function TrustBar() {
  return (
    <section className="py-8 md:py-10 bg-bg-secondary border-y border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.p
          className="text-center text-sm text-text-secondary max-w-2xl mx-auto mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by tourism, hospitality, wellness, real estate, and retail businesses across
          Antigua, St. Lucia, Barbados, and the wider Caribbean
        </motion.p>
        <motion.div
          className="flex items-center justify-center gap-10 md:gap-16 flex-wrap"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {LOGOS.map((label, i) => (
            <div
              key={i}
              className="h-8 w-20 bg-white/[0.04] rounded flex items-center justify-center text-text-secondary/50 text-xs font-mono"
              aria-hidden
            >
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
