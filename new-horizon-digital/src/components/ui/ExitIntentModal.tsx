"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "nhd-exit-modal-shown";

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    const shown = sessionStorage.getItem(STORAGE_KEY);
    if (shown) return;

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= window.innerWidth) {
        setOpen(true);
        sessionStorage.setItem(STORAGE_KEY, "1");
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [mounted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md mx-4"
          >
            <div className="rounded-card-lg bg-bg-elevated border border-accent/30 shadow-glow-lg p-6 md:p-8">
              <button
                type="button"
                aria-label="Close"
                className="absolute top-4 right-4 p-2 text-text-secondary hover:text-text-primary"
                onClick={() => setOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <h3 className="font-display font-bold text-xl text-text-primary pr-8">
                Wait — Don&apos;t Leave Empty-Handed
              </h3>
              <p className="mt-2 text-text-secondary text-sm">
                Grab our free guide: <strong className="text-text-primary">The Caribbean Business Owner&apos;s Playbook to Ranking #1 on Google Maps in 30 Days</strong> (without paying for ads).
              </p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Your email"
                  className="w-full rounded-lg bg-bg-primary border border-white/10 text-text-primary py-3 px-4 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
                />
                <button
                  type="submit"
                  className="w-full gradient-cta text-bg-primary font-display font-semibold py-3 rounded-lg hover:opacity-95"
                >
                  Send Me the Playbook
                </button>
              </form>
              <p className="mt-3 text-xs text-text-secondary">
                No spam. Unsubscribe anytime. We respect your inbox.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
