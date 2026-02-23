"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";
import { BUSINESS_TYPES } from "@/lib/constants";
import { ScarcityBadge } from "./ScarcityBadge";

export function QualifyingForm() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [pain, setPain] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const month = new Date().toLocaleString("en-US", { month: "long" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-card-lg bg-bg-elevated border border-accent/30 p-8 text-center"
      >
        <p className="font-display font-semibold text-xl text-text-primary">
          Thanks — we&apos;ll be in touch within 24 hours.
        </p>
        <p className="text-text-secondary mt-2">
          Check your email for next steps. We&apos;ll reach out to schedule your strategy call.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="rounded-card-lg bg-bg-elevated border border-accent/20 p-6 md:p-8 max-w-lg mx-auto space-y-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <ScarcityBadge className="block text-center mb-4" />
      <div>
        <label htmlFor="name" className="block text-sm text-text-secondary mb-2">
          Your Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-lg bg-bg-primary border border-white/10 text-text-primary py-3 px-4 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
          placeholder="Jane Smith"
        />
      </div>
      <div>
        <label htmlFor="businessType" className="block text-sm text-text-secondary mb-2">
          Business Type
        </label>
        <select
          id="businessType"
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          required
          className="w-full rounded-lg bg-bg-primary border border-white/10 text-text-primary py-3 px-4 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
        >
          <option value="">Select...</option>
          {BUSINESS_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="pain" className="block text-sm text-text-secondary mb-2">
          What&apos;s your biggest marketing headache right now?
        </label>
        <textarea
          id="pain"
          value={pain}
          onChange={(e) => setPain(e.target.value)}
          rows={3}
          className="w-full rounded-lg bg-bg-primary border border-white/10 text-text-primary py-3 px-4 focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-none"
          placeholder="e.g. We're missing bookings because we can't respond fast enough..."
        />
      </div>
      <Button type="submit" variant="primary" size="lg" className="w-full" pulse>
        Check Availability for {month} Projects →
      </Button>
    </motion.form>
  );
}
