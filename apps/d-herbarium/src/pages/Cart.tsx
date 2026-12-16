import { Link } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { site } from "@shared/lib/site";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { splitName, useCatalogue } from "@/lib/catalog";
import { useTitle } from "@/lib/hooks";
import { MiniPlate } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { Crumbs, FDA, Icon, Qty, Reveal } from "@/components/ui";

export default function Cart() {
  useTitle("Your cart | Mount Kailash");
  const { lines, count, subtotal, format, price, setQty, remove, currency } = useStore();
  const { no } = useCatalogue();
  const other = currency === "USD" ? `EC$${(subtotal * USD_TO_XCD).toFixed(2)}` : `US$${(subtotal / USD_TO_XCD).toFixed(2)}`;

  if (!lines.length) return (
    <section className="wrap grid min-h-[68vh] items-center gap-10 py-16 md:grid-cols-[1fr_1.2fr]">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[340px] bg-card p-6 shadow-[0_20px_40px_rgba(29,42,34,.12)]">
        <span className="tape -top-2.5 left-1/2 -translate-x-1/2" aria-hidden />
        <Botanical kind="sprig" seed={31} className="h-[86%] w-full text-ink/70" sway />
        <p className="mt-2 border-t border-ink pt-2 font-mono text-[12px] text-ink-soft">Sheet blank · awaiting specimens</p>
      </div>
      <div className="flex flex-col gap-5">
        <span className="eyebrow">Cart · 0 items</span>
        <h1 className="h-display text-[clamp(46px,6vw,88px)]">Your cart is empty</h1>
        <p className="lede">Your healing journey starts here. Browse the cabinet by need or by form, or ask the herbalist which formula suits you.</p>
        <div className="flex flex-wrap gap-3"><Link to="/shop" className="btn-ink">Shop the collection</Link><Link to="/the-answer" className="btn-line">Start with The Answer</Link></div>
      </div>
    </section>
  );

  return (
    <section className="wrap pb-24 pt-4">
      <Crumbs items={[{ to: "/", label: "Home" }, { to: "/shop", label: "Shop" }, { label: "Cart" }]} />
      <div className="mb-10 mt-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="h-display text-[clamp(46px,6vw,92px)]">Your cart</h1>
        <span className="font-mono text-[14px] text-ink-soft">{count} item{count === 1 ? "" : "s"} · {lines.length} specimen{lines.length === 1 ? "" : "s"}</span>
      </div>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_400px]">
        <ol className="border-t border-ink">
          {lines.map(({ product: p, quantity }, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.04} className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-ink/30 py-6 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-x-5">
              <Link to={`/shop/${p.slug}`} aria-hidden tabIndex={-1}><MiniPlate p={p} size={72} /></Link>
              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="font-mono text-[12px] text-ink-soft">No. {no(p)}</span>
                <Link to={`/shop/${p.slug}`} className="break-words font-display text-[22px] leading-tight hover:text-moss sm:text-[24px]">{splitName(p.name).common}</Link>
                <span className="break-words font-mono text-[13px] text-ink-soft">{format(price(p))} each{p.size_info ? ` · ${p.size_info}` : ""}</span>
                {p.short_description && <p className="line-clamp-2 max-w-[520px] text-[15px] text-ink-soft">{p.short_description}</p>}
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <Qty value={quantity} onChange={(n) => setQty(p.id, n)} label={p.name} />
                  <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from your cart`} className="min-h-[44px] shrink-0 px-1 text-[15px] text-seal underline underline-offset-4">Remove</button>
                </div>
              </div>
              <span className="col-span-2 text-right font-mono text-[20px] sm:col-span-1">{format(price(p) * quantity)}</span>
            </Reveal>
          ))}
        </ol>
        <aside className="lg:sticky lg:top-[96px]" aria-label="Order summary">
          <div className="relative bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)] sm:p-7">
            <span className="tape -top-2.5 left-8" aria-hidden />
            <p className="tag-mono text-seal">Order summary</p>
            <dl className="mt-4 font-mono text-[14px]">
              <div className="flex justify-between border-b border-dashed border-ink/40 py-2.5"><dt>Subtotal</dt><dd>{format(subtotal)}</dd></div>
              <div className="flex justify-between gap-3 border-b border-dashed border-ink/40 py-2.5"><dt>Delivery</dt><dd className="text-right text-ink-soft">Chosen at checkout</dd></div>
              <div className="flex items-baseline justify-between py-3"><dt className="font-sans text-[18px] font-medium">Total</dt><dd className="text-right"><span className="block text-[26px]">{format(subtotal)}</span><span className="text-[12px] text-ink-soft">≈ {other}</span></dd></div>
            </dl>
            <Link to="/checkout" className="btn-ink mt-3 w-full">Proceed to checkout <Icon.arrow className="h-5 w-5" /></Link>
            <a href={site.whatsappLink("Hi, I'm ready to checkout but have a question about my order.")} target="_blank" rel="noreferrer" className="btn-line mt-2.5 w-full"><Icon.whatsapp className="h-5 w-5" />Order via WhatsApp</a>
          </div>
          <div className="mt-5 border border-ink p-5" aria-labelledby="cart-ship">
            <h2 id="cart-ship" className="tag-mono text-ink">Delivery options</h2>
            <ul className="mt-3 flex flex-col gap-2.5 text-[15px] leading-[1.5]">
              {delivery.options.map((o) => <li key={o.id} className="flex flex-wrap justify-between gap-x-3"><span>{o.label}</span><span className="font-mono text-[14px]">{o.price}</span></li>)}
            </ul>
            <p className="mt-3 text-[14px] leading-[1.55] text-ink-soft">{delivery.defaultNote}</p>
            <h2 className="tag-mono mt-5 text-ink">Returns</h2>
            <p className="mt-2 break-words text-[14px] leading-[1.55] text-ink-soft">{returnsPolicy.short}</p>
            <p className="mt-3 text-[14px]"><Link to="/terms-and-conditions#shipping" className="link-u">Shipping terms</Link> · <Link to="/terms-and-conditions#returns" className="link-u">Returns policy</Link></p>
          </div>
          <Link to="/shop" className="mt-5 inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4"><Icon.back className="h-4 w-4" />Continue browsing</Link>
          <FDA className="mt-4" />
        </aside>
      </div>
    </section>
  );
}
