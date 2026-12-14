import { useMemo, useState } from "react";
import { IChevronLeft, IChevronRight } from "./icons";

/** Weekly schedule from consultation_availability: Tuesdays and Thursdays, 14:00–17:00 Saint Lucia time (UTC-4, no DST).
 *  45-minute sessions with a 15-minute buffer give hourly starts. 24h notice, 60-day window. */
export function scheduleSlots(from = new Date()): Date[] {
  const out: Date[] = [];
  const min = from.getTime() + 24 * 3600e3;
  for (let d = 0; d < 60; d++) {
    const day = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate() + d));
    const wd = day.getUTCDay();
    if (wd !== 2 && wd !== 4) continue;
    for (const h of [14, 15, 16]) {
      const t = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h + 4, 0);
      if (t > min) out.push(new Date(t));
    }
  }
  return out;
}
export const userTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
export const fmtSlot = (d: Date, tz?: string) => d.toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: tz });
export const fmtTime = (d: Date, tz?: string) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
const key = (d: Date, tz?: string) => d.toLocaleDateString("en-CA", { timeZone: tz });

export function SlotPicker({ value, onChange }: { value: Date | null; onChange: (d: Date) => void }) {
  const slots = useMemo(() => scheduleSlots(), []);
  const tz = userTz();
  const byDay = useMemo(() => { const m = new Map<string, Date[]>(); for (const s of slots) { const k = key(s, tz); m.set(k, [...(m.get(k) ?? []), s]); } return m; }, [slots, tz]);
  const first = slots[0] ?? new Date();
  const [month, setMonth] = useState(new Date(first.getFullYear(), first.getMonth(), 1));
  const [day, setDay] = useState<string | null>(value ? key(value, tz) : null);
  const cells: (Date | null)[] = [];
  const startPad = month.getDay();
  for (let i = 0; i < startPad; i++) cells.push(null);
  const dim = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  for (let i = 1; i <= dim; i++) cells.push(new Date(month.getFullYear(), month.getMonth(), i));
  const k2 = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const daySlots = day ? byDay.get(day) ?? [] : [];
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_260px]">
      <div className="rounded-[24px] bg-night p-5">
        <div className="mb-4 flex items-center justify-between">
          <button type="button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="grid h-11 w-11 place-items-center rounded-full border border-line2 hover:border-ember"><IChevronLeft size={18} /></button>
          <span className="text-[20px] font-light">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
          <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="grid h-11 w-11 place-items-center rounded-full border border-line2 hover:border-ember"><IChevronRight size={18} /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[13px] text-stone">{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <span key={i} className="py-1">{d}</span>)}</div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((c, i) => {
            if (!c) return <span key={i} />;
            const has = byDay.has(k2(c)); const sel = day === k2(c);
            return <button key={i} type="button" disabled={!has} onClick={() => setDay(k2(c))} aria-pressed={sel} aria-label={c.toDateString() + (has ? ", times available" : "")}
              className={`aspect-square min-h-[40px] rounded-full text-[15px] transition-colors ${sel ? "bg-ember text-coal" : has ? "bg-char text-flame hover:bg-[#3a2818]" : "text-[#4f554f]"}`}>{c.getDate()}</button>;
          })}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <p className="m-0 text-[15px] text-ash">{day ? new Date(day + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : "Select a highlighted date to see the times."}</p>
        {daySlots.map((s) => <button key={s.toISOString()} type="button" onClick={() => onChange(s)} aria-pressed={value?.getTime() === s.getTime()}
          className={`min-h-[50px] rounded-full border text-[16px] transition-colors ${value?.getTime() === s.getTime() ? "border-ember bg-ember text-coal" : "border-line2 hover:border-ember"}`}>{fmtTime(s, tz)}</button>)}
        <p className="m-0 mt-2 text-[13px] text-stone">Times shown in {tz.replace(/_/g, " ")}.</p>
      </div>
    </div>
  );
}
