"use client";

import { useScroll, useTransform } from "framer-motion";

/**
 * Returns progress 0-1 for a section based on scroll position.
 * sectionRef should be the container element for the Process section.
 */
export function useScrollProgress(sectionRef: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const fillProgress = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.55, 0.75, 0.95, 1], [0, 0.2, 0.4, 0.6, 0.8, 1, 1]);
  const stepIndex = useTransform(scrollYProgress, [0, 0.12, 0.3, 0.5, 0.7, 0.9], [0, 1, 2, 3, 4, 5]);

  return { scrollYProgress, fillProgress, stepIndex };
}
