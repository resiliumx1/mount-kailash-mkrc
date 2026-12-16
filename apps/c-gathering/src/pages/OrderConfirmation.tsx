import { Link, useParams } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { useStore } from "@shared/lib/store";
import { I, Words } from "../components/ui";
import { useTitle } from "../lib/util";

type Snap = { number: string; name: string; email: string; method: string; currency: string; lines: { id: string; slug: string; name: string; qty: number; each: number; image: string | null }[]; subtotal: number; ship: number; total: number };

export default function OrderConfirmation() {
  useTitle("Thank you for your order | Mount Kailash");
  const { orderNumber } = useParams();
  const { lines, price, subtotal, format } = useStore();
  let snap: Snap | null = null;
  try { snap = JSON.parse(sessionStorage.getItem("mk-c-last-order") || "null"); } catch { /* ignore */ }
  const items = snap?.lines ?? lines.map((l) => ({ id: l.productId, slug: l.product.slug, name: l.product.name, qty: l.quantity, each: price(l.product), image: l.product.image_url }));
  const money = (n: number) => (snap ? `${snap.currency === "XCD" ? "EC$" : "US$"}${n.toFixed(2)}` : format(n));

  return (
    <div>
      <section className="wrap grid items-end gap-12 pb-16 pt-12 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 px-3 py-1 text-[13px] uppercase tracking-[0.18em] text-gold"><span className="dot" /> Preview order</span>
          <h1 className="h-hero m-0"><Words text="Thank you for" /> <Words text="your order." italicFrom={0} /></h1>
          <p className="lede m-0 max-w-lg">
            {snap?.name ? `${snap.name.split(" ")[0]}, on` : "On"} the live site your payment would now be received and your order prepared on the mountain.
            {snap?.email ? <> A confirmation email would go to <b className="font-medium text-cream">{snap.email}</b>.</> : null}
          </p>
          <div className="w-fit rounded-2xl border border-cream/25 px-6 py-4">
            <span className="block text-[12px] uppercase tracking-[0.2em] text-mist">Order number</span>
            <span className="font-mono text-[22px] tracking-wider text-gold">{orderNumber ?? "—"}</span>
          </div>
        </div>
        <figure className="m-0">
          <img decoding="async" src={sm(media.chefFoldingPatties)} alt="The chef smiling as he folds patties" className="aspect-[4/5] w-full rounded-photo object-cover" />
          <figcaption className="mt-2 text-[14px] text-mist-dim">Packed by hand, the same hands that cook for the retreat.</figcaption>
        </figure>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div>
            <h2 className="m-0 font-serif text-[40px]">What you're taking home</h2>
            {items.length ? (
              <ul className="m-0 mt-6 list-none border-t border-green/15 p-0">
                {items.map((l) => (
                  <li key={l.id} className="flex items-center gap-5 border-b border-green/15 py-4">
                    <span className="h-16 w-16 flex-none overflow-hidden rounded-full bg-white">{l.image && <img decoding="async" src={l.image} alt="" className="h-full w-full object-contain p-1.5" />}</span>
                    <Link to={`/shop/${l.slug}`} className="flex-1 font-serif text-[24px] leading-tight hover:underline">{l.name}</Link>
                    <span className="text-[15px] text-ink-soft">× {l.qty}</span>
                    <span className="w-24 text-right text-[16px]">{money(l.each * l.qty)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[17px] text-ink-soft">This preview order has no items to show. Add something from the apothecary and run through checkout to see it here.</p>
            )}
          </div>
          <aside className="flex flex-col gap-4">
            <dl className="m-0 grid gap-2 rounded-[24px] bg-white/60 p-6 text-[16px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="m-0">{money(snap?.subtotal ?? subtotal)}</dd></div>
              {snap && <div className="flex justify-between"><dt>Shipping</dt><dd className="m-0">{snap.ship ? money(snap.ship) : snap.method === "pickup" ? "Pickup, free" : "Free"}</dd></div>}
              <div className="mt-2 flex justify-between border-t border-green/15 pt-3 font-serif text-[28px]"><dt>Total</dt><dd className="m-0">{money(snap?.total ?? subtotal)}</dd></div>
            </dl>
            <p className="m-0 text-[15px] text-ink-soft">Keep this order number. You can look up your order any time from your account.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="btn-ghost-dark">Continue shopping</Link>
              <Link to="/account" className="btn-green">View my orders</Link>
            </div>
            <p className="m-0 text-[14px] text-ink-mute">Questions? <a className="underline" href={`mailto:${site.infoEmail}`}>{site.infoEmail}</a></p>
          </aside>
        </div>
      </section>
      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <p className="m-0 max-w-xl font-serif text-[clamp(28px,3vw,44px)] leading-tight">While it travels, <i className="text-gold">sit with Priest Kailash</i> or watch a free teaching.</p>
        <div className="flex flex-wrap gap-3"><Link to="/consultations" className="btn-gold">Book a consultation</Link><Link to="/webinars" className="btn-ghost">{I.play({ size: 16 })} Webinars</Link></div>
      </section>
    </div>
  );
}
