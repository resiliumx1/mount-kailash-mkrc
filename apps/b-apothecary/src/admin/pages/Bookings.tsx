import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TODAY, customerById, type Booking } from "@shared/admin/sample";
import type { RetreatType } from "@shared/lib/types";
import { useAdmin, patch, type RetreatDateX } from "../store";
import {
  Bar, Btn, Chip, Confirm, DL, Dialog, EmptyRow, Field, Note, PageHeader, Panel, Select, Tabs, TableWrap, Toggle, Toolbar,
  cx, fmtCalDay, fmtDate, fmtTime, inputCls, stDayKey, td, th, usd, xcd,
} from "../ui";

export const KIND_COLOUR: Record<string, string> = { Consultation: "#6A4BA8", Retreat: "#0F7F93", "Retreat date": "#0F7F93", School: "#C8571B" };
const statusLabel = (s: Booking["status"]) => ({ confirmed: "Confirmed", pending_payment: "Awaiting payment", cancelled: "Cancelled", completed: "Completed", no_show: "No-show" }[s]);
const time = fmtTime;
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* ---------- calendar ---------- */
type Ev = { id: string; kind: string; label: string; day: string; sub: string; booking?: Booking; dateId?: string };
export function CalendarPage() {
  const { data } = useAdmin();
  const [mode, setMode] = useState<"month" | "week">("month");
  const [offset, setOffset] = useState(0);
  const [open, setOpen] = useState<Ev | null>(null);
  const [show, setShow] = useState({ Consultation: true, Retreat: true });
  const events = useMemo<Ev[]>(() => {
    const out: Ev[] = [];
    for (const b of data.bookings) {
      if (b.status === "cancelled" || !show[b.kind as "Consultation" | "Retreat"]) continue;
      const s = new Date(b.start), e = new Date(b.end);
      for (let d = new Date(s); d <= e; d = new Date(d.getTime() + 86400000)) {
        out.push({ id: `${b.id}-${stDayKey(d)}`, kind: b.kind, label: b.kind === "Consultation" ? `${time(b.start)} ${customerById(b.customerId).name.split(" ")[0]}` : b.title, day: stDayKey(d), sub: b.kind === "Consultation" ? b.title : `${customerById(b.customerId).name}, ${b.guests} guest${b.guests > 1 ? "s" : ""}`, booking: b });
        if (b.kind === "Consultation") break;
      }
    }
    if (show.Retreat) for (const r of data.retreatDates) {
      if (!r.is_published) continue;
      const t = data.retreatTypes.find((x) => x.id === r.retreat_type_id);
      out.push({ id: `rd-${r.id}`, kind: "Retreat date", label: `${t?.name ?? "Retreat"} starts`, day: r.start_date, sub: `${r.spots_booked}/${r.spots_total} places booked`, dateId: r.id });
    }
    return out;
  }, [data.bookings, data.retreatDates, data.retreatTypes, show]);
  const byDay = useMemo(() => { const m = new Map<string, Ev[]>(); for (const e of events) m.set(e.day, [...(m.get(e.day) ?? []), e]); return m; }, [events]);

  const [bY, bM, bD] = stDayKey(TODAY).split("-").map(Number);
  const base = new Date(bY, bM - 1, bD);
  let days: Date[] = [], title = "";
  if (mode === "month") {
    const first = new Date(base.getFullYear(), base.getMonth() + offset, 1);
    title = first.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    days = Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    if (days[35].getMonth() !== first.getMonth()) days = days.slice(0, 35);
  } else {
    const mon = new Date(base.getFullYear(), base.getMonth(), base.getDate() - ((base.getDay() + 6) % 7) + offset * 7);
    days = Array.from({ length: 7 }, (_, i) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
    title = `Week of ${fmtCalDay(days[0], { day: "numeric", month: "long", year: "numeric" })}`;
  }
  const month = mode === "month" ? new Date(base.getFullYear(), base.getMonth() + offset, 1).getMonth() : -1;
  const today = stDayKey(TODAY);
  // One agenda line per booking: a seven-night retreat is one entry with its end date, not seven.
  const seen = new Set<string>();
  const inRange = days.flatMap((d) => (byDay.get(dayKey(d)) ?? []).map((e) => ({ d, e })))
    .filter(({ e }) => { const k = e.booking?.id ?? e.id; if (seen.has(k)) return false; seen.add(k); return true; });
  return (
    <>
      <PageHeader title="Calendar" desc="Consultations and retreats together. Retreat start dates show how many places are booked." />
      <Toolbar>
        <div role="group" aria-label="Calendar view" className="flex gap-1">{(["month", "week"] as const).map((m) => <Btn key={m} small kind={mode === m ? "primary" : "line"} aria-pressed={mode === m} onClick={() => { setMode(m); setOffset(0); }}>{m === "month" ? "Month" : "Week"}</Btn>)}</div>
        <div className="flex items-center gap-1">
          <Btn small onClick={() => setOffset(offset - 1)} aria-label={`Previous ${mode}`}>‹</Btn>
          <Btn small onClick={() => setOffset(0)}>Today</Btn>
          <Btn small onClick={() => setOffset(offset + 1)} aria-label={`Next ${mode}`}>›</Btn>
        </div>
        <h2 className="m-0 self-center text-[18px] font-medium" aria-live="polite">{title}</h2>
        <div className="ml-auto flex flex-wrap gap-4">
          {(["Consultation", "Retreat"] as const).map((k) => (
            <label key={k} className="flex min-h-[36px] items-center gap-2 text-[14px]"><input type="checkbox" className="h-4 w-4" style={{ accentColor: KIND_COLOUR[k] }} checked={show[k]} onChange={(e) => setShow({ ...show, [k]: e.target.checked })} /><span aria-hidden className="h-3 w-3 rounded-sm" style={{ background: KIND_COLOUR[k] }} />{k}s</label>
          ))}
        </div>
      </Toolbar>
      <div className="relative max-w-full overflow-x-auto rounded-2xl border border-line bg-white" role="region" aria-label={`${title} calendar`} tabIndex={0}>
        <div className="min-w-[700px]">
          <div className="grid grid-cols-7 border-b border-line bg-[#f7f3ee]" aria-hidden>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="px-2 py-2 text-[13px] font-medium text-moss">{d}</div>)}</div>
          <ol className="m-0 grid list-none grid-cols-7 p-0">
            {days.map((d) => {
              const k = dayKey(d), evs = byDay.get(k) ?? [];
              const max = mode === "month" ? 3 : 12;
              return (
                <li key={k} className={cx("border-b border-r border-line p-1.5 [&:nth-child(7n)]:border-r-0", mode === "month" ? "min-h-[112px]" : "min-h-[320px]", month >= 0 && d.getMonth() !== month && "bg-[#fbf9f6] text-muted")}>
                  <p className={cx("m-0 mb-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-[13px]", k === today && "bg-deep font-medium text-white")}>
                    <span className="sr-only">{d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</span><span aria-hidden>{d.getDate()}</span>
                  </p>
                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {evs.slice(0, max).map((e) => (
                      <li key={e.id}>
                        <button type="button" onClick={() => setOpen(e)} className="block w-full truncate rounded-md border-l-[3px] px-1.5 py-1 text-left text-[12px] leading-tight hover:brightness-95"
                          style={{ borderColor: KIND_COLOUR[e.kind], background: `${KIND_COLOUR[e.kind]}14`, color: "#193325" }}>
                          {e.label}{mode === "week" && <span className="block truncate text-muted">{e.sub}</span>}
                        </button>
                      </li>
                    ))}
                    {evs.length > max && <li className="px-1 text-[12px] text-muted">+{evs.length - max} more</li>}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <Panel title={`Agenda: ${inRange.length} ${inRange.length === 1 ? "entry" : "entries"} in this ${mode} (St Lucia time)`} className="mt-6" pad={false} id="agenda">
        <ul className="m-0 list-none p-0">
          {inRange.slice(0, 40).map(({ d, e }) => (
            <li key={e.id} className="border-b border-line last:border-0">
              <button type="button" onClick={() => setOpen(e)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-[#fbf9f6] sm:px-5">
                <span className="w-[86px] shrink-0 text-[13px] text-muted">{fmtCalDay(d, { weekday: "short", day: "numeric", month: "short" })}</span>
                <span aria-hidden className="h-7 w-1 shrink-0 rounded-full" style={{ background: KIND_COLOUR[e.kind] }} />
                <span className="min-w-0"><span className="block truncate text-[15px]">{e.label}</span><span className="block truncate text-[12px] text-muted">{e.kind} · {e.sub}{e.booking && e.booking.kind !== "Consultation" ? ` · until ${fmtDate(e.booking.end, { weekday: "short", day: "numeric", month: "short" })}` : ""}</span></span>
              </button>
            </li>
          ))}
          {!inRange.length && <li className="px-5 py-6 text-muted">Nothing booked in this {mode}.</li>}
        </ul>
      </Panel>
      <Dialog open={!!open} onClose={() => setOpen(null)} title={open?.booking ? `${open.booking.kind}: ${customerById(open.booking.customerId).name}` : open?.label ?? ""}
        footer={open?.booking ? <Link to={open.booking.kind === "Consultation" ? "/admin/consultations" : "/admin/retreats"} className="inline-flex min-h-[40px] items-center rounded-full bg-deep px-4 text-[15px] font-medium text-white no-underline hover:bg-leaf">Open in {open.booking.kind === "Consultation" ? "Consultations" : "Retreats"}</Link> : <Link to="/admin/retreats" className="inline-flex min-h-[40px] items-center rounded-full bg-deep px-4 text-[15px] font-medium text-white no-underline">Open Retreats</Link>}>
        {open?.booking ? (() => { const b = open.booking; const c = customerById(b.customerId); return (
          <DL rows={[["What", b.title], ["Who", <Link key="c" to={`/admin/customers/${c.id}`} className="text-leaf underline">{c.name}</Link>], ["When", b.kind === "Consultation" ? `${fmtDate(b.start, { weekday: "long", day: "numeric", month: "long" })}, ${time(b.start)} to ${time(b.end)}` : `${fmtDate(b.start)} to ${fmtDate(b.end)}`], ["Mode", b.mode], ["Status", <Chip key="s">{statusLabel(b.status)}</Chip>], ["Paid", `${usd(b.paidUsd)} of ${usd(b.amountUsd)}`], ...(b.room ? [["Room", b.room] as [string, string]] : []), ...(b.packageSession ? [["Package", b.packageSession] as [string, string]] : [])]} />
        ); })() : open && (() => { const r = data.retreatDates.find((x) => x.id === open.dateId)!; return (
          <DL rows={[["Dates", `${fmtDate(r.start_date)} to ${fmtDate(r.end_date)}`], ["Capacity", <span key="c" className="flex items-center gap-2"><Bar value={r.spots_booked} max={r.spots_total} color="#0F7F93" label="Places booked" />{r.spots_booked} of {r.spots_total} booked</span>], ["Places left", r.spots_total - r.spots_booked]]} />
        ); })()}
      </Dialog>
    </>
  );
}

/* ---------- consultations ---------- */
type CView = "upcoming" | "past" | "cancelled" | "no-show" | "follow-ups";
export function ConsultationsPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const view = (["upcoming", "past", "cancelled", "no-show", "follow-ups"].includes(sp.get("view") ?? "") ? sp.get("view") : "upcoming") as CView;
  const [video, setVideo] = useState<Record<string, boolean>>(() => Object.fromEntries(data.bookings.filter((b, i) => b.kind === "Consultation" && i % 3 !== 0).map((b) => [b.id, true])));
  const [resched, setResched] = useState<Booking | null>(null);
  const [when, setWhen] = useState("");
  const [cancel, setCancel] = useState<Booking | null>(null);
  const [noshow, setNoshow] = useState<Booking | null>(null);
  const all = data.bookings.filter((b) => b.kind === "Consultation");
  const test: Record<CView, (b: Booking) => boolean> = {
    upcoming: (b) => new Date(b.start) >= TODAY && (b.status === "confirmed" || b.status === "pending_payment"),
    past: (b) => b.status === "completed",
    cancelled: (b) => b.status === "cancelled",
    "no-show": (b) => b.status === "no_show",
    "follow-ups": (b) => !!b.followUpDue,
  };
  const rows = all.filter(test[view]).sort((a, b) => (view === "upcoming" ? 1 : -1) * (+new Date(a.start) - +new Date(b.start)));
  const up = (b: Booking, p: Partial<Booking>, log: string) => act("bookings", patch<Booking>(b.id, p), { log, area: "Bookings" });
  return (
    <>
      <PageHeader title="Consultations" desc="Sessions, packages and follow-ups. Payment shows Paid only when a payment is on record." />
      <div className="mb-4"><Note>Consultation notes are kept separately with restricted access. They are not shown here or on the customer record.</Note></div>
      <Tabs label="Consultation views" value={view} onChange={(k) => setSp(k === "upcoming" ? {} : { view: k })}
        tabs={(["upcoming", "past", "follow-ups", "cancelled", "no-show"] as CView[]).map((k) => ({ key: k, label: k === "follow-ups" ? "Follow-ups due" : k === "no-show" ? "No-show" : k[0].toUpperCase() + k.slice(1), count: all.filter(test[k]).length }))} />
      <TableWrap label="Consultations" minWidth={1000}>
        <thead><tr>{["Client", "Service", "When", "Session", "Payment", "Video link", view === "follow-ups" ? "Follow-up due" : "Status"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {rows.map((b) => {
            const c = customerById(b.customerId);
            const future = new Date(b.start) >= TODAY;
            return (
              <tr key={b.id}>
                <td className={cx(td, "whitespace-nowrap")}><Link to={`/admin/customers/${c.id}`} className="text-deep no-underline hover:underline">{c.name}</Link><span className="block text-[12px] text-muted">{c.city}</span></td>
                <td className={cx(td, "whitespace-nowrap")} title={b.title}>{b.title.replace(/\s*\(.*\)\s*$/, "")}{/\(.*\)/.test(b.title) && <span className="block text-[12px] text-muted">{b.title.match(/\((.*)\)/)?.[1]}</span>}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fmtDate(b.start, { weekday: "short", day: "numeric", month: "short" })}<span className="block text-[12px] text-muted">{time(b.start)} · {b.mode}</span></td>
                <td className={cx(td, "whitespace-nowrap")}>{b.packageSession ? b.packageSession.replace(/^Session /, "") : <span className="text-muted">Single</span>}</td>
                <td className={cx(td, "whitespace-nowrap")}>{b.paidUsd >= b.amountUsd ? <Chip tone="good">Paid</Chip> : <Chip tone="warn">Awaiting</Chip>}<span className="block text-[12px] text-muted">{b.paidUsd >= b.amountUsd ? usd(b.paidUsd) : `${usd(b.amountUsd - b.paidUsd)} due`}</span></td>
                <td className={td}>{!future ? <span className="text-muted">–</span> : video[b.id] ? <Chip tone="good">Link ready</Chip> : <Btn small onClick={() => { setVideo({ ...video, [b.id]: true }); act("bookings", (x) => x, { log: `Created video link for ${c.name}'s consultation`, area: "Bookings" }); }}>Create link</Btn>}</td>
                <td className={td}>{view === "follow-ups" ? fmtDate(b.followUpDue) : <Chip>{statusLabel(b.status)}</Chip>}</td>
                <td className={cx(td, "whitespace-nowrap")}>
                  {view === "follow-ups" && <Btn small kind="primary" onClick={() => up(b, { followUpDue: null }, `Booked follow-up for ${c.name}`)}>Book follow-up</Btn>}
                  {future && b.status !== "cancelled" && <><Btn small onClick={() => { setWhen(b.start.slice(0, 16)); setResched(b); }}>Reschedule</Btn> <Btn small kind="quiet" className="!text-[#9b3520]" onClick={() => setCancel(b)}>Cancel</Btn></>}
                  {!future && b.status === "confirmed" && <Btn small onClick={() => setNoshow(b)}>Mark no-show</Btn>}
                </td>
              </tr>
            );
          })}
          {!rows.length && <EmptyRow cols={8}>No consultations in this view.</EmptyRow>}
        </tbody>
      </TableWrap>
      <Dialog open={!!resched} onClose={() => setResched(null)} title={`Reschedule ${resched ? customerById(resched.customerId).name : ""}`} footer={<><Btn onClick={() => setResched(null)}>Cancel</Btn><Btn kind="primary" disabled={!when} onClick={() => {
        if (!resched) return; const s = new Date(when);
        up(resched, { start: s.toISOString(), end: new Date(s.getTime() + 45 * 60000).toISOString() }, `Rescheduled consultation for ${customerById(resched.customerId).name} to ${fmtDate(s.toISOString())}`); setResched(null);
      }}>Save new time</Btn></>}>
        <Field label="New date and time (St Lucia time)" hint="The client gets one email with the new time and the same video link.">{(id) => <input id={id} type="datetime-local" className={inputCls} value={when} onChange={(e) => setWhen(e.target.value)} data-autofocus />}</Field>
      </Dialog>
      <Confirm open={!!cancel} onClose={() => setCancel(null)} title={`Cancel ${cancel ? customerById(cancel.customerId).name : ""}'s consultation?`} confirmLabel="Cancel consultation"
        onConfirm={() => cancel && up(cancel, { status: "cancelled" }, `Cancelled consultation for ${customerById(cancel.customerId).name}`)}>
        <p className="m-0">{cancel?.title} on {cancel && fmtDate(cancel.start, { weekday: "long", day: "numeric", month: "long" })} will be cancelled and the time freed. Any refund is handled from the customer's payment.</p>
      </Confirm>
      <Confirm open={!!noshow} onClose={() => setNoshow(null)} title="Mark as no-show?" confirmLabel="Mark no-show"
        onConfirm={() => noshow && up(noshow, { status: "no_show" }, `Marked ${customerById(noshow.customerId).name} as no-show`)}>
        <p className="m-0">{noshow && customerById(noshow.customerId).name} did not attend on {noshow && fmtDate(noshow.start)}. This counts against their package if they have one.</p>
      </Confirm>
    </>
  );
}

/* ---------- retreats ---------- */
const PROMOS = [["", "None"], ["Early bird", "Early bird"], ["Last places", "Last places"], ["custom", "Custom…"]] as [string, string][];
export function RetreatsPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const unpaid = sp.get("view") === "unpaid";
  const [edit, setEdit] = useState<RetreatType | null>(null);
  const [addDate, setAddDate] = useState(false);
  const [past, setPast] = useState(false);
  const [deposit, setDeposit] = useState<Booking | null>(null);
  const [arrival, setArrival] = useState("Fly into Hewanorra (UVF). Our driver meets you at arrivals with a Mount Kailash sign; the transfer to Marc takes about 90 minutes. Bring light clothes, walking shoes, a reusable bottle and any medicines you take. Check-in from 2pm on the first day.");
  const guests = data.bookings.filter((b) => b.kind === "Retreat" && (!unpaid || b.paidUsd < b.amountUsd));
  const dates = data.retreatDates.filter((r) => (past ? true : r.end_date >= stDayKey(TODAY))).sort((a, b) => a.start_date.localeCompare(b.start_date));
  const tname = (id: string) => data.retreatTypes.find((t) => t.id === id)?.name ?? "Retreat";
  return (
    <>
      <PageHeader title="Retreats" desc="Retreat types, dates with capacity, and every guest with their deposit and balance." />
      <h2 className="mb-3 text-[18px] font-medium">Retreat types</h2>
      <ul className="m-0 mb-8 grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {data.retreatTypes.map((t) => (
          <li key={t.id} className="flex flex-col rounded-2xl border border-line bg-white p-4" style={{ boxShadow: `inset 0 3px 0 ${KIND_COLOUR.Retreat}` }}>
            <p className="m-0 flex items-start justify-between gap-2 text-[16px] font-medium">{t.name}<Chip tone={t.is_active ? "good" : "neutral"}>{t.is_active ? "Bookable" : "Hidden"}</Chip></p>
            <p className="m-0 mt-1 text-[14px] text-muted">{t.type === "solo" ? "Private" : "Group"} · {t.base_price_usd != null ? `${usd(Number(t.base_price_usd))}${t.price_type === "per_night" ? " per night" : ""}` : "Price to confirm"}{t.max_capacity ? ` · up to ${t.max_capacity}` : ""}</p>
            <p className="m-0 mt-2 flex-1 text-[13px] text-moss">{(t.includes ?? []).slice(0, 3).join(" · ") || "No inclusions listed"}</p>
            <Btn small className="mt-3 self-start" onClick={() => setEdit({ ...t })}>Edit details</Btn>
          </li>
        ))}
      </ul>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 text-[18px] font-medium">Dates and capacity</h2>
        <div className="flex flex-wrap items-center gap-3"><Toggle checked={past} onChange={setPast} label="Include past dates" /><Btn kind="primary" onClick={() => setAddDate(true)}>Add date</Btn></div>
      </div>
      <TableWrap label="Retreat dates" minWidth={760}>
        <thead><tr>{["Retreat", "Dates", "Places", "Promo label", "Published"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>
          {dates.map((r) => (
            <tr key={r.id} className={r.end_date < stDayKey(TODAY) ? "text-muted" : ""}>
              <td className={td}>{tname(r.retreat_type_id)}</td>
              <td className={cx(td, "whitespace-nowrap")}>{fmtDate(r.start_date)} – {fmtDate(r.end_date)}</td>
              <td className={td}><span className="flex items-center gap-2"><Bar value={r.spots_booked} max={r.spots_total} color={KIND_COLOUR.Retreat} label={`Places booked for ${tname(r.retreat_type_id)}`} />{r.spots_booked} of {r.spots_total}{r.spots_booked >= r.spots_total && <Chip tone="warn">Full</Chip>}</span></td>
              <td className={td}>{r.promo_label || <span className="text-muted">None</span>}</td>
              <td className={td}><Toggle checked={!!r.is_published} onChange={(v) => act("retreatDates", patch<RetreatDateX>(r.id, { is_published: v }), { log: `${v ? "Published" : "Unpublished"} ${tname(r.retreat_type_id)} on ${fmtDate(r.start_date)}`, area: "Bookings" })} label={r.is_published ? "Published" : "Draft"} /></td>
            </tr>
          ))}
          {!dates.length && <EmptyRow cols={5}>No upcoming dates. Turn on “Include past dates” to see earlier ones.</EmptyRow>}
        </tbody>
      </TableWrap>

      <div className="mb-3 mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 text-[18px] font-medium">Guests, rooms and deposits</h2>
        <Select label="Show" value={unpaid ? "unpaid" : "all"} onChange={(v) => setSp(v === "all" ? {} : { view: v })} options={[["all", "All guests"], ["unpaid", "Deposit or balance unpaid"]]} />
      </div>
      <TableWrap label="Retreat guests" minWidth={1120}>
        <thead><tr>{["Guest", "Retreat", "Dates", "Guests", "Room", "Deposit", "Paid", "Balance", "Status"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {guests.map((b) => {
            const c = customerById(b.customerId);
            return (
              <tr key={b.id}>
                <td className={cx(td, "whitespace-nowrap")}><Link to={`/admin/customers/${c.id}`} className="text-deep no-underline hover:underline">{c.name}</Link></td>
                <td className={cx(td, "min-w-[150px]")}>{b.title}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fmtDate(b.start, { day: "numeric", month: "short" })} – {fmtDate(b.end)}</td>
                <td className={td}>{b.guests}</td>
                <td className={td}><select aria-label={`Room for ${c.name}`} className={cx(inputCls, "min-w-[210px] py-1")} value={b.room ?? ""} onChange={(e) => act("bookings", patch<Booking>(b.id, { room: e.target.value }), { log: `Assigned ${c.name} to ${e.target.value}`, area: "Bookings" })}>{["Rainforest cabin (sample)", "Shared lodge room (sample)", "Garden suite (sample)"].map((r) => <option key={r}>{r}</option>)}</select></td>
                <td className={td}>{usd(b.depositUsd)}</td>
                <td className={td}>{usd(b.paidUsd)}</td>
                <td className={cx(td, "font-medium")}>{usd(b.amountUsd - b.paidUsd)}</td>
                <td className={td}><Chip>{statusLabel(b.status)}</Chip></td>
                <td className={td}>{b.paidUsd < b.amountUsd && <Btn small onClick={() => setDeposit(b)}>{b.paidUsd < b.depositUsd ? "Record deposit" : "Record balance"}</Btn>}</td>
              </tr>
            );
          })}
          {!guests.length && <EmptyRow cols={10}>{unpaid ? "Every guest has paid in full." : "No retreat guests booked yet."}</EmptyRow>}
        </tbody>
      </TableWrap>

      <Panel title="Arrival information sent to guests" className="mt-8" actions={<Btn small onClick={() => act("retreatTypes", (x) => x, { log: "Updated retreat arrival information", area: "Bookings" })}>Save</Btn>} id="arr">
        <Field label="Arrival note">{(id) => <textarea id={id} rows={4} className={inputCls} value={arrival} onChange={(e) => setArrival(e.target.value)} />}</Field>
      </Panel>

      <TypeDialog t={edit} onClose={() => setEdit(null)} onSave={(t) => { act("retreatTypes", (xs) => xs.map((x) => (x.id === t.id ? t : x)), { log: `Edited retreat type ${t.name}`, area: "Bookings" }); setEdit(null); }} />
      <AddDateDialog open={addDate} onClose={() => setAddDate(false)} />
      <Confirm open={!!deposit} onClose={() => setDeposit(null)} danger={false} title={`Record payment from ${deposit ? customerById(deposit.customerId).name : ""}`}
        confirmLabel={deposit ? `Record ${usd(deposit.paidUsd < deposit.depositUsd ? deposit.depositUsd - deposit.paidUsd : deposit.amountUsd - deposit.paidUsd)}` : "Record"}
        onConfirm={() => { if (!deposit) return; const amt = deposit.paidUsd < deposit.depositUsd ? deposit.depositUsd - deposit.paidUsd : deposit.amountUsd - deposit.paidUsd; act("bookings", patch<Booking>(deposit.id, { paidUsd: deposit.paidUsd + amt, status: "confirmed" }), { log: `Recorded ${usd(amt)} retreat payment from ${customerById(deposit.customerId).name}`, area: "Bookings" }); }}>
        {deposit && <p className="m-0">{deposit.paidUsd < deposit.depositUsd ? "Deposit" : "Balance"} of {usd(deposit.paidUsd < deposit.depositUsd ? deposit.depositUsd - deposit.paidUsd : deposit.amountUsd - deposit.paidUsd)} ({xcd(deposit.paidUsd < deposit.depositUsd ? deposit.depositUsd - deposit.paidUsd : deposit.amountUsd - deposit.paidUsd)}) for {deposit.title}. Only record money already received.</p>}
      </Confirm>
    </>
  );
}
function TypeDialog({ t, onClose, onSave }: { t: RetreatType | null; onClose: () => void; onSave: (t: RetreatType) => void }) {
  const [d, setD] = useState<RetreatType | null>(t);
  useEffect(() => setD(t), [t]);
  if (!d) return null;
  return (
    <Dialog open={!!t} onClose={onClose} wide title={`Edit ${t?.name}`} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!d.name.trim()} onClick={() => onSave(d)}>Save retreat</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" className="sm:col-span-2">{(id) => <input id={id} className={inputCls} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} data-autofocus />}</Field>
        <Field label="Price in US$" hint={d.base_price_usd ? xcd(Number(d.base_price_usd)) : undefined}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={d.base_price_usd ?? ""} onChange={(e) => setD({ ...d, base_price_usd: e.target.value ? Number(e.target.value) : null })} />}</Field>
        <Field label="Price is">{(id) => <select id={id} className={inputCls} value={d.price_type ?? "fixed"} onChange={(e) => setD({ ...d, price_type: e.target.value })}><option value="fixed">For the whole retreat</option><option value="per_night">Per night</option></select>}</Field>
        <Field label="Maximum guests">{(id) => <input id={id} type="number" min={1} className={inputCls} value={d.max_capacity ?? ""} onChange={(e) => setD({ ...d, max_capacity: e.target.value ? Number(e.target.value) : null })} />}</Field>
        <div className="self-end pb-1"><Toggle checked={!!d.is_active} onChange={(v) => setD({ ...d, is_active: v })} label="Bookable on the website" /></div>
        <Field label="What is included (one per line)" className="sm:col-span-2">{(id) => <textarea id={id} rows={5} className={inputCls} value={(d.includes ?? []).join("\n")} onChange={(e) => setD({ ...d, includes: e.target.value.split("\n") })} />}</Field>
        <Field label="Description" className="sm:col-span-2">{(id) => <textarea id={id} rows={4} className={inputCls} value={d.description ?? ""} onChange={(e) => setD({ ...d, description: e.target.value })} />}</Field>
      </div>
    </Dialog>
  );
}
function AddDateDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data, act } = useAdmin();
  const [type, setType] = useState(data.retreatTypes.find((t) => t.is_active)?.id ?? "");
  const [start, setStart] = useState("2027-02-08");
  const [end, setEnd] = useState("2027-02-15");
  const [spots, setSpots] = useState(10);
  const [promo, setPromo] = useState("");
  const [custom, setCustom] = useState("");
  const ok = type && start && end && start <= end && spots > 0 && (promo !== "custom" || custom.trim());
  return (
    <Dialog open={open} onClose={onClose} title="Add a retreat date" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => {
      // "None" saves no label at all (the old admin stored the word "none").
      const label = promo === "custom" ? custom.trim() : promo || null;
      act("retreatDates", (xs) => [...xs, { id: `rd_${Date.now()}`, retreat_type_id: type, start_date: start, end_date: end, spots_total: spots, spots_booked: 0, is_published: false, promo_label: label }], { log: `Added ${data.retreatTypes.find((t) => t.id === type)?.name} on ${fmtDate(start)}`, area: "Bookings" });
      onClose();
    }}>Add as draft</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Retreat" className="sm:col-span-2">{(id) => <select id={id} className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>{data.retreatTypes.map((t) => <option key={t.id} value={t.id}>{t.name}{t.type === "solo" ? " (private)" : ""}</option>)}</select>}</Field>
        <Field label="Starts">{(id) => <input id={id} type="date" className={inputCls} value={start} onChange={(e) => setStart(e.target.value)} />}</Field>
        <Field label="Ends" hint={start > end ? "Ends before it starts" : undefined}>{(id) => <input id={id} type="date" className={inputCls} value={end} onChange={(e) => setEnd(e.target.value)} />}</Field>
        <Field label="Places">{(id) => <input id={id} type="number" min={1} className={inputCls} value={spots} onChange={(e) => setSpots(Number(e.target.value))} />}</Field>
        <Field label="Promo label">{(id) => <select id={id} className={inputCls} value={promo} onChange={(e) => setPromo(e.target.value)}>{PROMOS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}</Field>
        {promo === "custom" && <Field label="Custom label" className="sm:col-span-2">{(id) => <input id={id} className={inputCls} value={custom} onChange={(e) => setCustom(e.target.value)} />}</Field>}
      </div>
    </Dialog>
  );
}
