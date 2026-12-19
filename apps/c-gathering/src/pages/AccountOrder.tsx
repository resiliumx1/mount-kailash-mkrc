import { Link, useParams } from "react-router-dom";
import { I, cx } from "../components/ui";
import { SampleBanner } from "../components/Sample";
import { SAMPLE_USER, orderTotal, useSample } from "../lib/sample";
import { fmtLong, usd, useTitle } from "../lib/util";

const STEPS = ["Order placed", "Processing", "Shipped", "Delivered"];
const AT: Record<string, number> = { processing: 1, shipped: 2, delivered: 3 };

export default function AccountOrder() {
  const { orderNumber } = useParams();
  const { orders } = useSample();
  const o = orders.find((x) => x.number === orderNumber);
  useTitle(`Order ${orderNumber ?? ""} | Mount Kailash`);

  if (!o) {
    return (
      <section className="wrap flex min-h-[60vh] flex-col justify-center gap-6 py-16">
        <span className="eyebrow">My orders</span>
        <h1 className="h-hero m-0">Order <i className="text-gold">not found.</i></h1>
        <p className="lede m-0 max-w-lg">We couldn't find an order with that number on your account. In this preview, only the sample orders exist.</p>
        <Link to="/account/orders" className="btn btn-gold w-fit">Back to my orders {I.arrow({ size: 16 })}</Link>
      </section>
    );
  }
  const at = AT[o.status];
  const sub = o.items.reduce((s, x) => s + (x.p.price_usd ?? 0) * x.qty, 0);
  return (
    <section className="wrap flex flex-col gap-6 pb-24 pt-10 lg:pt-14">
      <Link to="/account/orders" className="link-u inline-flex w-fit items-center gap-2 text-[15px]">{I.arrowL({ size: 14 })} Back to my orders</Link>
      <div>
        <span className="eyebrow">Order number</span>
        <h1 className="m-0 mt-2 font-mono text-[clamp(30px,4vw,52px)] font-normal tracking-wider text-gold">{o.number}</h1>
        <p className="mt-2 text-mist">Placed on {fmtLong(o.date)}</p>
      </div>
      <SampleBanner />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="rounded-[24px] border border-cream/15 p-6 sm:p-8">
            <h2 className="m-0 font-serif text-[28px] font-normal">Order status</h2>
            <ol className="m-0 mt-6 grid list-none grid-cols-2 gap-x-2 gap-y-4 p-0 sm:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex flex-col gap-2">
                  <span className={cx("h-1.5 rounded-full", i <= at ? "bg-gold" : "bg-cream/15")} />
                  <span className={cx("flex items-center gap-2 text-[13px] sm:text-[14px]", i <= at ? "text-cream" : "text-mist")}>{i === at && <span className="dot" />}{s}</span>
                </li>
              ))}
            </ol>
            {o.tracking && <p className="mt-5 text-[15px] text-mist">Tracking: <span className="font-mono text-cream">{o.tracking.no}</span> ({o.tracking.carrier})</p>}
          </div>
          <div className="rounded-[24px] bg-cream-card p-6 text-green sm:p-8">
            <h2 className="m-0 font-serif text-[28px] font-normal">Items</h2>
            <ul className="m-0 mt-4 list-none p-0">
              {o.items.map((x) => (
                <li key={x.p.id} className="flex items-center gap-4 border-b border-green/10 py-3">
                  <span className="h-16 w-16 flex-none overflow-hidden rounded-full bg-white">{x.p.image_url && <img decoding="async" src={x.p.image_url} alt="" className="h-full w-full object-contain p-1.5" />}</span>
                  <span className="flex-1"><Link to={`/shop/${x.p.slug}`} className="font-serif text-[22px] leading-tight hover:underline">{x.p.name}</Link><span className="block text-[14px] text-ink-mute">Qty: {x.qty} · {usd(x.p.price_usd ?? 0)} each</span></span>
                  <span>{usd((x.p.price_usd ?? 0) * x.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="m-0 mt-4 grid gap-1 text-[15px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="m-0">{usd(sub)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd className="m-0">{o.shipping ? usd(o.shipping) : "Pickup"}</dd></div>
              <div className="flex justify-between font-serif text-[24px]"><dt>Total</dt><dd className="m-0">{usd(orderTotal(o))}</dd></div>
            </dl>
          </div>
        </div>
        <aside className="flex flex-col gap-6">
          <div className="rounded-[24px] border border-cream/15 p-6">
            <h2 className="m-0 font-serif text-[24px] font-normal">Delivery</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mist">{SAMPLE_USER.name}<br />1 Sample Street<br />Castries<br />Saint Lucia</p>
          </div>
          <div className="rounded-[24px] border border-cream/15 p-6">
            <h2 className="m-0 font-serif text-[24px] font-normal">Payment</h2>
            <p className="mt-3 text-[15px] text-mist">Card<br />Status: {o.payment}<br /><span className="font-mono">SAMPLE-TXN</span></p>
          </div>
        </aside>
      </div>
    </section>
  );
}
