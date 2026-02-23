'use client';

export function ShopHero() {
  return (
    <section
      className="relative flex min-h-[40vh] flex-col items-center justify-center overflow-hidden px-4 py-16"
      aria-label="Shop hero"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--surface)] via-[var(--bg-dark)] to-[#0d1525]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, rgba(0, 240, 255, 0.15) 0%, transparent 50%)`,
        }}
        aria-hidden
      />
      <div className="relative z-10 text-center">
        <h1 className="font-heading text-[var(--text-h1)] font-bold text-[var(--text-primary)]">
          Gear Up Like A Pro
        </h1>
        <p className="mt-3 text-lg text-[var(--text-secondary)]">
          Premium gaming equipment at unbeatable prices
        </p>
      </div>
    </section>
  );
}
