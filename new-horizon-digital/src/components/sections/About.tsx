"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { STATS } from "@/lib/constants";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function About() {
  return (
    <Section id="about" variant="secondary">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <motion.h2
            className="font-display font-bold text-3xl md:text-section text-text-primary"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Built in the Caribbean. Powered by What&apos;s Next.
          </motion.h2>
          <motion.p
            className="mt-5 text-body-lg text-text-secondary"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            New Horizon Digital is a lean, senior team that uses AI the way it should be used — as a
            multiplier, not a gimmick. It&apos;s how we ship websites in 9 days that other agencies
            spend months on. It&apos;s how we manage entire marketing ecosystems without sacrificing
            quality. Based in Antigua, serving the Caribbean and North America.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <p className="font-display font-bold text-2xl text-accent">
                <AnimatedCounter value={STATS.projectsDelivered} />+
              </p>
              <p className="text-sm text-text-secondary">Projects Delivered</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-accent">{STATS.avgTurnaround}</p>
              <p className="text-sm text-text-secondary">Average Turnaround</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-accent">{STATS.clientRating}</p>
              <p className="text-sm text-text-secondary">Client Rating</p>
            </div>
          </motion.div>
        </div>
        <div className="rounded-card-lg bg-bg-elevated border border-white/[0.06] h-64 md:h-80 flex items-center justify-center">
          <p className="text-text-secondary text-sm font-mono">Visual placeholder</p>
        </div>
      </div>
    </Section>
  );
}
