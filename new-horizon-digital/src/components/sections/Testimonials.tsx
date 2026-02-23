"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <Section id="testimonials" variant="secondary">
      <SectionHeading headline="Don't Take Our Word for It" centered />
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard
            key={i}
            quote={t.quote}
            attribution={t.attribution}
            stars={t.stars}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}
