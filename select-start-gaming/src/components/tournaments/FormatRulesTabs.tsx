'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'format',
    label: 'Format',
    content: (
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li><strong className="text-[var(--text-primary)]">Tournament Style:</strong> Double Elimination</li>
        <li><strong className="text-[var(--text-primary)]">Match Format:</strong> Best of 3</li>
        <li><strong className="text-[var(--text-primary)]">Map Selection:</strong> Random from approved pool</li>
        <li><strong className="text-[var(--text-primary)]">Platform:</strong> PlayStation 5</li>
        <li><strong className="text-[var(--text-primary)]">Check-in:</strong> 30 minutes before start time</li>
      </ul>
    ),
  },
  {
    id: 'rules',
    label: 'Rules',
    content: (
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li><strong className="text-[var(--text-primary)]">Eligibility:</strong> Age and region requirements apply.</li>
        <li><strong className="text-[var(--text-primary)]">Equipment:</strong> BYOD or use provided equipment as specified.</li>
        <li><strong className="text-[var(--text-primary)]">Conduct:</strong> Sportsmanship required; penalties for violations.</li>
        <li><strong className="text-[var(--text-primary)]">Disputes:</strong> Referee decision is final.</li>
        <li><strong className="text-[var(--text-primary)]">Prizes:</strong> Distributed within 7 days of event end.</li>
      </ul>
    ),
  },
  {
    id: 'register',
    label: 'How to Register',
    content: (
      <ol className="list-decimal space-y-2 pl-4 text-sm text-[var(--text-secondary)]">
        <li>Choose your tournament below.</li>
        <li>Fill in player or team information.</li>
        <li>Accept rules and code of conduct.</li>
        <li>Pay entry fee (if applicable).</li>
        <li>Receive confirmation email and Discord invite.</li>
      </ol>
    ),
  },
];

export function FormatRulesTabs() {
  const [active, setActive] = useState('format');

  return (
    <section
      id="rules"
      className="mx-auto max-w-4xl px-4 py-[var(--section-padding)]"
      aria-labelledby="format-rules-heading"
    >
      <h2
        id="format-rules-heading"
        className="mb-6 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Format & Rules
      </h2>
      <div role="tablist" className="flex gap-2 border-b border-[var(--surface-border)]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={`border-b-2 px-4 py-3 font-heading text-sm font-semibold uppercase transition-colors ${
              active === tab.id
                ? 'border-[var(--accent-cyan)] text-[var(--accent-cyan)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${active}`}
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className="mt-6 rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] p-6"
      >
        {tabs.find((t) => t.id === active)?.content}
      </div>
    </section>
  );
}
