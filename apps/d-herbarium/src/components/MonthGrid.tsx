import { useState } from "react";
import { Icon } from "./ui";

export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const addDays = (s: string, n: number) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); };
export const daysBetween = (a: string, b: string) => Math.round((new Date(b + "T12:00:00").getTime() - new Date(a + "T12:00:00").getTime()) / 864e5);

/**
 * Field-ledger month calendar. `state(day)` returns how a day looks; `onPick` gets ISO dates.
 */
export function MonthGrid({ start, state, onPick, label = "Calendar" }: {
  start?: string;
  state: (iso: string) => "off" | "open" | "picked" | "range" | "accent";
  onPick: (iso: string) => void;
  label?: string;
}) {
  const s = start ? new Date(start + "T12:00:00") : new Date();
  const [month, setMonth] = useState(new Date(s.getFullYear(), s.getMonth(), 1));
  const first = new Date(month);
  const lead = first.getDay();
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => iso(new Date(month.getFullYear(), month.getMonth(), i + 1)))];
  const now = new Date(); const minMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  return (
    <div aria-label={label}>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={month <= minMonth} className="grid h-11 w-11 place-items-center rounded-full border border-ink/40 disabled:opacity-30" aria-label="Previous month"><Icon.back className="h-4 w-4" /></button>
        <p className="font-display text-[24px]" aria-live="polite">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</p>
        <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="grid h-11 w-11 place-items-center rounded-full border border-ink/40" aria-label="Next month"><Icon.arrow className="h-4 w-4" /></button>
      </div>
      <div className="grid grid-cols-7 border-l border-t border-ink/40 font-mono text-[12px]" role="grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d} role="columnheader" className="border-b border-r border-ink/40 bg-ink/5 py-2 text-center text-ink-soft">{d}</span>)}
        {cells.map((c, i) => {
          if (!c) return <span key={i} className="border-b border-r border-ink/40" />;
          const st = state(c);
          const cls = st === "off" ? "text-ink/30 cursor-not-allowed" : st === "picked" ? "bg-canopy text-paper" : st === "range" ? "bg-sulfur/70" : st === "accent" ? "bg-sulfur/40 hover:bg-sulfur" : "hover:bg-sulfur/60";
          return (
            <button key={c} type="button" role="gridcell" disabled={st === "off"} aria-pressed={st === "picked" || st === "range"} onClick={() => onPick(c)}
              aria-label={new Date(c + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
              className={`relative h-12 border-b border-r border-ink/40 text-left align-top transition-colors sm:h-14 ${cls}`}>
              <span className="absolute left-1.5 top-1">{Number(c.slice(8))}</span>
              {st === "accent" && <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-moss" aria-hidden />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
