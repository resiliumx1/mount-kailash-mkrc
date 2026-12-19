import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { customerById, TODAY, type Booking, type Student } from "@shared/admin/sample";
import type { RetreatType } from "@shared/lib/types";
import { useAdmin, patch, type WebinarRow } from "../store";
import {
  Bar, Btn, Check, Chip, Confirm, DL, Dialog, Empty, FilterBox, Ico, Input, LocalTabs, Note, PageHead, Panel, QueryTabs, Select, Stat, Table, TextArea, Th,
  TZ, cx, fdate, stlDay, td, tr, usd, xcd, useTarget, sortBy, useSort,
} from "../ui";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ymd = (d: Date) => d.toISOString().slice(0, 10);
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });

function BookingDialog({ b, onClose }: { b: Booking | null; onClose: () => void }) {
  if (!b) return null;
  const c = customerById(b.customerId);
  return (
    <Dialog open onClose={onClose} title={`${b.kind}: ${b.title}`}>
      <div className="flex gap-2"><Chip status={b.status} /><Chip tone="neutral">{b.mode}</Chip></div>
      <DL rows={[
        ["When", b.kind === "Consultation" ? `${fdate(b.start)} at ${time(b.start)} (Saint Lucia time)` : `${fdate(b.start)} to ${fdate(b.end)}`],
        ["Client", <Link key="c" to={`/admin/customers/${c.id}`} className="text-green underline underline-offset-4">{c.name}</Link>],
        ["Amount", usd(b.amountUsd)], ["Paid", usd(b.paidUsd)],
        ...(b.kind === "Retreat" ? [["Deposit", usd(b.depositUsd)], ["Guests", String(b.guests)], ["Room", b.room ?? "—"]] as [string, string][] : []),
        ...(b.packageSession ? [["Package", b.packageSession]] as [string, string][] : []),
      ]} />
      <Link to={b.kind === "Retreat" ? "/admin/retreats" : "/admin/consultations"} className="inline-flex text-[14.5px] text-green underline underline-offset-4">Open in {b.kind === "Retreat" ? "Retreats" : "Consultations"}</Link>
    </Dialog>
  );
}

/* ================= calendar ================= */
export function CalendarPage() {
  const { s } = useAdmin();
  const [month, setMonth] = useState(new Date(Date.UTC(TODAY.getUTCFullYear(), TODAY.getUTCMonth(), 1)));
  const [mode, setMode] = useState<"month" | "week">("month");
  const [weekStart, setWeekStart] = useState(() => { const d = new Date(TODAY); const k = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - k); d.setUTCHours(0, 0, 0, 0); return d; });
  const [open, setOpen] = useState<Booking | null>(null);
  const types = s.retreatTypes;
  const days = useMemo(() => {
    if (mode === "week") return Array.from({ length: 7 }, (_, i) => new Date(weekStart.getTime() + i * 86400000));
    const first = new Date(month); const lead = (first.getUTCDay() + 6) % 7;
    const start = new Date(first.getTime() - lead * 86400000);
    return Array.from({ length: 42 }, (_, i) => new Date(start.getTime() + i * 86400000));
  }, [mode, month, weekStart]);
  const evts = (d: Date) => {
    const key = ymd(d);
    const bks = s.bookings.filter((b) => b.status !== "cancelled" && (b.kind === "Consultation" ? stlDay(b.start) === key : key >= b.start.slice(0, 10) && key < b.end.slice(0, 10)));
    const dates = s.retreatDates.filter((r) => r.start_date === key);
    return { bks, dates };
  };
  const move = (k: number) => mode === "month" ? setMonth(new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + k, 1))) : setWeekStart(new Date(weekStart.getTime() + k * 7 * 86400000));
  const label = mode === "month" ? `${MONTHS[month.getUTCMonth()]} ${month.getUTCFullYear()}` : `Week of ${fdate(weekStart.toISOString())}`;
  return (
    <>
      <PageHead title="Calendar" lede="Consultations and retreats in one place. Retreat departures show how many places are taken." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <Btn small onClick={() => move(-1)} aria-label="Previous">{Ico.back()}</Btn>
          <p className="min-w-[170px] text-center text-[16px] font-medium text-green" aria-live="polite">{label}</p>
          <Btn small onClick={() => move(1)} aria-label="Next">{Ico.arrow()}</Btn>
        </div>
        <LocalTabs label="Calendar view" value={mode} onChange={setMode} tabs={[{ value: "month", label: "Month" }, { value: "week", label: "Week" }]} />
        <div className="ml-auto flex flex-wrap gap-4 text-[13px] text-ink-soft">
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-green-leaf" />Consultation</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-gold-deep" />Retreat booking</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm border border-gold-deep" />Retreat departure (capacity)</span>
        </div>
      </div>
      <Panel pad={false}>
        <div className="adm-scroll relative overflow-x-auto" role="region" aria-label="Calendar grid" tabIndex={0}>
          <div className="grid min-w-[760px] grid-cols-7">
            {DOW.map((d) => <div key={d} className="border-b border-[#e2d9cb] bg-[#f6f1e9] px-2 py-2 text-[12.5px] font-medium uppercase tracking-[0.08em] text-ink-mute">{d}</div>)}
            {days.map((d) => {
              const { bks, dates } = evts(d);
              const out = mode === "month" && d.getUTCMonth() !== month.getUTCMonth();
              const today = ymd(d) === ymd(TODAY);
              return (
                <div key={d.toISOString()} className={cx("border-b border-r border-[#efe8dc] p-1.5", mode === "week" ? "min-h-[260px]" : "min-h-[112px]", out && "bg-[#f8f5f0] text-ink-mute/70")}>
                  <p className={cx("mb-1 inline-grid h-6 min-w-6 place-items-center rounded-full px-1 text-[12.5px]", today && "bg-green font-medium text-cream")}>{d.getUTCDate()}</p>
                  <ul className="space-y-1">
                    {dates.map((r) => {
                      const t = types.find((x) => x.id === r.retreat_type_id);
                      return <li key={r.id} className="rounded border border-gold-deep/60 px-1.5 py-0.5 text-[11.5px] leading-snug text-[#6d4a12]">{t?.name ?? "Retreat"} · {r.spots_booked}/{r.spots_total} places</li>;
                    })}
                    {bks.map((b) => (
                      <li key={b.id}>
                        <button type="button" onClick={() => setOpen(b)} className={cx("w-full truncate rounded px-1.5 py-0.5 text-left text-[11.5px] leading-snug", b.kind === "Retreat" ? "bg-gold-deep/85 text-ink" : "bg-green-leaf text-cream", b.status === "pending_payment" && "opacity-75 ring-1 ring-inset ring-[#8f2f22]/40")}>
                          {b.kind === "Consultation" ? `${time(b.start)} ${customerById(b.customerId).name}` : `${customerById(b.customerId).name} · ${b.title}`}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Panel>
      <p className="mt-3 text-[13px] text-ink-mute">Times are Saint Lucia time. A faded entry with a red edge is waiting for payment.</p>
      <BookingDialog b={open} onClose={() => setOpen(null)} />
    </>
  );
}

/* ================= consultations ================= */
const CONSULT_TABS = [
  { value: "upcoming", label: "Upcoming", test: (b: Booking) => new Date(b.start) >= TODAY && (b.status === "confirmed" || b.status === "pending_payment") },
  { value: "past", label: "Past", test: (b: Booking) => b.status === "completed" },
  { value: "follow-ups", label: "Follow-ups due", test: (b: Booking) => !!b.followUpDue },
  { value: "cancelled", label: "Cancelled", test: (b: Booking) => b.status === "cancelled" },
  { value: "no-show", label: "No-show", test: (b: Booking) => b.status === "no_show" },
];
export function Consultations() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const tab = CONSULT_TABS.find((t) => t.value === sp.get("view")) ?? CONSULT_TABS[0];
  const all = s.bookings.filter((b) => b.kind === "Consultation");
  const rows = all.filter(tab.test).sort((a, b) => a.start.localeCompare(b.start));
  const resched = useTarget<Booking>();
  const cancel = useTarget<Booking>();
  const [when, setWhen] = useState("");
  const [reason, setReason] = useState("");
  const upd = (b: Booking, what: string, fn: (x: Booking) => Booking) => act(what, (st) => ({ ...st, bookings: patch(st.bookings, (x) => x.id === b.id, fn) }));
  const linkOk = (b: Booking) => (b as Booking & { videoLink?: boolean }).videoLink || (b.mode === "Online" && Number(b.id.replace(/\D/g, "")) % 3 !== 1);
  return (
    <>
      <PageHead title="Consultations" lede="Private sessions with Priest Kailash. Times are Saint Lucia time." />
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#e2d9cb] bg-[#fdfbf8] px-4 py-3 text-[14px] text-ink-soft"><span className="text-green">{Ico.lock()}</span>Consultation notes are kept separately with restricted access. They are not shown in this list.</div>
      <QueryTabs param="view" label="Session views" tabs={CONSULT_TABS.map((t) => ({ value: t.value, label: t.label, count: all.filter(t.test).length }))} />
      <Panel pad={false}>
        <Table label="Consultations" minWidth={1040}>
          <thead><tr><Th>When</Th><Th>Client</Th><Th>Session</Th><Th>Mode</Th><Th>Package</Th><Th>Payment</Th><Th>Video link</Th>{tab.value === "follow-ups" && <Th>Follow-up due</Th>}<Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{rows.map((b) => {
            const c = customerById(b.customerId);
            return (
              <tr key={b.id} className={tr}>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(b.start)}<span className="block text-[12.5px] text-ink-mute">{time(b.start)}</span></td>
                <td className={td}><Link to={`/admin/customers/${c.id}`} className="whitespace-nowrap font-medium text-green underline-offset-4 hover:underline">{c.name}</Link></td>
                <td className={cx(td, "text-ink-soft")}>{b.title}</td><td className={td}>{b.mode}</td>
                <td className={td}>{b.packageSession ?? "Single session"}</td>
                <td className={td}>{b.paidUsd >= b.amountUsd ? <Chip tone="good">Paid {usd(b.paidUsd)}</Chip> : <Chip tone="warn">Awaiting {usd(b.amountUsd - b.paidUsd)}</Chip>}</td>
                <td className={td}>{b.status !== "confirmed" ? "—" : linkOk(b) ? <Chip tone="good">Ready</Chip> : <button type="button" onClick={() => upd(b, `Created a video room for ${c.name}`, (x) => ({ ...x, videoLink: true }))} className="text-[13.5px] text-[#8f2f22] underline underline-offset-4">Missing, create</button>}</td>
                {tab.value === "follow-ups" && <td className={cx(td, "whitespace-nowrap")}>{fdate(b.followUpDue)}</td>}
                <td className={cx(td, "whitespace-nowrap text-right")}>
                  {tab.value === "follow-ups" ? <Btn small onClick={() => upd(b, `Booked follow-up for ${c.name}`, (x) => ({ ...x, followUpDue: null }))}>Mark booked</Btn> : (b.status === "confirmed" || b.status === "pending_payment") && <>
                    <Btn small onClick={() => { setWhen(new Date(Date.parse(b.start) - 4 * 3600000).toISOString().slice(0, 16)); resched.open(b); }}>Reschedule</Btn>{" "}
                    <Btn small kind="danger" onClick={() => { setReason(""); cancel.open(b); }}>Cancel</Btn>
                  </>}
                </td>
              </tr>
            );
          })}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No sessions in this view.</Empty>}
      </Panel>
      <Dialog open={resched.isOpen} onClose={resched.close} title="Reschedule session"
        footer={<><Btn onClick={resched.close}>Keep current time</Btn><Btn kind="primary" disabled={!when} onClick={() => { const b = resched.t!; const iso = new Date(when + ":00-04:00").toISOString(); upd(b, `Rescheduled consultation for ${customerById(b.customerId).name} to ${fdate(iso, true)}`, (x) => ({ ...x, start: iso, end: new Date(new Date(iso).getTime() + 45 * 60000).toISOString() })); resched.close(); }}>Move session and email client</Btn></>}>
        <p className="text-[14.5px] text-ink-soft">{resched.t && `${customerById(resched.t.customerId).name}, currently ${fdate(resched.t.start)} at ${time(resched.t.start)}.`}</p>
        <Input label="New date and time (Saint Lucia time)" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      </Dialog>
      <Confirm open={cancel.isOpen} onClose={cancel.close} title="Cancel this session?" confirmLabel="Cancel session"
        body={cancel.t && <>Cancel the {fdate(cancel.t.start)} session with <strong>{customerById(cancel.t.customerId).name}</strong>? They will get one cancellation email with the reason below.</>}
        onConfirm={() => { const b = cancel.t!; upd(b, `Cancelled consultation for ${customerById(b.customerId).name}${reason ? `: ${reason}` : ""}`, (x) => ({ ...x, status: "cancelled" })); }}>
        <TextArea label="Reason for the client" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Priest Kailash is travelling; please pick a new time" />
      </Confirm>
    </>
  );
}

/* ================= retreats ================= */
export function Retreats() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const view = sp.get("view") ?? "all";
  const [edit, setEdit] = useState<RetreatType | null>(null);
  const deposit = useTarget<Booking>();
  const people = s.bookings.filter((b) => b.kind === "Retreat" && b.status !== "cancelled");
  const rows = people.filter((b) => view !== "unpaid" || b.paidUsd < b.depositUsd);
  const upcomingDates = s.retreatDates.filter((r) => r.end_date >= ymd(TODAY)).sort((a, b) => a.start_date.localeCompare(b.start_date));
  return (
    <>
      <PageHead title="Retreats" lede={<>Retreats take place at the rainforest venue in Soufrière. Edit each retreat, then manage its dates, guests and deposits.</>} />
      <Panel title="Retreat types" pad={false} className="mb-6">
        <Table label="Retreat types" minWidth={760}>
          <thead><tr><Th>Retreat</Th><Th>Kind</Th><Th right>Price</Th><Th>Nights</Th><Th>Status</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{s.retreatTypes.map((r) => (
            <tr key={r.id} className={tr}>
              <td className={td}><span className="font-medium">{r.name}</span><span className="block text-[12.5px] text-ink-mute">{(r.includes ?? []).length} inclusions</span></td>
              <td className={cx(td, "capitalize")}>{r.type}</td>
              <td className={cx(td, "whitespace-nowrap text-right")}>{usd(Number(r.base_price_usd ?? 0))}<span className="block text-[12.5px] text-ink-mute">{r.price_type === "per_night" ? "per night" : "per person"}</span></td>
              <td className={cx(td, "whitespace-nowrap")}>{r.min_nights ?? "—"}{r.max_nights && r.max_nights !== r.min_nights ? `–${r.max_nights}` : ""}</td>
              <td className={td}>{r.is_active ? <Chip tone="good">Bookable</Chip> : <Chip tone="neutral">Hidden</Chip>}</td>
              <td className={cx(td, "text-right")}><Btn small onClick={() => setEdit({ ...r, includes: [...(r.includes ?? [])] })}>Edit</Btn></td>
            </tr>
          ))}</tbody>
        </Table>
      </Panel>
      <Panel title="Dates and capacity" pad={false} className="mb-6">
        <Table label="Retreat dates" minWidth={720}>
          <thead><tr><Th>Retreat</Th><Th>Dates</Th><Th>Places taken</Th><Th>On site</Th></tr></thead>
          <tbody>{upcomingDates.map((d) => {
            const t = s.retreatTypes.find((x) => x.id === d.retreat_type_id);
            const full = d.spots_booked / Math.max(1, d.spots_total);
            return (
              <tr key={d.id} className={tr}>
                <td className={td}>{t?.name ?? "Retreat"}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(d.start_date)} – {fdate(d.end_date)}</td>
                <td className={cx(td, "w-[34%]")}><div className="flex items-center gap-3"><Bar value={d.spots_booked} max={d.spots_total} tone={full >= 1 ? "bad" : full > 0.7 ? "warn" : "good"} /><span className="whitespace-nowrap text-[13px]">{d.spots_booked} of {d.spots_total}</span></div></td>
                <td className={td}>{d.is_published ? <Chip tone="good">Published</Chip> : <Chip tone="neutral">Draft</Chip>}</td>
              </tr>
            );
          })}</tbody>
        </Table>
        {upcomingDates.length === 0 && <Empty>No upcoming dates.</Empty>}
      </Panel>
      <h2 className="mb-3 text-[16px] font-medium text-green">Guests</h2>
      <QueryTabs param="view" label="Guest filter" tabs={[{ value: "all", label: "All guests", count: people.length }, { value: "unpaid", label: "Deposit not paid", count: people.filter((b) => b.paidUsd < b.depositUsd).length }]} />
      <Panel pad={false}>
        <Table label="Retreat guests" minWidth={1040}>
          <thead><tr><Th>Guest</Th><Th>Retreat</Th><Th>Dates</Th><Th right>Guests</Th><Th>Room</Th><Th right>Deposit</Th><Th right>Paid</Th><Th right>Balance</Th><Th>Arrival</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{rows.map((b) => {
            const c = customerById(b.customerId);
            return (
              <tr key={b.id} className={tr}>
                <td className={td}><Link to={`/admin/customers/${c.id}`} className="whitespace-nowrap font-medium text-green underline-offset-4 hover:underline">{c.name}</Link><span className="block text-[12.5px] text-ink-mute">{c.city}</span></td>
                <td className={cx(td, "text-ink-soft")}>{b.title}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(b.start)} – {fdate(b.end)}</td>
                <td className={cx(td, "text-right")}>{b.guests}</td><td className={cx(td, "text-ink-soft")}>{b.room}</td>
                <td className={cx(td, "text-right")}>{usd(b.depositUsd)}</td><td className={cx(td, "text-right")}>{usd(b.paidUsd)}</td>
                <td className={cx(td, "text-right font-medium")}>{usd(b.amountUsd - b.paidUsd)}</td>
                <td className={cx(td, "text-[13px] text-ink-soft")}>{c.country === "LC" ? "Local, own transport" : "Flight details to collect (UVF)"}</td>
                <td className={cx(td, "text-right")}>{b.paidUsd < b.depositUsd ? <Btn small onClick={() => deposit.open(b)}>Record deposit</Btn> : <Chip tone="good">Deposit paid</Chip>}</td>
              </tr>
            );
          })}</tbody>
        </Table>
        {rows.length === 0 && <Empty>Every guest has paid their deposit.</Empty>}
      </Panel>
      <Confirm open={deposit.isOpen} onClose={deposit.close} danger={false} title="Record deposit" confirmLabel={`Record ${deposit.t ? usd(deposit.t.depositUsd) : ""}`}
        body={deposit.t && <>Record the {usd(deposit.t.depositUsd)} ({xcd(deposit.t.depositUsd)}) deposit from <strong>{customerById(deposit.t.customerId).name}</strong> for {deposit.t.title}? The place is then confirmed.</>}
        onConfirm={() => { const b = deposit.t!; act(`Recorded ${usd(b.depositUsd)} retreat deposit from ${customerById(b.customerId).name}`, (st) => ({ ...st, bookings: patch(st.bookings, (x) => x.id === b.id, (x) => ({ ...x, paidUsd: x.depositUsd, status: "confirmed" })) })); }} />
      <Dialog open={!!edit} onClose={() => setEdit(null)} title={`Edit ${edit?.name ?? ""}`} wide
        footer={<><Btn onClick={() => setEdit(null)}>Cancel</Btn><Btn kind="primary" onClick={() => { const e = edit!; act(`Updated retreat ${e.name}`, (st) => ({ ...st, retreatTypes: patch(st.retreatTypes, (x) => x.id === e.id, () => e) })); setEdit(null); }}>Save retreat</Btn></>}>
        {edit && <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
          <Input label="Price (US$)" type="number" step="0.01" value={edit.base_price_usd ?? ""} onChange={(e) => setEdit({ ...edit, base_price_usd: Number(e.target.value) })} hint={`${usd(Number(edit.base_price_usd ?? 0))} · ${xcd(Number(edit.base_price_usd ?? 0))} ${edit.price_type === "per_night" ? "per night" : "per person"}`} />
          <Input label="Minimum nights" type="number" value={edit.min_nights ?? ""} onChange={(e) => setEdit({ ...edit, min_nights: Number(e.target.value) })} />
          <Input label="Places per date" type="number" value={edit.max_capacity ?? ""} onChange={(e) => setEdit({ ...edit, max_capacity: Number(e.target.value) })} />
          <TextArea label="Description" rows={4} value={edit.description ?? ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} className="sm:col-span-2" />
          <TextArea label="What is included (one per line)" rows={5} value={(edit.includes ?? []).join("\n")} onChange={(e) => setEdit({ ...edit, includes: e.target.value.split("\n") })} className="sm:col-span-2" />
          <Check label="Bookable on the website" checked={!!edit.is_active} onChange={(v) => setEdit({ ...edit, is_active: v })} />
        </div>}
      </Dialog>
    </>
  );
}

/* ================= school ================= */
const SCHOOL_STAGES: Student["status"][] = ["applied", "accepted", "enrolled", "graduated", "deferred"];
export function School() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const status = sp.get("status") ?? "all";
  const cert = useTarget<Student>();
  const rows = s.students.filter((x) => status === "all" || x.status === status);
  const upd = (x: Student, what: string, fn: (y: Student) => Student) => act(what, (st) => ({ ...st, students: patch(st.students, (y) => y.id === x.id, fn) }));
  const next: Partial<Record<Student["status"], Student["status"]>> = { applied: "accepted", accepted: "enrolled", enrolled: "graduated" };
  return (
    <>
      <PageHead title="School" lede="Herbal Physician School: applications through to graduation." />
      <div className="mb-4"><Note tone="info">New capability: the live database has no school tables yet. Students, fees, attendance and certificates here are sample data showing how it would work.</Note></div>
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {SCHOOL_STAGES.map((st) => <Stat key={st} label={st[0].toUpperCase() + st.slice(1)} value={s.students.filter((x) => x.status === st).length} />)}
      </div>
      <QueryTabs param="status" label="Student status" tabs={[{ value: "all", label: "All", count: s.students.length }, ...SCHOOL_STAGES.map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1), count: s.students.filter((y) => y.status === x).length }))]} />
      <Panel pad={false}>
        <Table label="Students" minWidth={1080}>
          <thead><tr><Th>Student</Th><Th>Cohort</Th><Th>Stage</Th><Th right>Fees paid</Th><Th right>Balance</Th><Th right>Attendance</Th><Th>Modules</Th><Th>Certificate</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{rows.map((x) => {
            const c = customerById(x.customerId);
            const n = next[x.status];
            return (
              <tr key={x.id} className={tr}>
                <td className={td}><Link to={`/admin/customers/${c.id}`} className="whitespace-nowrap font-medium text-green underline-offset-4 hover:underline">{c.name}</Link><span className="block text-[12.5px] text-ink-mute">{c.city}</span></td>
                <td className={cx(td, "text-ink-soft")}>{x.cohort}</td><td className={td}><Chip status={x.status} /></td>
                <td className={cx(td, "text-right")}>{usd(x.paidUsd)}</td><td className={cx(td, "text-right")}>{usd(x.feeUsd - x.paidUsd)}</td>
                <td className={cx(td, "text-right", x.attendancePct != null && x.attendancePct < 75 && "text-[#8f2f22]")}>{x.attendancePct != null ? `${x.attendancePct}%` : "—"}</td>
                <td className={cx(td, "w-[150px]")}><div className="flex items-center gap-2"><Bar value={x.modulesDone} max={x.modulesTotal} /><span className="whitespace-nowrap text-[12.5px]">{x.modulesDone}/{x.modulesTotal}</span></div></td>
                <td className={td}>{x.certificate === "eligible" ? <Btn small kind="primary" className="whitespace-nowrap" onClick={() => cert.open(x)}>Issue certificate</Btn> : <Chip status={x.certificate === "issued" ? "issued" : "not yet"} />}</td>
                <td className={cx(td, "text-right")}>{n && <Btn small onClick={() => upd(x, `Moved ${c.name} to ${n}`, (y) => ({ ...y, status: n, certificate: n === "graduated" ? "eligible" : y.certificate }))}>{n === "accepted" ? "Accept" : n === "enrolled" ? "Enrol" : "Graduate"}</Btn>}</td>
              </tr>
            );
          })}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No students at this stage.</Empty>}
      </Panel>
      <Confirm open={cert.isOpen} onClose={cert.close} danger={false} title="Issue certificate" confirmLabel="Issue certificate"
        body={cert.t && <>Issue the Herbal Physician certificate to <strong>{customerById(cert.t.customerId).name}</strong>? Attendance {cert.t.attendancePct}%, {cert.t.modulesDone} of {cert.t.modulesTotal} modules.</>}
        onConfirm={() => { const x = cert.t!; upd(x, `Issued certificate to ${customerById(x.customerId).name}`, (y) => ({ ...y, certificate: "issued" })); }} />
    </>
  );
}

/* ================= webinars ================= */
const CATS = ["nutrition", "herbal", "women", "men", "detox", "lectures", "general"];
export function Webinars() {
  const { s, act } = useAdmin();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("any");
  const [page, setPage] = useState(0);
  const hide = useTarget<WebinarRow>();
  const { sort, toggle } = useSort({ key: "date", dir: -1 });
  const rows = sortBy(s.webinars.filter((w) => (!q || w.title.toLowerCase().includes(q.toLowerCase())) && (cat === "any" || w.category === cat)), sort, (w, k) => k === "date" ? w.published_at : k === "title" ? w.title : null);
  const per = 40, pages = Math.max(1, Math.ceil(rows.length / per)), cur = Math.min(page, pages - 1);
  const general = s.webinars.filter((w) => w.category === "general").length;
  const upd = (w: WebinarRow, what: string, fn: (x: WebinarRow) => WebinarRow) => act(what, (st) => ({ ...st, webinars: patch(st.webinars, (x) => x.id === w.id, fn) }));
  return (
    <>
      <PageHead title="Webinars" lede={`${s.webinars.length} replays synced from YouTube.`} />
      {general > 0 && <div className="mb-4"><Note tone="warn">{general} replays are filed under “general”, which visitors cannot browse by. Pick a real category for each (filter by “general” below).</Note></div>}
      <Panel pad={false}>
        <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
          <FilterBox value={q} onChange={(v) => { setQ(v); setPage(0); }} placeholder="Title" />
          <Select label="Category" value={cat} onChange={(e) => { setCat(e.target.value); setPage(0); }} options={[["any", "All categories"], ...CATS.map((c) => [c, c === "general" ? "general (needs a category)" : c] as [string, string])]} className="w-[230px]" />
        </div>
        <Table label="Webinar replays" minWidth={880}>
          <thead><tr><Th k="title" sort={sort} onSort={toggle}>Title</Th><Th k="date" sort={sort} onSort={toggle}>Published</Th><Th>Category</Th><Th>Featured</Th><Th>YouTube</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{rows.slice(cur * per, cur * per + per).map((w) => (
            <tr key={w.id} className={cx(tr, w.hidden && "opacity-55")}>
              <td className={cx(td, "max-w-[360px]")}><span className="line-clamp-2 font-medium">{w.title}</span>{w.hidden && <span className="text-[12.5px] text-ink-mute">Hidden from the site</span>}</td>
              <td className={cx(td, "whitespace-nowrap")}>{fdate(w.published_at)}</td>
              <td className={td}><Select label={`Category for ${w.title}`} hideLabel value={w.category ?? "general"} onChange={(e) => upd(w, `Filed “${w.title}” under ${e.target.value}`, (x) => ({ ...x, category: e.target.value }))} options={CATS} className="w-[150px]" /></td>
              <td className={td}><input type="checkbox" className="adm-check" aria-label={`Feature ${w.title}`} checked={!!w.is_featured} onChange={(e) => upd(w, `${e.target.checked ? "Featured" : "Unfeatured"} “${w.title}”`, (x) => ({ ...x, is_featured: e.target.checked }))} /></td>
              <td className={td}><a href={`https://www.youtube.com/watch?v=${w.youtube_video_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-green underline underline-offset-4">Watch{Ico.ext()}<span className="sr-only"> {w.title} on YouTube (opens a new tab)</span></a></td>
              <td className={cx(td, "text-right")}>{w.hidden ? <Btn small onClick={() => upd(w, `Showed “${w.title}”`, (x) => ({ ...x, hidden: false }))}>Show</Btn> : <Btn small onClick={() => hide.open(w)}>Hide</Btn>}</td>
            </tr>
          ))}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No replays match.</Empty>}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ebe3d6] px-4 py-3 text-[13.5px] text-ink-mute">
          <span>{rows.length} replays · page {cur + 1} of {pages}</span>
          <span className="flex gap-2"><Btn small disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</Btn><Btn small disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>Next</Btn></span>
        </div>
      </Panel>
      <Confirm open={hide.isOpen} onClose={hide.close} title="Hide this replay?" confirmLabel="Hide replay"
        body={<>“{hide.t?.title}” will be hidden from the website. It stays hidden after the next YouTube sync and can be shown again here.</>}
        onConfirm={() => { const w = hide.t!; upd(w, `Hid “${w.title}”`, (x) => ({ ...x, hidden: true })); }} />
    </>
  );
}
