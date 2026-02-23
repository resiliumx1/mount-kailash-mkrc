"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

const LOSS_MAP: Record<string, number> = {
  "under-1": 0,
  "1-4": 0.15,
  "4-24": 0.4,
  "over-24": 0.65,
};

export function ROICalculator() {
  const [leads, setLeads] = useState(50);
  const [value, setValue] = useState(200);
  const [response, setResponse] = useState<keyof typeof LOSS_MAP>("4-24");

  const lostRevenue = useMemo(() => {
    const loss = LOSS_MAP[response] ?? 0.4;
    return Math.round(leads * value * loss);
  }, [leads, value, response]);

  return (
    <motion.div
      className="rounded-card-lg bg-bg-elevated border border-white/[0.06] p-5 md:p-6 max-w-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <p className="font-display font-semibold text-text-primary mb-4">
        See how much revenue you&apos;re losing right now
      </p>
      <div className="space-y-5">
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            Monthly leads you get: <span className="text-accent font-mono">{leads}</span>
          </label>
          <input
            type="range"
            min={10}
            max={500}
            value={leads}
            onChange={(e) => setLeads(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none bg-bg-primary accent-accent"
          />
        </div>
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            Average booking/sale value: <span className="text-accent font-mono">${value}</span>
          </label>
          <input
            type="range"
            min={50}
            max={2000}
            step={50}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none bg-bg-primary accent-accent"
          />
        </div>
        <div>
          <label className="block text-sm text-text-secondary mb-2">
            How fast do you respond to inquiries?
          </label>
          <select
            value={response}
            onChange={(e) => setResponse(e.target.value as keyof typeof LOSS_MAP)}
            className="w-full rounded-lg bg-bg-primary border border-white/10 text-text-primary py-2.5 px-3 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none"
          >
            <option value="under-1">Under 1 hour</option>
            <option value="1-4">1-4 hours</option>
            <option value="4-24">4-24 hours</option>
            <option value="over-24">Longer than 24 hours</option>
          </select>
        </div>
        <div className="pt-2">
          <p className="text-text-secondary text-sm mb-1">You&apos;re losing approximately</p>
          <motion.p
            key={lostRevenue}
            initial={{ scale: 1.05, color: "var(--accent)" }}
            animate={{ scale: 1, color: "var(--accent)" }}
            className="font-display font-bold text-2xl md:text-3xl text-accent"
          >
            ${lostRevenue.toLocaleString()}/month
          </motion.p>
          <p className="text-text-secondary text-sm mt-1">in missed revenue</p>
        </div>
        <Button href="#final-cta" variant="primary" size="lg" className="w-full" pulse>
          Fix This in 14 Days →
        </Button>
      </div>
    </motion.div>
  );
}
