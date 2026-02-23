"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ActivityTicker } from "./ActivityTicker";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 150], ["rgba(10, 10, 13, 0)", "rgba(28, 26, 34, 0.9)"]);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => {
      setScrolledPastHero(v > 400);
      setNavSolid(v > 120);
    });
    return () => unsub();
  }, [scrollY]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ backgroundColor: navBg }}
      >
        <div
          className={`absolute inset-0 pointer-events-none transition-all duration-300 ${
            navSolid ? "backdrop-blur-nav" : ""
          }`}
        />
        <nav className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 md:h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1 shrink-0">
            <span className="font-display font-bold text-lg text-text-primary">New Horizon</span>
            <span className="font-display font-bold text-lg text-accent">Digital</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <ActivityTicker visible={scrolledPastHero} />
            <Button href="#final-cta" variant="primary" size="sm">
              Check Availability
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-4">
            <Button href="#final-cta" variant="primary" size="sm" className="!min-h-[40px] !py-2 !px-4 text-sm">
              Check Availability
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              className="p-2 text-text-primary hover:text-accent transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M3 12h18M3 6h18M3 18h18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <motion.div
        className="fixed inset-0 z-40 lg:hidden bg-bg-primary/95 backdrop-blur-lg"
        initial={false}
        animate={{ opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "auto" : "none" }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex flex-col items-center justify-center min-h-screen gap-8 pt-20">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-xl text-text-primary hover:text-accent"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button href="#final-cta" variant="primary" size="lg" onClick={() => setMobileOpen(false)}>
            Check Availability
          </Button>
        </div>
      </motion.div>
    </>
  );
}
