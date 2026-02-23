"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/lib/constants";

const STORAGE_KEY = "nhd-whatsapp-dismissed";

export function WhatsAppChatWidget() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const wasDismissed = sessionStorage.getItem(STORAGE_KEY);
      if (wasDismissed) setDismissed(true);
    }
  }, []);

  useEffect(() => {
    if (dismissed || !mounted) return;
    const t = setTimeout(() => setExpanded(false), 8000);
    return () => clearTimeout(t);
  }, [expanded, dismissed, mounted]);

  const handleDismiss = () => {
    setExpanded(false);
    setDismissed(true);
    if (typeof window !== "undefined") sessionStorage.setItem(STORAGE_KEY, "1");
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded ? (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-[320px] rounded-card-lg bg-bg-elevated border border-white/[0.08] shadow-card overflow-hidden"
          >
            <div className="p-3 border-b border-white/[0.06] flex items-center justify-between">
              <span className="font-display font-semibold text-sm text-text-primary">
                See how we recover lost bookings
              </span>
              <button
                type="button"
                aria-label="Close"
                className="p-1 text-text-secondary hover:text-text-primary"
                onClick={handleDismiss}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-3 text-sm">
              <div className="flex justify-start">
                <div className="rounded-lg bg-bg-primary px-3 py-2 max-w-[85%]">
                  <p className="text-text-primary">
                    Hi Sarah — we noticed 3 visitors checked your booking page today but didn&apos;t reserve. Want the fix?
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="rounded-lg bg-accent/20 border border-accent/30 px-3 py-2 max-w-[85%]">
                  <p className="text-text-primary">YES! What&apos;s going on?</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="rounded-lg bg-bg-primary px-3 py-2 max-w-[85%]">
                  <p className="text-text-primary">
                    Slow load time + no instant response option. We can fix both by Friday.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-white/[0.06]">
              <a
                href={SITE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full gradient-cta text-bg-primary font-display font-semibold text-center py-2.5 rounded-lg hover:opacity-95 transition-opacity"
              >
                Get This For My Business →
              </a>
            </div>
          </motion.div>
        ) : (
          !dismissed && (
            <motion.div
              key="bubble"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-lg bg-bg-elevated border border-white/[0.08] px-3 py-2 shadow-card max-w-[200px]"
            >
              <p className="text-xs text-text-secondary">
                See how we recover lost bookings →
              </p>
            </motion.div>
          )
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-label="Open WhatsApp preview"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
        onClick={() => setExpanded((e) => !e)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white/90" />
        </span>
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.button>
    </div>
  );
}
