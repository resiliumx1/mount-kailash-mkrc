import { useMemo, useState } from "react";
import { paymentLabel, fulfilmentLabel } from "@shared/admin/model";
import { customerById } from "@shared/admin/sample";
import { useAdmin, type AOrder } from "../store";
import { Chip, DataTable, FilterInput, Money, PageHead, RowLink, Select, TestToggle, Toolbar, ViewTabs, fmtDate, useParam, type Col } from "../ui";

const VIEWS: { v: string; label: string; test: (o: AOrder) => boolean }[] = [
  { v: "all", label: "All", test: () => true },
  { v: "to-pack", label: "To pack", test: (o) => o.payment === "paid" && o.fulfilment === "unfulfilled" },
  { v: "packing", label: "Packing", test: (o) => o.fulfilment === "packing" },
  { v: "pickup", label: "Ready for pickup", test: (o) => o.fulfilment === "ready_for_pickup" },
  { v: "dispatched", label: "Dispatched", test: (o) => o.fulfilment === "dispatched" },
  { v: "local", label: "Local (Saint Lucia)", test: (o) => o.delivery !== "international" },
  { v: "international", label: "International", test: (o) => o.delivery === "international" },
];
export const deliveryLabel = { pickup: "Pickup", local: "Local delivery", international: "International" } as const;

export default function Orders() {
  const { s, showTest } = useAdmin();
  const [view] = useParam("view", "all");
  const [pay, setPay] = useParam("payment", "any");
  const [ful, setFul] = useParam("fulfilment", "any");
  const [q, setQ] = useState("");
  const base = s.orders.filter((o) => showTest || !o.isTest);
  const rows = useMemo(() => {
    const v = VIEWS.find((x) => x.v === view) ?? VIEWS[0];
    const t = q.trim().toLowerCase();
    return base.filter((o) => v.test(o) && (pay === "any" || o.payment === pay) && (ful === "any" || o.fulfilment === ful)
      && (!t || `${o.number} ${customerById(o.customerId).name} ${o.tracking ?? ""}`.toLowerCase().includes(t)));
  }, [base, view, pay, ful, q]);
  const cols: Col<AOrder>[] = [
    { key: "num", label: "Order", sort: (o) => o.number, cell: (o) => <RowLink to={`/admin/orders/${o.number}`} sub={o.isTest ? "TEST record" : undefined}>{o.number}</RowLink> },
    { key: "date", label: "Placed", sort: (o) => o.createdAt, cell: (o) => <span className="font-mono text-[13px]" title={fmtDate(o.createdAt)}>{fmtDate(o.createdAt).replace(/ \d{4}$/, "")}</span> },
    { key: "cust", label: "Customer", sort: (o) => customerById(o.customerId).name, cell: (o) => { const c = customerById(o.customerId); return <RowLink to={`/admin/customers/${c.id}`} sub={c.city}>{c.name}</RowLink>; } },
    { key: "items", label: "Items", sort: (o) => o.items.reduce((n, i) => n + i.qty, 0), cell: (o) => <span className="block max-w-[170px] truncate text-[13.5px]" title={o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}>{o.items.reduce((n, i) => n + i.qty, 0)} · {o.items[0].name}{o.items.length > 1 ? ` +${o.items.length - 1}` : ""}</span> },
    { key: "total", label: "Total", right: true, sort: (o) => o.totalUsd, cell: (o) => <Money v={o.totalUsd} both /> },
    { key: "pay", label: "Payment", sort: (o) => o.payment, cell: (o) => <span className="flex flex-col items-start gap-1"><Chip status={paymentLabel[o.payment]}>{paymentLabel[o.payment]}</Chip><span className="font-mono text-[11px] text-ink-mute">{o.paymentMethod.replace(" (Authorize.net)", "")}</span></span> },
    { key: "ful", label: "Fulfilment", sort: (o) => o.fulfilment, cell: (o) => <Chip status={fulfilmentLabel[o.fulfilment]}>{fulfilmentLabel[o.fulfilment]}</Chip> },
    { key: "del", label: "Delivery", sort: (o) => o.delivery, cell: (o) => <span className="text-[13.5px]">{deliveryLabel[o.delivery].replace(" delivery", "")}</span> },
  ];
  const count = (t: (o: AOrder) => boolean) => base.filter(t).length;
  return (
    <>
      <PageHead code="No. 01" group="Commerce" title="Orders" intro="Payment and fulfilment are separate: payment status comes from the gateway, fulfilment is what the team does. Test orders are hidden and never counted." />
      <ViewTabs name="view" fallback="all" label="Order views" items={VIEWS.map((v) => ({ v: v.v, label: v.label, count: count(v.test) }))} />
      <Toolbar>
        <FilterInput value={q} onChange={setQ} placeholder="Order number, name, tracking" />
        <Select label="Payment" value={pay} onChange={(e) => setPay(e.target.value)} options={[["any", "Any payment status"], ...Object.entries(paymentLabel)] as [string, string][]} className="w-[215px]" />
        <Select label="Fulfilment" value={ful} onChange={(e) => setFul(e.target.value)} options={[["any", "Any fulfilment status"], ...Object.entries(fulfilmentLabel)] as [string, string][]} className="w-[215px]" />
        <div className="pb-0.5"><TestToggle /></div>
      </Toolbar>
      <p className="mb-2 font-mono text-[12px] text-ink-soft" aria-live="polite">{rows.length} of {base.length} orders</p>
      <DataTable caption="Orders" rows={rows} cols={cols} rowKey={(o) => o.id} initialSort={{ key: "date", dir: -1 }} pageSize={25}
        rowClass={(o) => (o.isTest ? "opacity-70" : "")} empty="No orders in this view. Try All, or clear the payment and fulfilment filters." />
    </>
  );
}
