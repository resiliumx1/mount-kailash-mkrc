"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WatermarkText } from "@/components/ui/WatermarkText";
import { CASE_STUDIES } from "@/lib/constants";

export function Results() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const onScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth * 0.85 + 16;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, CASE_STUDIES.length - 1));
  }, []);

  return (
    <Section id="results" variant="secondary" className="relative overflow-hidden">
      <WatermarkText text="RESULTS" opacity={0.04} parallax={false} />
      <div className="relative z-10">
        <SectionHeading
          headline="The Numbers Don't Lie"
          subhead="Real results from real Caribbean businesses. Here's what happened."
        />

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((c, i) => (
            <motion.article
              key={c.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-card-lg bg-bg-elevated border border-white/[0.06] p-6 flex flex-col"
            >
              <span className="font-mono text-label text-accent">{c.tag}</span>
              <h3 className="font-display font-semibold text-lg text-text-primary mt-2">{c.client}</h3>
              <p className="text-sm text-text-secondary mt-3 italic">&quot;{c.pain}&quot;</p>
              <p className="text-sm text-text-primary mt-3">{c.built}</p>
              <div className="mt-auto pt-6 border-t border-white/[0.06]">
                <span className="font-display font-bold text-3xl text-accent">{c.result}</span>
                <span className="text-text-primary ml-1">{c.resultLabel}</span>
                <p className="text-text-secondary text-sm mt-1">{c.resultSecondary}</p>
                <a href="#final-cta" className="inline-block mt-3 text-sm text-accent font-medium hover:underline">
                  {c.cta}
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile: swipeable cards */}
        <div className="md:hidden relative">
          <div
            ref={containerRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 scrollbar-hide"
            style={{ scrollSnapType: "x mandatory" }}
            onScroll={onScroll}
          >
            {CASE_STUDIES.map((c) => (
              <article
                key={c.client}
                className="flex-shrink-0 w-[85vw] max-w-sm snap-center rounded-card-lg bg-bg-elevated border border-white/[0.06] p-5"
              >
                <span className="font-mono text-label text-accent">{c.tag}</span>
                <h3 className="font-display font-semibold text-lg text-text-primary mt-2">{c.client}</h3>
                <p className="text-sm text-text-secondary mt-3 italic">&quot;{c.pain}&quot;</p>
                <p className="text-sm text-text-primary mt-3">{c.built}</p>
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <span className="font-display font-bold text-2xl text-accent">{c.result}</span>
                  <span className="text-text-primary ml-1 text-sm">{c.resultLabel}</span>
                  <p className="text-text-secondary text-sm mt-1">{c.resultSecondary}</p>
                  <a href="#final-cta" className="inline-block mt-3 text-sm text-accent font-medium">
                    {c.cta}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {CASE_STUDIES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Case study ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${i === activeIndex ? "bg-accent" : "bg-white/30"}`}
                onClick={() => {
                  setActiveIndex(i);
                  const el = containerRef.current;
                  if (el) {
                    const cardWidth = el.offsetWidth * 0.85 + 16;
                    el.scrollTo({ left: i * cardWidth, behavior: "smooth" });
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
