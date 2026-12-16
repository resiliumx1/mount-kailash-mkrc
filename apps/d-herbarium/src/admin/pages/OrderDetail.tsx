import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { paymentLabel, fulfilmentLabel } from "@shared/admin/model";
import { customerById, usd } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin, ME, type AOrder } from "../store";
import { Btn, Card, Chip, Confirm, Dl, Input, Money, Notice, PageHead, Section, Select, TextArea, btn, fmtDate, useDialog } from "../ui";
import { deliveryLabel } from "./Orders";
import NotFound from "./NotFound";

const REASONS = ["Item out of stock", "Damaged in transit", "Customer changed mind", "Wrong item sent", "Order cancelled", "Other"];

function steps(o: AOrder) {
  const pickup = o.delivery === "pickup";
  const paid = o.payment === "paid" || o.payment === "partially_refunded";
  const after = (xs: AOrder["fulfilment"][]) => xs.includes(o.fulfilment);
  const allPacked = o.packed.every(Boolean);
  return [
    { label: "Received", done: true },
    { label: "Payment verified", done: paid || o.payment === "refunded" },
    { label: "Stock allocated", done: after(["packing", "ready_for_pickup", "dispatched", "delivered", "collected"]) },
    { label: "Packed", done: after(["ready_for_pickup", "dispatched", "delivered", "collected"]) || (o.fulfilment === "packing" && allPacked) },
    { label: pickup ? "Ready for pickup" : "Dispatched", done: after(["ready_for_pickup", "dispatched", "delivered", "collected"]) },
    { label: pickup ? "Collected" : "Delivered", done: after(["delivered", "collected"]) },
  ];
}

export default function OrderDetail() {
  const { number } = useParams();
  const { s, patch, done } = useAdmin();
  const o = s.orders.find((x) => x.number === number);
  const [courier, setCourier] = useState("");
  const [tracking, setTracking] = useState("");
  const [refundAmt, setRefundAmt] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState(o?.notes ?? "");
  const refund = useDialog<number>();
  const cancel = useDialog();
  if (!o) return <NotFound what={`Order ${number}`} back="/admin/orders" />;
  const c = customerById(o.customerId);
  const upd = (p: Partial<AOrder>, text: string) => {
    patch("orders", (x) => x.id === o.id, (x) => ({ ...p, timeline: [...x.timeline, { at: new Date().toISOString(), text, by: ME }] }));
    done(`${text} (order ${o.number})`);
  };
  const st = steps(o);
  const current = st.findIndex((x) => !x.done);
  const paid = o.payment === "paid" || o.payment === "partially_refunded";
  const refundable = Math.round((o.totalUsd - o.refundedUsd) * 100) / 100;
  const shippedNames = new Set(o.shipments.flatMap((sh) => sh.items));
  const packedNow = o.items.filter((it, i) => o.packed[i] && !shippedNames.has(it.name));
  const allPacked = o.packed.every(Boolean);
  const needsCourier = o.delivery !== "pickup";
  const courierOk = !needsCourier || (courier.trim() && (o.delivery === "local" || tracking.trim()));
  const closed = ["delivered", "collected", "cancelled"].includes(o.fulfilment);

  return (
    <>
      <p className="mb-3 text-[14px]"><Link to="/admin/orders" className="inline-flex items-center gap-1.5 underline underline-offset-4"><Icon.back className="h-4 w-4" />All orders</Link></p>
      <PageHead code="No. 01" group="Commerce · Orders" title={`Order ${o.number}`}
        intro={<>Placed {fmtDate(o.createdAt, true)} (Saint Lucia time) by <Link className="underline underline-offset-4" to={`/admin/customers/${c.id}`}>{c.name}</Link>. {deliveryLabel[o.delivery]}.</>}
        actions={<>
          <Link to={`/admin/orders/${o.number}/invoice`} target="_blank" className={btn("line")}><Icon.print className="h-4 w-4" />Print invoice</Link>
          <Link to={`/admin/orders/${o.number}/packing-slip`} target="_blank" className={btn("line")}><Icon.print className="h-4 w-4" />Print packing slip</Link>
          {!closed && <Btn kind="danger" onClick={() => cancel.open(true)}>Cancel order</Btn>}
        </>} />
      <div className="mb-5 flex flex-wrap gap-2">
        <Chip status={paymentLabel[o.payment]}>{paymentLabel[o.payment]}</Chip>
        <Chip status={fulfilmentLabel[o.fulfilment]}>{fulfilmentLabel[o.fulfilment]}</Chip>
        {o.isTest && <Chip tone="neutral">Test record, not counted</Chip>}
      </div>

      {/* stepper */}
      <Section title="Fulfilment" id="h-ful">
        {o.fulfilment === "cancelled" ? <Notice tone="warn">This order is cancelled. One cancellation email was sent to the customer.</Notice> : (
          <Card className="p-4">
            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {st.map((x, i) => (
                <li key={x.label} className="flex items-center gap-2.5" aria-current={i === current ? "step" : undefined}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[12px] ${x.done ? "border-moss bg-moss text-paper" : i === current ? "border-ink bg-sulfur text-ink" : "border-ink/30 text-ink-mute"}`}>{x.done ? <Icon.check className="h-4 w-4" /> : i + 1}</span>
                  <span className={`text-[14px] leading-tight ${i === current ? "font-medium" : x.done ? "" : "text-ink-mute"}`}>{x.label}<span className="sr-only">{x.done ? " (done)" : i === current ? " (current step)" : " (to do)"}</span></span>
                </li>
              ))}
            </ol>
            <div className="mt-5 border-t border-ink/15 pt-4">
              {!paid && o.payment !== "refunded" && (
                <Notice tone="warn">Waiting for payment. Payment status is set only by the gateway, so an order cannot be marked paid by hand. <button type="button" className="underline underline-offset-4" onClick={() => done(`Sent payment link for order ${o.number}`)}>Send the payment link again</button></Notice>
              )}
              {paid && o.fulfilment === "unfulfilled" && <Btn kind="primary" onClick={() => upd({ fulfilment: "packing" }, "Stock allocated, packing")}>Allocate stock and start packing</Btn>}
              {o.fulfilment === "packing" && (
                <div className="grid gap-5 lg:grid-cols-2">
                  <fieldset>
                    <legend className="mb-2 font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Tick each item as it goes in the box</legend>
                    <ul className="flex flex-col gap-1.5">
                      {o.items.map((it, i) => (
                        <li key={i}>
                          <label className="flex min-h-[40px] cursor-pointer items-center gap-3 rounded-tag border border-ink/20 bg-paper px-3">
                            <input type="checkbox" className="h-4 w-4 accent-canopy" checked={o.packed[i]} disabled={shippedNames.has(it.name)}
                              onChange={(e) => patch("orders", (x) => x.id === o.id, (x) => ({ packed: x.packed.map((p, k) => (k === i ? e.target.checked : p)) }))} />
                            <span className="flex-1 text-[14.5px]">{it.name} <span className="font-mono text-[12.5px] text-ink-soft">×{it.qty}</span></span>
                            {shippedNames.has(it.name) && <Chip tone="info">Sent</Chip>}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </fieldset>
                  <div className="flex flex-col gap-3">
                    {needsCourier && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Select label="Courier" value={courier} onChange={(e) => setCourier(e.target.value)} options={[["", "Choose a courier"], ...(o.delivery === "local" ? ["Island courier", "Own driver"] : ["DHL Express", "FedEx", "USPS via Miami", "Other"])] as (string | [string, string])[]} />
                        <Input label={o.delivery === "local" ? "Tracking (optional)" : "Tracking number"} value={tracking} onChange={(e) => setTracking(e.target.value)} />
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {o.delivery === "pickup" ? (
                        <Btn kind="primary" disabled={!allPacked} onClick={() => upd({ fulfilment: "ready_for_pickup" }, "Packed, ready for pickup in Saint Lucia")}>Mark ready for pickup</Btn>
                      ) : (
                        <Btn kind="primary" disabled={!allPacked || !courierOk} onClick={() => upd({ fulfilment: "dispatched", courier, tracking: tracking || null }, `Dispatched with ${courier}${tracking ? ` (${tracking})` : ""}`)}>Dispatch whole order</Btn>
                      )}
                      {needsCourier && !allPacked && packedNow.length > 0 && (
                        <Btn disabled={!courierOk} onClick={() => {
                          patch("orders", (x) => x.id === o.id, (x) => ({ shipments: [...x.shipments, { at: new Date().toISOString(), items: packedNow.map((p) => p.name), courier, tracking }], timeline: [...x.timeline, { at: new Date().toISOString(), text: `Part dispatched: ${packedNow.map((p) => p.name).join(", ")} with ${courier}`, by: ME }] }));
                          done(`Part dispatched order ${o.number}`); setTracking("");
                        }}>Send packed items now ({packedNow.length})</Btn>
                      )}
                    </div>
                    <p className="text-[13px] text-ink-soft">{allPacked ? "Everything is packed." : `${o.packed.filter(Boolean).length} of ${o.items.length} items packed. You can send what is packed now and the rest later.`}</p>
                  </div>
                </div>
              )}
              {o.fulfilment === "dispatched" && <Btn kind="primary" onClick={() => upd({ fulfilment: "delivered" }, "Delivered")}>Mark delivered</Btn>}
              {o.fulfilment === "ready_for_pickup" && <Btn kind="primary" onClick={() => upd({ fulfilment: "collected" }, "Collected in person")}>Mark collected</Btn>}
              {(o.fulfilment === "delivered" || o.fulfilment === "collected") && <p className="text-[14.5px] text-ink-soft">This order is complete.</p>}
              {o.courier && <p className="mt-3 text-[14px]">Courier: <strong>{o.courier}</strong>{o.tracking && <> · tracking <span className="font-mono">{o.tracking}</span></>}</p>}
            </div>
          </Card>
        )}
      </Section>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <Section title="Items" id="h-items">
            <Card>
              <div className="relative overflow-x-auto">
                <table className="w-full min-w-[460px] text-[14.5px]">
                  <caption className="sr-only">Items in order {o.number}</caption>
                  <thead><tr className="border-b border-ink/25 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-3 py-2">Product</th><th scope="col" className="px-3 py-2 text-right">Qty</th><th scope="col" className="px-3 py-2 text-right">Unit</th><th scope="col" className="px-3 py-2 text-right">Line</th></tr></thead>
                  <tbody>
                    {o.items.map((it, i) => <tr key={i} className="border-b border-ink/10"><td className="px-3 py-2.5">{it.name}</td><td className="px-3 py-2.5 text-right font-mono">{it.qty}</td><td className="px-3 py-2.5 text-right"><Money v={it.unitUsd} /></td><td className="px-3 py-2.5 text-right"><Money v={it.unitUsd * it.qty} /></td></tr>)}
                  </tbody>
                  <tfoot className="text-[14px]">
                    {([["Subtotal", o.subtotalUsd], ["Shipping", o.shippingUsd], ...(o.discountUsd ? [["Discount", -o.discountUsd]] : []), ["Total", o.totalUsd], ...(o.refundedUsd ? [["Refunded", -o.refundedUsd]] : [])] as [string, number][]).map(([k, v]) => (
                      <tr key={k} className={k === "Total" ? "font-semibold" : ""}><th scope="row" colSpan={3} className="px-3 py-1.5 text-right font-normal">{k}</th><td className="px-3 py-1.5 text-right"><Money v={v} both={k === "Total"} /></td></tr>
                    ))}
                  </tfoot>
                </table>
              </div>
            </Card>
          </Section>
          <Section title="Timeline" id="h-tl">
            <Card className="p-4">
              <ol className="relative flex flex-col gap-3 border-l border-ink/25 pl-5">
                {o.timeline.slice().reverse().map((t, i) => (
                  <li key={i} className="relative"><span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-ink bg-card" aria-hidden />
                    <p className="text-[14.5px]">{t.text}</p><p className="font-mono text-[11.5px] text-ink-mute">{fmtDate(t.at, true)} · {t.by || "System"}</p></li>
                ))}
              </ol>
            </Card>
          </Section>
        </div>
        <div className="min-w-0">
          <Section title="Payment" id="h-pay">
            <Card className="p-4">
              <Dl items={[["Method", o.paymentMethod], ["Status", <Chip key="s" status={paymentLabel[o.payment]}>{paymentLabel[o.payment]}</Chip>], ["Paid", usd(o.totalUsd)], ["Refunded", usd(o.refundedUsd)]]} />
              {paid && refundable > 0 ? (
                <form className="mt-4 flex flex-col gap-3 border-t border-ink/15 pt-4" onSubmit={(e) => { e.preventDefault(); const n = Number(refundAmt || refundable); if (n > 0 && n <= refundable) refund.open(Math.round(n * 100) / 100); }}>
                  <p className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Refund</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input label={`Amount (max ${usd(refundable)})`} type="number" step="0.01" min="0.01" max={refundable} value={refundAmt} placeholder={refundable.toFixed(2)} onChange={(e) => setRefundAmt(e.target.value)} />
                    <Select label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} options={REASONS} />
                  </div>
                  <Btn type="submit" kind="danger" className="self-start" disabled={Number(refundAmt || refundable) <= 0 || Number(refundAmt || refundable) > refundable}>Refund…</Btn>
                  {o.paymentMethod === "PayPal" && <p className="text-[12.5px] text-ink-soft">PayPal refunds are sent through PayPal; this records it here.</p>}
                </form>
              ) : <p className="mt-4 border-t border-ink/15 pt-3 text-[13.5px] text-ink-soft">{o.payment === "refunded" ? "Fully refunded." : "Nothing to refund until payment is captured."}</p>}
            </Card>
          </Section>
          <Section title="Customer" id="h-cust">
            <Card className="p-4">
              <Dl cols={1} items={[["Name", <Link key="n" className="underline underline-offset-4" to={`/admin/customers/${c.id}`}>{c.name}</Link>], ["Email", c.email], ["Phone", c.phone], ["Location", `${c.city}, ${c.country}`]]} />
            </Card>
          </Section>
          <Section title="Internal note" id="h-note">
            <form onSubmit={(e) => { e.preventDefault(); patch("orders", (x) => x.id === o.id, () => ({ notes: note })); done(`Saved note on order ${o.number}`); }}>
              <TextArea label="Only staff see this" value={note} onChange={(e) => setNote(e.target.value)} />
              <Btn type="submit" small className="mt-2">Save note</Btn>
            </form>
          </Section>
        </div>
      </div>

      {refund.value !== null && (
        <Confirm title="Refund this order?" record={`${o.number} · ${c.name} · refund ${usd(refund.value)} of ${usd(o.totalUsd)}`} action={`Refund ${usd(refund.value)}`}
          onClose={refund.close} onConfirm={() => {
            const amt = refund.value!; const total = Math.round((o.refundedUsd + amt) * 100) / 100;
            upd({ refundedUsd: total, payment: total >= o.totalUsd ? "refunded" : "partially_refunded" }, `Refunded ${usd(amt)}: ${reason}`); setRefundAmt("");
          }}>
          Reason: {reason}. The customer gets one refund email. A refund cannot be undone.
        </Confirm>
      )}
      {cancel.value && (
        <Confirm title="Cancel this order?" record={`${o.number} · ${c.name} · ${usd(o.totalUsd)}`} action="Cancel order" needReason="Reason for cancelling (shown in the email)"
          onClose={cancel.close} onConfirm={(r) => upd({ fulfilment: "cancelled" }, `Order cancelled: ${r}. One cancellation email sent`)}>
          The customer receives exactly one cancellation email. {paid && "The payment is not refunded automatically: use Refund afterwards."}
        </Confirm>
      )}
    </>
  );
}
