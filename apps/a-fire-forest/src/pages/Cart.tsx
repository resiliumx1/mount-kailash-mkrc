import { Link } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { media, site, sm } from "@shared/lib/site";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { Btn, Eyebrow, Fda, Plate, ProductCard, useTitle } from "../lib/ui";
import { ILock, IMinus, IPlus, IShield, ITrash, ITruck, IWhatsApp } from "../lib/icons";
import { useProducts } from "@shared/lib/data";

export default function Cart() {
  useTitle("Your cart | Mount Kailash");
  const { lines, count, subtotal, format, price, setQty, remove, currency } = useStore();
  const products = useProducts();
  const alt = currency === "USD" ? `EC$${lines.reduce((s, l) => s + Number(l.product.price_xcd ?? (l.product.price_usd ?? 0) * 2.7) * l.quantity, 0).toFixed(2)}` : `US$${lines.reduce((s, l) => s + Number(l.product.price_usd ?? 0) * l.quantity, 0).toFixed(2)}`;

  if (!lines.length) return (
    <>
      <section className="wrap grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>Your cart</Eyebrow>
          <h1 className="m-0 text-[clamp(52px,7vw,112px)] font-light leading-[0.92] tracking-[-0.035em]">The pot is still empty.</h1>
          <p className="m-0 max-w-md text-[19px] leading-relaxed text-body">Your healing journey starts here. Browse the remedies, or ask the herbalist where to begin.</p>
          <div className="flex flex-wrap gap-3"><Btn to="/shop">Browse remedies</Btn><Btn href={site.whatsappLink()} ext v="ghost">Ask the herbalist</Btn></div>
        </div>
        <div className="ph hidden h-[520px] rounded-[260px_260px_28px_28px] lg:block"><img src={sm(media.splitPeaPot)} alt="A pot of split peas with bay leaves" className="kb h-full w-full rounded-[260px_260px_28px_28px] object-cover" /></div>
      </section>
      <section className="wrap pb-24"><h2 className="m-0 mb-7 text-[32px] font-light">Often started with</h2><div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{products.filter((p) => p.is_featured).slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div></section>
    </>
  );

  return (
    <section className="wrap pb-24 pt-6 lg:pt-12">
      <Eyebrow>Your cart</Eyebrow>
      <h1 className="m-0 mb-10 mt-3 text-[clamp(40px,6vw,96px)] font-light leading-none tracking-[-0.03em]">{count} {count === 1 ? "remedy" : "remedies"} in your cart</h1>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
        <ul className="m-0 list-none border-t border-line p-0">
          {lines.map(({ product: p, quantity }) => (
            <li key={p.id} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 border-b border-line py-6 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-7">
              <Link to={`/shop/${p.slug}`} aria-label={p.name}><Plate p={p} size="thumb" /></Link>
              <div className="flex min-w-0 flex-col gap-2">
                <Link to={`/shop/${p.slug}`} className="text-[clamp(20px,5vw,24px)] font-light leading-tight no-underline [overflow-wrap:anywhere] hover:text-ember">{p.name}</Link>
                <span className="text-[15px] text-stone">{format(price(p))} each{p.size_info ? ` · ${p.size_info}` : ""}</span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <div className="flex items-center rounded-full border border-line2" role="group" aria-label={`Quantity of ${p.name}`}>
                    <button type="button" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.id, quantity - 1)} className="grid h-11 w-11 place-items-center hover:text-ember"><IMinus size={16} /></button>
                    <span className="min-w-[24px] text-center">{quantity}</span>
                    <button type="button" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.id, quantity + 1)} className="grid h-11 w-11 place-items-center hover:text-ember"><IPlus size={16} /></button>
                  </div>
                  <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from cart`} className="flex min-h-[44px] shrink-0 items-center gap-1.5 px-1 text-[15px] text-ash hover:text-[#f0a08a]"><ITrash size={17} /> Remove</button>
                </div>
              </div>
              <span className="col-start-2 text-[22px] font-light sm:col-start-3 sm:row-start-1 sm:text-right">{format(price(p) * quantity)}</span>
            </li>
          ))}
        </ul>
        <aside className="h-fit min-w-0 rounded-[28px] bg-moss p-5 sm:p-7 lg:sticky lg:top-[110px]">
          <h2 className="m-0 mb-5 text-[28px] font-light">Order summary</h2>
          <dl className="m-0 flex flex-col gap-3 text-[17px]">
            <div className="flex justify-between"><dt className="text-ash">Subtotal</dt><dd className="m-0">{format(subtotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ash">Delivery</dt><dd className="m-0 text-right text-ash">Chosen at checkout</dd></div>
            <div className="mt-2 flex items-baseline justify-between border-t border-line2 pt-4"><dt>Total before delivery</dt><dd className="m-0 text-right"><span className="text-[32px] font-light">{format(subtotal)}</span><br /><span className="text-[14px] text-stone">{alt}</span></dd></div>
          </dl>
          {/* Shipping and returns, visible before payment (review S5). */}
          <div className="mt-6 flex flex-col gap-3 rounded-[20px] bg-night p-5">
            <p className="m-0 flex items-center gap-2 text-[16px]"><ITruck size={18} className="text-ember" /> Delivery options</p>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
              {delivery.options.map((o) => <li key={o.id} className="flex flex-wrap justify-between gap-x-3"><span className="text-body">{o.label}</span><span className="text-cream">{o.price}</span></li>)}
            </ul>
            <p className="m-0 text-[14px] leading-relaxed text-ash">{delivery.defaultNote}</p>
            <p className="m-0 flex items-start gap-2 border-t border-line pt-3 text-[14px] leading-relaxed text-body"><IShield size={16} className="mt-0.5 shrink-0 text-ember" /><span>{returnsPolicy.short}</span></p>
            <p className="m-0 flex flex-wrap gap-x-4 text-[14px]"><Link to="/terms-and-conditions#shipping" className="link-u inline-flex min-h-[44px] items-center">Shipping details</Link><Link to="/terms-and-conditions#returns" className="link-u inline-flex min-h-[44px] items-center">Returns policy</Link></p>
          </div>
          <Btn to="/checkout" size="lg" className="mt-6 w-full">Proceed to checkout</Btn>
          <p className="m-0 mt-3 flex items-center justify-center gap-2 text-[14px] text-stone"><ILock size={15} /> Secure checkout</p>
          <a href={site.whatsappLink("Hi, I'm ready to checkout but have a question about my order.")} target="_blank" rel="noreferrer" className="btn-ghost mt-5 flex min-h-[50px] items-center justify-center gap-2 rounded-full text-[16px] no-underline"><IWhatsApp size={20} /> Order via WhatsApp</a>
          <Link to="/shop" className="link-u mt-3 block text-center text-[15px]">Continue shopping</Link>
        </aside>
      </div>
      <Fda className="mt-12 max-w-3xl" />
    </section>
  );
}
