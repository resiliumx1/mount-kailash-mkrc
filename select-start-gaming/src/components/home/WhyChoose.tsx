'use client';

import Image from 'next/image';

const pillars = [
  {
    icon: '🎯',
    title: 'Expert Knowledge',
    text: 'Our team lives and breathes gaming',
  },
  {
    icon: '⚡',
    title: 'Lightning-Fast Service',
    text: 'Same-day repairs, quick shipping',
  },
  {
    icon: '💰',
    title: 'Best Prices in Caribbean',
    text: 'Price match guarantee',
  },
  {
    icon: '🏆',
    title: 'Community Focused',
    text: "Supporting Antigua's gaming scene",
  },
  {
    icon: '🔒',
    title: 'Secure Shopping',
    text: 'SSL encrypted, trusted payment methods',
  },
];

export function WhyChoose() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-4 py-[var(--section-padding)]"
      aria-labelledby="why-choose-heading"
    >
      <h2
        id="why-choose-heading"
        className="mb-10 text-center font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Why Choose Select Start
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-[var(--surface)]">
          <Image
            src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&h=600&fit=crop"
            alt="Select Start Gaming store or satisfied customer"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <ul className="space-y-6">
          {pillars.map(({ icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="text-3xl" aria-hidden>
                {icon}
              </span>
              <div>
                <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="mt-1 text-[var(--text-secondary)]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
