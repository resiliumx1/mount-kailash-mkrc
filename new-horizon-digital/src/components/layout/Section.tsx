"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "elevated";
  innerClassName?: string;
  noPadding?: boolean;
};

const bgMap = {
  primary: "bg-bg-primary",
  secondary: "bg-bg-secondary",
  elevated: "bg-bg-elevated",
};

export function Section({
  id,
  children,
  className = "",
  variant = "primary",
  innerClassName = "",
  noPadding,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${bgMap[variant]} ${noPadding ? "" : "py-section-y-mobile md:py-section-y"} ${className}`}
    >
      <motion.div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${innerClassName}`}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
