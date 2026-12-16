import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { media, site, sm } from "@shared/lib/site";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { I, ProductCard, ProductPlate } from "../components/ui";
import { useTitle } from "../lib/util";

export default function Cart() {
  useTitle("Your cart | Mount Kailash");
  const { lines, count, subtotal, format, price, setQty, remove, currency } = useStore();
  const products = useProducts();
  const suggestions = products.filter((p) => p.is_featured && !lines.some((l) => l.productId === p.id)).slice(0, 4);
  const other = currency === "XCD" ? `US$${lines.reduce((s, l) => s + (l.product.price_usd ?? 0) * l.quantity, 0).toFixed(2)}` : `EC$${lines.reduce((s, l) => s + (l.product.price_xcd ?? 0) * l.quantity, 0).toFixed(2)}`;

  if (!lines.length) {
    return (
      <div>
        <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.1fr] lg:py-24">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Your cart</span>
            <h1 className="h-hero m-0">Your cart is <i className="text-gold">empty.</i></h1>
            <p className="lede m-0 max-w-md">Your healing journey starts here. Take something home from the apothecary, or ask the team which bottle is right for you.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="btn-gold">Visit the apothecary</Link>
              <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} Ask the team</a>
            </div>
          </div>
          <img src={sm(media.kitchenChefsPatties)} alt="Two chefs sharing patties in the open-air kitchen" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-photo object-cover" />
        </section>
        {suggestions.length > 0 && (
          <section className="wrap pb-24">
            <h2 className="h-sub m-0 mb-8">Most often taken home</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{suggestions.map((p) => <ProductCard key={p.id} p={p} compact />)}</div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="wrap pb-24 pt-8">
      <Link to="/shop" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-mist hover:text-gold">{I.arrowL({ size: 16 })} Keep shopping</Link>
      <h1 className="mt-4 font-serif text-[clamp(52px,7vw,112px)] font-normal leading-[0.92]">Your cart <i className="text-gold">({count})</i></h1>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <ul className="m-0 list-none border-t border-cream/20 p-0">
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <motion.li key={l.productId} layout exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-cream/20 py-6 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-8">
                <Link to={`/shop/${l.product.slug}`} aria-label={l.product.name}><ProductPlate p={l.product} shape="arch" className="aspect-[4/5] w-full" /></Link>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <Link to={`/shop/${l.product.slug}`} className="break-words font-serif text-[26px] leading-tight hover:text-gold sm:text-[32px]">{l.product.name}</Link>
                  <span className="break-words text-[15px] text-mist">{format(price(l.product))} each{l.product.size_info ? ` · ${l.product.size_info}` : ""}</span>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <div className="flex items-center rounded-full border border-cream/25" role="group" aria-label={`Quantity of ${l.product.name}`}>
                      <button type="button" onClick={() => setQty(l.productId, l.quantity - 1)} aria-label={`Decrease quantity of ${l.product.name}`} className="grid h-11 w-11 place-items-center hover:text-gold">{I.minus({ size: 16 })}</button>
                      <span className="w-7 text-center">{l.quantity}</span>
                      <button type="button" onClick={() => setQty(l.productId, l.quantity + 1)} aria-label={`Increase quantity of ${l.product.name}`} className="grid h-11 w-11 place-items-center hover:text-gold">{I.plus({ size: 16 })}</button>
                    </div>
                    <button type="button" onClick={() => remove(l.productId)} aria-label={`Remove ${l.product.name} from cart`} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-cream/25 px-4 text-[15px] text-cream hover:border-gold hover:text-gold">{I.close({ size: 14 })} Remove</button>
                  </div>
                  <span className="mt-2 font-serif text-[26px] sm:hidden">{format(price(l.product) * l.quantity)}</span>
                </div>
                <span className="hidden font-serif text-[30px] sm:block">{format(price(l.product) * l.quantity)}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <aside className="lg:sticky lg:top-[92px] lg:self-start">
          <div className="on-cream rounded-[28px] bg-cream p-7 text-green sm:p-8">
            <h2 className="m-0 font-serif text-[34px]">Order summary</h2>
            <dl className="m-0 mt-6 grid gap-3 text-[16px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="m-0">{format(subtotal)}</dd></div>
              <div className="flex justify-between gap-4 text-ink-soft"><dt>Delivery</dt><dd className="m-0 text-right">Chosen at checkout</dd></div>
              <div className="mt-2 flex items-end justify-between border-t border-green/15 pt-4"><dt className="font-serif text-[26px]">Subtotal</dt><dd className="m-0 text-right"><span className="block font-serif text-[34px] leading-none">{format(subtotal)}</span><span className="text-[14px] text-ink-soft">about {other}</span></dd></div>
            </dl>
            <Link to="/checkout" className="btn-green mt-6 w-full">Proceed to checkout {I.arrow({ size: 18 })}</Link>
            <a href={site.whatsappLink("Hi, I'm ready to checkout but have a question about my order.")} target="_blank" rel="noreferrer" className="btn-ghost-dark mt-3 w-full">{I.whatsapp({ size: 18 })} Order via WhatsApp</a>
          </div>
          <section aria-labelledby="ship-h" className="mt-5 rounded-[24px] border border-cream/20 p-6">
            <h2 id="ship-h" className="m-0 font-serif text-[26px]">Delivery and returns</h2>
            <ul className="m-0 mt-4 grid list-none gap-3 p-0 text-[15px]">
              {delivery.options.map((o) => (
                <li key={o.id} className="flex flex-col gap-0.5">
                  <span className="flex flex-wrap justify-between gap-x-3"><b className="font-medium">{o.label}</b><span className="text-gold">{o.price}</span></span>
                  <span className="text-[14px] text-mist">{o.detail}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-4 text-[14px] leading-relaxed text-mist">{delivery.defaultNote}</p>
            <p className="m-0 mt-3 text-[14px] leading-relaxed text-mist">{returnsPolicy.short}</p>
            <p className="m-0 mt-3 flex flex-wrap gap-x-5 text-[14px]"><Link to="/terms-and-conditions#shipping" className="link-u">Shipping terms</Link><Link to="/terms-and-conditions#returns" className="link-u">Returns policy</Link></p>
          </section>
        </aside>
      </div>
    </div>
  );
}
