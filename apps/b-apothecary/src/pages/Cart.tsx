import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { site } from "@shared/lib/site";
import { delivery, returnsPolicy, shopLinks } from "@shared/lib/policy";
import { Plate } from "../components/bits";
import { Icon, WhatsAppIcon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { useProductMeta, useTitle } from "../lib/ui";

export function Steps({ at }: { at: number }) {
  const names = ["Cart", "Details", "Payment"];
  return (
    <ol className="m-0 mb-8 flex list-none flex-wrap gap-2 p-0" aria-label="Checkout steps">
      {names.map((n, i) => {
        const style = i === at ? "bg-deep text-white border-deep" : i < at ? "bg-[#DDF0DA] border-deep text-deep" : "border-deep/40 text-deep/70";
        const inner = <><span className="tabular-nums">{i < at ? <Icon name="check" size={15} /> : i + 1}</span>{n}</>;
        return (
          <li key={n} aria-current={i === at ? "step" : undefined}>
            {i === 0 && at > 0 ? <Link to="/cart" className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-[18px] text-[15px] no-underline ${style}`}>{inner}</Link>
              : <span className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-[18px] text-[15px] ${style}`}>{inner}</span>}
          </li>
        );
      })}
    </ol>
  );
}

export function QtyStepper({ qty, set, name, small = false }: { qty: number; set: (n: number) => void; name: string; small?: boolean }) {
  const s = small ? "h-10 w-10" : "h-11 w-11";
  return (
    <span className="inline-flex items-center rounded-full border border-sand bg-white">
      <button type="button" aria-label={`One fewer ${name}`} onClick={() => set(qty - 1)} className={`grid ${s} place-items-center rounded-full hover:bg-sand`}><Icon name="minus" size={18} /></button>
      <span className="min-w-[24px] text-center tabular-nums">{qty}</span>
      <button type="button" aria-label={`One more ${name}`} onClick={() => set(qty + 1)} className={`grid ${s} place-items-center rounded-full hover:bg-sand`}><Icon name="plus" size={18} /></button>
    </span>
  );
}

export default function Cart() {
  useTitle("Your cart");
  const { lines, count, subtotal, format, price, setQty, remove, currency } = useStore();
  const { pal, tag } = useProductMeta();
  const products = useProducts();
  const other = currency === "USD" ? `EC$${(lines.reduce((s, l) => s + Number(l.product.price_xcd ?? (l.product.price_usd ?? 0) * 2.7) * l.quantity, 0)).toFixed(2)}` : `US$${lines.reduce((s, l) => s + Number(l.product.price_usd ?? 0) * l.quantity, 0).toFixed(2)}`;

  if (!lines.length) {
    const picks = products.filter((p) => p.is_featured).slice(0, 4);
    return (
      <div className="wrap py-14 sm:py-20">
        <div className="flex flex-col items-start gap-5 rounded-[32px] bg-cream p-8 sm:p-14">
          <span className="eyebrow text-muted">Your cart</span>
          <h1 className="h-xl m-0 text-[clamp(44px,6vw,84px)]">Your cart is empty.</h1>
          <p className="lede m-0">Your healing journey starts here. Pick a colour, find your remedy.</p>
          <div className="flex flex-wrap gap-3"><Link to="/shop" className="btn-deep">Back to the shop</Link><Link to={shopLinks.byCondition} className="btn-line">Shop by condition</Link></div>
        </div>
        {picks.length > 0 && <>
          <h2 className="mb-6 mt-14 text-[32px] font-normal">Favourites to start with</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{picks.map((p, i) => <ProductCard key={p.id} p={p} index={i} compact />)}</div>
        </>}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 sm:px-8 lg:px-12">
      <Steps at={0} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="min-w-0">
          <h1 className="m-0 mb-5 text-[clamp(40px,5vw,64px)] font-normal leading-[1.02] tracking-[-0.02em]">Your cart</h1>
          <ul className="m-0 flex list-none flex-col p-0">
            {lines.map((l) => {
              const c = pal(l.product);
              return (
                <li key={l.productId} className="fade flex flex-wrap items-center gap-4 rounded-[20px] border-b border-sand p-3 transition-colors hover:bg-white sm:flex-nowrap sm:gap-[18px] sm:p-4">
                  <Link to={`/shop/${l.product.slug}`} className="flex-none rounded-2xl p-2" style={{ background: c.tint }}>
                    <Plate src={l.product.image_url} alt={l.product.name} tint="transparent" ratio="1" className="w-[72px]" imgClass="w-full" round="rounded-xl" />
                  </Link>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <Link to={`/shop/${l.product.slug}`} className="text-[18px] font-medium no-underline hover:text-leaf">{l.product.name}</Link>
                    <span className="text-[13px] font-medium" style={{ color: c.ink }}>{tag(l.product)}</span>
                    <span className="break-words text-[14px] text-muted">{format(price(l.product))} each{l.product.size_info ? ` · ${l.product.size_info}` : ""}</span>
                  </span>
                  <span className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:w-auto sm:flex-nowrap">
                    <QtyStepper qty={l.quantity} set={(n) => setQty(l.productId, n)} name={l.product.name} />
                    <span className="text-right text-[18px] tabular-nums sm:min-w-[90px]">{format(price(l.product) * l.quantity)}</span>
                    <button type="button" onClick={() => remove(l.productId)} aria-label={`Remove ${l.product.name} from cart`} className="min-h-[44px] flex-none px-1 text-[14px] text-[#8a4a2a] underline">Remove</button>
                  </span>
                </li>
              );
            })}
          </ul>
          <Link to="/shop" className="btn-ghost mt-6 px-0"><Icon name="back" size={18} />Keep shopping</Link>

        </div>

        <aside className="flex flex-col gap-3.5 rounded-[28px] bg-deep p-7 text-cream lg:sticky lg:top-[96px] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <span className="text-[22px]">Order summary</span>
          <span className="flex justify-between text-[17px]"><span>Items ({count})</span><span className="tabular-nums">{format(subtotal)}</span></span>
          <span className="flex justify-between text-[17px] text-[#c9d6ce]"><span>Delivery</span><span>You choose next</span></span>
          <span className="h-px bg-cream/20" />
          <span className="flex items-baseline justify-between text-[24px]"><span>Total</span><span className="tabular-nums">{format(subtotal)}</span></span>
          <span className="-mt-2 text-right text-[14px] text-[#c9d6ce]">{other}</span>
          <Link to="/checkout" className="btn mt-1 min-h-[54px] bg-cream text-[17px] text-deep hover:bg-white">Continue to details<Icon name="arrow" size={18} /></Link>
          <a href={site.whatsappLink("Hi, I'm ready to checkout but have a question about my order.")} target="_blank" rel="noreferrer" className="btn min-h-[48px] border border-cream/30 text-cream hover:bg-cream/10"><WhatsAppIcon size={18} />Order via WhatsApp</a>
          <span className="text-[14px] leading-relaxed text-[#c9d6ce]">Made in Saint Lucia. Not sure what you need? <Link to="/consultations" className="text-cream underline">Book a consultation</Link></span>
        </aside>

          <section aria-labelledby="ship-h" className="rounded-[24px] bg-cream p-6 sm:p-7 lg:col-start-1 lg:-mt-4">
            <h2 id="ship-h" className="m-0 mb-4 text-[22px] font-normal">Delivery and returns, before you pay</h2>
            <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
              {delivery.options.map((o) => (
                <li key={o.id} className="flex flex-col gap-1 rounded-[18px] bg-white p-4">
                  <span className="text-[16px] font-medium">{o.label}</span>
                  <span className="text-[15px]">{o.price}</span>
                  <span className="text-[14px] leading-snug text-muted">{o.detail}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-4 text-[15px] leading-relaxed text-moss">{delivery.defaultNote}</p>
            <p className="m-0 mt-2 text-[15px] leading-relaxed text-moss">{returnsPolicy.short}</p>
            <p className="m-0 mt-3 flex flex-wrap gap-x-5 text-[15px]"><Link to="/terms-and-conditions#shipping" className="underline">Shipping and delivery</Link><Link to="/terms-and-conditions#returns" className="underline">Returns policy</Link></p>
          </section>
      </div>
    </div>
  );
}
