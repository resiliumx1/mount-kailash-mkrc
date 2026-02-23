'use client';

import { useState } from 'react';
import { currentTournament } from '@/lib/mock-tournaments';

const steps = ['Choose Tournament', 'Player Info', 'Agreement', 'Payment', 'Confirmation'];

export function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length) setStep(step + 1);
  };

  return (
    <section
      id="register"
      className="mx-auto max-w-2xl px-4 py-[var(--section-padding)]"
      aria-labelledby="register-heading"
    >
      <h2
        id="register-heading"
        className="mb-6 font-heading text-[var(--text-h2)] font-bold text-[var(--text-primary)]"
      >
        Tournament Registration
      </h2>

      <div className="mb-8 flex gap-2" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={steps.length} aria-label="Registration progress">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded ${
              i + 1 <= step ? 'bg-[var(--accent-cyan)]' : 'bg-[var(--surface-border)]'
            }`}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        {step === 1 && (
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              {steps[0]}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Selected: <strong className="text-[var(--text-primary)]">{currentTournament.title}</strong>
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Spots: {currentTournament.spotsRegistered}/{currentTournament.spotsTotal}
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              {steps[1]}
            </h3>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[var(--text-secondary)]">
                Player / Team Name
              </label>
              <input
                id="name"
                type="text"
                required
                className="mt-1 w-full rounded border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--text-secondary)]">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="mt-1 w-full rounded border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[var(--text-secondary)]">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                className="mt-1 w-full rounded border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="gamertag" className="block text-sm font-medium text-[var(--text-secondary)]">
                Gamer Tag
              </label>
              <input
                id="gamertag"
                type="text"
                className="mt-1 w-full rounded border border-[var(--surface-border)] bg-[var(--bg-dark)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--accent-cyan)] focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              {steps[2]}
            </h3>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 h-5 w-5 rounded border-[var(--surface-border)] text-[var(--accent-cyan)] focus:ring-[var(--accent-cyan)]"
              />
              <span className="text-sm text-[var(--text-secondary)]">
                I have read and accept the tournament rules, code of conduct, prize distribution terms,
                and media release for photos/videos.
              </span>
            </label>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
              {steps[3]}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Entry fee (if applicable) can be paid at the venue. Online payment coming soon.
            </p>
          </div>
        )}

        {step === 5 && (
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--accent-green)]">
              {steps[4]}
            </h3>
            <p className="mt-4 text-[var(--text-secondary)]">
              Registration received! You will get a confirmation email with details, Discord invite,
              and pre-tournament checklist.
            </p>
          </div>
        )}

        <div className="mt-8 flex gap-4">
          {step > 1 && step < 5 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded border border-[var(--surface-border)] px-6 py-3 font-heading font-semibold uppercase text-[var(--text-primary)] hover:bg-[var(--surface-border)]"
            >
              Back
            </button>
          )}
          {step < 5 ? (
            <button
              type="submit"
              disabled={step === 3 && !agreed}
              className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-cyan-dark)] px-12 py-4 font-heading font-bold uppercase text-[var(--text-on-accent)] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {step === 4 ? 'Complete' : 'Next'}
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}
