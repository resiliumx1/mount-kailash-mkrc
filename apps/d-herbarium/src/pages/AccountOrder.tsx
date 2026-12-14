import { Link, useParams, useSearchParams } from "react-router-dom";
import { fmtDate, usd, useTitle } from "@/lib/hooks";
import { orderTotal, useSampleAccount } from "@/lib/sample";
import { STATUS } from "@/pages/Account";
import { MiniPlate } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { Icon, Stamp } from "@/components/ui";

const STEPS = ["Order placed", "Processing", "Shipped", "Delivered"];
const STEP_OF = { processing: 1, shipped: 2, delivered: 3 } as const;

export default function AccountOrder() {
  const { orderNumber = "" } = useParams();
  useTitle(`Order ${orderNumber} | Mount Kailash`, true);
  const [params] = useSearchParams();
  const { orders } = useSampleAccount();
  const o = orders.find((x) => x.number === orderNumber);

  if (!o) return (
    <section className="wrap grid min-h-[55vh] max-w-[1000px] items-center gap-10 py-16 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="font-mono text-[13px] text-seal">No. {orderNumber}</p>
        <h1 className="h-display mt-3 text-[clamp(44px,6vw,80px)]">Order not found</h1>
        <p className="lede mt-4 max-w-[520px]">We couldn't find an order with that number on your account. {params.get("view") !== "sample" && "In this preview only the sample orders can be opened."}</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link to="/account/orders?view=sample" className="btn-ink">Back to my orders</Link><Link to="/account" className="btn-line">Look up an order</Link></div>
      </div>
      <Botanical kind="leaf" seed={2} className="mx-auto h-64 w-44 text-moss" />
    </section>
  );

  const step = STEP_OF[o.status];
  const sub = o.lines.reduce((s, l) => s + (l.p.price_usd ?? 0) * l.qty, 0);
  return (
    <section className="wrap max-w-[1100px] pb-24 pt-8">
      <Link to="/account/orders?view=sample" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> Back to my orders</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="tag-mono text-ink-soft">Order number</p>
          <h1 className="mt-2 font-mono text-[clamp(30px,4.4vw,56px)] leading-none">{o.number}</h1>
          <p className="mt-3 text-ink-soft">Placed on {fmtDate(o.date, { month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</p>
        </div>
        <Stamp now rotate={-6}>Sample order</Stamp>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-8">
          <div className="border border-ink/25 bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between"><h2 className="font-display text-[28px]">Order status</h2><span className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase ${STATUS[o.status][1]}`}>{STATUS[o.status][0]}</span></div>
            <ol className="relative mt-8 grid grid-cols-4">
              <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[15px] h-[2px] bg-ink/15" />
              <span aria-hidden className="absolute left-[12.5%] top-[15px] h-[2px] bg-moss" style={{ width: `${(step / 3) * 75}%` }} />
              {STEPS.map((s, i) => (
                <li key={s} className="relative flex flex-col items-center gap-2 text-center">
                  <span className={`relative grid h-8 w-8 place-items-center rounded-full border-2 ${i <= step ? "border-moss bg-moss text-paper" : "border-ink/30 bg-card"}`}>{i <= step && <Icon.check className="h-4 w-4" />}</span>
                  <span className={`text-[13px] ${i <= step ? "" : "text-ink-mute"}`}>{s}</span>
                </li>
              ))}
            </ol>
            {o.tracking && <p className="mt-6 font-mono text-[13px]">Tracking: {o.tracking.no} ({o.tracking.carrier})</p>}
          </div>
          <div className="border border-ink/25 bg-card p-6 sm:p-8">
            <h2 className="font-display text-[28px]">Items</h2>
            <ul className="mt-4 divide-y divide-ink/15">
              {o.lines.map((l) => (
                <li key={l.p.id} className="flex items-center gap-4 py-4">
                  <MiniPlate p={l.p} size={64} />
                  <div className="flex-1"><Link to={`/shop/${l.p.slug}`} className="font-display text-[21px] hover:underline">{l.p.name}</Link><p className="font-mono text-[12px] text-ink-mute">Qty: {l.qty}</p></div>
                  <div className="text-right font-mono"><p className="text-[15px]">{usd((l.p.price_usd ?? 0) * l.qty)}</p><p className="text-[11px] text-ink-mute">{usd(l.p.price_usd ?? 0)} each</p></div>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1.5 border-t border-ink pt-4 font-mono text-[14px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{usd(sub)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{usd(o.shipping)}</dd></div>
              <div className="flex justify-between text-[17px]"><dt>Total USD</dt><dd>{usd(orderTotal(o))}</dd></div>
            </dl>
          </div>
        </div>
        <div className="grid content-start gap-8">
          <div className="border border-ink/25 bg-card p-6"><h2 className="font-display text-[24px]">Delivery</h2><address className="mt-3 not-italic leading-[1.7] text-ink-soft">{o.to.name}<br />{o.to.lines.map((l) => <span key={l}>{l}<br /></span>)}{o.to.phone}</address></div>
          <div className="border border-ink/25 bg-card p-6"><h2 className="font-display text-[24px]">Payment</h2><p className="mt-3 text-ink-soft">Card · Status: {o.payment}</p><p className="mt-1 font-mono text-[12px] text-ink-mute">Transaction SAMPLE-000000</p></div>
        </div>
      </div>
    </section>
  );
}
