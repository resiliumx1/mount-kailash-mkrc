'use client';

import Image from 'next/image';
import { pastResults } from '@/lib/mock-tournaments';

export function PastResults() {
  return (
    <section
      id="past"
      className="mx-auto max-w-5xl px-4 py-[var(--section-padding)]"
      aria-labelledby="past-results-heading"
    >
      <h2
        id="past-results-heading"
        className="mb-8 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Past Tournament Results
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {pastResults.map((event) => (
          <article
            key={event.id}
            className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)]"
          >
            <div className="relative aspect-video w-full bg-[var(--bg-dark)]">
              <Image
                src={event.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                {event.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{event.date}</p>
              <p className="mt-2 font-semibold text-[var(--accent-green)]">Winner: {event.winner}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
