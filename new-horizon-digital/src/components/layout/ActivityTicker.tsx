"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ACTIVITY_TICKER } from "@/lib/constants";

type ActivityTickerProps = {
  visible: boolean;
};

export function ActivityTicker({ visible }: ActivityTickerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % ACTIVITY_TICKER.length);
    }, 4500);
    return () => clearInterval(t);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="hidden lg:flex items-center max-w-[280px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-label text-text-secondary truncate"
        >
          {ACTIVITY_TICKER[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
