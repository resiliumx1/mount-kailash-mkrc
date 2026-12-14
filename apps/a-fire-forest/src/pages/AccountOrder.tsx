import { Link, useParams } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { Btn, Eyebrow, Plate, PreviewRibbon, fmtDate, usd, useTitle } from "../lib/ui";
import { orderTotal, sampleOrders } from "../lib/sample";
import { IArrowLeft, IBag, ICheck, IFlame, ITruck } from "../lib/icons";
import { SampleBadge, StatusPill } from "./Account";

const STEPS = [["Order placed", IBag], ["Processing", IFlame], ["Shipped", ITruck], ["Delivered", ICheck]] as const;

export default function AccountOrder() {
  const { orderNumber } = useParams();
  useTitle(`Order ${orderNumber ?? ""} | Mount Kailash`, "Order details");
  const o = sampleOrders(useProducts()).find((x) => x.number === orderNumber);
  if (!o) return (
    <div className="wrap max-w-[800px] pb-24 pt-14">
      <h1 className="m-0 text-[clamp(40px,5vw,64px)] font-light">Order not found</h1>
      <p className="m-0 mt-4 text-[18px] text-ash">We couldn't find an order with that number on your account. In this preview, only the sample orders open.</p>
      <div className="mt-8"><Btn to="/account/orders">Back to my orders</Btn></div>
    </div>
  );
  const at = { processing: 1, shipped: 2, delivered: 3 }[o.status];
  const sub = orderTotal(o) - o.shipping;
  return (
    <div className="wrap max-w-[1100px] pb-24 pt-8 lg:pt-14">
      <Link to="/account/orders" className="link-u inline-flex min-h-[44px] items-center gap-2 text-[16px]"><IArrowLeft size={18} /> Back to my orders</Link>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div><Eyebrow>Order number</Eyebrow><h1 className="m-0 mt-2 break-all font-mono text-[clamp(28px,4vw,48px)] font-light">{o.number}</h1><p className="m-0 mt-2 text-[16px] text-stone">Placed on {fmtDate(o.date, { month: "long", day: "numeric", year: "numeric" })}</p></div>
        <SampleBadge />
      </div>
      <div className="mt-6"><PreviewRibbon>Sample order for this preview, built from real products and prices.</PreviewRibbon></div>

      <section className="mt-10 rounded-[28px] bg-moss p-7 sm:p-9">
        <div className="mb-8 flex items-center justify-between gap-3"><h2 className="m-0 text-[24px] font-light">Order status</h2><StatusPill s={o.status} /></div>
        <ol className="m-0 grid list-none grid-cols-4 gap-2 p-0">
          {STEPS.map(([l, I], i) => (
            <li key={l} className="relative flex flex-col items-center gap-3 text-center">
              {i > 0 && <span aria-hidden="true" className={`absolute right-1/2 top-6 h-[2px] w-full ${i <= at ? "bg-ember" : "bg-line2"}`} />}
              <span className={`relative grid h-12 w-12 place-items-center rounded-full ${i <= at ? "bg-ember text-coal" : "border border-line2 bg-night text-stone"} ${i === at ? "glow" : ""}`}><I size={20} /></span>
              <span className={`text-[14px] sm:text-[15px] ${i <= at ? "text-cream" : "text-stone"}`}>{l}</span>
            </li>
          ))}
        </ol>
        {o.tracking && <p className="m-0 mt-8 text-[15px] text-ash">Tracking: <span className="font-mono text-cream">{o.tracking}</span> (USPS)</p>}
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-[28px] bg-moss p-7 sm:p-9">
          <h2 className="m-0 mb-4 text-[24px] font-light">Items</h2>
          <ul className="m-0 list-none p-0">
            {o.lines.map((l) => (
              <li key={l.p.id} className="flex items-center gap-4 border-b border-line py-4">
                <Plate p={l.p} size="thumb" className="w-16 shrink-0" />
                <span className="flex flex-1 flex-col"><Link to={`/shop/${l.p.slug}`} className="text-[17px] no-underline hover:text-ember">{l.p.name}</Link><span className="text-[14px] text-stone">Qty: {l.qty} · {usd(Number(l.p.price_usd))} each</span></span>
                <span className="text-[17px]">{usd(Number(l.p.price_usd) * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="m-0 mt-4 flex flex-col gap-2 text-[16px]">
            <div className="flex justify-between"><dt className="text-ash">Subtotal</dt><dd className="m-0">{usd(sub)}</dd></div>
            <div className="flex justify-between"><dt className="text-ash">Shipping</dt><dd className="m-0">{usd(o.shipping)}</dd></div>
            <div className="flex justify-between border-t border-line2 pt-3 text-[20px]"><dt>Total</dt><dd className="m-0">{usd(orderTotal(o))} USD</dd></div>
          </dl>
        </section>
        <div className="flex flex-col gap-4">
          <section className="rounded-[28px] bg-moss p-7"><h2 className="m-0 mb-3 text-[22px] font-light">Delivery</h2><p className="m-0 text-[16px] leading-relaxed text-body">Sample Customer<br />123 Example Street<br />Miami, FL 33101<br />United States</p></section>
          <section className="rounded-[28px] bg-moss p-7"><h2 className="m-0 mb-3 text-[22px] font-light">Payment</h2><p className="m-0 text-[16px] leading-relaxed text-body">Card<br /><span className="text-ash">Status: paid</span></p></section>
        </div>
      </div>
    </div>
  );
}
