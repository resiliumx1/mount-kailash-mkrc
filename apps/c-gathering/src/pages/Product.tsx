import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { labelFor, media, site, sm } from "@shared/lib/site";
import { useProduct, useRelatedProducts, useReviews } from "@shared/lib/data";
import { delivery, discount, returnsPolicy, sizeOf, stockOf } from "@shared/lib/policy";
import { useStore } from "@shared/lib/store";
import type { Product as P } from "@shared/lib/types";
import { Accordion, FDA, Field, I, Jump, PreviewDone, ProductCard, Reveal, Stars, tint, cx } from "../components/ui";
import { useCompare } from "../lib/compare";
import { clean, emailOk, paras, useTitle } from "../lib/util";

const LEGACY: Record<string, string> = {
  "blood-detox": "herbal-detox", dewormer: "gut-balance", "fey-duvan-syrup": "anamu-syrup",
  fertility: "feminine-balance", "virility-herbal-virility-supplement": "male-balance", virility: "male-balance",
};
const BADGES: Record<string, string> = { best_seller: "Best seller", fermented: "Fermented", wildcrafted: "100% natural", new: "New", popular: "Popular", staff_pick: "Staff pick", "100_natural": "100% natural", bulk: "Bulk" };

export default function Product() {
  const { slug } = useParams();
  if (slug && LEGACY[slug]) return <Navigate to={`/shop/${LEGACY[slug]}`} replace />;
  return <ProductInner slug={slug} />;
}

function ProductInner({ slug }: { slug?: string }) {
  const p = useProduct(slug);
  useTitle(p ? `${p.name} | Mount Kailash Apothecary`.slice(0, 60) : "Mount Kailash Apothecary");
  if (p === undefined) return null;
  if (!p) {
    return (
      <section className="wrap grid min-h-[60vh] items-center gap-10 py-20 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">The apothecary</span>
          <h1 className="h-hero m-0">Product <i className="text-gold">not found</i></h1>
          <p className="lede m-0">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/shop" className="btn-gold w-fit">Back to the shop</Link>
        </div>
        <img decoding="async" src={sm(media.trayOfPatties)} alt="" className="aspect-[4/3] w-full rounded-photo object-cover" />
      </section>
    );
  }
  return <Detail p={p} />;
}

function Detail({ p }: { p: P }) {
  const { formatPrice, format, price, add, currency } = useStore();
  const cmp = useCompare();
  const reviews = useReviews(p.id);
  const related = useRelatedProducts(p, 6);
  const { color, use } = labelFor(p.slug);
  const images = [p.image_url, ...(p.additional_images ?? [])].filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoom, setZoom] = useState<string | null>(null);
  const orig = currency === "XCD" ? p.original_price_xcd : p.original_price_usd;
  const off = discount(p);
  const sale = !!off && !!orig;
  const stock = stockOf(p);
  const size = sizeOf(p);
  const badge = off ? `${off.pct} off` : p.badge ? BADGES[p.badge] : null;
  const cat = p.product_categories?.name;
  const secondary = currency === "XCD" ? `US$${(p.price_usd ?? 0).toFixed(2)}` : p.price_xcd ? `EC$${p.price_xcd.toFixed(2)}` : null;

  const facts: { q: string; a: React.ReactNode }[] = [];
  if (p.description) facts.push({ q: "About this formulation", a: paras(p.description).map((t, i) => <p key={i} className="m-0 mb-3">{t}</p>) });
  if (p.dosage_instructions) facts.push({ q: "How to take it", a: <p className="m-0 whitespace-pre-line">{clean(p.dosage_instructions)}</p> });
  if (p.pharmaceutical_info) facts.push({ q: "The science", a: <p className="m-0">{clean(p.pharmaceutical_info)}</p> });
  if (p.ingredients) facts.push({ q: "Ingredients", a: <p className="m-0">{clean(p.ingredients)}</p> });
  if (p.contraindications) facts.push({ q: "Before you take it", a: <p className="m-0">{clean(p.contraindications)}</p> });
  facts.push({ q: "Shipping, delivery and returns", a: <div className="grid gap-3"><ul className="m-0 grid list-none gap-2 p-0">{delivery.options.map((o) => <li key={o.id}><b className="font-medium text-cream">{o.label}: {o.price}.</b> {o.detail}.</li>)}</ul><p className="m-0">{returnsPolicy.short}</p><Link to="/terms-and-conditions#shipping" className="link-u w-fit text-gold">Full shipping and returns terms</Link></div> });

  return (
    <div className="overflow-x-clip">
      <div className="wrap flex items-center gap-2 pt-8 text-[15px] text-mist">
        <Link to="/shop" className="inline-flex min-h-[44px] items-center gap-2 hover:text-gold">{I.arrowL({ size: 16 })} The apothecary</Link>
        {cat && <><span aria-hidden="true">/</span><span>{cat}</span></>}
      </div>

      <section className="wrap grid gap-10 pb-20 pt-4 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-[92px] lg:self-start">
          <div className="relative overflow-hidden rounded-[28px]" style={{ background: `radial-gradient(110% 80% at 50% 15%, #fffaf3 0%, ${tint(color, 0.25)} 70%, ${tint(color, 0.4)} 100%)` }}>
            <button type="button" onClick={() => images[idx] && setZoom(images[idx])} className="block aspect-[4/5] w-full cursor-zoom-in" aria-label="Zoom image">
              <AnimatePresence mode="wait">
                {images[idx] ? (
                  <motion.img key={images[idx]} src={images[idx]} alt={`${p.name}${idx ? `, view ${idx + 1}` : ""}`} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                    className="absolute inset-0 h-full w-full object-contain p-[8%] mix-blend-multiply" loading="eager" />
                ) : (
                  <img decoding="async" src={media.logoGreen} alt="" className="absolute inset-0 m-auto w-1/3 opacity-40" />
                )}
              </AnimatePresence>
            </button>
            <div className="absolute left-5 top-5 flex flex-col items-start gap-2">
              {badge && <span className="rounded-full bg-green px-4 py-1.5 text-[13px] text-gold">{badge}</span>}
              {stock.tone === "out" && <span className="rounded-full bg-[#7a2a20] px-4 py-1.5 text-[13px] text-cream">Out of stock</span>}
            </div>
            {images.length > 1 && <span className="absolute bottom-5 right-5 rounded-full bg-green/80 px-3 py-1 text-[13px]">{idx + 1} / {images.length}</span>}
          </div>
          {(images.length > 1 || p.label_image_url) && (
            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
              {images.map((src, i) => (
                <button key={src} type="button" onClick={() => setIdx(i)} aria-label={`Show image ${i + 1}`} aria-pressed={i === idx}
                  className={cx("h-20 w-20 flex-none overflow-hidden rounded-2xl border-2 bg-cream transition-colors", i === idx ? "border-gold" : "border-transparent opacity-70 hover:opacity-100")}>
                  <img src={src} alt="" className="h-full w-full object-contain p-1.5 mix-blend-multiply" loading="lazy" decoding="async" />
                </button>
              ))}
              {p.label_image_url && (
                <button type="button" onClick={() => setZoom(p.label_image_url)} className="flex h-20 flex-none items-center gap-2 rounded-2xl border border-cream/25 px-4 text-[14px] hover:border-gold hover:text-gold">
                  {I.search({ size: 16 })} Label and facts
                </button>
              )}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">
          <span className="flex items-center gap-2 text-[15px] text-mist"><span className="h-3 w-3 rounded-full" style={{ background: color }} aria-hidden="true" />{use ?? cat}</span>
          <h1 className="m-0 font-serif text-[clamp(52px,6.4vw,104px)] leading-[0.92]">{p.name}</h1>
          {p.short_description && <div className="text-[19px] leading-relaxed text-mist">{paras(p.short_description).slice(0, 2).map((t, i) => <p key={i} className="m-0 mb-2">{t}</p>)}</div>}
          {reviews.length > 0 && (
            <Jump to="reviews" className="flex w-fit items-center gap-3 text-[15px] text-mist hover:text-gold">
              <Stars value={reviews.reduce((s, r) => s + r.rating, 0) / reviews.length} />
              {reviews.length} review{reviews.length === 1 ? "" : "s"}
            </Jump>
          )}
          {/* Purchase block: size, price, stock, quantity and Add to cart together (review S3) */}
          <div className="flex flex-col gap-5 rounded-[24px] border border-cream/15 p-5 sm:p-6">
            <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
              <span className="font-serif text-[52px] leading-none">{format(price(p))}</span>
              {sale && <s className="pb-1 text-[18px] text-mist">{format(orig as number)}</s>}
              {off && <span className="mb-1 rounded-full bg-gold px-3 py-1 text-[13px] text-ink">Save {currency === "XCD" ? format((orig as number) - price(p)) : `US$${off.saveUsd.toFixed(2)}`} ({off.pct})</span>}
              {secondary && <span className="basis-full pt-1 text-[15px] text-mist">About {secondary} each</span>}
            </div>
            <dl className="m-0 grid gap-2 text-[15px]">
              <div className="flex gap-2"><dt className="w-10 flex-none text-mist">Size</dt><dd className="m-0">{size ?? "See label"}</dd></div>
              <div className="flex items-center gap-2"><dt className="w-10 flex-none text-mist">Stock</dt><dd className={cx("m-0 flex items-center gap-2", stock.tone === "out" ? "text-[#f0a596]" : stock.tone === "low" ? "text-gold-pale" : "text-cream")}><span className={cx("h-2.5 w-2.5 rounded-full", stock.tone === "out" ? "bg-[#f0a596]" : stock.tone === "low" ? "bg-gold" : "bg-[#8fd19e]")} aria-hidden="true" />{stock.label}</dd></div>
            </dl>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-cream/25" role="group" aria-label="Quantity">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-12 w-12 place-items-center hover:text-gold">{I.minus({ size: 18 })}</button>
                <span className="w-8 text-center text-[17px]" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity" className="grid h-12 w-12 place-items-center hover:text-gold">{I.plus({ size: 18 })}</button>
              </div>
              <button type="button" disabled={!stock.canBuy} onClick={() => { add(p.id, qty); setAdded(true); window.setTimeout(() => setAdded(false), 2000); }} className="btn-gold min-w-0 flex-1 whitespace-nowrap sm:min-w-[240px]">
                {added ? <>{I.check({ size: 18 })} Added to cart</> : !stock.canBuy ? "Out of stock" : <>{I.cart({ size: 18 })} Add to cart<span className="hidden min-[400px]:inline"> · {format(price(p) * qty)}</span></>}
              </button>
            </div>
            <ul className="m-0 grid list-none gap-1.5 border-t border-cream/15 p-0 pt-4 text-[14px] text-mist">
              <li>Free pickup in Saint Lucia, island delivery EC$30, international US$30 flat. <Link to="/terms-and-conditions#shipping" className="link-u text-cream">Shipping</Link></li>
              <li>Opened herbal products can't be returned unless damaged or faulty. <Link to="/terms-and-conditions#returns" className="link-u text-cream">Returns</Link></li>
            </ul>
          </div>
          <button type="button" onClick={() => cmp.toggle(p.id)} aria-pressed={cmp.has(p.id)} disabled={!cmp.has(p.id) && cmp.full}
            className={cx("btn-ghost w-fit", cmp.has(p.id) && "!border-gold !text-gold")}>
            {I.compare({ size: 18 })} {cmp.has(p.id) ? "In compare" : cmp.full ? "Compare full" : "Compare"}
          </button>
          {added && <Link to="/cart" className="link-u w-fit text-[15px] text-gold">View your cart</Link>}
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[14px] text-mist">
            {p.badge && BADGES[p.badge] && p.badge !== "best_seller" && <li className="flex items-center gap-2"><span className="text-gold">{I.leaf({ size: 16 })}</span>{BADGES[p.badge]}</li>}
            <li className="flex items-center gap-2"><span className="text-gold">{I.check({ size: 16 })}</span>Made in Saint Lucia</li>
          </ul>
          {p.product_type === "raw_herb" && (
            <div className="rounded-2xl border border-gold/40 p-5">
              <p className="m-0 font-serif text-[24px]">Bulk orders available</p>
              <p className="m-0 mt-1 text-[15px] text-mist">Each order is 1 lb. Contact us for discounted pricing on quantities of 4–10 lbs.</p>
              <a href={site.whatsappLink(`Hi, I'd like to inquire about bulk pricing for ${p.name} (4-10 lbs).`)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-gold">{I.whatsapp({ size: 18 })} WhatsApp for bulk pricing</a>
            </div>
          )}
          <Accordion items={facts} />
          <FDA className="text-mist" />
        </div>
      </section>

      {p.traditional_use && (
        <section className="on-cream bg-cream text-green">
          <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <Reveal><img src={sm(media.healerRootCalabash)} alt="Root scraped into a calabash bowl, the old way" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo object-cover" /></Reveal>
            <div>
              <span className="eyebrow !text-green-leaf">Traditional use</span>
              <p className="mt-5 font-serif text-[clamp(28px,3vw,46px)] leading-[1.12]">{clean(p.traditional_use)}</p>
              <p className="mt-6 text-[15px] text-ink-soft">Traditional use based on St. Lucian wellness medicine practices under the guidance of {site.founder}.</p>
            </div>
          </div>
        </section>
      )}

      <Reviews p={p} />

      {related.length > 0 && (
        <section className="wrap pb-24 pt-8">
          <h2 className="h-sec m-0 mb-10">You may <i className="text-gold">also need</i></h2>
          <div className="strip" tabIndex={0} aria-label="Related remedies">
            {related.map((r) => <div key={r.id} className="!basis-[clamp(220px,22vw,300px)]"><ProductCard p={r} compact /></div>)}
          </div>
        </section>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.div role="dialog" aria-modal="true" aria-label="Image" className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}>
            <img decoding="async" src={zoom} alt={p.name} className="max-h-[88vh] max-w-full rounded-2xl bg-cream object-contain" />
            <button type="button" className="absolute right-4 top-4 flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={() => setZoom(null)}>{I.close({ size: 18 })} Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Reviews({ p }: { p: P }) {
  const reviews = useReviews(p.id);
  const [shown, setShown] = useState(10);
  const [open, setOpen] = useState(false);
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dist = useMemo(() => [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length })), [reviews]);
  return (
    <section id="reviews" className="wrap scroll-mt-24 py-24">
      <div className="grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="h-sec m-0">In their <i className="text-gold">words</i></h2>
          {reviews.length ? (
            <>
              <div className="flex items-end gap-4"><span className="font-serif text-[80px] leading-[0.8]">{avg.toFixed(1)}</span><div className="pb-1"><Stars value={avg} size={18} /><p className="m-0 mt-1 text-[14px] text-mist">Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}</p></div></div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {dist.map((x) => (
                  <li key={x.n} className="flex items-center gap-3 text-[14px] text-mist">
                    <span className="w-3">{x.n}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream/10"><span className="block h-full rounded-full bg-gold" style={{ width: `${reviews.length ? (x.c / reviews.length) * 100 : 0}%` }} /></span>
                    <span className="w-6 text-right">{x.c}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="m-0 text-[17px] text-mist">No reviews yet. Be the first to share your journey: your experience helps others on their wellness path.</p>
          )}
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="btn-ghost w-fit">{open ? "Close the form" : "Write a review"}</button>
        </div>
        <div>
          <AnimatePresence>{open && <ReviewForm name={p.name} onDone={() => undefined} />}</AnimatePresence>
          {reviews.length > 0 && (
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
              {reviews.slice(0, shown).map((r) => (
                <li key={r.id} className="flex flex-col gap-3 rounded-[22px] bg-green-deep p-6">
                  <div className="flex items-center justify-between gap-3"><Stars value={r.rating} />{r.is_verified_purchase && <span className="text-[12px] uppercase tracking-[0.14em] text-gold">Verified purchase</span>}</div>
                  {r.title && <p className="m-0 font-serif text-[24px] leading-tight">{r.title}</p>}
                  {r.content && <p className="m-0 text-[16px] leading-relaxed text-mist">{r.content}</p>}
                  <p className="m-0 mt-auto flex items-center gap-3 pt-2 text-[14px] text-mist-dim">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/20 font-serif text-[17px] text-gold" aria-hidden="true">{(r.user_name ?? "?").charAt(0)}</span>
                    {r.user_name ?? "Customer"} · {new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {shown < reviews.length && <button type="button" className="btn-ghost mt-6" onClick={() => setShown((s) => s + 10)}>Load more reviews</button>}
        </div>
      </div>
    </section>
  );
}

function ReviewForm({ name }: { name: string; onDone: () => void }) {
  const [f, setF] = useState({ rating: 0, name: "", email: "", title: "", content: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.rating) er.rating = "Please select a rating.";
    if (!f.name.trim()) er.name = "Name is required.";
    if (!emailOk(f.email)) er.email = "Valid email required.";
    if (!f.title.trim()) er.title = "Title is required.";
    if (f.content.trim().length < 10) er.content = "Review must be at least 10 characters.";
    setErrs(er);
    if (!Object.keys(er).length) setDone(true);
  };
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-8">
      {done ? (
        <PreviewDone title="Thank you." body={<>On the live site your review of {name} would now be pending approval. Nothing was saved in this preview.</>} />
      ) : (
        <form noValidate onSubmit={submit} className="grid gap-5 rounded-[24px] border border-cream/20 p-6 sm:grid-cols-2 sm:p-8">
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-[14px] text-mist">Rating</legend>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setF({ ...f, rating: n })} aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={f.rating === n} className="grid h-11 w-11 place-items-center text-gold">{I.star({ size: 26, filled: n <= f.rating })}</button>
              ))}
            </div>
            {errs.rating && <small className="err">{errs.rating}</small>}
          </fieldset>
          <Field label="Name" error={errs.name}><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Your name" aria-invalid={!!errs.name} /></Field>
          <Field label="Email" error={errs.email}><input className="input" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="your@email.com" aria-invalid={!!errs.email} /></Field>
          <Field label="Review title" error={errs.title} className="sm:col-span-2"><input className="input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Summarise your experience" aria-invalid={!!errs.title} /></Field>
          <Field label="Your review" error={errs.content} className="sm:col-span-2"><textarea className="input min-h-[120px]" value={f.content} onChange={(e) => setF({ ...f, content: e.target.value })} placeholder="Share your experience with this product..." aria-invalid={!!errs.content} /></Field>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" className="btn-gold">Submit review</button>
            <span className="text-[14px] text-mist">Preview: nothing is saved.</span>
          </div>
        </form>
      )}
    </motion.div>
  );
}
