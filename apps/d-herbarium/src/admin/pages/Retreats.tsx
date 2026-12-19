import { useState } from "react";
import { customerById, TODAY, usd } from "@shared/admin/sample";
import type { Booking } from "@shared/admin/sample";
import type { RetreatType } from "@shared/lib/types";
import { useAdmin } from "../store";
import { Bar, Btn, Card, Chip, DataTable, Dialog, Input, PageHead, RowLink, Section, TextArea, Toggle, ViewTabs, fmtDate, useDialog, useParam, type Col } from "../ui";

export default function Retreats() {
  const { s, patch, done } = useAdmin();
  const [view] = useParam("view", "all");
  const edit = useDialog<RetreatType>();
  const [showPast, setShowPast] = useState(false);
  const unpaid = (b: Booking) => b.status === "pending_payment" || b.paidUsd < b.depositUsd;
  const parts = s.bookings.filter((b) => b.kind === "Retreat" && (view !== "unpaid" || unpaid(b)));
  const today = TODAY.toISOString().slice(0, 10);
  const dates = s.retreatDates.filter((d) => showPast || d.end_date >= today).sort((a, b) => a.start_date.localeCompare(b.start_date));
  const tname = (id: string) => s.retreatTypes.find((t) => t.id === id)?.name ?? "Retreat";
  const pcols: Col<Booking>[] = [
    { key: "g", label: "Guest", sort: (b) => customerById(b.customerId).name, cell: (b) => <RowLink to={`/admin/customers/${b.customerId}`} sub={`${b.guests} guest${b.guests > 1 ? "s" : ""}`}>{customerById(b.customerId).name}</RowLink> },
    { key: "r", label: "Retreat and room", sort: (b) => b.title, cell: (b) => <span className="block text-[13.5px] leading-snug">{b.title}<span className="block text-[12px] text-ink-soft">{b.room ?? "Room not set"}</span></span> },
    { key: "d", label: "Dates", sort: (b) => b.start, cell: (b) => <span className="block font-mono text-[12.5px] leading-snug">{fmtDate(b.start)}<span className="block text-ink-soft">to {fmtDate(b.end)}</span></span> },
    { key: "dep", label: "Deposit", right: true, cell: (b) => <span className="font-mono text-[13px]">{usd(b.depositUsd)}{b.paidUsd >= b.depositUsd ? <span className="block text-[11px] text-moss">paid</span> : <span className="block text-[11px] text-seal">not paid</span>}</span> },
    { key: "paid", label: "Paid", right: true, sort: (b) => b.paidUsd, cell: (b) => <span className="font-mono">{usd(b.paidUsd)}</span> },
    { key: "bal", label: "Balance", right: true, sort: (b) => b.amountUsd - b.paidUsd, cell: (b) => <span className="font-mono font-semibold">{usd(b.amountUsd - b.paidUsd)}</span> },
    { key: "arr", label: "Arrival", cell: (b) => <span className="text-[13px] text-ink-soft">{b.status === "confirmed" ? "UVF, transfer booked" : "Not given yet"}</span> },
    { key: "st", label: "Status", cell: (b) => <Chip status={b.status}>{b.status.replace(/_/g, " ")}</Chip> },
    { key: "a", label: "Actions", srLabel: "Actions", cell: (b) => b.paidUsd < b.depositUsd ? <Btn small onClick={() => done(`Sent deposit reminder to ${customerById(b.customerId).name} (retreat)`)}>Send deposit reminder</Btn> : null },
  ];
  return (
    <>
      <PageHead code="No. 12" group="Bookings & Education" title="Retreats" intro="Retreat types, scheduled dates with capacity, and every participant with deposit and balance. Bookings are visible here for the first time." />
      <Section title="Participants" id="h-parts">
        <ViewTabs name="view" fallback="all" label="Participant views" items={[{ v: "all", label: "All participants", count: s.bookings.filter((b) => b.kind === "Retreat").length }, { v: "unpaid", label: "Deposit not paid", count: s.bookings.filter((b) => b.kind === "Retreat" && unpaid(b)).length }]} />
        <DataTable caption="Retreat participants" rows={parts} cols={pcols} rowKey={(b) => b.id} initialSort={{ key: "d", dir: 1 }} />
      </Section>
      <Section title="Dates and capacity" id="h-dates" aside={<Toggle label="Show past dates" checked={showPast} onChange={setShowPast} />}>
        <Card>
          <ul className="divide-y divide-ink/10">
            {dates.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
                <span className="w-[200px] font-mono text-[12.5px]">{fmtDate(d.start_date)} → {fmtDate(d.end_date)}</span>
                <span className="min-w-[180px] flex-1 text-[14.5px]">{tname(d.retreat_type_id)}</span>
                <Bar value={d.spots_booked} max={d.spots_total} tone={d.spots_booked >= d.spots_total ? "seal" : "moss"} label={`${d.spots_booked} of ${d.spots_total} places booked`} />
                <span className="w-[90px] font-mono text-[12.5px]">{d.spots_booked}/{d.spots_total}</span>
                {d.is_published ? <Chip tone="good">Published</Chip> : <Chip tone="neutral">Hidden</Chip>}
              </li>
            ))}
            {dates.length === 0 && <li className="px-4 py-6 text-ink-soft">No upcoming dates. Turn on past dates to see earlier ones.</li>}
          </ul>
        </Card>
      </Section>
      <Section title="Retreat types" id="h-types">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {s.retreatTypes.map((t) => (
            <Card key={t.id} className="flex flex-col p-4">
              <div className="flex items-start justify-between gap-2"><h3 className="font-display text-[19px] leading-tight">{t.name}</h3>{t.is_active ? <Chip tone="good">Bookable</Chip> : <Chip tone="neutral">Hidden</Chip>}</div>
              <p className="mt-1 font-mono text-[12.5px] text-ink-soft">{t.type} · {usd(Number(t.base_price_usd ?? 0))} {t.price_type === "per_night" ? "per night" : "per person"} · up to {t.max_capacity}</p>
              <p className="mt-2 flex-1 text-[13.5px] text-ink-soft">{(t.includes ?? []).slice(0, 3).join(" · ")}{(t.includes ?? []).length > 3 ? " …" : ""}</p>
              <Btn small className="mt-3 self-start" onClick={() => edit.open(t)}>Edit details</Btn>
            </Card>
          ))}
        </div>
      </Section>
      {edit.value && <TypeForm t={edit.value} onClose={edit.close} onSave={(t) => { patch("retreatTypes", (x) => x.id === t.id, () => t); done(`Updated retreat type ${t.name}`); }} />}
    </>
  );
}

function TypeForm({ t: init, onClose, onSave }: { t: RetreatType; onClose: () => void; onSave: (t: RetreatType) => void }) {
  const [t, setT] = useState(init);
  const [inc, setInc] = useState((init.includes ?? []).join("\n"));
  return (
    <Dialog wide title={`Edit ${init.name}`} onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!t.name.trim()} onClick={() => { onSave({ ...t, includes: inc.split("\n").map((x) => x.trim()).filter(Boolean) }); onClose(); }}>Save retreat</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Name" value={t.name} onChange={(e) => setT({ ...t, name: e.target.value })} />
        <Input label={`Price US$ ${t.price_type === "per_night" ? "per night" : "per person"}`} type="number" step="0.01" min="0" value={String(t.base_price_usd ?? "")} onChange={(e) => setT({ ...t, base_price_usd: Math.round(Number(e.target.value) * 100) / 100 })} />
        <Input label="Maximum guests" type="number" min="1" value={String(t.max_capacity ?? "")} onChange={(e) => setT({ ...t, max_capacity: Number(e.target.value) })} />
        <Input label="Minimum nights" type="number" min="1" value={String(t.min_nights ?? "")} onChange={(e) => setT({ ...t, min_nights: Number(e.target.value) })} />
        <TextArea label="Description" rows={4} value={t.description ?? ""} onChange={(e) => setT({ ...t, description: e.target.value })} className="sm:col-span-2" />
        <TextArea label="What is included (one per line)" rows={6} value={inc} onChange={(e) => setInc(e.target.value)} className="sm:col-span-2" />
        <Toggle label="Bookable on the site" checked={Boolean(t.is_active)} onChange={(b) => setT({ ...t, is_active: b })} />
      </div>
    </Dialog>
  );
}
