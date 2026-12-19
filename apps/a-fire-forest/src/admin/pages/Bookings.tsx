import { useState } from "react";
import { Link } from "react-router-dom";
import { TODAY, type Student } from "@shared/admin/sample";
import type { RetreatType } from "@shared/lib/types";
import { WEBINAR_CATEGORIES } from "../data";
import { custName, useAdmin, type ABooking } from "../store";
import {
  Bar, Button, Card, Confirm, Dialog, Dl, Empty, Filter, Input, Lock, Note, Page, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Toggle,
  fmtDate, fmtDateTime, fmtShort, plural, slDay, usd, useQ, useSort,
} from "../ui";

const bookingStatus: Record<ABooking["status"], string> = { confirmed: "Confirmed", pending_payment: "Awaiting payment", cancelled: "Cancelled", completed: "Completed", no_show: "No-show" };
const KIND_CLS = { Consultation: "border-ember/60 bg-ember/15 text-flame", Retreat: "border-leaf/70 bg-leaf/25 text-[#a9dcc6]", School: "border-[#7f9fbf]/60 bg-[#7f9fbf]/15 text-[#bed3e8]", Date: "border-line2 bg-night2 text-body" } as const;

/* ================= Calendar ================= */
type Ev = { id: string; day: string; label: string; kind: keyof typeof KIND_CLS; booking?: ABooking; capacity?: { total: number; booked: number; name: string; start: string; end: string } };

/** "YYYY-MM-DDTHH:mm" in Saint Lucia (UTC−4 all year), for the datetime-local reschedule field. */
const slLocal = (iso: string) => new Date(new Date(iso).getTime() - 4 * 3600000).toISOString().slice(0, 16);

export function Calendar() {
  const { s } = useAdmin();
  const [mode, setMode] = useQ("mode", "month");
  const [cursor, setCursor] = useState(() => new Date(Date.UTC(TODAY.getUTCFullYear(), TODAY.getUTCMonth(), TODAY.getUTCDate())));
  const [open, setOpen] = useState<Ev | null>(null);
  const evs: Ev[] = [
    ...s.bookings.filter((b) => b.status !== "cancelled").map((b) => ({ id: b.id, day: slDay(b.start), label: `${b.kind === "Consultation" ? new Date(b.start).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "America/St_Lucia" }) + " " : ""}${b.kind === "Consultation" ? custName(s, b.customerId) : b.title}`, kind: b.kind as Ev["kind"], booking: b })),
    ...s.retreatDates.map((d) => ({ id: d.id, day: d.start_date, label: `${s.retreatTypes.find((t) => t.id === d.retreat_type_id)?.name ?? "Retreat"} (${d.spots_booked}/${d.spots_total})`, kind: "Date" as const, capacity: { total: d.spots_total, booked: d.spots_booked, name: s.retreatTypes.find((t) => t.id === d.retreat_type_id)?.name ?? "Retreat", start: d.start_date, end: d.end_date } })),
  ];
  const y = cursor.getUTCFullYear(), m = cursor.getUTCMonth();
  const days: Date[] = [];
  if (mode === "month") {
    const first = new Date(Date.UTC(y, m, 1)); const off = (first.getUTCDay() + 6) % 7;
    for (let i = 0; i < 42; i++) days.push(new Date(Date.UTC(y, m, 1 - off + i)));
  } else {
    const off = (cursor.getUTCDay() + 6) % 7;
    for (let i = 0; i < 7; i++) days.push(new Date(Date.UTC(y, m, cursor.getUTCDate() - off + i)));
  }
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const todayKey = slDay(TODAY.toISOString());
  const move = (n: number) => setCursor(mode === "month" ? new Date(Date.UTC(y, m + n, 1)) : new Date(Date.UTC(y, m, cursor.getUTCDate() + 7 * n)));
  const title = mode === "month" ? cursor.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) : `Week of ${days[0].toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}`;
  const b = open?.booking;
  return (
    <Page title="Calendar" sub="Consultations, retreat stays and published retreat dates in one place.">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button sm onClick={() => move(-1)} ariaLabel={mode === "month" ? "Previous month" : "Previous week"}>←</Button>
          <h2 className="m-0 min-w-[170px] text-center text-[18px] font-normal" aria-live="polite">{title}</h2>
          <Button sm onClick={() => move(1)} ariaLabel={mode === "month" ? "Next month" : "Next week"}>→</Button>
          <Button sm v="quiet" onClick={() => setCursor(new Date(todayKey))}>Today</Button>
        </div>
        <Tabs label="Calendar view" value={mode} onChange={setMode} items={[{ id: "month", label: "Month" }, { id: "week", label: "Week" }]} />
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[13px]" aria-label="Colour key">
        {(Object.keys(KIND_CLS) as (keyof typeof KIND_CLS)[]).filter((k) => evs.some((e) => e.kind === k)).map((k) => <li key={k} className={`rounded-full border px-2.5 py-0.5 ${KIND_CLS[k]}`}>{k === "Date" ? "Retreat date (booked / total spots)" : k}</li>)}
      </ul>
      <div className="relative overflow-x-auto rounded-2xl border border-line" role="region" aria-label="Calendar grid" tabIndex={0}>
        <div className="grid min-w-[760px] grid-cols-7">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="border-b border-line bg-night2 px-2 py-2 text-[12.5px] text-ash">{d}</div>)}
          {days.map((d) => {
            const k = key(d), inMonth = mode === "week" || d.getUTCMonth() === m;
            const list = evs.filter((e) => e.day === k);
            return (
              <div key={k} className={`flex flex-col gap-1 border-b border-r border-line p-1.5 ${mode === "week" ? "min-h-[260px]" : "min-h-[104px]"} ${inMonth ? "bg-moss" : "bg-night"}`}>
                <span className={`w-fit rounded-full px-1.5 text-[12.5px] ${k === todayKey ? "bg-ember text-coal" : inMonth ? "text-body" : "text-stone"}`}>{d.getUTCDate()}<span className="sr-only"> {d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" })}</span></span>
                {list.slice(0, mode === "week" ? 12 : 3).map((e) => (
                  <button key={e.id} type="button" onClick={() => setOpen(e)} className={`truncate rounded-md border px-1.5 py-0.5 text-left text-[12px] ${KIND_CLS[e.kind]}`}>{e.label}</button>
                ))}
                {mode === "month" && list.length > 3 && <span className="px-1 text-[11.5px] text-stone">+{list.length - 3} more</span>}
              </div>
            );
          })}
        </div>
      </div>
      <Dialog open={!!open} onClose={() => setOpen(null)} title={b ? `${b.kind}: ${b.title}` : open?.capacity ? `${open.capacity.name}` : ""}>
        {b && <div className="flex flex-col gap-4">
          <Dl rows={[["Guest", <Link key="g" to={`/admin/customers/${b.customerId}`} className="link-u">{custName(s, b.customerId)}</Link>], ["Starts", fmtDateTime(b.start)], ["Ends", fmtDateTime(b.end)], ["Mode", b.mode], ["Status", <Status key="s">{bookingStatus[b.status]}</Status>], ["Paid", `${usd(b.paidUsd)} of ${usd(b.amountUsd)}`], ...(b.room ? [["Room", b.room] as [string, string]] : []), ...(b.packageSession ? [["Package", b.packageSession] as [string, string]] : [])]} />
          <div className="flex flex-wrap gap-2"><Button to={b.kind === "Consultation" ? "/admin/consultations" : "/admin/retreats?tab=participants"}>Open in {b.kind === "Consultation" ? "Consultations" : "Retreats"}</Button></div>
        </div>}
        {open?.capacity && <div className="flex flex-col gap-3">
          <Dl rows={[["Dates", `${fmtDate(open.capacity.start)} to ${fmtDate(open.capacity.end)}`], ["Booked", `${open.capacity.booked} of ${open.capacity.total} spots`]]} />
          <Bar value={open.capacity.booked} max={open.capacity.total} label={`${open.capacity.booked} of ${open.capacity.total} spots booked`} />
          <div><Button to="/admin/retreats?tab=dates">Open retreat dates</Button></div>
        </div>}
      </Dialog>
    </Page>
  );
}

/* ================= Consultations ================= */
const isUpcoming = (b: ABooking) => new Date(b.start) >= TODAY && (b.status === "confirmed" || b.status === "pending_payment");
export function Consultations() {
  const { s, set } = useAdmin();
  const [view, setView] = useQ("view", "upcoming");
  const [open, setOpen] = useState<string | null>(null);
  const [when, setWhen] = useState("");
  const [cancel, setCancel] = useState(false);
  const all = s.bookings.filter((b) => b.kind === "Consultation");
  const VIEWS: Record<string, (b: ABooking) => boolean> = {
    upcoming: isUpcoming, past: (b) => b.status === "completed", "follow-ups": (b) => !!b.followUpDue, cancelled: (b) => b.status === "cancelled", "no-show": (b) => b.status === "no_show",
  };
  const rows = all.filter(VIEWS[view] ?? isUpcoming).sort((a, b) => (view === "upcoming" ? +new Date(a.start) - +new Date(b.start) : +new Date(b.start) - +new Date(a.start)));
  const b = s.bookings.find((x) => x.id === open);
  const upd = (patch: Partial<ABooking>, log: string, t?: string) => set("bookings", (xs) => xs.map((x) => (x.id === open ? { ...x, ...patch } : x)), log, t);
  return (
    <Page title="Consultations" sub="Private sessions with Priest Kailash.">
      <Lock>Consultation notes are kept separately with restricted access. Only the practitioner and consultation editors can open them; they never appear on this page or in the customer record.</Lock>
      <Tabs label="Consultation views" value={view} onChange={setView} items={[["upcoming", "Upcoming"], ["past", "Past"], ["follow-ups", "Follow-ups due"], ["cancelled", "Cancelled"], ["no-show", "No-show"]].map(([id, label]) => ({ id, label, count: all.filter(VIEWS[id]).length }))} />
      <TableWrap caption="Consultation sessions" empty={rows.length === 0 && <Empty>No sessions in this view.</Empty>}>
        <thead><tr><Th>When</Th><Th>Client</Th><Th>Session</Th><Th>Mode</Th><Th>Package</Th><Th>Payment</Th><Th>{view === "follow-ups" ? "Follow-up due" : "Video link"}</Th><Th><span className="sr-only">Manage</span></Th></tr></thead>
        <tbody>
          {rows.map((x) => (
            <tr key={x.id} className="hover:bg-hover">
              <Td className="whitespace-nowrap">{fmtDateTime(x.start)}</Td>
              <Td className="whitespace-nowrap"><Link to={`/admin/customers/${x.customerId}`} className="text-cream no-underline hover:text-flame">{custName(s, x.customerId)}</Link></Td>
              <Td className="text-ash">{x.title}</Td>
              <Td className="text-ash">{x.mode}</Td>
              <Td className="whitespace-nowrap text-ash">{x.packageSession ?? "Single session"}</Td>
              <Td><Status>{x.paidUsd >= x.amountUsd ? "Paid" : "Awaiting payment"}</Status></Td>
              <Td>{view === "follow-ups" ? fmtDate(x.followUpDue) : x.videoLink === "ready" ? <Status tone="good">Link ready</Status> : x.videoLink === "missing" ? <Status tone="warn">No link yet</Status> : <span className="text-stone">—</span>}</Td>
              <Td><Button sm onClick={() => { setWhen(slLocal(x.start)); setOpen(x.id); }}>Manage</Button></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Dialog open={!!b} onClose={() => setOpen(null)} title={b ? `${custName(s, b.customerId)}, ${fmtDateTime(b.start)}` : ""} wide>
        {b && <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2"><Status>{bookingStatus[b.status]}</Status>{b.packageSession && <Status tone="info">{b.packageSession}</Status>}</div>
          <Dl rows={[["Session", b.title], ["Mode", b.mode], ["Amount", `${usd(b.paidUsd)} paid of ${usd(b.amountUsd)}`], ["Video link", b.videoLink === "ready" ? "Ready, sent to the client" : b.videoLink === "missing" ? "Not created yet" : "Not needed"], ...(b.followUpDue ? [["Follow-up due", fmtDate(b.followUpDue)] as [string, string]] : [])]} />
          {isUpcoming(b) && <>
            <div className="flex flex-wrap items-end gap-2">
              <Input label="Move to (Saint Lucia time)" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} className="min-w-[220px]" />
              <Button disabled={!when || when === slLocal(b.start)} onClick={() => { const st = new Date(when + ":00-04:00"); upd({ start: st.toISOString(), end: new Date(st.getTime() + 45 * 60000).toISOString() }, `Rescheduled consultation for ${custName(s, b.customerId)}`); }}>Reschedule</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {b.videoLink === "missing" && <Button v="primary" onClick={() => upd({ videoLink: "ready" }, `Created video link for ${custName(s, b.customerId)}`)}>Create video link</Button>}
              <Button onClick={() => upd({ status: "completed", followUpDue: new Date(TODAY.getTime() + 14 * 86400000).toISOString().slice(0, 10) }, `Marked consultation completed for ${custName(s, b.customerId)}`)}>Mark completed</Button>
              <Button onClick={() => upd({ status: "no_show" }, `Marked no-show for ${custName(s, b.customerId)}`)}>Mark no-show</Button>
              <Button v="danger" onClick={() => setCancel(true)}>Cancel session</Button>
            </div>
          </>}
          {b.followUpDue && <div><Button v="primary" onClick={() => upd({ followUpDue: null }, `Booked follow-up for ${custName(s, b.customerId)}`)}>Follow-up booked</Button></div>}
          <Lock>Clinical notes for this session are not shown here.</Lock>
        </div>}
      </Dialog>
      <Confirm open={cancel} onClose={() => setCancel(false)} title="Cancel this session?" confirmLabel="Cancel session"
        onConfirm={() => { upd({ status: "cancelled", videoLink: "n/a" }, `Cancelled consultation for ${b ? custName(s, b.customerId) : ""}`); setOpen(null); }}>
        <p className="m-0">The session with <strong className="text-cream">{b && custName(s, b.customerId)}</strong> on {b && fmtDateTime(b.start)} will be cancelled and the client told once. Any refund is handled in Orders or Payment plans.</p>
      </Confirm>
    </Page>
  );
}

/* ================= Retreats ================= */
export function Retreats() {
  const { s, set } = useAdmin();
  const [tab, setTab] = useQ("tab", "participants");
  const [view, setView] = useQ("view", "all");
  const [past, setPast] = useState(false);
  const [edit, setEdit] = useState<RetreatType | null>(null);
  const [inc, setInc] = useState("");
  const guests = s.bookings.filter((b) => b.kind === "Retreat" && (view !== "unpaid" || b.status === "pending_payment" || b.paidUsd < b.depositUsd));
  const dates = s.retreatDates.filter((d) => past || d.end_date >= TODAY.toISOString().slice(0, 10)).sort((a, b) => a.start_date.localeCompare(b.start_date));
  const T = <K extends keyof RetreatType>(k: K, v: RetreatType[K]) => setEdit({ ...edit!, [k]: v });
  const tabId = view === "unpaid" ? "participants" : tab;
  return (
    <Page title="Retreats" sub="Retreat types, dates with capacity, and who is coming: rooms, deposits, balances and arrival.">
      <Tabs label="Retreat sections" value={tabId} onChange={(v) => { setView("all"); setTab(v); }} items={[{ id: "participants", label: "Participants", count: s.bookings.filter((b) => b.kind === "Retreat").length }, { id: "dates", label: "Dates and capacity" }, { id: "types", label: "Retreat types", count: s.retreatTypes.length }]} />
      {tabId === "participants" && <>
        <div className="flex flex-wrap items-center gap-3"><Toggle label="Only unpaid deposits" checked={view === "unpaid"} onChange={(v) => setView(v ? "unpaid" : "all")} /></div>
        <TableWrap caption="Retreat participants" empty={guests.length === 0 && <Empty>Every deposit is paid.</Empty>}>
          <thead><tr><Th>Guest</Th><Th>Retreat</Th><Th>Dates</Th><Th right>Guests</Th><Th>Room</Th><Th right>Deposit</Th><Th right>Paid</Th><Th right>Balance</Th><Th>Status</Th><Th>Arrival</Th><Th><span className="sr-only">Action</span></Th></tr></thead>
          <tbody>
            {guests.map((b) => (
              <tr key={b.id} className="hover:bg-hover">
                <Td className="whitespace-nowrap"><Link to={`/admin/customers/${b.customerId}`} className="text-cream no-underline hover:text-flame">{custName(s, b.customerId)}</Link></Td>
                <Td className="min-w-[160px] text-ash">{b.title}</Td>
                <Td className="whitespace-nowrap text-ash">{fmtShort(b.start)} – {fmtDate(b.end)}</Td>
                <Td right>{b.guests}</Td>
                <Td className="whitespace-nowrap text-ash">{b.room}</Td>
                <Td right>{usd(b.depositUsd)}</Td><Td right>{usd(b.paidUsd)}</Td><Td right className="text-cream">{usd(b.amountUsd - b.paidUsd)}</Td>
                <Td><Status>{bookingStatus[b.status]}</Status></Td>
                <Td className="min-w-[180px] text-[13px] text-ash">{b.arrival}</Td>
                <Td>{b.paidUsd < b.depositUsd && <Button sm onClick={() => set("bookings", (xs) => xs.map((x) => (x.id === b.id ? { ...x, paidUsd: x.depositUsd, status: "confirmed" } : x)), `Recorded retreat deposit for ${custName(s, b.customerId)}`)}>Record deposit</Button>}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </>}
      {tabId === "dates" && <>
        <Toggle label="Show past dates" checked={past} onChange={setPast} />
        <TableWrap caption="Retreat dates" empty={dates.length === 0 && <Empty>No upcoming dates. Turn on past dates to see earlier ones.</Empty>}>
          <thead><tr><Th>Retreat</Th><Th>Starts</Th><Th>Ends</Th><Th right>Booked</Th><Th right>Spots</Th><Th>Capacity</Th><Th>Published</Th></tr></thead>
          <tbody>{dates.map((d) => (
            <tr key={d.id} className="hover:bg-hover">
              <Td>{s.retreatTypes.find((t) => t.id === d.retreat_type_id)?.name ?? "Retreat"}</Td>
              <Td className="whitespace-nowrap">{fmtDate(d.start_date)}</Td><Td className="whitespace-nowrap">{fmtDate(d.end_date)}</Td>
              <Td right>{d.spots_booked}</Td><Td right>{d.spots_total}</Td>
              <Td><Bar value={d.spots_booked} max={d.spots_total} label={`${d.spots_booked} of ${d.spots_total} spots booked`} /></Td>
              <Td>{d.is_published ? <Status tone="good">Published</Status> : <Status tone="neutral">Hidden</Status>}</Td>
            </tr>
          ))}</tbody>
        </TableWrap>
      </>}
      {tabId === "types" && (
        <TableWrap caption="Retreat types">
          <thead><tr><Th>Retreat</Th><Th>Kind</Th><Th right>Price</Th><Th>Includes</Th><Th>Status</Th><Th><span className="sr-only">Edit</span></Th></tr></thead>
          <tbody>{s.retreatTypes.map((t) => (
            <tr key={t.id} className="hover:bg-hover">
              <Td className="min-w-[180px]">{t.name}</Td>
              <Td className="text-ash">{t.type === "solo" ? "Private stay" : "Group"}</Td>
              <Td right className="whitespace-nowrap">{usd(Number(t.base_price_usd ?? 0))}<span className="block text-[12px] text-stone">{t.price_type === "per_night" ? "per night" : "per person"}</span></Td>
              <Td className="max-w-[300px] text-[13px] text-ash">{(t.includes ?? []).slice(0, 3).join(", ")}{(t.includes?.length ?? 0) > 3 ? ` and ${(t.includes!.length - 3)} more` : ""}</Td>
              <Td>{t.is_active ? <Status tone="good">Bookable</Status> : <Status tone="neutral">Hidden</Status>}</Td>
              <Td><Button sm onClick={() => { setEdit({ ...t }); setInc((t.includes ?? []).join("\n")); }}>Edit</Button></Td>
            </tr>
          ))}</tbody>
        </TableWrap>
      )}
      <Dialog open={!!edit} onClose={() => setEdit(null)} title={`Edit ${edit?.name ?? ""}`} wide
        footer={<><Button onClick={() => setEdit(null)}>Cancel</Button><Button v="primary" disabled={!edit?.name.trim()} onClick={() => {
          const v = { ...edit!, includes: inc.split("\n").map((x) => x.trim()).filter(Boolean) };
          set("retreatTypes", (xs) => xs.map((t) => (t.id === v.id ? v : t)), `Edited retreat type ${v.name}`); setEdit(null);
        }}>Save retreat</Button></>}>
        {edit && <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Name" value={edit.name} onChange={(e) => T("name", e.target.value)} className="sm:col-span-2" />
          <Input label="Price in US$" type="number" step="0.01" value={edit.base_price_usd ?? 0} onChange={(e) => T("base_price_usd", Number(e.target.value))} />
          <Select label="Price is" value={edit.price_type ?? "per_person"} onChange={(v) => T("price_type", v)} options={[["per_person", "Per person"], ["per_night", "Per night"]]} />
          <Textarea label="Description" className="sm:col-span-2" value={edit.description ?? ""} onChange={(e) => T("description", e.target.value)} />
          <Textarea label="What is included (one per line)" className="sm:col-span-2" value={inc} onChange={(e) => setInc(e.target.value)} />
          <Toggle label="Bookable on the website" checked={!!edit.is_active} onChange={(v) => T("is_active", v)} />
        </div>}
      </Dialog>
    </Page>
  );
}

/* ================= School ================= */
const STAGES: Student["status"][] = ["applied", "accepted", "enrolled", "graduated", "deferred"];
const nextOf: Partial<Record<Student["status"], [Student["status"], string, string]>> = { applied: ["accepted", "Accept", "Accepted"], accepted: ["enrolled", "Enrol", "Enrolled"], enrolled: ["graduated", "Graduate", "Graduated"], deferred: ["enrolled", "Re-enrol", "Re-enrolled"] };
export function School() {
  const { s, set } = useAdmin();
  const [status, setStatus] = useQ("status", "all");
  const [cert, setCert] = useState<Student | null>(null);
  const rows = s.students.filter((x) => status === "all" || x.status === status);
  const upd = (id: string, patch: Partial<Student>, log: string) => set("students", (xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x)), log);
  return (
    <Page title="School" sub="Herbal Physician programme: from application to certificate.">
      <Note tone="warn">New capability: the live database has no tables for applications, enrolment, attendance or certificates yet. These rows are sample records to agree the workflow.</Note>
      <ol className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-5" aria-label="Pipeline">
        {STAGES.map((st, i) => (
          <li key={st} className="rounded-2xl border border-line bg-moss p-3">
            <p className="m-0 text-[13px] text-ash">{i < 4 ? `${i + 1}. ` : ""}{st[0].toUpperCase() + st.slice(1)}</p>
            <p className="m-0 text-[24px] font-light">{s.students.filter((x) => x.status === st).length}</p>
          </li>
        ))}
      </ol>
      <Tabs label="Student status" value={status} onChange={setStatus} items={[{ id: "all", label: "All", count: s.students.length }, ...STAGES.map((st) => ({ id: st, label: st[0].toUpperCase() + st.slice(1), count: s.students.filter((x) => x.status === st).length }))]} />
      <TableWrap caption="Students" empty={rows.length === 0 && <Empty>No students at this stage.</Empty>}>
        <thead><tr><Th>Student</Th><Th>Cohort</Th><Th>Stage</Th><Th right>Fee</Th><Th right>Paid</Th><Th right>Balance</Th><Th right>Attendance</Th><Th>Modules</Th><Th>Certificate</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
        <tbody>
          {rows.map((x) => {
            const nx = nextOf[x.status];
            return (
              <tr key={x.id} className="hover:bg-hover">
                <Td className="whitespace-nowrap"><Link to={`/admin/customers/${x.customerId}`} className="text-cream no-underline hover:text-flame">{custName(s, x.customerId)}</Link></Td>
                <Td className="whitespace-nowrap text-ash">{x.cohort}</Td>
                <Td><Status>{x.status[0].toUpperCase() + x.status.slice(1)}</Status></Td>
                <Td right>{usd(x.feeUsd)}</Td><Td right>{usd(x.paidUsd)}</Td><Td right className="text-cream">{usd(x.feeUsd - x.paidUsd)}</Td>
                <Td right>{x.attendancePct === null ? "—" : `${x.attendancePct}%`}</Td>
                <Td><Bar value={x.modulesDone} max={x.modulesTotal} label={`${x.modulesDone} of ${x.modulesTotal} modules`} /><span className="text-[12px] text-stone">{x.modulesDone} of {x.modulesTotal}</span></Td>
                <Td><Status tone={x.certificate === "issued" ? "good" : x.certificate === "eligible" ? "warn" : "neutral"}>{x.certificate === "issued" ? "Issued" : x.certificate === "eligible" ? "Ready to issue" : "Not yet"}</Status></Td>
                <Td className="whitespace-nowrap">
                  {nx && <Button sm onClick={() => upd(x.id, { status: nx[0], ...(nx[0] === "graduated" ? { modulesDone: x.modulesTotal, certificate: "eligible" as const } : {}) }, `${nx[2]} ${custName(s, x.customerId)} (school)`)}>{nx[1]}</Button>}
                  {x.certificate === "eligible" && <> <Button sm v="primary" onClick={() => setCert(x)}>Issue certificate</Button></>}
                </Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
      <Confirm open={!!cert} danger={false} onClose={() => setCert(null)} title="Issue certificate?" confirmLabel="Issue certificate"
        onConfirm={() => upd(cert!.id, { certificate: "issued" }, `Issued school certificate to ${custName(s, cert!.customerId)}`)}>
        <p className="m-0">Issue the Herbal Physician certificate to <strong className="text-cream">{cert && custName(s, cert.customerId)}</strong>? Modules {cert?.modulesDone} of {cert?.modulesTotal}, attendance {cert?.attendancePct ?? "—"}%, balance {cert && usd(cert.feeUsd - cert.paidUsd)}.</p>
      </Confirm>
    </Page>
  );
}

/* ================= Webinars ================= */
export function Webinars() {
  const { s, set } = useAdmin();
  const [q, setQ] = useState("");
  const [cat, setCat] = useQ("category", "all");
  const [page, setPage] = useState(0);
  const rows = s.webinars.filter((w) => (cat === "all" || w.category === cat) && (!q || w.title.toLowerCase().includes(q.toLowerCase())));
  const { sorted, SortTh } = useSort(rows, { title: (w) => w.title, date: (w) => w.published_at }, "date", "desc");
  const per = 25, pages = Math.max(1, Math.ceil(sorted.length / per)), pg = Math.min(page, pages - 1);
  const general = s.webinars.filter((w) => w.category === "general").length;
  const cats = ["general", ...WEBINAR_CATEGORIES];
  return (
    <Page title="Webinars" sub={`${plural(s.webinars.length, "replay")} synced from YouTube.`}>
      {general > 0 && <Note tone="warn">{plural(general, "video")} still sit in “general”, which visitors cannot filter by. <button type="button" className="link-u" onClick={() => { setCat("general"); setPage(0); }}>Show them</button> and choose a real category for each.</Note>}
      <div className="flex flex-wrap items-end gap-3">
        <Filter value={q} onChange={(v) => { setQ(v); setPage(0); }} placeholder="Title" />
        <Select label="Category" className="w-[200px]" value={cat} onChange={(v) => { setCat(v); setPage(0); }} options={[["all", "All categories"], ...cats.map((c) => [c, c === "general" ? `general (needs a category)` : c] as [string, string])]} />
      </div>
      <TableWrap caption="Webinar library" empty={sorted.length === 0 && <Empty>No webinars match.</Empty>}>
        <thead><tr><SortTh k="title">Title</SortTh><SortTh k="date">Published</SortTh><Th>Category</Th><Th>Featured</Th><Th>YouTube</Th></tr></thead>
        <tbody>
          {sorted.slice(pg * per, pg * per + per).map((w) => (
            <tr key={w.id} className="hover:bg-hover">
              <Td className="min-w-[260px]">{w.title}</Td>
              <Td className="whitespace-nowrap text-ash">{fmtDate(w.published_at)}</Td>
              <Td><Select label={`Category for ${w.title}`} hideLabel className="w-[170px]" value={w.category} onChange={(v) => set("webinars", (xs) => xs.map((x) => (x.id === w.id ? { ...x, category: v } : x)), `Moved webinar “${w.title}” to ${v}`)} options={cats.map((c) => [c, c === "general" ? "general (choose one)" : c] as [string, string])} /></Td>
              <Td><Toggle label={<span className="sr-only">Featured: {w.title}</span>} checked={w.is_featured} onChange={(v) => set("webinars", (xs) => xs.map((x) => (x.id === w.id ? { ...x, is_featured: v } : x)), `${v ? "Featured" : "Unfeatured"} webinar “${w.title}”`)} /></Td>
              <Td><a href={`https://www.youtube.com/watch?v=${w.youtube_video_id}`} target="_blank" rel="noreferrer" className="link-u whitespace-nowrap text-[13px]">Watch<span className="sr-only"> {w.title} on YouTube</span></a></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <div className="flex items-center justify-between gap-3 text-[14px] text-ash">
        <span>Page {pg + 1} of {pages} · {plural(sorted.length, "video")}</span>
        <span className="flex gap-2"><Button sm disabled={pg === 0} onClick={() => setPage(pg - 1)}>Previous</Button><Button sm disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>Next</Button></span>
      </div>
    </Page>
  );
}
