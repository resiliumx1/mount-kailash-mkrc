import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { customerById, type Order } from "@shared/admin/sample";
import { media, site } from "@shared/lib/site";
import { useAdmin, patch } from "../store";
import { net } from "../derive";
import {
  Btn, Check, Chip, Confirm, DL, Dialog, Empty, FilterBox, Ico, Input, Note, PageHead, Panel, QueryTabs, Select, Table, TestToggle, TextArea, Th,
  btn, cx, fdate, money, sortBy, td, tr, useSort, xcd, usd,
} from "../ui";

export type OrderX = Order & { shipped?: number[]; packed?: boolean };
const deliveryLabel = { pickup: "Pickup (Saint Lucia)", local: "Local delivery", international: "International" } as const;
const deliveryShort = { pickup: "Pickup", local: "Local", international: "International" } as const;

const VIEWS: { value: string; label: string; test: (o: Order) => boolean }[] = [
  { value: "all", label: "All orders", test: () => true },
  { value: "to-pack", label: "To pack", test: (o) => o.payment === "paid" && o.fulfilment === "unfulfilled" },
  { value: "pickup", label: "Ready for pickup", test: (o) => o.fulfilment === "ready_for_pickup" },
  { value: "dispatched", label: "Dispatched", test: (o) => o.fulfilment === "dispatched" },
  { value: "local", label: "Local", test: (o) => o.delivery !== "international" },
  { value: "international", label: "International", test: (o) => o.delivery === "international" },
];

export default function Orders() {
  const { s, showTest } = useAdmin();
  const [sp] = useSearchParams();
  const view = VIEWS.find((v) => v.value === sp.get("view")) ?? VIEWS[0];
  const [q, setQ] = useState("");
  const [pay, setPay] = useState("any");
  const [ful, setFul] = useState("any");
  const { sort, toggle } = useSort({ key: "date", dir: -1 });
  const nav = useNavigate();
  const base = s.orders.filter((o) => showTest || !o.isTest);
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    const xs = base.filter((o) => view.test(o) && (pay === "any" || o.payment === pay) && (ful === "any" || o.fulfilment === ful)
      && (!t || o.number.toLowerCase().includes(t) || customerById(o.customerId).name.toLowerCase().includes(t) || o.items.some((i) => i.name.toLowerCase().includes(t))));
    return sortBy(xs, sort, (o, k) => k === "date" ? o.createdAt : k === "total" ? o.totalUsd : k === "number" ? o.number : k === "customer" ? customerById(o.customerId).name : null);
  }, [base, view, pay, ful, q, sort]);
  const tests = s.orders.filter((o) => o.isTest).length;
  return (
    <>
      <PageHead title="Orders" lede="Payment and fulfilment are tracked separately: an order can be paid and still waiting to be packed." />
      <QueryTabs param="view" label="Order views" tabs={VIEWS.map((v) => ({ value: v.value, label: v.label, count: base.filter(v.test).length }))} />
      <Panel pad={false}>
        <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
          <FilterBox value={q} onChange={setQ} placeholder="Order, customer or product" />
          <Select label="Payment" value={pay} onChange={(e) => setPay(e.target.value)} options={[["any", "Any payment status"], ...Object.entries(paymentLabel)]} className="w-[200px]" />
          <Select label="Fulfilment" value={ful} onChange={(e) => setFul(e.target.value)} options={[["any", "Any fulfilment status"], ...Object.entries(fulfilmentLabel)]} className="w-[200px]" />
          <div className="ml-auto flex items-center gap-3"><TestToggle /></div>
        </div>
        <Table label="Orders" minWidth={940}>
          <thead><tr>
            <Th k="number" sort={sort} onSort={toggle}>Order</Th><Th k="date" sort={sort} onSort={toggle}>Date</Th><Th k="customer" sort={sort} onSort={toggle}>Customer</Th>
            <Th>Items</Th><Th k="total" sort={sort} onSort={toggle} right>Total</Th><Th>Payment</Th><Th>Fulfilment</Th><Th>Delivery</Th>
          </tr></thead>
          <tbody>
            {rows.map((o) => {
              const c = customerById(o.customerId);
              return (
                <tr key={o.id} className={cx(tr, "cursor-pointer")} onClick={(e) => { if (!(e.target as HTMLElement).closest("a")) nav(`/admin/orders/${o.number}`); }}>
                  <td className={cx(td, "whitespace-nowrap")}><Link to={`/admin/orders/${o.number}`} className="font-medium text-green underline-offset-4 hover:underline">{o.number}</Link>{o.isTest && <span className="ml-2"><Chip tone="neutral">Test</Chip></span>}</td>
                  <td className={cx(td, "whitespace-nowrap text-ink-soft")}>{fdate(o.createdAt)}</td>
                  <td className={td}><span className="whitespace-nowrap">{c.name}</span><span className="block text-[12.5px] text-ink-mute">{c.city}</span></td>
                  <td className={cx(td, "max-w-[230px] text-[13.5px] text-ink-soft")}><span className="line-clamp-2">{o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</span></td>
                  <td className={cx(td, "whitespace-nowrap text-right")}>{usd(o.totalUsd)}{o.refundedUsd > 0 && <span className="block text-[12.5px] text-[#8f2f22]">−{usd(o.refundedUsd)} refunded</span>}</td>
                  <td className={td}><Chip status={paymentLabel[o.payment]} /></td>
                  <td className={td}><Chip status={fulfilmentLabel[o.fulfilment]} /></td>
                  <td className={cx(td, "whitespace-nowrap text-ink-soft")}>{deliveryShort[o.delivery]}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && <Empty>No orders match. Try another view or clear the filters.</Empty>}
        <p className="border-t border-[#ebe3d6] px-4 py-3 text-[13px] text-ink-mute">{rows.length} of {base.length} orders shown. {showTest ? `Including ${tests} test orders (never counted in totals).` : `${tests} test orders hidden.`}</p>
      </Panel>
    </>
  );
}

const STEPS = ["Received", "Payment verified", "Stock allocated", "Packed", "Dispatched", "Delivered"];
function stepOf(o: OrderX) {
  if (o.fulfilment === "cancelled") return -1;
  if (o.fulfilment === "unfulfilled") return o.payment === "paid" ? 1 : 0;
  if (o.fulfilment === "packing") return o.packed ? 3 : 2;
  if (o.fulfilment === "ready_for_pickup" || o.fulfilment === "dispatched") return 4;
  return 5;
}

export function OrderDetail() {
  const { number } = useParams();
  const { s, act } = useAdmin();
  const o = s.orders.find((x) => x.number === number) as OrderX | undefined;
  const [refund, setRefund] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [cancel, setCancel] = useState(false);
  const [refundConfirm, setRefundConfirm] = useState(false);
  const [courier, setCourier] = useState(o?.courier ?? "");
  const [tracking, setTracking] = useState(o?.tracking ?? "");
  const [sel, setSel] = useState<number[]>([]);
  const [note, setNote] = useState("");
  if (!o) return <><PageHead title="Order not found" back={{ to: "/admin/orders", label: "All orders" }} /><Empty>There is no order {number} in the preview.</Empty></>;
  const c = customerById(o.customerId);
  const step = stepOf(o);
  const pickup = o.delivery === "pickup";
  const steps = STEPS.map((x, i) => (i === 4 && pickup ? "Ready for pickup" : i === 5 && pickup ? "Collected" : x));
  const upd = (what: string, fn: (x: OrderX) => OrderX) => act(what, (st) => ({ ...st, orders: patch(st.orders, (x) => x.id === o.id, (x) => fn(x as OrderX)) }));
  const stamp = (x: OrderX, text: string): OrderX => ({ ...x, timeline: [...x.timeline, { at: new Date().toISOString(), text, by: "Priest Kailash (sample login)" }] });
  const maxRefund = Math.round((o.totalUsd - o.refundedUsd) * 100) / 100;
  const amt = Number(amount);
  const amtOk = amt > 0 && amt <= maxRefund && reason.trim().length > 2;
  const shipped = o.shipped ?? [];

  const advance = () => {
    if (step === 1) upd(`Allocated stock for ${o.number}`, (x) => stamp({ ...x, fulfilment: "packing" }, "Stock allocated"));
    else if (step === 2) upd(`Marked ${o.number} as packed`, (x) => stamp({ ...x, packed: true }, "Packed"));
    else if (step === 3) upd(pickup ? `Marked ${o.number} ready for pickup` : `Marked ${o.number} as dispatched${courier ? ` (${courier})` : ""}`,
      (x) => stamp({ ...x, fulfilment: pickup ? "ready_for_pickup" : "dispatched", courier: courier || null, tracking: tracking || null }, pickup ? "Ready for pickup, customer told by WhatsApp" : `Dispatched with ${courier || "courier"}${tracking ? `, tracking ${tracking}` : ""}`));
    else if (step === 4) upd(`Marked ${o.number} as ${pickup ? "collected" : "delivered"}`, (x) => stamp({ ...x, fulfilment: pickup ? "collected" : "delivered" }, pickup ? "Collected in person" : "Delivered"));
  };
  const nextLabel = step === 1 ? "Allocate stock" : step === 2 ? "Mark as packed" : step === 3 ? (pickup ? "Mark ready for pickup" : "Mark as dispatched") : step === 4 ? (pickup ? "Mark as collected" : "Mark as delivered") : null;

  return (
    <>
      <PageHead title={`Order ${o.number}`} back={{ to: "/admin/orders", label: "All orders" }}
        lede={<>Placed {fdate(o.createdAt, true)} by <Link to={`/admin/customers/${c.id}`} className="text-green underline underline-offset-4">{c.name}</Link> · {deliveryLabel[o.delivery]}{o.isTest && " · Test order, not counted"}</>}
        actions={<>
          <Link to={`/admin/orders/${o.number}/print/invoice`} className={btn("quiet")}>{Ico.print()} Print invoice</Link>
          <Link to={`/admin/orders/${o.number}/print/packing-slip`} className={btn("quiet")}>{Ico.print()} Print packing slip</Link>
        </>} />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel title="Fulfilment">
            {step < 0 ? <Note tone="bad">This order is cancelled. Nothing will be packed or sent.</Note> : (
              <ol className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Fulfilment steps">
                {steps.map((x, i) => (
                  <li key={x} aria-current={i === step ? "step" : undefined} className={cx("rounded-lg border px-3 py-2 text-[13px]", i < step ? "border-green-leaf/30 bg-[#e3efe6] text-[#24563b]" : i === step ? "border-green bg-green text-cream" : "border-[#e2d9cb] text-ink-mute")}>
                    <span className="block text-[11px] uppercase tracking-[0.12em] opacity-75">Step {i + 1}</span>{x}
                  </li>
                ))}
              </ol>
            )}
            {step === 0 && <Note tone="warn">Waiting for payment. Do not pack until the payment is verified by the gateway; payment cannot be marked as paid by hand here.</Note>}
            {step >= 1 && step <= 4 && (
              <div className="space-y-4">
                {step === 3 && !pickup && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Select label="Courier" value={courier} onChange={(e) => setCourier(e.target.value)} options={[["", "Choose a courier"], ...(o.delivery === "local" ? ["Island courier", "Own driver"] : ["DHL Express", "FedEx", "USPS via Miami"])]} />
                    <Input label="Tracking number" value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder={o.delivery === "local" ? "Optional for local delivery" : "e.g. DHL12345678"} />
                  </div>
                )}
                {nextLabel && <Btn kind="primary" onClick={advance} disabled={step === 3 && !pickup && !courier}>{nextLabel}</Btn>}
                {o.courier && <p className="text-[14px] text-ink-soft">Courier: {o.courier}{o.tracking && <> · Tracking <span className="font-medium">{o.tracking}</span></>}</p>}
              </div>
            )}
          </Panel>

          <Panel title="Items" pad={false}>
            <Table label="Order items" minWidth={560}>
              <thead><tr><Th>{step >= 1 && step <= 3 ? "Ship" : ""}</Th><Th>Product</Th><Th right>Qty</Th><Th right>Unit</Th><Th right>Line total</Th></tr></thead>
              <tbody>
                {o.items.map((it, i) => (
                  <tr key={i}>
                    <td className={cx(td, "w-[60px]")}>
                      {shipped.includes(i) ? <Chip tone="info">Sent</Chip> : step >= 1 && step <= 3 ? (
                        <input type="checkbox" className="adm-check" aria-label={`Include ${it.name} in a partial shipment`} checked={sel.includes(i)} onChange={(e) => setSel((xs) => e.target.checked ? [...xs, i] : xs.filter((k) => k !== i))} />
                      ) : null}
                    </td>
                    <td className={td}>{it.name}</td>
                    <td className={cx(td, "text-right")}>{it.qty}</td>
                    <td className={cx(td, "text-right")}>{usd(it.unitUsd)}</td>
                    <td className={cx(td, "text-right")}>{usd(it.unitUsd * it.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
            {step >= 1 && step <= 3 && o.items.length > 1 && (
              <div className="flex flex-wrap items-center gap-3 border-t border-[#ebe3d6] px-4 py-3">
                <p className="text-[13.5px] text-ink-mute">Partial fulfilment: tick the items that are going out now.</p>
                <Btn small disabled={!sel.length} onClick={() => { upd(`Sent ${sel.length} of ${o.items.length} items for ${o.number}`, (x) => stamp({ ...x, shipped: [...(x.shipped ?? []), ...sel] }, `Partial shipment: ${sel.map((k) => o.items[k].name).join(", ")}`)); setSel([]); }}>Send selected items</Btn>
              </div>
            )}
            <div className="border-t border-[#ebe3d6] px-4 py-4 sm:px-5">
              <DL rows={[
                ["Subtotal", usd(o.subtotalUsd)],
                ["Shipping", o.shippingUsd ? usd(o.shippingUsd) : "Free (pickup)"],
                ...(o.discountUsd ? [["Discount", `−${usd(o.discountUsd)}`] as [string, string]] : []),
                ["Total", <span key="t" className="font-medium">{usd(o.totalUsd)} <span className="font-normal text-ink-mute">({xcd(o.totalUsd)})</span></span>],
                ...(o.refundedUsd ? [["Refunded", <span key="r" className="text-[#8f2f22]">−{usd(o.refundedUsd)}</span>] as [string, React.ReactNode]] : []),
                ["Net", usd(net(o))],
              ]} />
            </div>
          </Panel>

          <Panel title="Timeline">
            <ol className="relative space-y-4 border-l border-[#e2d9cb] pl-5">
              {o.timeline.slice().reverse().map((t, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-green-leaf ring-4 ring-[#fdfbf8]" aria-hidden="true" />
                  <p className="text-[14.5px] text-ink">{t.text}</p>
                  <p className="text-[12.5px] text-ink-mute">{fdate(t.at, true)} · {t.by}</p>
                </li>
              ))}
            </ol>
            <form className="mt-5 flex flex-wrap items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (!note.trim()) return; upd(`Added a note to ${o.number}`, (x) => stamp(x, `Note: ${note.trim()}`)); setNote(""); }}>
              <Input label="Add an internal note" value={note} onChange={(e) => setNote(e.target.value)} className="min-w-[220px] flex-1" />
              <button type="submit" className={btn("quiet")}>Add note</button>
            </form>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Payment">
            <div className="mb-4 flex items-center gap-2"><Chip status={paymentLabel[o.payment]} /></div>
            <DL rows={[["Method", o.paymentMethod], ["Charged", usd(o.totalUsd)], ["Refunded", usd(o.refundedUsd)], ["Can refund", usd(maxRefund)]]} />
            {(o.payment === "paid" || o.payment === "partially_refunded") && maxRefund > 0 && (
              <div className="mt-4"><Btn onClick={() => { setAmount(String(maxRefund)); setReason(""); setRefund(true); }}>Refund…</Btn></div>
            )}
            {o.payment === "failed" && <div className="mt-4"><Note tone="bad">The card payment failed. Contact the customer before re-taking payment.</Note></div>}
          </Panel>

          <Panel title="Customer">
            <p className="text-[15px] font-medium text-ink">{c.name}</p>
            <p className="text-[14px] text-ink-soft">{c.city} · {c.email}<br />{c.phone}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to={`/admin/customers/${c.id}`} className={btn("quiet", true)}>Customer record</Link>
              {c.consent.whatsapp ? <a href={site.whatsappLink(`Hello ${c.name.split(" ")[0]}, about your order ${o.number}`)} target="_blank" rel="noreferrer" className={btn("quiet", true)}>WhatsApp</a> : <span className="text-[13px] text-ink-mute">No WhatsApp consent</span>}
            </div>
          </Panel>

          {step >= 0 && step < 5 && (
            <Panel title="Cancel">
              <p className="mb-3 text-[14px] text-ink-soft">Cancelling sends one cancellation email to the customer. Refund any payment separately above.</p>
              <Btn kind="danger" onClick={() => setCancel(true)}>Cancel order…</Btn>
            </Panel>
          )}
        </div>
      </div>

      <Dialog open={refund} onClose={() => setRefund(false)} title={`Refund ${o.number}`}
        footer={<><Btn onClick={() => setRefund(false)}>Back</Btn><Btn kind="danger" disabled={!amtOk} onClick={() => { setRefund(false); setRefundConfirm(true); }}>Review refund</Btn></>}>
        <Input label={`Amount in US$ (up to ${usd(maxRefund)})`} type="number" step="0.01" min="0.01" max={maxRefund} value={amount} onChange={(e) => setAmount(e.target.value)}
          hint={amt > 0 ? `${usd(amt)} = ${xcd(amt)}` : undefined} aria-invalid={amount !== "" && !(amt > 0 && amt <= maxRefund)} />
        <TextArea label="Reason (kept in the timeline)" value={reason} onChange={(e) => setReason(e.target.value)} />
      </Dialog>
      <Confirm open={refundConfirm} onClose={() => setRefundConfirm(false)} title="Confirm refund" confirmLabel={`Refund ${usd(amt || 0)}`}
        body={<>Refund <strong>{usd(amt || 0)}</strong> to {c.name} for order <strong>{o.number}</strong> via {o.paymentMethod}? Reason: “{reason}”.</>}
        onConfirm={() => upd(`Refunded ${usd(amt)} on ${o.number}`, (x) => {
          const refunded = Math.round((x.refundedUsd + amt) * 100) / 100;
          return stamp({ ...x, refundedUsd: refunded, payment: refunded >= x.totalUsd ? "refunded" : "partially_refunded" }, `Refund ${usd(amt)}: ${reason}`);
        })} />
      <Confirm open={cancel} onClose={() => setCancel(false)} title={`Cancel order ${o.number}?`} confirmLabel="Cancel order"
        body={<>Order <strong>{o.number}</strong> for {c.name} ({usd(o.totalUsd)}) will be cancelled and one cancellation email sent. {o.payment === "paid" && "The payment is not refunded automatically."}</>}
        onConfirm={() => upd(`Cancelled order ${o.number}`, (x) => stamp({ ...x, fulfilment: "cancelled" }, "Order cancelled, one cancellation email sent"))} />
    </>
  );
}

export function PrintDoc() {
  const { number, doc } = useParams();
  const { s } = useAdmin();
  const o = s.orders.find((x) => x.number === number);
  const slip = doc === "packing-slip";
  if (!o) return <div className="p-10">Order not found.</div>;
  const c = customerById(o.customerId);
  return (
    <div className="adm adm-print-root min-h-screen bg-[#e9e3d8] px-4 py-8 text-ink">
      <div className="no-print mx-auto mb-4 flex max-w-[800px] flex-wrap items-center justify-between gap-3">
        <Link to={`/admin/orders/${o.number}`} className={btn("quiet")}>{Ico.back()} Back to order</Link>
        <button type="button" onClick={() => window.print()} className={btn("primary")}>{Ico.print()} Print</button>
      </div>
      <article className="print-page mx-auto max-w-[800px] rounded-lg bg-white p-8 shadow sm:p-12">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-[#ddd] pb-6">
          <div className="flex items-center gap-3">
            <img src={media.logoGreen} alt="" width={44} height={44} className="h-11 w-11" />
            <div><p className="display text-[24px] text-green">{site.name}</p><p className="text-[13px] text-ink-mute">{site.places.registered}<br />{site.serviceEmail}</p></div>
          </div>
          <div className="text-right">
            <h1 className="display text-[30px] text-green">{slip ? "Packing slip" : "Invoice"}</h1>
            <p className="text-[14px]">Order {o.number}<br />{fdate(o.createdAt)}</p>
          </div>
        </header>
        <div className="grid gap-6 py-6 sm:grid-cols-2">
          <div><p className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">{slip ? "Ship to" : "Bill to"}</p><p className="mt-1 text-[14.5px]">{c.name}<br />{c.city}, {c.country}<br />{c.phone}</p></div>
          <div><p className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">Delivery</p><p className="mt-1 text-[14.5px]">{deliveryLabel[o.delivery]}{o.courier && <><br />{o.courier}{o.tracking && ` · ${o.tracking}`}</>}</p></div>
        </div>
        <table className="w-full border-collapse text-[14px]">
          <thead><tr className="border-b-2 border-ink/70 text-left">
            {slip && <th scope="col" className="py-2 pr-3">Packed</th>}<th scope="col" className="py-2 pr-3">Item</th><th scope="col" className="py-2 pr-3 text-right">Qty</th>
            {!slip && <><th scope="col" className="py-2 pr-3 text-right">Unit</th><th scope="col" className="py-2 text-right">Total</th></>}
          </tr></thead>
          <tbody>
            {o.items.map((it, i) => (
              <tr key={i} className="border-b border-[#e5e5e5]">
                {slip && <td className="py-2.5 pr-3"><span className="inline-block h-4 w-4 border border-ink/60" aria-label="Tick when packed" /></td>}
                <td className="py-2.5 pr-3">{it.name}</td><td className="py-2.5 pr-3 text-right">{it.qty}</td>
                {!slip && <><td className="py-2.5 pr-3 text-right">{usd(it.unitUsd)}</td><td className="py-2.5 text-right">{usd(it.unitUsd * it.qty)}</td></>}
              </tr>
            ))}
          </tbody>
        </table>
        {!slip ? (
          <dl className="ml-auto mt-5 grid max-w-[300px] grid-cols-2 gap-y-1.5 text-[14px]">
            <dt>Subtotal</dt><dd className="text-right">{usd(o.subtotalUsd)}</dd>
            <dt>Shipping</dt><dd className="text-right">{usd(o.shippingUsd)}</dd>
            {o.discountUsd > 0 && <><dt>Discount</dt><dd className="text-right">−{usd(o.discountUsd)}</dd></>}
            <dt className="border-t border-ink/60 pt-1.5 font-medium">Total</dt><dd className="border-t border-ink/60 pt-1.5 text-right font-medium">{usd(o.totalUsd)}</dd>
            <dt className="text-ink-mute">In EC$</dt><dd className="text-right text-ink-mute">{xcd(o.totalUsd)}</dd>
            {o.refundedUsd > 0 && <><dt>Refunded</dt><dd className="text-right">−{usd(o.refundedUsd)}</dd></>}
            <dt className="text-ink-mute">Paid by</dt><dd className="text-right text-ink-mute">{o.paymentMethod}</dd>
          </dl>
        ) : (
          <p className="mt-6 text-[13px] text-ink-mute">Packed by ____________________ Date ____________ · Check every item against this slip before sealing.</p>
        )}
        <footer className="mt-10 border-t border-[#ddd] pt-4 text-[12px] text-ink-mute">{site.fdaDisclaimer} Preview document with sample data.</footer>
      </article>
    </div>
  );
}

export { money };
