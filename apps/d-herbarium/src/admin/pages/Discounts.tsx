import { useState } from "react";
import { TODAY, usd } from "@shared/admin/sample";
import { useAdmin, type Coupon } from "../store";
import { Btn, Chip, Confirm, DataTable, Dialog, Input, PageHead, Select, Toggle, fmtDate, useDialog, type Col } from "../ui";

const blank: Coupon = { id: "", code: "", description: "", type: "percent", value: 10, minOrderUsd: 0, maxUses: null, perCustomer: 1, startsAt: TODAY.toISOString().slice(0, 10), expiresAt: null, active: true, used: 0, scope: "Whole shop" };
const expired = (c: Coupon) => Boolean(c.expiresAt && new Date(c.expiresAt + "T23:59:59Z") < TODAY);

export default function Discounts() {
  const { s, patch, insert, remove, done } = useAdmin();
  const edit = useDialog<Coupon>();
  const del = useDialog<Coupon>();
  const cols: Col<Coupon>[] = [
    { key: "code", label: "Code", sort: (c) => c.code, cell: (c) => <span><span className="font-mono font-medium">{c.code}</span><span className="block text-[12.5px] text-ink-soft">{c.description}</span></span> },
    { key: "disc", label: "Discount", sort: (c) => c.value, cell: (c) => <span className="font-mono text-[13.5px]">{c.type === "percent" ? `${c.value}% off` : `${usd(c.value)} off`}</span> },
    { key: "scope", label: "Applies to", cell: (c) => <span className="text-[13.5px]">{c.scope}</span> },
    { key: "limits", label: "Limits", cell: (c) => <span className="text-[13px] text-ink-soft">{[c.minOrderUsd ? `Min ${usd(c.minOrderUsd)}` : null, c.maxUses ? `${c.maxUses} uses` : "No use cap", c.perCustomer ? `${c.perCustomer} per customer` : null].filter(Boolean).join(" · ")}</span> },
    { key: "dates", label: "Dates", sort: (c) => c.expiresAt ?? "9999", cell: (c) => <span className="font-mono text-[12.5px]">{fmtDate(c.startsAt)} → {c.expiresAt ? fmtDate(c.expiresAt) : "no end"}</span> },
    { key: "used", label: "Redemptions", right: true, sort: (c) => c.used, cell: (c) => <span className="font-mono">{c.used}{c.maxUses ? ` / ${c.maxUses}` : ""}</span> },
    { key: "status", label: "Status", sort: (c) => (c.active ? 0 : 1), cell: (c) => expired(c) ? <Chip tone="neutral">Expired</Chip> : c.active ? <Chip tone="good">Active</Chip> : <Chip tone="neutral">Paused</Chip> },
    { key: "act", label: "Actions", srLabel: "Actions", cell: (c) => <span className="flex gap-1"><Btn small onClick={() => edit.open(c)}>Edit</Btn><Btn small kind="ghost" onClick={() => del.open(c)}>Delete</Btn></span> },
  ];
  return (
    <>
      <PageHead code="No. 04" group="Commerce" title="Discount codes" intro="Every code can now be edited, including its start date, per-customer limit and what it applies to. Redemptions count paid orders only (sample numbers)."
        actions={<Btn kind="primary" onClick={() => edit.open({ ...blank })}>New code</Btn>} />
      <DataTable caption="Discount codes" rows={s.coupons} cols={cols} rowKey={(c) => c.id} empty="No discount codes yet." />
      {edit.value && <CouponForm c={edit.value} taken={s.coupons.filter((x) => x.id !== edit.value!.id).map((x) => x.code)} onClose={edit.close}
        onSave={(c) => { if (c.id) { patch("coupons", (x) => x.id === c.id, () => c); done(`Updated discount code ${c.code}`); } else { insert("coupons", { ...c, id: `cp${Date.now()}` }); done(`Created discount code ${c.code}`); } }} />}
      {del.value && <Confirm title="Delete this code?" record={`${del.value.code} · ${del.value.description}`} action="Delete code" onClose={del.close}
        onConfirm={() => { remove("coupons", (x) => x.id === del.value!.id); done(`Deleted discount code ${del.value!.code}`); }}>
        Customers can no longer use it. Past orders that used it keep their discount. Pausing it instead keeps the history.
      </Confirm>}
    </>
  );
}

function CouponForm({ c: init, taken, onClose, onSave }: { c: Coupon; taken: string[]; onClose: () => void; onSave: (c: Coupon) => void }) {
  const [c, setC] = useState(init);
  const set = (p: Partial<Coupon>) => setC({ ...c, ...p });
  const dup = taken.includes(c.code);
  const bad = !c.code || dup || c.value <= 0 || (c.type === "percent" && c.value > 100) || Boolean(c.expiresAt && c.expiresAt < c.startsAt);
  return (
    <Dialog wide title={init.id ? `Edit ${init.code}` : "New discount code"} onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={bad} onClick={() => { onSave(c); onClose(); }}>{init.id ? "Save code" : "Create code"}</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Code" value={c.code} onChange={(e) => set({ code: e.target.value.toUpperCase().replace(/\s/g, "") })} hint={dup ? <span className="text-seal">That code already exists.</span> : "Capital letters, no spaces."} />
        <Input label="Internal description" value={c.description} onChange={(e) => set({ description: e.target.value })} />
        <Select label="Type" value={c.type} onChange={(e) => set({ type: e.target.value as Coupon["type"] })} options={[["percent", "Percentage off"], ["fixed", "Fixed amount (US$)"]]} />
        <Input label={c.type === "percent" ? "Percent" : "Amount US$"} type="number" step={c.type === "percent" ? "1" : "0.01"} min="0" value={String(c.value)} onChange={(e) => set({ value: Number(e.target.value) })} />
        <Select label="Applies to" value={c.scope} onChange={(e) => set({ scope: e.target.value })} options={["Whole shop", "The Answer only", "Tinctures", "Teas", "Retreats", "Wholesale"]} />
        <Input label="Minimum order US$" type="number" step="0.01" min="0" value={String(c.minOrderUsd)} onChange={(e) => set({ minOrderUsd: Number(e.target.value) })} />
        <Input label="Total uses allowed" type="number" min="0" value={c.maxUses ?? ""} onChange={(e) => set({ maxUses: e.target.value ? Number(e.target.value) : null })} hint="Empty means no cap." />
        <Input label="Uses per customer" type="number" min="0" value={c.perCustomer ?? ""} onChange={(e) => set({ perCustomer: e.target.value ? Number(e.target.value) : null })} />
        <Input label="Starts" type="date" value={c.startsAt} onChange={(e) => set({ startsAt: e.target.value })} />
        <Input label="Ends" type="date" value={c.expiresAt ?? ""} onChange={(e) => set({ expiresAt: e.target.value || null })} hint={c.expiresAt && c.expiresAt < c.startsAt ? <span className="text-seal">Ends before it starts.</span> : "Empty means no end date."} />
        <div className="sm:col-span-2"><Toggle label="Active" checked={c.active} onChange={(b) => set({ active: b })} /></div>
      </div>
    </Dialog>
  );
}
