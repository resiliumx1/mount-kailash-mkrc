"use client";

import { motion } from "framer-motion";
import { FluidSimulation } from "@/components/effects/FluidSimulation";
import { ROICalculator } from "@/components/ui/ROICalculator";
import { PathwayCard } from "@/components/ui/PathwayCard";
import { ScarcityBadge } from "@/components/ui/ScarcityBadge";
import { PATHWAYS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Hero background — canvas fluid (amber/coral) */}
      <div className="absolute inset-0 z-0">
        <FluidSimulation />
        <div
          className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-bg-primary/40 to-bg-primary"
          aria-hidden
        />
        <div className="noise-overlay absolute inset-0 z-[1]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 mx-auto max-w-6xl w-full">
        <motion.p
          className="font-mono text-label text-accent uppercase tracking-widest mb-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          AI-POWERED MARKETING & AUTOMATION · ANTIGUA & BARBUDA
        </motion.p>
        <motion.h1
          className="font-display font-bold text-hero-mobile sm:text-4xl md:text-hero-desktop text-text-primary max-w-4xl tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Your Competitor&apos;s Website Was Built in 2019. Yours Will Be Live Next Friday.
        </motion.h1>
        <motion.p
          className="mt-5 text-body-lg text-text-secondary max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          We build websites in 9 days, automate your operations in 14, and turn your marketing into a
          growth engine that never sleeps. If we miss the deadline, you don&apos;t pay.
        </motion.p>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <ROICalculator />
        </motion.div>

        <motion.div
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          {PATHWAYS.map((p, i) => (
            <PathwayCard
              key={p.id}
              icon={p.icon}
              title={p.title}
              subtext={p.subtext}
              href={p.href}
              index={i}
            />
          ))}
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <ScarcityBadge />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-label text-text-secondary">Scroll</span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-text-secondary/50 flex justify-center pt-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-accent" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
