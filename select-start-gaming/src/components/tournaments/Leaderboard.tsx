'use client';

import { leaderboardEntries } from '@/lib/mock-tournaments';

export function Leaderboard() {
  return (
    <section
      className="mx-auto max-w-4xl px-4 py-[var(--section-padding)]"
      aria-labelledby="leaderboard-heading"
    >
      <h2
        id="leaderboard-heading"
        className="mb-2 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Select Start Champions League
      </h2>
      <p className="mb-6 text-sm text-[var(--text-secondary)]">
        Season 2026-Q1 · 1st: 100 pts · 2nd: 75 pts · 3rd: 50 pts · Top 8: 25 pts
      </p>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)]">
        <table className="w-full text-left text-sm" role="table">
          <thead>
            <tr className="border-b border-[var(--surface-border)] bg-[var(--bg-dark)]">
              <th className="px-4 py-3 font-heading font-semibold text-[var(--text-primary)]">Rank</th>
              <th className="px-4 py-3 font-heading font-semibold text-[var(--text-primary)]">Player / Team</th>
              <th className="px-4 py-3 font-heading font-semibold text-[var(--text-primary)]">Points</th>
              <th className="px-4 py-3 font-heading font-semibold text-[var(--text-primary)]">Wins</th>
              <th className="hidden px-4 py-3 font-heading font-semibold text-[var(--text-primary)] md:table-cell">Games</th>
            </tr>
          </thead>
          <tbody>
            {leaderboardEntries.map((row) => (
              <tr
                key={row.rank}
                className="border-b border-[var(--surface-border)] last:border-0 hover:bg-[var(--surface-border)]/30"
              >
                <td className="px-4 py-3 font-mono font-bold text-[var(--accent-cyan)]">{row.rank}</td>
                <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{row.name}</td>
                <td className="px-4 py-3 text-[var(--text-secondary)]">{row.points}</td>
                <td className="px-4 py-3 text-[var(--text-secondary)]">{row.wins}</td>
                <td className="hidden px-4 py-3 text-[var(--text-secondary)] md:table-cell">{row.games}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-[var(--text-secondary)]">
        Season Prizes: 1st $500 USD + Trophy · 2nd $250 USD · 3rd $100 USD
      </p>
    </section>
  );
}
