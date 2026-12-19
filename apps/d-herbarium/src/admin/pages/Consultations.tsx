import { useState } from "react";
import { customerById, TODAY, usd } from "@shared/admin/sample";
import type { Booking } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Chip, Confirm, DataTable, Dialog, Input, Notice, PageHead, RowLink, ViewTabs, fmtDate, fmtTime, useDialog, useParam, type Col } from "../ui";

const VIEWS: { v: string; label: string; test: (b: Booking) => boolean }[] = [
  { v: "upcoming", label: "Upcoming", test: (b) => new Date(b.start) >= TODAY && (b.status === "confirmed" || b.status === "pending_payment") },
  { v: "follow-ups", label: "Follow-ups due", test: (b) => Boolean(b.followUpDue) },
  { v: "past", label: "Past", test: (b) => b.status === "completed" },
  { v: "cancelled", label: "Cancelled", test: (b) => b.status === "cancelled" },
  { v: "no-show", label: "No-show", test: (b) => b.status === "no_show" },
];

export default function Consultations() {
  const { s, patch, done } = useAdmin();
  const [view] = useParam("view", "upcoming");
  const [links, setLinks] = useState<Record<string, boolean>>(() => Object.fromEntries(s.bookings.map((b, i) => [b.id, i % 3 !== 0])));
  const resched = useDialog<Booking>();
  const cancel = useDialog<Booking>();
  const all = s.bookings.filter((b) => b.kind === "Consultation");
  const v = VIEWS.find((x) => x.v === view) ?? VIEWS[0];
  const rows = all.filter(v.test);
  const name = (b: Booking) => customerById(b.customerId).name;
  const cols: Col<Booking>[] = [
    { key: "when", label: "When", sort: (b) => b.start, cell: (b) => <span className="block font-mono text-[12.5px] leading-snug">{fmtDate(b.start)}<span className="block text-ink-soft">{fmtTime(b.start)}</span></span> },
    { key: "client", label: "Client and mode", sort: name, cell: (b) => <RowLink to={`/admin/customers/${b.customerId}`} sub={b.mode}>{name(b)}</RowLink> },
    { key: "svc", label: "Session", cell: (b) => <span className="block max-w-[220px] whitespace-normal text-[13.5px] leading-snug">{b.title}<span className="block font-mono text-[11.5px] text-ink-mute">{b.packageSession ?? "Single session"}</span></span> },
    { key: "pay", label: "Payment", sort: (b) => b.paidUsd, cell: (b) => b.paidUsd >= b.amountUsd ? <Chip tone="good">Paid {usd(b.paidUsd)}</Chip> : <Chip tone="warn">Owes {usd(b.amountUsd - b.paidUsd)}</Chip> },
    { key: "st", label: "Status", sort: (b) => b.status, cell: (b) => <Chip status={b.status}>{b.status.replace(/_/g, " ")}</Chip> },
    ...(view === "upcoming" ? [{ key: "video", label: "Video link", cell: (b: Booking) => links[b.id] ? <Chip tone="good">Link ready</Chip> : <Btn small onClick={() => { setLinks({ ...links, [b.id]: true }); done(`Created video room for consultation with ${name(b)}`); }}>Create video room</Btn> } as Col<Booking>] : []),
    ...(view === "follow-ups" ? [{ key: "fu", label: "Follow-up due", sort: (b: Booking) => b.followUpDue ?? "", cell: (b: Booking) => <span className="font-mono text-[12.5px]">{fmtDate(b.followUpDue)}</span> } as Col<Booking>] : []),
    { key: "act", label: "Actions", srLabel: "Actions", cell: (b) => (
      <span className="flex gap-1">
        {view === "follow-ups" && <Btn small kind="primary" onClick={() => { patch("bookings", (x) => x.id === b.id, () => ({ followUpDue: null })); done(`Booked follow-up consultation for ${name(b)}`); }}>Book follow-up</Btn>}
        {(b.status === "confirmed" || b.status === "pending_payment") && <>
          <Btn small onClick={() => resched.open(b)}>Reschedule</Btn>
          {new Date(b.start) < TODAY && <Btn small kind="ghost" onClick={() => { patch("bookings", (x) => x.id === b.id, () => ({ status: "no_show" as const })); done(`Marked consultation with ${name(b)} as no-show`); }}>No-show</Btn>}
          <Btn small kind="ghost" onClick={() => cancel.open(b)}>Cancel</Btn>
        </>}
      </span>
    ) },
  ];
  return (
    <>
      <PageHead code="No. 11" group="Bookings & Education" title="Consultations" intro="Sessions with Priest Kailash, times in Saint Lucia. Packages show which session of five this is." />
      <div className="mb-4"><Notice tone="lock">Consultation notes are kept separately with restricted access. They are never shown on this page or in the customer record.</Notice></div>
      <ViewTabs name="view" fallback="upcoming" label="Consultation views" items={VIEWS.map((x) => ({ v: x.v, label: x.label, count: all.filter(x.test).length }))} />
      <DataTable caption={`${v.label} consultations`} rows={rows} cols={cols} rowKey={(b) => b.id} initialSort={{ key: "when", dir: view === "past" ? -1 : 1 }} />
      {resched.value && <Reschedule b={resched.value} onClose={resched.close} onSave={(when) => {
        const b = resched.value!; const st = new Date(when); const dur = +new Date(b.end) - +new Date(b.start);
        patch("bookings", (x) => x.id === b.id, () => ({ start: st.toISOString(), end: new Date(st.getTime() + dur).toISOString() }));
        done(`Rescheduled consultation for ${name(b)} to ${fmtDate(st.toISOString(), true)}`, undefined, "Preview: the client would get one email with the new time.");
      }} />}
      {cancel.value && <Confirm title="Cancel this consultation?" record={`${name(cancel.value)} · ${fmtDate(cancel.value.start, true)} · ${cancel.value.title}`} action="Cancel session" needReason="Reason (sent to the client)"
        onClose={cancel.close} onConfirm={(r) => { patch("bookings", (x) => x.id === cancel.value!.id, () => ({ status: "cancelled" as const })); done(`Cancelled consultation for ${name(cancel.value!)}: ${r}`); }}>
        The client gets one cancellation email. If they paid, refund from their order or plan.
      </Confirm>}
    </>
  );
}

function Reschedule({ b, onClose, onSave }: { b: Booking; onClose: () => void; onSave: (when: string) => void }) {
  const [v, setV] = useState(b.start.slice(0, 16));
  return (
    <Dialog title="Reschedule session" onClose={onClose} footer={<><Btn onClick={onClose}>Keep current time</Btn><Btn kind="primary" disabled={!v} onClick={() => { onSave(v); onClose(); }}>Move session</Btn></>}>
      <p className="mb-3 text-[14.5px]">{customerById(b.customerId).name}, now {fmtDate(b.start, true)}.</p>
      <Input label="New date and time" type="datetime-local" value={v} onChange={(e) => setV(e.target.value)} />
    </Dialog>
  );
}
