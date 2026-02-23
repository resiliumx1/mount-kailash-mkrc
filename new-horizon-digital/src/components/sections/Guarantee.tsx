"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WatermarkText } from "@/components/ui/WatermarkText";

export function Guarantee() {
  return (
    <Section id="guarantee" variant="secondary" className="relative overflow-hidden">
      <WatermarkText text="9" opacity={0.06} parallax />
      <div className="relative z-10">
        <SectionHeading
          headline="Your Website Launches in 9 Days. Or You Don't Pay."
          className="max-w-3xl"
        />
        <div className="max-w-2xl space-y-5 text-body-lg text-text-secondary">
          <p>
            We don&apos;t do &quot;scope creep.&quot; We don&apos;t do &quot;just one more week.&quot;
            We don&apos;t do &quot;Caribbean time.&quot;
          </p>
          <p>
            Here&apos;s how it works: you sign off, we start building. Nine days later, your website
            is live — designed to convert, optimized for speed, and ready to start generating leads.
            If we miss the deadline, the entire project is free.
          </p>
          <p className="text-text-primary font-medium">
            We&apos;ve delivered 150+ projects on time. This one will be no different.
          </p>
        </div>
        <div className="mt-8 p-4 rounded-card border border-accent/30 bg-bg-elevated/50 inline-block">
          <p className="font-display font-semibold text-accent">
            ️ 9 days from kickoff to launch — guaranteed.
          </p>
        </div>
        <div className="mt-10">
          <Button href="#process" variant="primary" size="lg">
            See Your 9-Day Timeline →
          </Button>
        </div>
      </div>
    </Section>
  );
}
