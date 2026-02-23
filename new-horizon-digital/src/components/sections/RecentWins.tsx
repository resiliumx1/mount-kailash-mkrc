"use client";

import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WinCard } from "@/components/ui/WinCard";
import { RECENT_WINS } from "@/lib/constants";

export function RecentWins() {
  return (
    <Section id="recent-wins" variant="primary">
      <SectionHeading
        headline="Recent Wins"
        subhead="What we shipped this month."
      />
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:overflow-visible scrollbar-hide">
        {RECENT_WINS.map((w, i) => (
          <WinCard
            key={`${w.date}-${w.tag}-${i}`}
            date={w.date}
            description={w.description}
            tag={w.tag}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}
