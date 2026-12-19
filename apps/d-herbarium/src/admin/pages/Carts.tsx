import { customerById, usd } from "@shared/admin/sample";
import type { AbandonedCart } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Chip, DataTable, Dialog, Notice, PageHead, RowLink, Select, Stat, ViewTabs, fmtDate, useDialog, useParam, type Col } from "../ui";
import { useState } from "react";

const STATUS = ["open", "reminded", "recovered", "lost"] as const;

export default function Carts() {
  const { s, patch, done } = useAdmin();
  const [status] = useParam("status", "all");
  const remind = useDialog<AbandonedCart>();
  const rows = s.carts.filter((c) => status === "all" || c.status === status);
  const recovered = s.carts.filter((c) => c.status === "recovered");
  const rate = Math.round((recovered.length / s.carts.length) * 100);
  const atRisk = s.carts.filter((c) => c.status === "open" || c.status === "reminded").reduce((n, c) => n + c.valueUsd, 0);
  const cols: Col<AbandonedCart>[] = [
    { key: "cust", label: "Customer", sort: (c) => customerById(c.customerId).name, cell: (c) => { const p = customerById(c.customerId); return <RowLink to={`/admin/customers/${p.id}`} sub={p.email}>{p.name}</RowLink>; } },
    { key: "at", label: "Left", sort: (c) => c.at, cell: (c) => <span className="font-mono text-[12.5px]">{fmtDate(c.at)}</span> },
    { key: "items", label: "Items", cell: (c) => <span className="block max-w-[180px] truncate text-[13.5px]" title={c.items.map((i) => i.name).join(", ")}>{c.items.map((i) => i.name).join(", ")}</span> },
    { key: "val", label: "Value", right: true, sort: (c) => c.valueUsd, cell: (c) => <span className="font-mono">{usd(c.valueUsd)}</span> },
    { key: "st", label: "Status", sort: (c) => c.status, cell: (c) => <Chip status={c.status}>{c.status}</Chip> },
    { key: "rem", label: "Reminders", right: true, sort: (c) => c.remindersSent, cell: (c) => <span className="font-mono">{c.remindersSent}</span> },
    { key: "consent", label: "Consent", cell: (c) => { const k = customerById(c.customerId).consent; return <span className="flex flex-col items-start gap-1"><Chip tone={k.email ? "good" : "neutral"}>Email {k.email ? "yes" : "no"}</Chip><Chip tone={k.whatsapp ? "good" : "neutral"}>WhatsApp {k.whatsapp ? "yes" : "no"}</Chip></span>; } },
    { key: "match", label: "Matched to payment", cell: (c) => c.status === "recovered" ? (c.matchedToPayment ? <span className="text-[13px]">Yes · <RowLink to={`/admin/orders/${c.recoveredOrder}`}>{c.recoveredOrder}</RowLink></span> : <Chip tone="warn">Order, no payment match</Chip>) : <span className="text-[13px] text-ink-mute">–</span> },
    { key: "act", label: "Actions", srLabel: "Actions", cell: (c) => {
      const k = customerById(c.customerId).consent;
      const can = (k.email || k.whatsapp) && (c.status === "open" || c.status === "reminded");
      return <span className="flex gap-1">
        <Btn small disabled={!can} title={!k.email && !k.whatsapp ? "No consent to contact" : undefined} onClick={() => remind.open(c)}>Send reminder</Btn>
        {c.status !== "recovered" && c.status !== "lost" && <Btn small kind="ghost" onClick={() => { patch("carts", (x) => x.id === c.id, () => ({ status: "lost" as const })); done(`Marked cart from ${customerById(c.customerId).name} as lost`); }}>Mark lost</Btn>}
      </span>;
    } },
  ];
  return (
    <>
      <PageHead code="No. 05" group="Commerce" title="Abandoned carts" intro="Shoppers who gave their details at checkout but did not pay. A reminder goes only by a channel the customer agreed to, and a cart counts as contacted only when a reminder was actually sent." />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Recovery rate" value={`${rate}%`} note={`${recovered.length} of ${s.carts.length} carts became orders.`} tone="good" />
        <Stat label="Value still open" value={usd(atRisk)} note="Open and reminded carts." />
        <Stat label="Can be reminded" value={s.carts.filter((c) => c.status === "open" && customerById(c.customerId).consent.email).length} note="Open carts with email consent." />
        <Stat label="Recovered, no payment match" value={recovered.filter((c) => !c.matchedToPayment).length} note="Check these against the gateway." tone={recovered.some((c) => !c.matchedToPayment) ? "bad" : undefined} />
      </div>
      <ViewTabs name="status" fallback="all" label="Cart status" items={[{ v: "all", label: "All", count: s.carts.length }, ...STATUS.map((x) => ({ v: x, label: x[0].toUpperCase() + x.slice(1), count: s.carts.filter((c) => c.status === x).length }))]} />
      <DataTable caption="Abandoned carts" rows={rows} cols={cols} rowKey={(c) => c.id} initialSort={{ key: "at", dir: -1 }} />
      {remind.value && <Remind cart={remind.value} onClose={remind.close} onSend={(ch) => {
        patch("carts", (x) => x.id === remind.value!.id, (x) => ({ status: "reminded" as const, remindersSent: x.remindersSent + 1 }));
        done(`Sent cart reminder by ${ch} to ${customerById(remind.value!.customerId).name}`);
      }} />}
    </>
  );
}

function Remind({ cart, onClose, onSend }: { cart: AbandonedCart; onClose: () => void; onSend: (ch: string) => void }) {
  const c = customerById(cart.customerId);
  const chans = [c.consent.email && "Email", c.consent.whatsapp && "WhatsApp"].filter(Boolean) as string[];
  const [ch, setCh] = useState(chans[0]);
  return (
    <Dialog title="Send a cart reminder" onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" onClick={() => { onSend(ch); onClose(); }}>Send by {ch}</Btn></>}>
      <p className="mb-3 text-[14.5px]">To <strong>{c.name}</strong> about {cart.items.length} item(s), {usd(cart.valueUsd)}.</p>
      <Select label="Channel (only those the customer agreed to)" value={ch} onChange={(e) => setCh(e.target.value)} options={chans} />
      <div className="mt-4 rounded-tag border border-ink/20 bg-card p-3 text-[14px] leading-[1.55]">Hello {c.name.split(" ")[0]}, you left {cart.items[0].name}{cart.items.length > 1 ? ` and ${cart.items.length - 1} more` : ""} in your cart. Your cart is saved: mountkailashslu.com/cart. Reply if you have any questions.</div>
      <div className="mt-3"><Notice>Preview: nothing is sent.</Notice></div>
    </Dialog>
  );
}
