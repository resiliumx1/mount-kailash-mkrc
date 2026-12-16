import { useMemo, useState } from "react";
import { TODAY, usd } from "@shared/admin/sample";
import type { InventoryRow } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Chip, DataTable, Dialog, FilterInput, Input, New, Notice, PageHead, RowLink, Select, Toolbar, ViewTabs, fmtDate, useDialog, useParam, type Col } from "../ui";

const days = (iso: string | null) => (iso ? Math.round((new Date(iso).getTime() - TODAY.getTime()) / 86400000) : Infinity);
const VIEWS: { v: string; label: string; test: (r: InventoryRow) => boolean }[] = [
  { v: "all", label: "All physical", test: (r) => r.kind === "Physical" },
  { v: "attention", label: "Needs attention", test: (r) => r.kind === "Physical" && (!r.tracked || r.stLucia <= r.lowAt) },
  { v: "low", label: "Low stock", test: (r) => r.kind === "Physical" && r.tracked && r.stLucia <= r.lowAt },
  { v: "expiring", label: "Expiring within 90 days", test: (r) => r.kind === "Physical" && days(r.expiry) <= 90 },
  { v: "untracked", label: "Tracking off", test: (r) => r.kind === "Physical" && !r.tracked },
];

export default function Inventory() {
  const { s, patch, done } = useAdmin();
  const [view] = useParam("view", "all");
  const [q, setQ] = useState("");
  const xfer = useDialog<string>();
  const v = VIEWS.find((x) => x.v === view) ?? VIEWS[0];
  const rows = useMemo(() => s.inventory.filter((r) => v.test(r) && (!q || `${r.product.name} ${r.sku} ${r.supplier} ${r.batch}`.toLowerCase().includes(q.toLowerCase()))), [s.inventory, v, q]);
  const cols: Col<InventoryRow>[] = [
    { key: "name", label: "Product", sort: (r) => r.product.name, cell: (r) => <RowLink to={`/admin/products/${r.product.slug}?tab=inventory`}>{r.product.name}</RowLink> },
    { key: "sku", label: <>SKU<New /></>, sort: (r) => r.sku, cell: (r) => <span className="font-mono text-[12.5px]">{r.sku}</span> },
    { key: "sl", label: "St Lucia", right: true, sort: (r) => r.stLucia, cell: (r) => <span className={`font-mono ${r.tracked && r.stLucia <= r.lowAt ? "font-semibold text-seal" : ""}`}>{r.tracked ? r.stLucia : "–"}</span> },
    { key: "jm", label: <>Jamaica<New /></>, right: true, sort: (r) => r.jamaica, cell: (r) => <span className="font-mono">{r.jamaica}</span> },
    { key: "low", label: "Low at", right: true, sort: (r) => r.lowAt, cell: (r) => <span className="font-mono text-ink-soft">{r.lowAt}</span> },
    { key: "state", label: "State", sort: (r) => (!r.tracked ? 0 : r.stLucia <= r.lowAt ? 1 : 2), cell: (r) => !r.tracked ? <Chip tone="neutral">Tracking off</Chip> : r.stLucia === 0 ? <Chip tone="bad">Out</Chip> : r.stLucia <= r.lowAt ? <Chip tone="warn">Low</Chip> : <Chip tone="good">OK</Chip> },
    { key: "sup", label: <>Supplier<New /></>, sort: (r) => r.supplier, cell: (r) => <span className="text-[13.5px]">{r.supplier}</span> },
    { key: "batch", label: <>Batch<New /></>, sort: (r) => r.batch, cell: (r) => <span className="font-mono text-[12.5px]">{r.batch}</span> },
    { key: "exp", label: "Expiry", sort: (r) => r.expiry ?? "9999", cell: (r) => <span className={`font-mono text-[12.5px] ${days(r.expiry) <= 90 ? "text-seal" : ""}`}>{fmtDate(r.expiry)}</span> },
    { key: "cost", label: <>Unit cost<New /></>, right: true, sort: (r) => r.costUsd, cell: (r) => <span className="font-mono text-[13px]">{usd(r.costUsd)}</span> },
    { key: "margin", label: "Margin", right: true, sort: (r) => r.marginPct, cell: (r) => <span className="font-mono text-[13px]">{r.marginPct}%</span> },
    { key: "act", label: "Actions", srLabel: "Actions", cell: (r) => <Btn small onClick={() => xfer.open(r.product.id)}>Transfer</Btn> },
  ];
  return (
    <>
      <PageHead code="No. 03" group="Commerce" title="Inventory" intro="Stock by location, with batches, expiry and margin. Physical products only."
        actions={<Btn kind="primary" onClick={() => xfer.open("")}>Transfer stock</Btn>} />
      <div className="mb-4"><Notice>Columns marked <New /> (SKU, Jamaica, supplier, batch, unit cost) are new: the live shop does not store them yet, so they show <strong>sample values</strong>. Margin is worked out from the sample cost.</Notice></div>
      <ViewTabs name="view" fallback="all" label="Inventory views" items={VIEWS.map((x) => ({ v: x.v, label: x.label, count: s.inventory.filter(x.test).length }))} />
      <Toolbar><FilterInput value={q} onChange={setQ} placeholder="Product, SKU, supplier, batch" /></Toolbar>
      <DataTable caption="Inventory" rows={rows} cols={cols} rowKey={(r) => r.product.id} initialSort={{ key: "sl", dir: 1 }} />
      {xfer.value !== null && <Transfer initial={xfer.value} onClose={xfer.close} rows={s.inventory.filter((r) => r.kind === "Physical")}
        onDone={(id, from, qty) => {
          const r = s.inventory.find((x) => x.product.id === id)!;
          patch("inventory", (x) => x.product.id === id, (x) => from === "stLucia" ? { stLucia: x.stLucia - qty, jamaica: x.jamaica + qty } : { stLucia: x.stLucia + qty, jamaica: x.jamaica - qty });
          done(`Transferred ${qty} of ${r.product.name} from ${from === "stLucia" ? "St Lucia to Jamaica" : "Jamaica to St Lucia"} (stock)`);
        }} />}
    </>
  );
}

function Transfer({ initial, rows, onClose, onDone }: { initial: string; rows: InventoryRow[]; onClose: () => void; onDone: (id: string, from: "stLucia" | "jamaica", qty: number) => void }) {
  const [id, setId] = useState(initial || rows[0]?.product.id);
  const [from, setFrom] = useState<"stLucia" | "jamaica">("stLucia");
  const [qty, setQty] = useState(1);
  const r = rows.find((x) => x.product.id === id)!;
  const avail = from === "stLucia" ? r.stLucia : r.jamaica;
  const ok = qty > 0 && qty <= avail;
  return (
    <Dialog title="Transfer stock" onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => { onDone(id, from, qty); onClose(); }}>Transfer {qty}</Btn></>}>
      <div className="flex flex-col gap-4">
        <Select label="Product" value={id} onChange={(e) => setId(e.target.value)} options={rows.map((x) => [x.product.id, x.product.name] as [string, string])} />
        <Select label="Direction" value={from} onChange={(e) => setFrom(e.target.value as "stLucia" | "jamaica")} options={[["stLucia", "St Lucia → Jamaica"], ["jamaica", "Jamaica → St Lucia"]]} />
        <Input label="Quantity" type="number" min={1} max={avail} value={String(qty)} onChange={(e) => setQty(Math.floor(Number(e.target.value)))} hint={`${avail} available at ${from === "stLucia" ? "St Lucia" : "Jamaica"}.`} />
        {!ok && <p className="font-mono text-[12.5px] text-seal" role="alert">Choose between 1 and {avail}.</p>}
      </div>
    </Dialog>
  );
}
