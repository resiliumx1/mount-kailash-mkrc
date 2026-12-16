import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { media, site, sm } from "@shared/lib/site";
import { Btn, Eyebrow, Embers, Plate, PreviewRibbon, useTitle } from "../lib/ui";
import { ICheck } from "../lib/icons";

type Saved = { lines: { id: string; q: number }[]; email: string; name: string; shipping: number; method: string };

export default function OrderConfirmation() {
  const { orderNumber = "" } = useParams();
  useTitle(`Order ${orderNumber} | Mount Kailash`);
  const products = useProducts();
  const { lines: cart, clear, format, price } = useStore();
  const [saved] = useState<Saved | null>(() => { try { return JSON.parse(sessionStorage.getItem("mk-a-preview-order") || "null"); } catch { return null; } });
  // The preview checkout hands the cart over here, then empties it like the live flow does.
  useEffect(() => { if (saved && cart.length) clear(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const rows = useMemo(() => saved ? saved.lines.map((l) => ({ product: products.find((p) => p.id === l.id)!, quantity: l.q })).filter((l) => l.product) : cart, [saved, products, cart]);
  const sub = rows.reduce((s, l) => s + price(l.product) * l.quantity, 0);
  const ship = saved?.shipping ?? 0;

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="heat absolute inset-x-0 top-0 h-[520px]" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,120,40,0.22), transparent 60%)" }} />
      <Embers count={12} />
      <div className="wrap relative grid gap-12 pb-24 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
        <div className="flex flex-col gap-6">
          <span className="fade grid h-16 w-16 place-items-center rounded-full bg-ember text-coal shadow-[0_0_60px_rgba(232,163,107,.5)]"><ICheck size={30} /></span>
          <Eyebrow>Order received</Eyebrow>
          <h1 className="m-0 text-[clamp(48px,6.5vw,104px)] font-light leading-[0.95] tracking-[-0.03em]">Thank you for your order.</h1>
          <p className="m-0 max-w-lg text-[19px] leading-relaxed text-body">Your payment was received and your order is now being prepared{saved?.email ? <>. A confirmation email is on its way to <strong className="font-medium text-cream">{saved.email}</strong>.</> : "."}</p>
          <div className="w-fit rounded-2xl border border-line2 px-6 py-4"><span className="block text-[13px] uppercase tracking-[0.16em] text-stone">Order number</span><span className="font-mono text-[24px] tracking-wide">{orderNumber}</span></div>
          {orderNumber.startsWith("PREVIEW") && <PreviewRibbon>Preview order: nothing was charged or sent. On the live site this page also offers ebook downloads for digital items.</PreviewRibbon>}
          <div className="flex flex-wrap gap-3"><Btn to="/shop" v="ghost">Continue shopping</Btn><Btn to="/account">View my orders</Btn></div>
          <p className="m-0 text-[15px] text-stone">Questions? Contact us at <a className="link-u" href={`mailto:${site.serviceEmail}`}>{site.serviceEmail}</a></p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="rounded-[28px] bg-moss p-6 sm:p-8">
            <h2 className="m-0 mb-5 text-[26px] font-light">What is coming</h2>
            {rows.length ? (
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {rows.map(({ product: p, quantity }) => (
                  <li key={p.id} className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:gap-4"><Plate p={p} size="thumb" /><span className="text-[17px]">{p.name} <span className="text-ash">×{quantity}</span></span><span>{format(price(p) * quantity)}</span></li>
                ))}
                <li className="flex justify-between border-t border-line2 pt-4 text-ash"><span>Delivery{saved?.method ? ` (${saved.method === "international" ? "international" : saved.method === "local" ? "Saint Lucia" : "pickup"})` : ""}</span><span>{ship ? format(ship) : "Free"}</span></li>
                <li className="flex items-baseline justify-between"><span className="text-[18px]">Total</span><span className="text-[30px] font-light">{format(sub + ship)}</span></li>
              </ul>
            ) : <p className="m-0 text-ash">Your order details appear in your confirmation email.</p>}
          </div>
          <div className="ph rounded-[28px]"><img src={sm(media.handsChoppingChives)} alt="Hands chopping herbs on a wooden board" className="aspect-[16/9] w-full rounded-[28px] object-cover" /></div>
        </div>
      </div>
    </section>
  );
}
