"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";

export function ProgressTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const fillWidth = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ["0%", "20%", "40%", "60%", "80%", "100%"]
  );

  const launchPulse = useTransform(scrollYProgress, [0.9, 0.95], [0, 1]);

  return (
    <div ref={sectionRef} className="relative">
      {/* Desktop: horizontal progress bar */}
      <div className="hidden md:block mb-12">
        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full gradient-cta"
            style={{ width: fillWidth }}
          />
        </div>
        <div className="flex justify-between mt-2 font-mono text-label text-text-secondary">
          <span>Day 1</span>
          <span>Day 3</span>
          <span>Day 5</span>
          <span>Day 7</span>
          <span>Day 9 · Launch</span>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-8 md:space-y-10">
        {PROCESS_STEPS.map((step) => (
          <motion.div
            key={step.day}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="rounded-card-lg bg-bg-elevated border border-white/[0.06] p-6"
          >
            <span className="font-mono text-label text-accent">{step.day}</span>
            <h3 className="font-display font-semibold text-xl text-text-primary mt-2">{step.label}</h3>
            <p className="text-text-secondary mt-2">{step.copy}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-10 flex justify-center"
        style={{ opacity: launchPulse }}
      >
        <a
          href="#final-cta"
          className="gradient-cta text-bg-primary font-display font-semibold px-8 py-4 rounded-pill shadow-glow hover:shadow-glow-lg transition-all animate-pulse-glow"
        >
          Start Your 9-Day Countdown →
        </a>
      </motion.div>
    </div>
  );
}
