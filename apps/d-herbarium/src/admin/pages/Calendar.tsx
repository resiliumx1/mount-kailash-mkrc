import { Link } from "react-router-dom";
import { customerById, TODAY, usd } from "@shared/admin/sample";
import type { Booking } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Chip, Dialog, Dl, PageHead, btn, fmtDate, fmtTime, lcDay, TZ, useDialog, useParam } from "../ui";

type Ev = { id: string; day: string; kind: "Consultation" | "Retreat" | "Retreat date"; title: string; sub: string; booking?: Booking; cap?: { total: number; booked: number } };
const COLOR = { Consultation: "border-moss bg-moss/10", Retreat: "border-[#9a8a12] bg-sulfur-soft/70", "Retreat date": "border-canopy bg-canopy text-paper" } as const;
const iso = (d: Date) => d.toISOString().slice(0, 10);

export default function Calendar() {
  const { s } = useAdmin();
  const [month, setMonth] = useParam("month", iso(TODAY).slice(0, 7));
  const open = useDialog<Ev>();
  const [y, m] = month.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const start = new Date(first); start.setUTCDate(1 - ((first.getUTCDay() + 6) % 7));
  const cells = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setUTCDate(start.getUTCDate() + i); return d; });
  const evs: Ev[] = [];
  s.bookings.filter((b) => b.status !== "cancelled").forEach((b) => {
    if (b.kind === "Retreat") {
      for (let d = new Date(b.start); d < new Date(b.end); d.setUTCDate(d.getUTCDate() + 1)) evs.push({ id: `${b.id}-${iso(d)}`, day: iso(d), kind: "Retreat", title: b.title, sub: customerById(b.customerId).name, booking: b });
    } else evs.push({ id: b.id, day: lcDay(b.start), kind: "Consultation", title: `${fmtTime(b.start)} ${customerById(b.customerId).name}`, sub: b.title, booking: b });
  });
  s.retreatDates.filter((r) => r.is_published).forEach((r) => {
    const t = s.retreatTypes.find((x) => x.id === r.retreat_type_id);
    evs.push({ id: r.id, day: r.start_date, kind: "Retreat date", title: `${t?.name ?? "Retreat"} starts`, sub: `${r.spots_booked}/${r.spots_total} places`, cap: { total: r.spots_total, booked: r.spots_booked } });
  });
  const shift = (n: number) => { const d = new Date(Date.UTC(y, m - 1 + n, 1)); setMonth(iso(d).slice(0, 7)); };
  const label = new Date(Date.UTC(y, m - 1, 15, 12)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: TZ });
  const inMonth = evs.filter((e) => e.day.startsWith(month) && !(e.kind === "Retreat" && e.booking && iso(new Date(e.booking.start)) !== e.day && e.day !== `${month}-01`)).sort((a, b) => a.day.localeCompare(b.day));
  return (
    <>
      <PageHead code="No. 10" group="Bookings & Education" title="Calendar" intro="Consultations and retreats together. Retreat start dates show how many places are taken. Select any entry to open it." />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Btn onClick={() => shift(-1)} aria-label="Previous month">‹</Btn>
          <p className="min-w-[150px] text-center font-display text-[22px]" aria-live="polite">{label}</p>
          <Btn onClick={() => shift(1)} aria-label="Next month">›</Btn>
          <Btn kind="ghost" onClick={() => setMonth(iso(TODAY).slice(0, 7))}>This month</Btn>
        </div>
        <ul className="flex flex-wrap gap-3 text-[13px]" aria-label="Legend">
          {(Object.keys(COLOR) as (keyof typeof COLOR)[]).map((k) => <li key={k} className="flex items-center gap-1.5"><span className={`h-3 w-3 rounded-[2px] border ${COLOR[k]}`} aria-hidden />{k === "Retreat" ? "Retreat stay" : k}</li>)}
        </ul>
      </div>
      {/* grid on wider screens */}
      <div className="hidden overflow-hidden rounded-tag border border-ink/25 bg-card md:block">
        <div className="grid grid-cols-7 border-b border-ink/25 bg-paper" aria-hidden>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="px-2 py-1.5 font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft">{d}</div>)}</div>
        <ol className="grid grid-cols-7">
          {cells.map((d) => {
            const k = iso(d); const xs = evs.filter((e) => e.day === k); const out = d.getUTCMonth() !== m - 1; const today = k === lcDay(TODAY);
            return (
              <li key={k} className={`min-h-[112px] border-b border-r border-ink/10 p-1.5 [&:nth-child(7n)]:border-r-0 ${out ? "bg-ash/60" : ""}`}>
                <p className={`mb-1 font-mono text-[11.5px] ${today ? "inline-block rounded-full bg-seal px-1.5 text-paper" : out ? "text-ink-mute" : "text-ink-soft"}`}><span className="sr-only">{fmtDate(k)}</span><span aria-hidden>{d.getUTCDate()}</span></p>
                <ul className="flex flex-col gap-1">
                  {xs.slice(0, 3).map((e) => <li key={e.id}><button type="button" onClick={() => open.open(e)} className={`block w-full truncate rounded-[3px] border-l-[3px] px-1.5 py-0.5 text-left text-[12px] leading-snug hover:brightness-95 ${COLOR[e.kind]}`} title={`${e.title} · ${e.sub}`}>{e.kind === "Retreat" && e.booking && iso(new Date(e.booking.start)) !== k && d.getUTCDay() !== 1 ? <span className="text-ink-soft"><span aria-hidden>→ </span>{e.sub}<span className="sr-only">, {e.title} continues</span></span> : e.title}</button></li>)}
                  {xs.length > 3 && <li className="px-1 font-mono text-[11px] text-ink-soft">+{xs.length - 3} more</li>}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
      {/* agenda on phones */}
      <ol className="flex flex-col gap-2 md:hidden">
        {inMonth.length === 0 && <li className="text-ink-soft">Nothing booked this month.</li>}
        {inMonth.map((e) => <li key={e.id}><button type="button" onClick={() => open.open(e)} className={`w-full rounded-tag border-l-4 px-3 py-2 text-left ${COLOR[e.kind]}`}><span className="block font-mono text-[11.5px]">{fmtDate(e.day)} · {e.kind}</span><span className="block text-[14.5px]">{e.title}</span><span className="block text-[12.5px] opacity-80">{e.sub}</span></button></li>)}
      </ol>
      {open.value && <EventDialog e={open.value} onClose={open.close} />}
    </>
  );
}

function EventDialog({ e, onClose }: { e: Ev; onClose: () => void }) {
  const b = e.booking;
  if (!b) return (
    <Dialog title={e.title} onClose={onClose} footer={<Link to="/admin/retreats" className={btn("primary")}>Open retreats</Link>}>
      <Dl items={[["Starts", fmtDate(e.day)], ["Places", `${e.cap!.booked} booked of ${e.cap!.total}`], ["Left", String(Math.max(0, e.cap!.total - e.cap!.booked))]]} />
    </Dialog>
  );
  const c = customerById(b.customerId);
  return (
    <Dialog title={b.title} onClose={onClose} footer={<>
      <Link to={`/admin/customers/${c.id}`} className={btn("line")}>Customer record</Link>
      <Link to={b.kind === "Retreat" ? "/admin/retreats" : "/admin/consultations"} className={btn("primary")}>Open in {b.kind === "Retreat" ? "Retreats" : "Consultations"}</Link>
    </>}>
      <div className="mb-3"><Chip status={b.status}>{b.status.replace(/_/g, " ")}</Chip></div>
      <Dl items={[["Client", c.name], ["When", b.kind === "Retreat" ? `${fmtDate(b.start)} to ${fmtDate(b.end)}` : fmtDate(b.start, true)], ["Mode", b.mode], ["Amount", usd(b.amountUsd)], ["Paid", usd(b.paidUsd)], [b.kind === "Retreat" ? "Room" : "Package", b.room ?? b.packageSession ?? "–"]]} />
    </Dialog>
  );
}
