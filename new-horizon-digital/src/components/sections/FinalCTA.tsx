"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QualifyingForm } from "@/components/ui/QualifyingForm";

export function FinalCTA() {
  return (
    <Section
      id="final-cta"
      variant="primary"
      className="relative overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-accent/10 via-accent/5 to-accent-coral/10 pointer-events-none"
        aria-hidden
      />
      <div className="relative z-10 text-center">
        <SectionHeading
          headline="Let's Find Out What's Costing You Customers"
          subhead="Book a free 30-minute strategy call. We'll audit your online presence, show you exactly where you're losing money, and map out a plan to fix it. No pitch. No pressure. Just clarity — whether you hire us or not."
          centered
        />
        <div className="mt-10">
          <QualifyingForm />
        </div>
      </div>
    </Section>
  );
}
