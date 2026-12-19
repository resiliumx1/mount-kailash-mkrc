import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { customerById, type Order } from "@shared/admin/sample";
import { site } from "@shared/lib/site";
import { useAdmin, patch, ME, type OrderX } from "../store";
import {
  Btn, Chip, Confirm, DL, Dialog, EmptyRow, Field, FilterBox, Note, PageHeader, Pager, Panel, Select, SortTh, Tabs, TableWrap, TestToggle,
  Timeline, Toolbar, cx, fmtDate, fmtDateTime, inputCls, td, th, useSorted, usd, xcd, type Sort,
} from "../ui";
import { Icon } from "../../components/Icon";

const DELIVERY: Record<Order["delivery"], string> = { pickup: "Pickup, Saint Lucia", local: "Local delivery", international: "International" };
const SHORT: Record<Order["delivery"], string> = { pickup: "Pickup", local: "Local", international: "International" };
type View = "all" | "to-pack" | "pickup" | "dispatched" | "local" | "international";
const VIEWS: { key: View; label: string; test: (o: OrderX) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "to-pack", label: "To pack", test: (o) => o.payment === "paid" && o.stage >= 1 && o.stage < 4 },
  { key: "pickup", label: "Ready for pickup", test: (o) => o.fulfilment === "ready_for_pickup" },
  { key: "dispatched", label: "Dispatched", test: (o) => o.fulfilment === "dispatched" },
  { key: "local", label: "Local (Saint Lucia)", test: (o) => o.delivery !== "international" },
  { key: "international", label: "International", test: (o) => o.delivery === "international" },
];
const PER = 20;

export function OrdersPage() {
  const { data, showTest } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const nav = useNavigate();
  const view = (VIEWS.find((v) => v.key === sp.get("view"))?.key ?? "all") as View;
  const [pay, setPay] = useState("any");
  const [ful, setFul] = useState("any");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>({ key: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const base = data.orders.filter((o) => showTest || !o.isTest);
  const rows = base.filter((o) => VIEWS.find((v) => v.key === view)!.test(o))
    .filter((o) => pay === "any" || o.payment === pay).filter((o) => ful === "any" || o.fulfilment === ful)
    .filter((o) => { const s = q.trim().toLowerCase(); if (!s) return true; const c = customerById(o.customerId); return [o.number, c.name, c.email, o.tracking ?? ""].some((x) => x.toLowerCase().includes(s)); });
  const sorted = useSorted(rows, sort, { number: (o) => o.number, date: (o) => +new Date(o.createdAt), customer: (o) => customerById(o.customerId).name, total: (o) => o.totalUsd });
  const pages = Math.max(1, Math.ceil(sorted.length / PER));
  const shown = sorted.slice((Math.min(page, pages) - 1) * PER, Math.min(page, pages) * PER);
  const paidShown = rows.filter((o) => !o.isTest && (o.payment === "paid" || o.payment === "partially_refunded")).reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  return (
    <>
      <PageHeader title="Orders" desc="Payment and fulfilment are tracked separately: an order can be paid and still need packing." actions={<TestToggle />} />
      <Tabs label="Order views" value={view} onChange={(k) => { setPage(1); setSp(k === "all" ? {} : { view: k }); }}
        tabs={VIEWS.map((v) => ({ key: v.key, label: v.label, count: base.filter(v.test).length }))} />
      <Toolbar>
        <FilterBox label="Filter this list" value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Order number, name, email, tracking" />
        <Select label="Payment" value={pay} onChange={(v) => { setPay(v); setPage(1); }} options={[["any", "Any payment status"], ...Object.entries(paymentLabel)]} />
        <Select label="Fulfilment" value={ful} onChange={(v) => { setFul(v); setPage(1); }} options={[["any", "Any fulfilment status"], ...Object.entries(fulfilmentLabel)]} />
      </Toolbar>
      <p className="mb-2 text-[14px] text-muted">{rows.length} orders in this view. Paid, net of refunds: <span className="text-deep">{usd(paidShown)}</span> ({xcd(paidShown)}). Test orders never count.</p>
      {/* Phones: one card per order, so total and status are visible without scrolling sideways. */}
      <ul className="m-0 flex list-none flex-col gap-2 p-0 md:hidden" aria-label="Orders">
        {shown.map((o) => {
          const c = customerById(o.customerId);
          const n = o.items.reduce((s, x) => s + x.qty, 0);
          return (
            <li key={o.id}>
              <Link to={`/admin/orders/${o.number}`} className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-4 no-underline hover:border-deep">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-deep">{o.number}{o.isTest && <Chip tone="neutral" className="ml-2">Test</Chip>}</span>
                  <span className="text-[15px] font-medium [font-variant-numeric:tabular-nums]">{usd(o.totalUsd)}</span>
                </span>
                <span className="text-[13px] text-muted">{fmtDateTime(o.createdAt)} · {c.name}, {c.city} · {n} item{n > 1 ? "s" : ""} · {SHORT[o.delivery]}</span>
                <span className="flex flex-wrap gap-1.5"><Chip>{paymentLabel[o.payment]}</Chip><Chip>{fulfilmentLabel[o.fulfilment]}</Chip>{o.refundedUsd > 0 && <Chip tone="bad">−{usd(o.refundedUsd)} refunded</Chip>}</span>
              </Link>
            </li>
          );
        })}
        {!shown.length && <li className="rounded-2xl border border-line bg-white px-4 py-8 text-center text-muted">No orders match. Try another view or clear the filters.</li>}
      </ul>
      <div className="hidden md:block">
      <TableWrap label="Orders" minWidth={940}>
        <thead><tr>
          <SortTh label="Order" k="number" sort={sort} setSort={setSort} />
          <SortTh label="Date" k="date" sort={sort} setSort={setSort} />
          <SortTh label="Customer" k="customer" sort={sort} setSort={setSort} />
          <th scope="col" className={th}>Items</th>
          <SortTh label="Total" k="total" sort={sort} setSort={setSort} className="text-right" />
          <th scope="col" className={th}>Payment</th>
          <th scope="col" className={th}>Fulfilment</th>
          <th scope="col" className={th}>Delivery</th>
        </tr></thead>
        <tbody>
          {shown.map((o) => {
            const c = customerById(o.customerId);
            const n = o.items.reduce((s, x) => s + x.qty, 0);
            return (
              <tr key={o.id} className="cursor-pointer hover:bg-[#fbf9f6]" onClick={(e) => { if (!(e.target as HTMLElement).closest("a,button")) nav(`/admin/orders/${o.number}`); }}>
                <td className={cx(td, "whitespace-nowrap")}><Link to={`/admin/orders/${o.number}`} className="font-medium text-deep underline decoration-line underline-offset-4 hover:decoration-deep">{o.number}</Link>{o.isTest && <Chip tone="neutral" className="ml-2">Test</Chip>}</td>
                <td className={cx(td, "whitespace-nowrap text-muted")}>{fmtDateTime(o.createdAt)}</td>
                <td className={td}><span className="block whitespace-nowrap">{c.name}</span><span className="block text-[12px] text-muted">{c.city}</span></td>
                <td className={cx(td, "max-w-[190px]")}><span className="block truncate">{o.items[0].name}{o.items.length > 1 ? ` + ${o.items.length - 1} more` : ""}</span><span className="text-[12px] text-muted">{n} item{n > 1 ? "s" : ""}</span></td>
                <td className={cx(td, "whitespace-nowrap text-right [font-variant-numeric:tabular-nums]")}>{usd(o.totalUsd)}{o.refundedUsd > 0 && <span className="block text-[12px] text-[#9b3520]">−{usd(o.refundedUsd)} refunded</span>}</td>
                <td className={td}><Chip>{paymentLabel[o.payment]}</Chip></td>
                <td className={td}><Chip>{fulfilmentLabel[o.fulfilment]}</Chip></td>
                <td className={cx(td, "whitespace-nowrap")}>{SHORT[o.delivery]}</td>
              </tr>
            );
          })}
          {!shown.length && <EmptyRow cols={8}>No orders match. Try another view or clear the filters.</EmptyRow>}
        </tbody>
      </TableWrap>
      </div>
      <Pager page={Math.min(page, pages)} pages={pages} setPage={setPage} total={sorted.length} label="orders" />
    </>
  );
}

/* ---------- order detail ---------- */
const STEPS = ["Received", "Payment verified", "Stock allocated", "Packed", "Dispatched", "Delivered"];
const stepLabel = (o: OrderX, i: number) => (o.delivery === "pickup" && i === 4 ? "Ready for pickup" : o.delivery === "pickup" && i === 5 ? "Collected" : STEPS[i]);
const REASONS = ["Item out of stock", "Damaged in transit", "Customer changed mind", "Wrong item sent", "Order cancelled", "Other"];

export function OrderDetail() {
  const { number = "" } = useParams();
  const { data, act } = useAdmin();
  const o = data.orders.find((x) => x.number === number);
  const [courier, setCourier] = useState(o?.courier ?? (o?.delivery === "local" ? "Island courier" : "DHL Express"));
  const [tracking, setTracking] = useState(o?.tracking ?? "");
  const [refund, setRefund] = useState(false);
  const [record, setRecord] = useState(false);
  const [cancel, setCancel] = useState(false);
  if (!o) return <><PageHeader title="Order not found" back={{ to: "/admin/orders", label: "All orders" }} /><p>No order numbered {number} in the preview data.</p></>;
  const c = customerById(o.customerId);
  const refundable = Math.round((o.totalUsd - o.refundedUsd) * 100) / 100;
  const up = (p: Partial<OrderX>, log: string, by = ME) =>
    act("orders", patch<OrderX>(o.id, (x) => ({ ...p, timeline: [...x.timeline, { at: new Date().toISOString(), text: log.replace(`${o.number}: `, ""), by }] })), { log });
  const canShip = o.delivery === "pickup" || (courier.trim() && (courier === "Island courier" || tracking.trim()));
  const packedCount = o.packed.filter(Boolean).length;

  const next = () => {
    if (o.stage === 1) up({ stage: 2, fulfilment: "packing" }, `${o.number}: stock allocated, packing started`);
    else if (o.stage === 2) up({ stage: 3, packed: o.items.map(() => true) }, `${o.number}: all items packed`);
    else if (o.stage === 3) o.delivery === "pickup"
      ? up({ stage: 4, fulfilment: "ready_for_pickup" }, `${o.number}: ready for pickup in Saint Lucia`)
      : up({ stage: 4, fulfilment: "dispatched", courier, tracking: tracking || null }, `${o.number}: dispatched with ${courier}${tracking ? ` (${tracking})` : ""}`);
    else if (o.stage === 4) up({ stage: 5, fulfilment: o.delivery === "pickup" ? "collected" : "delivered" }, `${o.number}: ${o.delivery === "pickup" ? "collected by customer" : "delivered"}`);
  };
  const nextLabel = o.stage === 1 ? "Allocate stock and start packing" : o.stage === 2 ? "Mark all items packed" : o.stage === 3 ? (o.delivery === "pickup" ? "Mark ready for pickup" : "Mark dispatched") : o.stage === 4 ? (o.delivery === "pickup" ? "Mark collected" : "Mark delivered") : "";

  return (
    <>
      <PageHeader title={`Order ${o.number}`} back={{ to: "/admin/orders", label: "All orders" }}
        desc={<>Placed {fmtDateTime(o.createdAt)} by <Link to={`/admin/customers/${c.id}`} className="text-leaf underline underline-offset-2">{c.name}</Link>{o.isTest && " · test order, never counted"}</>}
        actions={<>
          <Link to={`/admin/orders/${o.number}/invoice`} target="_blank" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#d6cfc4] bg-white px-4 text-[15px] font-medium text-deep no-underline hover:border-deep"><Icon name="print" size={17} />Print invoice</Link>
          <Link to={`/admin/orders/${o.number}/packing-slip`} target="_blank" className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#d6cfc4] bg-white px-4 text-[15px] font-medium text-deep no-underline hover:border-deep"><Icon name="print" size={17} />Print packing slip</Link>
        </>} />
      <div className="mb-5 flex flex-wrap gap-2"><Chip>{paymentLabel[o.payment]}</Chip><Chip>{fulfilmentLabel[o.fulfilment]}</Chip><Chip tone="neutral">{DELIVERY[o.delivery]}</Chip></div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title="Fulfilment" id="ful">
            {o.stage === -1 ? <Note icon="close">This order is cancelled. Nothing to pack.</Note> : (
              <>
                <ol className="m-0 mb-5 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 lg:grid-cols-6" aria-label="Fulfilment progress">
                  {STEPS.map((_, i) => {
                    const done = i <= o.stage, cur = i === o.stage + 1;
                    return (
                      <li key={i} aria-current={cur ? "step" : undefined} className={cx("rounded-xl border px-2.5 py-2 text-[13px]", done ? "border-[#cfe6d6] bg-[#ebf5ee] text-[#1f6234]" : cur ? "border-deep bg-white font-medium text-deep" : "border-line bg-[#fbf9f6] text-muted")}>
                        <span className="flex items-center gap-1.5">{done ? <Icon name="check" size={14} className="shrink-0" /> : <span className="text-[12px]">{i + 1}</span>}{stepLabel(o, i)}</span>
                      </li>
                    );
                  })}
                </ol>
                {o.stage === 0 && <Note tone="warn" icon="clock">Waiting for payment. An order only moves to packing once the gateway confirms payment, or a staff member records a payment with its reference.</Note>}
                {o.stage === 2 && (
                  <fieldset className="mb-4 rounded-xl border border-line p-3">
                    <legend className="px-1 text-[14px] font-medium">Tick items as they are packed (partial fulfilment)</legend>
                    {o.items.map((it, k) => (
                      <label key={k} className="flex min-h-[36px] items-center gap-2.5 text-[15px]">
                        <input type="checkbox" className="h-4 w-4 accent-[#3D715D]" checked={o.packed[k]} onChange={(e) => act("orders", patch<OrderX>(o.id, (x) => ({ packed: x.packed.map((p, j) => (j === k ? e.target.checked : p)) })), { toast: false })} />
                        {it.qty} × {it.name}
                      </label>
                    ))}
                    {packedCount > 0 && packedCount < o.items.length && o.delivery !== "pickup" && (
                      <div className="mt-2 flex flex-wrap items-center gap-2"><Btn small onClick={() => up({}, `${o.number}: partial dispatch of ${packedCount} of ${o.items.length} items, rest to follow`)}>Send packed items now, rest later</Btn><span className="text-[13px] text-muted">Customer gets one email listing what is coming later.</span></div>
                    )}
                  </fieldset>
                )}
                {o.stage === 3 && o.delivery !== "pickup" && (
                  <div className="mb-4 grid gap-3 sm:grid-cols-2">
                    <Field label="Courier">{(id) => <select id={id} className={inputCls} value={courier} onChange={(e) => setCourier(e.target.value)}>{["Island courier", "DHL Express", "FedEx", "USPS via Miami", "Other"].map((x) => <option key={x}>{x}</option>)}</select>}</Field>
                    <Field label="Tracking number" hint={courier === "Island courier" ? "Optional for the local courier" : "Required for international parcels"}>{(id) => <input id={id} className={inputCls} value={tracking} onChange={(e) => setTracking(e.target.value)} />}</Field>
                  </div>
                )}
                {o.stage >= 4 && o.courier && <p className="mb-4 text-[14px] text-muted">Courier: <span className="text-deep">{o.courier}</span>{o.tracking && <> · Tracking <span className="font-mono text-deep">{o.tracking}</span></>}</p>}
                <div className="flex flex-wrap items-center gap-2">
                  {o.stage >= 1 && o.stage < 5 && <Btn kind="primary" onClick={next} disabled={(o.stage === 2 && packedCount < o.items.length) || (o.stage === 3 && !canShip)}>{nextLabel}<Icon name="arrow" size={16} /></Btn>}
                  {o.stage === 2 && packedCount < o.items.length && <span className="text-[13px] text-muted">Tick every item to mark the order packed.</span>}
                  {o.stage === 5 && <Chip tone="good">Complete</Chip>}
                  {o.stage >= 0 && o.stage < 4 && <Btn kind="quiet" className="!text-[#9b3520]" onClick={() => setCancel(true)}>Cancel order</Btn>}
                </div>
              </>
            )}
          </Panel>

          <Panel title={`Items (${o.items.length})`} pad={false} id="items">
            <TableWrap label="Items in this order" minWidth={460}>
              <thead><tr><th scope="col" className={th}>Product</th><th scope="col" className={cx(th, "text-right")}>Qty</th><th scope="col" className={cx(th, "text-right")}>Unit</th><th scope="col" className={cx(th, "text-right")}>Line total</th></tr></thead>
              <tbody>
                {o.items.map((it, k) => <tr key={k}><td className={td}>{it.name}</td><td className={cx(td, "text-right")}>{it.qty}</td><td className={cx(td, "text-right")}>{usd(it.unitUsd)}</td><td className={cx(td, "text-right")}>{usd(it.qty * it.unitUsd)}</td></tr>)}
              </tbody>
            </TableWrap>
            <div className="px-4 py-3 sm:px-5">
              <DL rows={[
                ["Subtotal", usd(o.subtotalUsd)],
                ...(o.discountUsd ? [["Discount", `−${usd(o.discountUsd)}`] as [string, string]] : []),
                ["Shipping", o.shippingUsd ? usd(o.shippingUsd) : "Free (pickup)"],
                ["Total", <strong key="t" className="font-medium">{usd(o.totalUsd)} · {xcd(o.totalUsd)}</strong>],
                ...(o.refundedUsd ? [["Refunded", <span key="r" className="text-[#9b3520]">−{usd(o.refundedUsd)}</span>] as [string, JSX.Element]] : []),
              ]} />
            </div>
          </Panel>

          <Panel title="Timeline" id="tl"><Timeline items={o.timeline.slice().reverse()} /></Panel>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <Panel title="Payment" id="pay">
            <DL rows={[
              ["Method", o.paymentMethod], ["Status", <Chip key="s">{paymentLabel[o.payment]}</Chip>],
              ["Paid", o.payment === "pending" || o.payment === "failed" ? "Nothing yet" : usd(o.totalUsd)], ["Refunded", usd(o.refundedUsd)], ["Can still refund", usd(o.payment === "pending" || o.payment === "failed" ? 0 : refundable)],
              ...(o.manualPaymentRef ? [["Recorded payment", o.manualPaymentRef] as [string, string]] : []),
            ]} />
            {o.refunds.length > 0 && (
              <ul className="m-0 mt-4 list-none rounded-xl bg-[#fbf9f6] p-3 text-[14px]">
                {o.refunds.map((r, i) => <li key={i}>{usd(r.amountUsd)} refunded {fmtDate(r.at)}: {r.reason}</li>)}
              </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {(o.payment === "paid" || o.payment === "partially_refunded") && refundable > 0 && <Btn onClick={() => setRefund(true)}>Refund…</Btn>}
              {o.payment === "pending" && <Btn onClick={() => setRecord(true)}>Record payment received…</Btn>}
              {o.payment === "failed" && <Note icon="close">Payment failed. The customer was asked to try again; there is nothing to refund.</Note>}
            </div>
          </Panel>
          <Panel title="Customer" actions={<Link to={`/admin/customers/${c.id}`} className="text-[14px] text-leaf underline underline-offset-2">Full record</Link>} id="cust">
            <DL rows={[["Name", c.name], ["Email", c.email], ["Phone", c.phone], ["Location", `${c.city}, ${c.country}`], ["Delivery", DELIVERY[o.delivery]]]} />
          </Panel>
        </div>
      </div>

      <RefundDialog open={refund} onClose={() => setRefund(false)} o={o} max={refundable} onDone={(amt, reason) => {
        const total = Math.round((o.refundedUsd + amt) * 100) / 100;
        const full = total >= o.totalUsd - 0.001;
        act("orders", patch<OrderX>(o.id, (x) => ({ refundedUsd: total, payment: full ? "refunded" : "partially_refunded", refunds: [...x.refunds, { at: new Date().toISOString(), amountUsd: amt, reason }], timeline: [...x.timeline, { at: new Date().toISOString(), text: `Refunded ${usd(amt)}: ${reason}`, by: ME }] })), { log: `Refunded ${usd(amt)} on order ${o.number}`, area: "Orders" });
      }} />
      <RecordPayment open={record} onClose={() => setRecord(false)} o={o} onDone={(ref) => up({ payment: "paid", stage: 1, manualPaymentRef: ref }, `${o.number}: payment recorded by staff (${ref})`)} />
      <Confirm open={cancel} onClose={() => setCancel(false)} title={`Cancel order ${o.number}?`} confirmLabel={`Cancel ${o.number}`}
        onConfirm={() => up({ stage: -1, fulfilment: "cancelled" }, `${o.number}: cancelled, one cancellation email queued`)}>
        <p className="m-0">Order <strong className="font-medium">{o.number}</strong> for {c.name} ({usd(o.totalUsd)}) will stop being packed. {c.name.split(" ")[0]} gets one cancellation email. {o.payment === "paid" ? "Refund the payment separately from the Payment panel." : ""}</p>
      </Confirm>
    </>
  );
}

function RefundDialog({ open, onClose, o, max, onDone }: { open: boolean; onClose: () => void; o: OrderX; max: number; onDone: (amt: number, reason: string) => void }) {
  const [amt, setAmt] = useState(max.toFixed(2));
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  useEffect(() => { if (open) setAmt(max.toFixed(2)); }, [open, max]);
  const n = Math.round(Number(amt) * 100) / 100;
  const ok = n > 0 && n <= max && (reason !== "Other" || note.trim().length >= 3);
  const close = () => { setStep(1); onClose(); };
  const c = customerById(o.customerId);
  return (
    <Dialog open={open} onClose={close} title={step === 1 ? `Refund on ${o.number}` : `Confirm refund on ${o.number}`}
      footer={step === 1
        ? <><Btn onClick={close}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => setStep(2)}>Continue</Btn></>
        : <><Btn onClick={() => setStep(1)}>Back</Btn><Btn kind="danger" onClick={() => { onDone(n, reason === "Other" ? note : note ? `${reason} (${note})` : reason); close(); }}>Refund {usd(n)}</Btn></>}>
      {step === 1 ? (
        <div className="flex flex-col gap-4">
          <Field label="Amount in US$" hint={`Up to ${usd(max)} can be refunded (${xcd(max)}).`}>{(id) => <input id={id} type="number" min={0.01} step={0.01} max={max} className={inputCls} value={amt} onChange={(e) => setAmt(e.target.value)} onBlur={() => setAmt((Math.round(Number(amt) * 100) / 100).toFixed(2))} aria-invalid={!(n > 0 && n <= max)} />}</Field>
          <Field label="Reason">{(id) => <select id={id} className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)}>{REASONS.map((r) => <option key={r}>{r}</option>)}</select>}</Field>
          <Field label={reason === "Other" ? "Describe the reason (required)" : "Internal note (optional)"}>{(id) => <textarea id={id} rows={2} className={inputCls} value={note} onChange={(e) => setNote(e.target.value)} />}</Field>
        </div>
      ) : (
        <p className="m-0">Refund <strong className="font-medium">{usd(n)}</strong> ({xcd(n)}) to {c.name} on order <strong className="font-medium">{o.number}</strong> via {o.paymentMethod}? In the live shop this goes to the payment gateway and cannot be undone. In this preview nothing is sent.</p>
      )}
    </Dialog>
  );
}
function RecordPayment({ open, onClose, o, onDone }: { open: boolean; onClose: () => void; o: OrderX; onDone: (ref: string) => void }) {
  const [ref, setRef] = useState("");
  return (
    <Dialog open={open} onClose={onClose} title={`Record payment for ${o.number}`} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={ref.trim().length < 4} onClick={() => { onDone(ref.trim()); setRef(""); onClose(); }}>Record {usd(o.totalUsd)}</Btn></>}>
      <p className="mt-0 text-muted">Only for money already received outside the website (bank transfer, cash at pickup). A reference is required, so a payment is never marked paid without a record.</p>
      <Field label="Payment reference" hint="Bank reference, receipt number or gateway transaction id">{(id) => <input id={id} className={inputCls} value={ref} onChange={(e) => setRef(e.target.value)} data-autofocus />}</Field>
    </Dialog>
  );
}

/* ---------- printable invoice and packing slip ---------- */
export function PrintDoc({ kind }: { kind: "invoice" | "slip" }) {
  const { number = "" } = useParams();
  const { data } = useAdmin();
  const o = data.orders.find((x) => x.number === number);
  const title = `${kind === "invoice" ? "Invoice" : "Packing slip"} ${number}`;
  useEffect(() => { document.title = title; }, [title]);
  if (!o) return <main className="p-8 font-sans"><h1>Order {number} not found</h1><Link to="/admin/orders">Back to orders</Link></main>;
  const c = customerById(o.customerId);
  return (
    <div className="min-h-screen bg-[#ece6de] py-6 font-sans text-deep print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[800px] flex-wrap items-center justify-between gap-2 px-4">
        <Link to={`/admin/orders/${o.number}`} className="inline-flex min-h-[40px] items-center gap-1 text-[15px] text-deep"><Icon name="back" size={16} />Back to order</Link>
        <Btn kind="primary" onClick={() => window.print()}><Icon name="print" size={17} />Print</Btn>
      </div>
      <main className="mx-auto max-w-[800px] bg-white p-8 shadow-sm print:max-w-none print:p-0 print:shadow-none sm:p-12">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-deep pb-6">
          <div>
            <p className="m-0 text-[18px] font-semibold tracking-[0.04em]">MOUNT KAILASH REJUVENATION CENTRE</p>
            <p className="m-0 mt-1 text-[14px] text-moss">{site.address}<br />{site.infoEmail} · {site.phones[1].display}</p>
          </div>
          <div className="text-right">
            <h1 className="m-0 text-[28px] font-normal">{kind === "invoice" ? "Invoice" : "Packing slip"}</h1>
            <p className="m-0 text-[14px]">{o.number} · {fmtDate(o.createdAt)}</p>
            {kind === "invoice" && <p className="m-0 text-[14px]">Payment: {paymentLabel[o.payment]} ({o.paymentMethod})</p>}
          </div>
        </div>
        <div className="grid gap-6 py-6 sm:grid-cols-2">
          <div><p className="m-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">{kind === "invoice" ? "Bill to" : "Ship to"}</p><p className="m-0 mt-1">{c.name}<br />{c.city}, {c.country}<br />{c.email}<br />{c.phone}</p></div>
          <div><p className="m-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">Delivery</p><p className="m-0 mt-1">{DELIVERY[o.delivery]}{o.courier ? <><br />{o.courier}</> : null}{o.tracking ? <><br />Tracking {o.tracking}</> : null}</p></div>
        </div>
        <table className="w-full border-collapse text-left text-[14px]">
          <thead><tr className="border-b border-deep">
            {kind === "slip" && <th scope="col" className="py-2 pr-2">Packed</th>}
            <th scope="col" className="py-2">Item</th><th scope="col" className="py-2 text-right">Qty</th>
            {kind === "invoice" && <><th scope="col" className="py-2 text-right">Unit</th><th scope="col" className="py-2 text-right">Total</th></>}
          </tr></thead>
          <tbody>
            {o.items.map((it, k) => (
              <tr key={k} className="border-b border-line">
                {kind === "slip" && <td className="py-2.5 pr-2"><span className="inline-block h-4 w-4 border border-deep" aria-label={o.packed[k] ? "packed" : "not packed"}>{o.packed[k] ? "✓" : ""}</span></td>}
                <td className="py-2.5">{it.name}</td><td className="py-2.5 text-right">{it.qty}</td>
                {kind === "invoice" && <><td className="py-2.5 text-right">{usd(it.unitUsd)}</td><td className="py-2.5 text-right">{usd(it.unitUsd * it.qty)}</td></>}
              </tr>
            ))}
          </tbody>
        </table>
        {kind === "invoice" ? (
          <div className="ml-auto mt-4 max-w-[320px] text-[14px]">
            <DL rows={[["Subtotal", usd(o.subtotalUsd)], ...(o.discountUsd ? [["Discount", `−${usd(o.discountUsd)}`] as [string, string]] : []), ["Shipping", usd(o.shippingUsd)], ["Total", `${usd(o.totalUsd)}`], ["In EC$", xcd(o.totalUsd)], ...(o.refundedUsd ? [["Refunded", `−${usd(o.refundedUsd)}`] as [string, string]] : [])]} />
          </div>
        ) : (
          <p className="mt-6 text-[14px]">Packed by: ____________________ &nbsp; Checked by: ____________________</p>
        )}
        <p className="mt-10 text-[12px] text-muted">Thank you for choosing Mount Kailash. Questions: {site.infoEmail}. Preview document with sample data.</p>
      </main>
    </div>
  );
}
