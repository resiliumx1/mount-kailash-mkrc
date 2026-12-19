import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { TODAY } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { ICheck } from "../../lib/icons";
import { custName, isPaid, useAdmin, type AOrder } from "../store";
import {
  Button, Card, Check, Confirm, Dialog, Dl, Empty, Filter, Input, Note, Page, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Timeline, Toggle,
  fmtDate, fmtDateTime, plural, usd, useQ, useSort, xcd,
} from "../ui";

const deliveryLabel = { pickup: "Pickup, Saint Lucia", local: "Local delivery", international: "International" } as const;
const VIEWS = [
  { id: "all", label: "All" }, { id: "to-pack", label: "To pack" }, { id: "pickup", label: "Ready for pickup" },
  { id: "dispatched", label: "Dispatched" }, { id: "local", label: "Local" }, { id: "international", label: "International" },
];
const inView = (o: AOrder, v: string) =>
  v === "to-pack" ? o.payment === "paid" && (o.fulfilment === "unfulfilled" || o.fulfilment === "packing")
  : v === "pickup" ? o.fulfilment === "ready_for_pickup"
  : v === "dispatched" ? o.fulfilment === "dispatched"
  : v === "local" ? o.delivery === "local" || o.delivery === "pickup"
  : v === "international" ? o.delivery === "international" : true;

export function Orders() {
  const { s } = useAdmin();
  const nav = useNavigate();
  const [view, setView] = useQ("view", "all");
  const [pay, setPay] = useQ("payment", "any");
  const [ful, setFul] = useQ("fulfilment", "any");
  const [q, setQ] = useState("");
  const [tests, setTests] = useState(false);
  const base = s.orders.filter((o) => tests || !o.isTest);
  const rows = base.filter((o) => inView(o, view) && (pay === "any" || o.payment === pay) && (ful === "any" || o.fulfilment === ful)
    && (!q || `${o.number} ${custName(s, o.customerId)} ${o.tracking ?? ""}`.toLowerCase().includes(q.toLowerCase())));
  const { sorted, SortTh } = useSort(rows, { date: (o) => +new Date(o.createdAt), number: (o) => o.number, customer: (o) => custName(s, o.customerId), total: (o) => o.totalUsd }, "date", "desc");
  const counted = rows.filter((o) => !o.isTest && isPaid(o));
  return (
    <Page title="Orders" sub="Payment and fulfilment are tracked separately: a paid order can still be waiting to be packed.">
      <Tabs label="Order views" value={view} onChange={setView} items={VIEWS.map((v) => ({ ...v, count: base.filter((o) => inView(o, v.id)).length }))} />
      <div className="flex flex-wrap items-end gap-3">
        <Filter value={q} onChange={setQ} placeholder="Order, customer or tracking" />
        <Select label="Payment" className="w-[200px]" value={pay} onChange={setPay} options={[["any", "Any payment status"], ...Object.entries(paymentLabel)]} />
        <Select label="Fulfilment" className="w-[210px]" value={ful} onChange={setFul} options={[["any", "Any fulfilment status"], ...Object.entries(fulfilmentLabel)]} />
        <div className="pb-2"><Toggle label="Show test records" checked={tests} onChange={setTests} /></div>
      </div>
      <p className="m-0 text-[13.5px] text-ash">{plural(rows.length, "order")} shown. Paid value of these: {usd(counted.reduce((a, o) => a + o.totalUsd - o.refundedUsd, 0))} (test orders never counted).</p>
      <TableWrap caption="Orders" empty={sorted.length === 0 && <Empty>No orders match. Clear the filters or choose “All”.</Empty>}>
        <thead><tr>
          <SortTh k="number">Order</SortTh><SortTh k="date">Date</SortTh><SortTh k="customer">Customer</SortTh><Th>Items</Th>
          <SortTh k="total" right>Total</SortTh><Th>Payment</Th><Th>Fulfilment</Th><Th>Delivery</Th>
        </tr></thead>
        <tbody>
          {sorted.map((o) => (
            <tr key={o.id} className="cursor-pointer hover:bg-hover" onClick={() => nav(`/admin/orders/${o.number}`)}>
              <Td className="whitespace-nowrap"><Link to={`/admin/orders/${o.number}`} onClick={(e) => e.stopPropagation()} className="font-medium text-cream no-underline hover:text-flame">{o.number}</Link>{o.isTest && <> <Status tone="neutral">Test</Status></>}</Td>
              <Td className="whitespace-nowrap text-ash">{fmtDate(o.createdAt)}</Td>
              <Td className="whitespace-nowrap">{custName(s, o.customerId)}</Td>
              <Td className="max-w-[200px] truncate text-ash"><span title={o.items.map((x) => `${x.name} ×${x.qty}`).join(", ")}>{o.items.map((x) => `${x.name} ×${x.qty}`).join(", ")}</span></Td>
              <Td right className="whitespace-nowrap">{usd(o.totalUsd)}</Td>
              <Td className="whitespace-nowrap"><Status>{paymentLabel[o.payment]}</Status></Td>
              <Td><Status>{fulfilmentLabel[o.fulfilment]}</Status>{o.partial && <> <Status tone="warn">Part shipped</Status></>}</Td>
              <Td className="whitespace-nowrap text-ash">{deliveryLabel[o.delivery]}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </Page>
  );
}

const STEPS = (o: AOrder) => ["Received", "Payment verified", "Stock allocated", "Packed", o.delivery === "pickup" ? "Ready for pickup" : "Dispatched", o.delivery === "pickup" ? "Collected" : "Delivered"];
const now = () => new Date().toISOString();

export function OrderDetail() {
  const { number } = useParams();
  return <OrderView key={number} number={number ?? ""} />;
}

function OrderView({ number }: { number: string }) {
  const { s, set, toast } = useAdmin();
  const o = s.orders.find((x) => x.number === number);
  const [refund, setRefund] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [confirmRefund, setConfirmRefund] = useState(false);
  const [cancel, setCancel] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [verify, setVerify] = useState(false);
  const [ref, setRef] = useState("");
  const [courier, setCourier] = useState(o?.courier ?? "");
  const [tracking, setTracking] = useState(o?.tracking ?? "");
  const [shipped, setShipped] = useState<boolean[]>(o ? o.items.map((_, i) => o.shipped[i] || o.stage < 5) : []);
  const c = o ? s.customers.find((x) => x.id === o.customerId) : undefined;
  if (!o || !c) return <Page title="Order not found" back={{ to: "/admin/orders", label: "Orders" }}><p className="m-0 text-ash">There is no order {number} in this preview.</p></Page>;
  const upd = (fn: (o: AOrder) => AOrder, log: string, t?: string) => set("orders", (xs) => xs.map((x) => (x.id === o.id ? fn(x) : x)), log, t);
  const refundable = Math.round((o.totalUsd - o.refundedUsd) * 100) / 100;
  const steps = STEPS(o);
  const cancelled = o.fulfilment === "cancelled";
  const amt = Number(amount);
  const amountOk = amt > 0 && amt <= refundable;

  const advance = () => {
    const next = o.stage + 1;
    if (next === 5 && o.delivery !== "pickup" && !courier.trim()) { toast("Add the courier first", "Choose who is carrying the parcel before marking it dispatched."); return; }
    if (next === 5 && o.delivery === "international" && !tracking.trim()) { toast("Add a tracking number first", "International parcels need tracking so the customer can follow them."); return; }
    const some = shipped.filter(Boolean).length;
    const partial = next === 5 && some > 0 && some < o.items.length;
    if (next === 5 && some === 0) { toast("Tick at least one item", "Choose which items are in this shipment."); return; }
    const fulfilment = next <= 2 ? o.fulfilment : next <= 4 ? "packing" : next === 5 ? (o.delivery === "pickup" ? "ready_for_pickup" : "dispatched") : (o.delivery === "pickup" ? "collected" : "delivered");
    const text = next === 5 && partial ? `Part dispatched: ${some} of ${o.items.length} items with ${courier}; the rest to follow` : next === 5 && o.delivery !== "pickup" ? `Dispatched with ${courier}${tracking ? `, tracking ${tracking}` : ""}` : steps[next - 1];
    upd((x) => ({ ...x, stage: next, fulfilment, courier: courier || null, tracking: tracking || null, shipped, partial, timeline: [...x.timeline, { at: now(), text, by: "You (preview)" }] }), `Order ${o.number}: ${text.toLowerCase()}`);
  };

  return (
    <Page title={`Order ${o.number}`} back={{ to: "/admin/orders", label: "Orders" }}
      sub={<>Placed {fmtDateTime(o.createdAt)} by <Link to={`/admin/customers/${c.id}`} className="link-u">{c.name}</Link> · {deliveryLabel[o.delivery]}{o.isTest ? " · Test order, not counted in totals" : ""}</>}
      actions={<>
        <Button to={`/admin/orders/${o.number}/print/invoice`}>Print invoice</Button>
        <Button to={`/admin/orders/${o.number}/print/slip`}>Print packing slip</Button>
        {!cancelled && o.stage < 5 && <Button v="danger" onClick={() => setCancel(true)}>Cancel order</Button>}
      </>}>
      <div className="flex flex-wrap gap-2"><Status>{paymentLabel[o.payment]}</Status><Status>{fulfilmentLabel[o.fulfilment]}</Status>{o.partial && <Status tone="warn">Part shipped</Status>}</div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card title="Fulfilment">
            {cancelled ? <Note>This order is cancelled. Nothing will be packed or sent.</Note> : (
              <div className="flex flex-col gap-5">
                <ol className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3">
                  {steps.map((st, i) => {
                    const done = i < o.stage, current = i === o.stage;
                    return (
                      <li key={st} aria-current={current ? "step" : undefined} className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[13px] ${done ? "border-leaf/60 bg-leaf/15 text-[#a9dcc6]" : current ? "border-ember text-flame" : "border-line text-stone"}`}>
                        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] ${done ? "bg-leaf text-cream" : current ? "border border-ember" : "border border-line2"}`}>{done ? <ICheck size={12} /> : i + 1}</span>
                        <span className="leading-tight">{st}<span className="sr-only">{done ? " (done)" : current ? " (next)" : ""}</span></span>
                      </li>
                    );
                  })}
                </ol>
                {o.stage === 1 && <Note tone="warn">Payment has not been confirmed by the gateway yet. Do not pack until it is. {o.payment === "pending" && <button type="button" className="link-u" onClick={() => setVerify(true)}>Record a payment received another way</button>}</Note>}
                {o.stage >= 2 && o.stage < 6 && (
                  <>
                    {o.stage === 4 && (
                      <fieldset className="m-0 flex flex-col gap-2 rounded-xl border border-line p-3">
                        <legend className="px-1 text-[13px] text-ash">Items in this shipment (untick any that will follow later)</legend>
                        {o.items.map((it, i) => <Check key={i} label={`${it.name} ×${it.qty}`} checked={!!shipped[i]} onChange={(v) => setShipped((xs) => xs.map((x, k) => (k === i ? v : x)))} />)}
                      </fieldset>
                    )}
                    {o.stage >= 4 && o.delivery !== "pickup" && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Select label="Courier" value={courier} onChange={setCourier} options={[["", "Choose a courier"], ...(o.delivery === "local" ? ["Island courier", "Own driver"] : ["DHL Express", "FedEx", "USPS via Miami"])]} />
                        <Input label={o.delivery === "international" ? "Tracking number (required)" : "Tracking number (optional)"} value={tracking} onChange={(e) => setTracking(e.target.value)} />
                      </div>
                    )}
                    <div><Button v="primary" onClick={advance}>Mark as {steps[o.stage].toLowerCase()}</Button></div>
                  </>
                )}
                {o.stage === 6 && <p className="m-0 text-[14px] text-ash">Complete. {o.courier && `Sent with ${o.courier}${o.tracking ? `, tracking ${o.tracking}` : ""}.`}</p>}
              </div>
            )}
          </Card>

          <Card title="Items" pad={false}>
            <TableWrap caption="Items in this order">
              <thead><tr><Th>Product</Th><Th right>Qty</Th><Th right>Unit</Th><Th right>Line total</Th>{o.partial && <Th>Shipment</Th>}</tr></thead>
              <tbody>
                {o.items.map((it, i) => (
                  <tr key={i}><Td>{it.name}</Td><Td right>{it.qty}</Td><Td right>{usd(it.unitUsd)}</Td><Td right>{usd(it.qty * it.unitUsd)}</Td>{o.partial && <Td>{o.shipped[i] ? <Status tone="info">Sent</Status> : <Status tone="warn">To follow</Status>}</Td>}</tr>
                ))}
              </tbody>
            </TableWrap>
            <div className="px-4 py-4 sm:px-5">
              <Dl rows={[
                ["Subtotal", usd(o.subtotalUsd)], ["Delivery", o.shippingUsd ? usd(o.shippingUsd) : "Free (pickup)"],
                ...(o.discountUsd ? [["Discount", `− ${usd(o.discountUsd)}`] as [string, string]] : []),
                ["Total", <span key="t" className="text-[16px]">{usd(o.totalUsd)} <span className="text-ash">({xcd(o.totalUsd)})</span></span>],
                ...(o.refundedUsd ? [["Refunded", `− ${usd(o.refundedUsd)}`] as [string, string]] : []),
              ]} />
            </div>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <Card title="Payment">
            <div className="flex flex-col gap-4">
              <Dl rows={[["Method", o.paymentMethod], ["Status", <Status key="s">{paymentLabel[o.payment]}</Status>], ["Paid", usd(o.payment === "pending" || o.payment === "failed" ? 0 : o.totalUsd)], ["Refunded", usd(o.refundedUsd)], ["Can still refund", usd(isPaid(o) ? refundable : 0)]]} />
              <p className="m-0 text-[13px] text-stone">Payment status comes from the payment gateway. It cannot be switched to “Paid” by hand without a payment record.</p>
              {isPaid(o) && refundable > 0 && <div><Button v="danger" onClick={() => { setAmount(refundable.toFixed(2)); setReason(""); setRefund(true); }}>Refund…</Button></div>}
            </div>
          </Card>
          <Card title="Customer">
            <Dl rows={[["Name", <Link key="n" to={`/admin/customers/${c.id}`} className="link-u">{c.name}</Link>], ["Email", c.email], ["Phone", c.phone], ["Location", `${c.city}, ${c.country}`], ["Reminders", `${c.consent.email ? "Email yes" : "Email no"} · ${c.consent.whatsapp ? "WhatsApp yes" : "WhatsApp no"}`]]} />
          </Card>
          <Card title="Timeline"><Timeline items={[...o.timeline].reverse()} /></Card>
        </div>
      </div>

      <Dialog open={refund} onClose={() => setRefund(false)} title={`Refund order ${o.number}`}
        footer={<><Button onClick={() => setRefund(false)}>Back</Button><Button v="danger" disabled={!amountOk || reason.trim().length < 3} onClick={() => setConfirmRefund(true)}>Review refund</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label={`Amount in US$ (up to ${usd(refundable)})`} type="number" step="0.01" min="0.01" max={refundable} value={amount} onChange={(e) => setAmount(e.target.value)} hint={amountOk ? `${usd(amt)} · ${xcd(amt)}` : "Enter an amount above zero and no more than what is left."} />
          <Select label="Reason" value={reason} onChange={setReason} options={[["", "Choose a reason"], "Item out of stock", "Damaged in transit", "Customer changed mind", "Wrong item sent", "Order cancelled"]} />
        </div>
      </Dialog>
      <Confirm open={confirmRefund} onClose={() => setConfirmRefund(false)} title="Confirm refund" confirmLabel={`Refund ${usd(amt || 0)}`}
        onConfirm={() => {
          const total = Math.round((o.refundedUsd + amt) * 100) / 100;
          upd((x) => ({ ...x, refundedUsd: total, payment: total >= x.totalUsd ? "refunded" : "partially_refunded", timeline: [...x.timeline, { at: now(), text: `Refunded ${usd(amt)}: ${reason}`, by: "You (preview)" }] }), `Refunded ${usd(amt)} on order ${o.number} (${reason})`);
          setRefund(false);
        }}>
        <p className="m-0">Refund <strong className="text-cream">{usd(amt || 0)}</strong> on order <strong className="text-cream">{o.number}</strong> to {c.name} via {o.paymentMethod}?</p>
        <p className="m-0">Reason: {reason}. One refund confirmation email would go to the customer. In this preview nothing is sent.</p>
      </Confirm>
      <Confirm open={cancel} onClose={() => setCancel(false)} title={`Cancel order ${o.number}?`} confirmLabel="Cancel order" disabled={cancelReason.trim().length < 3}
        onConfirm={() => upd((x) => ({ ...x, fulfilment: "cancelled", stage: 0, timeline: [...x.timeline, { at: now(), text: `Cancelled: ${cancelReason}. One cancellation email queued.`, by: "You (preview)" }] }), `Cancelled order ${o.number}`)}>
        <p className="m-0">Order {o.number} for {c.name} ({usd(o.totalUsd)}) will not be packed. {isPaid(o) && "The payment is not refunded automatically: use Refund afterwards."}</p>
        <Textarea label="Reason (shared with the customer in one cancellation email)" value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} />
      </Confirm>
      <Dialog open={verify} onClose={() => setVerify(false)} title="Record a payment received another way"
        footer={<><Button onClick={() => setVerify(false)}>Back</Button><Button v="primary" disabled={ref.trim().length < 4} onClick={() => {
          upd((x) => ({ ...x, payment: "paid", stage: 2, timeline: [...x.timeline, { at: now(), text: `Payment recorded by staff, reference ${ref}`, by: "You (preview)" }] }), `Recorded payment on order ${o.number} (ref ${ref})`); setVerify(false);
        }}>Record payment</Button></>}>
        <div className="flex flex-col gap-3"><p className="m-0 text-[14px] text-body">Use this only for bank transfers or cash. A reference is required so finance can match it.</p><Input label="Payment reference" value={ref} onChange={(e) => setRef(e.target.value)} /></div>
      </Dialog>
    </Page>
  );
}

/** Printable invoice and packing slip, white paper, outside the staff shell. */
export function OrderPrint() {
  const { number, kind } = useParams();
  const { s } = useAdmin();
  const o = s.orders.find((x) => x.number === number);
  const c = o && s.customers.find((x) => x.id === o.customerId);
  const slip = kind === "slip";
  const title = `${slip ? "Packing slip" : "Invoice"} ${number}`;
  useEffect(() => { document.title = title; }, [title]);
  if (!o || !c) return <main className="p-8"><h1>Order not found</h1><Link to="/admin/orders">Back to orders</Link></main>;
  return (
    <div className="min-h-screen bg-[#e9e4dc] py-6 print:bg-white print:py-0">
      <div className="mx-auto mb-4 flex max-w-[800px] flex-wrap items-center justify-between gap-3 px-4 no-print">
        <Link to={`/admin/orders/${o.number}`} className="text-[14px] text-[#1a120b] underline">← Back to order {o.number}</Link>
        <button type="button" onClick={() => window.print()} className="min-h-[40px] rounded-full bg-[#1a120b] px-5 text-[14px] text-white">Print</button>
      </div>
      <main className="mx-auto max-w-[800px] bg-white px-6 py-8 text-[14px] text-[#1a1a1a] shadow-sm sm:px-10 print:shadow-none">
        <div className="grid gap-4 border-b border-[#ddd] pb-5 sm:grid-cols-[1fr_auto] sm:items-start">
          <div className="flex items-center gap-3"><img src={media.logoGreen} alt="" width={44} height={44} /><div><p className="m-0 text-[16px] font-medium">Mount Kailash Rejuvenation Centre</p><p className="m-0 text-[#555]">Saint Lucia<br />{s.settings.inbox} · {s.settings.phone}</p></div></div>
          <div className="sm:text-right"><h1 className="m-0 text-[22px] font-medium">{title}</h1><p className="m-0 text-[#555]">Date {fmtDate(o.createdAt)}{!slip && ` · Printed ${fmtDate(TODAY.toISOString())}`}</p></div>
        </div>
        <div className="grid gap-4 py-5 sm:grid-cols-2">
          <div><p className="m-0 text-[12px] uppercase tracking-[0.1em] text-[#777]">{slip ? "Ship to" : "Bill to"}</p><p className="m-0">{c.name}<br />{c.city}, {c.country}<br />{c.email}<br />{c.phone}</p></div>
          <div><p className="m-0 text-[12px] uppercase tracking-[0.1em] text-[#777]">Delivery</p><p className="m-0">{deliveryLabel[o.delivery]}{o.courier ? `, ${o.courier}` : ""}{o.tracking ? <><br />Tracking {o.tracking}</> : null}</p>{!slip && <p className="m-0 mt-1">Payment: {paymentLabel[o.payment]} · {o.paymentMethod}</p>}</div>
        </div>
        <table className="w-full border-collapse text-left">
          <thead><tr className="border-b border-[#bbb]">{slip && <th scope="col" className="py-2 pr-2">Packed</th>}<th scope="col" className="py-2">Item</th><th scope="col" className="py-2 text-right">Qty</th>{!slip && <><th scope="col" className="py-2 text-right">Unit</th><th scope="col" className="py-2 text-right">Total</th></>}</tr></thead>
          <tbody>
            {o.items.map((it, i) => (
              <tr key={i} className="border-b border-[#eee]">{slip && <td className="py-2 pr-2"><span className="inline-block h-4 w-4 border border-[#555]" aria-label="Tick when packed" /></td>}<td className="py-2">{it.name}</td><td className="py-2 text-right">{it.qty}</td>{!slip && <><td className="py-2 text-right">{usd(it.unitUsd)}</td><td className="py-2 text-right">{usd(it.qty * it.unitUsd)}</td></>}</tr>
            ))}
          </tbody>
        </table>
        {!slip && (
          <dl className="ml-auto mt-4 grid max-w-[300px] grid-cols-2 gap-y-1">
            <dt>Subtotal</dt><dd className="m-0 text-right">{usd(o.subtotalUsd)}</dd>
            <dt>Delivery</dt><dd className="m-0 text-right">{usd(o.shippingUsd)}</dd>
            {o.discountUsd > 0 && <><dt>Discount</dt><dd className="m-0 text-right">− {usd(o.discountUsd)}</dd></>}
            <dt className="font-medium">Total</dt><dd className="m-0 text-right font-medium">{usd(o.totalUsd)}</dd>
            <dt className="text-[#555]">In EC$</dt><dd className="m-0 text-right text-[#555]">{xcd(o.totalUsd)}</dd>
            {o.refundedUsd > 0 && <><dt>Refunded</dt><dd className="m-0 text-right">− {usd(o.refundedUsd)}</dd></>}
          </dl>
        )}
        <p className="m-0 mt-8 border-t border-[#ddd] pt-4 text-[12px] text-[#666]">{slip ? `${plural(o.items.reduce((a, x) => a + x.qty, 0), "item")} in this parcel. Packed by: ____________` : "Thank you for your order. Questions: reply to your confirmation email or write to the team inbox above."} Sample document from the staff preview.</p>
      </main>
    </div>
  );
}
