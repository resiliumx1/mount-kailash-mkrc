import { useMemo, useState } from "react";
import availability from "@shared/data/consultation_availability.json";
import { MonthGrid, iso } from "./MonthGrid";

/** Saint Lucia keeps UTC-4 all year. */
const LC_OFFSET = 4;
const tz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "your timezone";

/** Hour slots built from the published weekly schedule (45 min + 15 min buffer). */
export function useSlots(minNoticeH = 24, days = 60) {
  return useMemo(() => {
    const weekly = (availability as { weekly: { day_of_week: number; start_time: string; end_time: string; is_active: boolean }[] }).weekly.filter((w) => w.is_active);
    const out: Date[] = [];
    const now = Date.now();
    const base = new Date(); base.setHours(12, 0, 0, 0);
    for (let i = 0; i <= days; i++) {
      const d = new Date(base); d.setDate(d.getDate() + i);
      for (const w of weekly) {
        if (d.getDay() !== w.day_of_week) continue;
        const [sh] = w.start_time.split(":").map(Number); const [eh] = w.end_time.split(":").map(Number);
        for (let h = sh; h + 1 <= eh; h++) {
          const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), h + LC_OFFSET, 0));
          if (t.getTime() - now > minNoticeH * 36e5) out.push(t);
        }
      }
    }
    return out;
  }, [minNoticeH, days]);
}
export const fmtSlot = (d: Date, o: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }) => d.toLocaleString("en-GB", o);
export const fmtLC = (d: Date) => d.toLocaleString("en-GB", { timeZone: "America/St_Lucia", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export function SlotPicker({ value, onChange }: { value: Date | null; onChange: (d: Date) => void }) {
  const slots = useSlots();
  const byDay = useMemo(() => { const m = new Map<string, Date[]>(); slots.forEach((s) => { const k = iso(s); m.set(k, [...(m.get(k) ?? []), s]); }); return m; }, [slots]);
  const [day, setDay] = useState<string | null>(value ? iso(value) : null);
  const list = day ? byDay.get(day) ?? [] : [];
  return (
    <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
      <div>
        <MonthGrid start={slots[0] ? iso(slots[0]) : undefined} label="Choose a date" state={(d) => d === day ? "picked" : byDay.has(d) ? "accent" : "off"} onPick={setDay} />
        <p className="mt-3 font-mono text-[12px] text-ink-soft">Times shown in {tz()}. Dotted days have open times.</p>
      </div>
      <div>
        <p className="tag-mono mb-3 text-ink-soft">{day ? new Date(day + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : "Pick a date"}</p>
        {day ? (
          <div className="grid grid-cols-2 gap-2.5">
            {list.length ? list.map((s) => {
              const on = value?.getTime() === s.getTime();
              return <button key={s.toISOString()} type="button" aria-pressed={on} onClick={() => onChange(s)} className={`min-h-[52px] rounded-tag border font-mono text-[16px] ${on ? "border-ink bg-canopy text-paper" : "border-ink/40 bg-card hover:border-ink"}`}>{s.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })}</button>;
            }) : <p className="col-span-2 text-ink-soft">No times remaining on this date.</p>}
          </div>
        ) : <p className="text-[15px] leading-[1.6] text-ink-soft">Consultations are held on Tuesdays and Thursdays. Select a date to see the times available.</p>}
        {value && <p className="mt-4 font-mono text-[12px] text-ink-soft">Saint Lucia time: {fmtLC(value)}</p>}
      </div>
    </div>
  );
}
