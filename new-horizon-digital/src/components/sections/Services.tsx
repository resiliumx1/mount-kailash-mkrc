"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";

export function Services() {
  return (
    <Section id="services" variant="primary">
      <SectionHeading
        headline="We Don't Sell Services. We Fix Revenue Leaks."
        subhead="Every business has a different bottleneck. Here's how we eliminate yours — fast."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {SERVICES.map((s, i) => (
          <ServiceCard
            key={s.id}
            icon={s.icon}
            headline={s.headline}
            copy={s.copy}
            speed={s.speed}
            cta={s.cta}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}
