import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20">
      <h1 className="font-heading text-4xl font-bold text-[var(--text-primary)] md:text-6xl">
        404
      </h1>
      <p className="mt-4 text-lg text-[var(--text-secondary)]">
        Page not found. The level you&apos;re looking for doesn&apos;t exist.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="rounded-[var(--radius-button)] bg-[var(--accent-cyan)] px-8 py-3 font-heading font-bold uppercase text-[var(--text-on-accent)] transition-transform hover:scale-105"
        >
          Go Home
        </Link>
        <Link
          href="/shop"
          className="rounded-[var(--radius-button)] border-2 border-[var(--accent-green)] px-8 py-3 font-heading font-bold uppercase text-[var(--accent-green)] transition-colors hover:bg-[var(--accent-green)] hover:text-[var(--text-on-accent)]"
        >
          Shop
        </Link>
        <Link
          href="/tournaments"
          className="rounded-[var(--radius-button)] border-2 border-[var(--accent-green)] px-8 py-3 font-heading font-bold uppercase text-[var(--accent-green)] transition-colors hover:bg-[var(--accent-green)] hover:text-[var(--text-on-accent)]"
        >
          Tournaments
        </Link>
      </div>
    </main>
  );
}
