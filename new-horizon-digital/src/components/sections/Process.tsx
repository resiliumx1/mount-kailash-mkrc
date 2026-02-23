"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgressTimeline } from "@/components/ui/ProgressTimeline";

export function Process() {
  return (
    <Section id="process" variant="primary">
      <SectionHeading
        headline="From First Call to Full Launch"
        subhead="No jargon. No endless meetings. No waiting months. Here's exactly what happens."
      />
      <ProgressTimeline />
    </Section>
  );
}
