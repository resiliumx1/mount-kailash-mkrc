"use client";

import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const [pastCta, setPastCta] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => {
      setVisible(v > 500);
      const ctaEl = document.getElementById("final-cta");
      if (ctaEl) {
        const rect = ctaEl.getBoundingClientRect();
        setPastCta(rect.top < window.innerHeight * 0.5);
      }
    });
    return () => unsub();
  }, [scrollY]);

  const show = visible && !pastCta;

  const scrollToCta = () => {
    document.getElementById("final-cta")?.scrollIntoView({ behavior: "smooth" });
  };

  const month = new Date().toLocaleString("en-US", { month: "long" });

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-accent/20 bg-bg-elevated/90 backdrop-blur-nav safe-area-pb"
      initial={{ y: 100 }}
      animate={{ y: show ? 0 : 100 }}
      transition={{ type: "spring", damping: 25 }}
    >
      <button
        type="button"
        onClick={scrollToCta}
        className="w-full py-4 px-4 font-display font-semibold text-accent text-center"
      >
        Check {month} Availability
      </button>
    </motion.div>
  );
}
