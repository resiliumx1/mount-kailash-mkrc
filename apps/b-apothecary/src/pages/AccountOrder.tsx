import { Link, useParams } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { site } from "@shared/lib/site";
import { SECTION } from "../lib/colour";
import { useProductMeta, useTitle, fmtDate } from "../lib/ui";
import { useSampleOrders, STATUS_COL } from "../lib/sample";
import { Icon } from "../components/Icon";
import { Plate } from "../components/bits";
import { SampleBanner } from "./Account";

const C = SECTION.account;
const STEPS = ["Placed", "Being prepared", "Shipped", "Delivered"];

export default function AccountOrder() {
  const { orderNumber } = useParams();
  useTitle(`Order ${orderNumber ?? ""}`);
  const orders = useSampleOrders();
  const { price, format, currency } = useStore();
  const { pal } = useProductMeta();
  const o = orders.find((x) => x.number === orderNumber);
  const k = currency === "XCD" ? 2.7 : 1;

  if (!o) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-[760px] flex-col items-start justify-center gap-5 px-5 py-20">
        <h1 className="h-lg m-0">Order not found</h1>
        <p className="lede m-0">We couldn't find an order with that number on your account. In this preview, only the sample orders exist.</p>
        <Link to="/account/orders" className="btn btn-deep"><Icon name="back" size={16} /> Back to my orders</Link>
      </div>
    );
  }
  const sub = o.lines.reduce((s, l) => s + price(l.p) * l.qty, 0);
  const at = STEPS.indexOf(o.status);
  return (
    <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-10 sm:px-8">
      <Link to="/account/orders" className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-[15px]" style={{ color: C.ink }}><Icon name="back" size={16} /> Back to my orders</Link>
      <SampleBanner />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="eyebrow text-muted">Order number</span>
          <h1 className="m-0 font-mono text-[clamp(28px,4vw,40px)] font-normal">{o.number}</h1>
          <span className="text-muted">Placed {fmtDate(o.date)}</span>
        </div>
        <span className="rounded-full px-4 py-1.5 text-white" style={{ background: STATUS_COL[o.status] }}>{o.status}</span>
      </div>

      <ol className="m-0 mt-8 grid list-none grid-cols-4 gap-2 p-0" aria-label="Order progress">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-col gap-2">
            <span className="h-2 rounded-full" style={{ background: i <= at ? STATUS_COL[o.status] : "#e6e0d8" }} />
            <span className={`text-[13px] sm:text-[15px] ${i <= at ? "" : "text-muted"}`}>{s}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {o.lines.map((l) => (
            <li key={l.p.id} className="flex items-center gap-4 rounded-[22px] bg-white p-4" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <span className="w-20 shrink-0"><Plate src={l.p.image_url} alt="" tint={pal(l.p).tint} ratio="1/1" /></span>
              <span className="flex flex-1 flex-col"><Link to={`/shop/${l.p.slug}`} className="text-[18px] hover:underline">{l.p.name}</Link><span className="text-[14px] text-muted">Qty {l.qty} · {format(price(l.p))} each</span></span>
              <span className="font-mono">{format(price(l.p) * l.qty)}</span>
            </li>
          ))}
        </ul>
        <aside className="flex h-fit flex-col gap-3 rounded-[24px] bg-deep p-6 text-cream">
          <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">{format(sub)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span className="font-mono">{format(o.shipping * k)}</span></div>
          <div className="flex justify-between border-t border-white/15 pt-3 text-[20px]"><span>Total</span><span className="font-mono">{format(sub + o.shipping * k)}</span></div>
          {o.tracking && <div className="rounded-[16px] bg-white/10 p-4 text-[15px]">Tracking: {o.carrier} {o.tracking} <span className="text-cream/70">(sample)</span></div>}
          <a href={site.whatsappLink(`Hello, I have a question about order ${o.number}.`)} target="_blank" rel="noreferrer" className="btn mt-2 bg-cream text-deep">Ask about this order</a>
        </aside>
      </div>
    </div>
  );
}
