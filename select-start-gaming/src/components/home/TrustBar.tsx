'use client';

const items = [
  { icon: '⚡', label: 'Same-Day Repairs Available' },
  { icon: '🌐', label: 'Starlink Mini Rentals' },
  { icon: '🎮', label: 'Monthly Tournaments with $500+ Prizes' },
  { icon: '✓', label: 'Secure Payments | Fast Delivery in Antigua' },
];

export function TrustBar() {
  return (
    <section
      id="trust-bar"
      className="border-y border-[var(--surface-border)] bg-[var(--surface)] py-4"
      aria-label="Trust and services"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 md:gap-10">
        {items.map(({ icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] md:text-base"
          >
            <span className="text-xl" aria-hidden>
              {icon}
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
