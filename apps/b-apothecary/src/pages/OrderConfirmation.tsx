import { Link, useParams } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { site } from "@shared/lib/site";
import { delivery } from "@shared/lib/policy";
import { Plate, PreviewBadge, Reveal } from "../components/bits";
import { Icon } from "../components/Icon";
import { LAST_ORDER_KEY } from "./Checkout";
import { useProductMeta, useTitle } from "../lib/ui";

type Order = { number: string; name: string; email: string; method: string; subtotal: number; shipping: number; total: number; lines: { id: string; slug: string; name: string; image: string | null; qty: number; each: number }[] };

export default function OrderConfirmation() {
  const { orderNumber } = useParams();
  useTitle("Thank you for your order");
  const { format } = useStore();
  const products = useProducts();
  const { pal } = useProductMeta();
  let order: Order | null = null;
  try { order = JSON.parse(sessionStorage.getItem(LAST_ORDER_KEY) || "null"); } catch { /* */ }
  if (order && order.number !== orderNumber) order = null;
  const colours = ["#E8B84B", "#2BA6C9", "#D4607A", "#4E9A4F", "#7E6BB0", "#E08A2E"];

  return (
    <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-12 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-[#DDF0DA] p-8 sm:p-12">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 flex gap-3 opacity-90">
          {colours.map((c, i) => <span key={c} className="bob block h-16 w-16 rounded-full sm:h-24 sm:w-24" style={{ background: c, animationDelay: `${i * 0.4}s`, transform: `translateY(${(i % 2) * 40}px)` }} />)}
        </div>
        <div className="relative flex max-w-[620px] flex-col gap-5">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-deep text-white"><Icon name="check" size={28} stroke={2.4} /></span>
          <h1 className="h-xl m-0 text-[clamp(44px,6vw,80px)]">Thank you for your order{order?.name ? `, ${order.name.split(" ")[0]}` : ""}.</h1>
          <p className="lede m-0">On the live site this is where your paid order is confirmed. This preview took no payment.</p>
          <div className="flex flex-col gap-1 self-start rounded-2xl bg-white px-5 py-4"><span className="eyebrow text-muted">Order number</span><span className="font-mono text-[22px]">{orderNumber ?? "—"}</span></div>
          <PreviewBadge className="self-start bg-white/60" />
        </div>
      </Reveal>

      {order && order.lines.length > 0 && (
        <section className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="m-0 mb-4 text-[28px] font-normal">What’s on its way</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {order.lines.map((l) => {
                const p = products.find((x) => x.id === l.id);
                const c = p ? pal(p) : { tint: "#F4EFEA" };
                return (
                  <li key={l.id} className="flex items-center gap-4 rounded-[20px] border border-sand bg-white p-3">
                    <span className="flex-none rounded-2xl p-1.5" style={{ background: c.tint }}><Plate src={l.image} alt="" tint="transparent" ratio="1" className="w-16" imgClass="w-full" round="rounded-xl" /></span>
                    <Link to={`/shop/${l.slug}`} className="flex-1 text-[17px] no-underline hover:text-leaf">{l.name} <span className="text-muted">× {l.qty}</span></Link>
                    <span className="pr-2 tabular-nums">{format(l.each * l.qty)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col gap-3 self-start rounded-[24px] bg-deep p-6 text-cream">
            <span className="flex justify-between"><span>Items</span><span className="tabular-nums">{format(order.subtotal)}</span></span>
            <span className="flex justify-between gap-3 text-[#c9d6ce]"><span>{delivery.options.find((o) => o.id === order.method)?.label ?? "Delivery"}</span><span className="tabular-nums">{order.shipping ? format(order.shipping) : "Free"}</span></span>
            <span className="h-px bg-cream/20" />
            <span className="flex justify-between text-[22px]"><span>Total</span><span className="tabular-nums">{format(order.total)}</span></span>
            {order.email && <span className="text-[14px] text-[#c9d6ce]">On the live site a confirmation email goes to {order.email}.</span>}
          </div>
        </section>
      )}
      {!order && <p className="mt-8 text-[17px] text-moss">Keep this order number. You can look up your order anytime from your account.</p>}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/shop" className="btn-line">Continue shopping</Link>
        <Link to="/account/orders" className="btn-deep">View my orders</Link>
      </div>
      <p className="mt-8 text-[15px] text-muted">Questions? Contact us at <a href={`mailto:${site.serviceEmail}`} className="underline">{site.serviceEmail}</a></p>
    </div>
  );
}
