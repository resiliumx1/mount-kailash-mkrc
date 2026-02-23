'use client';

const mockBracket = {
  rounds: [
    { name: 'Round 1', matches: [['Team A', 'Team B'], ['Team C', 'Team D'], ['Team E', 'Team F'], ['Team G', 'Team H']] },
    { name: 'Semi-Finals', matches: [['Winner 1', 'Winner 2'], ['Winner 3', 'Winner 4']] },
    { name: 'Finals', matches: [['Finalist 1', 'Finalist 2']] },
  ],
};

export function BracketSection() {
  return (
    <section
      className="mx-auto max-w-5xl px-4 py-[var(--section-padding)]"
      aria-labelledby="bracket-heading"
    >
      <h2
        id="bracket-heading"
        className="mb-8 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Tournament Bracket
      </h2>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <div className="flex min-w-max gap-8">
          {mockBracket.rounds.map((round, ri) => (
            <div key={round.name} className="flex flex-col justify-around">
              <h3 className="mb-4 text-center font-heading text-sm font-semibold uppercase text-[var(--text-secondary)]">
                {round.name}
              </h3>
              <div className="flex flex-col gap-4">
                {round.matches.map((match, mi) => (
                  <div
                    key={`${ri}-${mi}`}
                    className="rounded border border-[var(--surface-border)] bg-[var(--bg-dark)] p-3"
                  >
                    <div className="text-sm text-[var(--text-primary)]">{match[0]}</div>
                    <div className="my-1 text-center text-xs text-[var(--text-disabled)]">vs</div>
                    <div className="text-sm text-[var(--text-primary)]">{match[1]}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
          Bracket updates live during the tournament. Winners/Losers bracket toggle coming soon.
        </p>
      </div>
    </section>
  );
}
