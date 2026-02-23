'use client';

import { Button } from '@/components/ui/Button';

export function CommunitySection() {
  return (
    <section
      id="discord"
      className="mx-auto max-w-3xl px-4 py-[var(--section-padding)]"
      aria-labelledby="community-heading"
    >
      <h2
        id="community-heading"
        className="mb-6 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Join the Community
      </h2>
      <div className="rounded-[var(--radius-card)] border-2 border-[var(--accent-purple)] bg-[var(--surface)] p-8 text-center">
        <p className="text-lg font-medium text-[var(--text-primary)]">
          Get match updates, strategy talk, and team recruitment on our Discord server.
        </p>
        <Button
          href="https://discord.gg/example"
          variant="secondary"
          className="mt-6"
        >
          Join Discord Server
        </Button>
        <p className="mt-4 text-sm text-[var(--text-secondary)]">
          Tournament sponsors: contact us for partnership opportunities.
        </p>
      </div>
    </section>
  );
}
