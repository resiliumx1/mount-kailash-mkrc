import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct, useProducts, useRelatedProducts, useReviews, useReviewStats } from "@shared/lib/data";
import { delivery, returnsPolicy, sizeOf, stockOf } from "@shared/lib/policy";
import { useStore } from "@shared/lib/store";
import { media, site, sm } from "@shared/lib/site";
import type { Product as P } from "@shared/lib/types";
import { Accordion, Dot, FDA, Field, Jump, Plate, PreviewSent, Price, Reveal, SaleFlag, Stars } from "../components/bits";
import { ProductCard } from "../components/ProductCard";
import { Icon, WhatsAppIcon } from "../components/Icon";
import { mix } from "../lib/colour";
import { clean, fmtDate, formOf, onSale, paras, salePct, useProductMeta, useTitle, useUI } from "../lib/ui";

export default function Product() {
  const { slug } = useParams();
  const p = useProduct(slug);
  useTitle(p ? `${p.name} | Mount Kailash Apothecary` : "Product");
  if (!p) return <NotFoundProduct />;
  return <ProductView key={p.id} p={p} />;
}

function NotFoundProduct() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-20">
      <span className="eyebrow text-muted">The shop</span>
      <h1 className="h-lg m-0">Product not found</h1>
      <p className="lede m-0">The product you’re looking for doesn’t exist or has been removed.</p>
      <Link to="/shop" className="btn-deep">Back to the shop</Link>
    </div>
  );
}

function ProductView({ p }: { p: P }) {
  const { addToCart, compare, toggleCompare } = useUI();
  const { lines, format, price } = useStore();
  const { pal, needs, tag } = useProductMeta();
  const all = useProducts();
  const c = pal(p);
  const [qty, setQty] = useState(1);
  const images = useMemo(() => [p.image_url, ...(p.additional_images ?? [])].filter(Boolean) as string[], [p]);
  const [img, setImg] = useState(0);
  const [label, setLabel] = useState(false);
  const inCart = lines.find((l) => l.productId === p.id)?.quantity ?? 0;
  const pNeeds = needs(p);
  const ringText = `${tag(p).toUpperCase()} · SAINT LUCIA · MOUNT KAILASH · `;
  const stock = stockOf(p);
  const size = sizeOf(p);
  const out = !stock.canBuy;
  const rs = useReviewStats()[p.id];

  const related = useRelatedProducts(p, 4);
  const sameNeed = useMemo(() => {
    const n = pNeeds[0];
    if (!n) return related;
    const others = all.filter((x) => x.id !== p.id && needs(x).some((y) => y.id === n.id));
    return (others.length >= 3 ? others : [...others, ...related.filter((r) => !others.includes(r))]).slice(0, 4);
  }, [all, p, pNeeds, related, needs]);

  const intro = paras(p.short_description);
  const desc = paras(p.description);

  const sections = [
    (p.ingredients || p.traditional_use) && {
      key: "note", title: "Ingredients", body: (
        <div className="whitespace-pre-line">
          {p.ingredients && <>{clean(p.ingredients)}{"\n"}</>}
          Form: {formOf(p)}{size ? ` · ${size}` : ""}{"\n"}
          Made in Saint Lucia{p.badge === "wildcrafted" ? ", wildcrafted" : ""}
          {p.traditional_use && <>{"\n\n"}Traditionally used for: {clean(p.traditional_use)}</>}
        </div>
      ),
    },
    {
      key: "use", title: "How to take it", body: (
        <div className="whitespace-pre-line">
          {p.dosage_instructions ? clean(p.dosage_instructions) : "Follow the directions on the label, or ask the team on WhatsApp for guidance."}
          {p.contraindications && <>{"\n\n"}Caution: {clean(p.contraindications)}</>}
        </div>
      ),
    },
    {
      key: "ship", title: "Shipping and returns", body: (
        <div className="flex flex-col gap-3 font-sans text-[16px] leading-relaxed">
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
            {delivery.options.map((o) => <li key={o.id}><b className="font-medium">{o.label}: {o.price}.</b> {o.detail}</li>)}
          </ul>
          <p className="m-0">{returnsPolicy.short}</p>
          <span className="flex flex-wrap gap-x-5"><Link to="/terms-and-conditions#shipping" className="underline">Shipping details</Link><Link to="/terms-and-conditions#returns" className="underline">Returns policy</Link></span>
        </div>
      ),
    },
  ].filter(Boolean) as { key: string; title: string; body: JSX.Element }[];

  return (
    <>
      {/* ---------- colour field ---------- */}
      <section className="wash" style={{ background: c.tint }}>
        <div className="wrap pb-16 pt-6 sm:pb-[72px]">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[15px] text-moss">
            <Link to="/shop" className="inline-flex min-h-[44px] items-center gap-1.5 no-underline hover:text-deep"><Icon name="back" size={16} />The shop</Link>
            {pNeeds[0] && <><span aria-hidden>/</span><Link to={`/shop?condition=${pNeeds[0].slug}`} className="no-underline hover:text-deep">{pNeeds[0].name.replace(/&/g, "and")}</Link></>}
          </nav>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
            <div className="flex flex-1 flex-col items-center gap-5">
              <div className="relative flex aspect-square w-full max-w-[560px] items-center justify-center">
                <svg className="ring-spin absolute inset-0 h-full w-full" viewBox="0 0 400 400" aria-hidden>
                  <defs><path id="ring" d="M200 200 m-176 0 a176 176 0 1 1 352 0 a176 176 0 1 1 -352 0" /></defs>
                  <text fontFamily="IBM Plex Mono" fontSize="14" fill={c.ink}><textPath href="#ring" textLength="1100" lengthAdjust="spacing">{ringText.length < 52 ? ringText + ringText : ringText}</textPath></text>
                </svg>
                <button type="button" onClick={() => images.length > 1 && setImg((img + 1) % images.length)} className="relative aspect-square w-[66%] overflow-hidden rounded-full bg-white"
                  style={{ boxShadow: `0 30px 60px ${mix(c.base, "#FFFFFF", 0.35)}66` }} aria-label={images.length > 1 ? "Next photo" : p.name}>
                  <Plate src={images[img]} alt={p.name} tint="#ffffff" ratio="1" className="h-full w-full" imgClass="w-[80%]" round="rounded-none" eager />
                </button>
                <div className="absolute left-[6%] top-[6%] flex flex-col gap-2"><SaleFlag p={p} /></div>
              </div>
              {images.length > 1 && (
                <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:justify-center" role="group" aria-label="Photos">
                  {images.map((src, i) => (
                    <button key={src} type="button" onClick={() => setImg(i)} aria-pressed={img === i} aria-label={`Photo ${i + 1}`}
                      className="flex-none overflow-hidden rounded-2xl border-2 transition-colors" style={{ borderColor: img === i ? c.solid : "transparent" }}>
                      <Plate src={src} alt="" tint="#fff" ratio="1" className="w-16" imgClass="w-[90%]" round="rounded-lg" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-[22px]">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-white" style={{ background: c.solid }}>{tag(p)}</span>
                {pNeeds.slice(1, 3).map((n) => <Link key={n.id} to={`/shop?condition=${n.slug}`} className="rounded-full border px-3.5 py-1.5 text-[14px] no-underline hover:bg-white/60" style={{ borderColor: c.ink, color: c.ink }}>{n.name.replace(/&/g, "and")}</Link>)}
              </div>
              <h1 className="h-xl m-0 text-[clamp(46px,6vw,92px)]">{p.name}</h1>
              {intro[0] && <p className="m-0 max-w-[560px] text-[19px] leading-[1.55] text-[#2c4a3a] sm:text-[20px]">{intro[0]}</p>}
              {rs && rs.count > 0 && (
                <Jump to="reviews" className="inline-flex min-h-[32px] items-center gap-2 self-start text-[15px] text-moss"><Stars value={rs.avg} />{rs.avg.toFixed(1)} · {rs.count} review{rs.count === 1 ? "" : "s"}</Jump>
              )}
              <div className="flex flex-col gap-3 rounded-[24px] bg-white/80 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <Price p={p} className="text-[36px]" strikeClass="text-[20px] text-moss" />
                  {onSale(p) && <span className="text-[15px] font-medium" style={{ color: c.ink }}>Save {salePct(p)}</span>}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                  {size && <span className="text-moss">Size: {size}</span>}
                  <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: stock.tone === "ok" ? "#2b6a3f" : "#a13a22" }}><Dot color={stock.tone === "ok" ? "#2F7D3A" : "#C0392B"} size={8} />{stock.label}</span>
                </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-full border border-sand bg-white">
                  <button type="button" aria-label="One fewer" onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-[52px] w-[52px] place-items-center rounded-full text-[22px] hover:bg-sand"><Icon name="minus" /></button>
                  <span className="min-w-[30px] text-center text-[18px]" aria-live="polite" aria-label={`Quantity ${qty}`}>{qty}</span>
                  <button type="button" aria-label="One more" onClick={() => setQty(qty + 1)} className="grid h-[52px] w-[52px] place-items-center rounded-full text-[22px] hover:bg-sand"><Icon name="plus" /></button>
                </div>
                <button type="button" disabled={out} onClick={() => { addToCart(p, qty); setQty(1); }}
                  className="min-h-[52px] flex-1 rounded-full px-7 text-[17px] font-medium text-white transition-colors duration-300 hover:brightness-110 disabled:opacity-50"
                  style={{ background: inCart ? c.solid : "#193325" }}>
                  {out ? "Out of stock" : inCart ? `In cart (${inCart}) · add ${qty} more` : <>Add to cart<span className="hidden min-[420px]:inline"> · {format(price(p) * qty)}</span></>}
                </button>
              </div>
                <ul className="m-0 flex list-none flex-col gap-1 border-t border-sand p-0 pt-3 text-[14px] leading-relaxed text-moss">
                  <li className="flex gap-2"><Icon name="truck" size={16} className="mt-[3px] flex-none" /><span>Free pickup in Saint Lucia, local delivery EC$30, international US$30 flat. Costs show before you pay. <Link to="/terms-and-conditions#shipping" className="underline">Shipping</Link></span></li>
                  <li className="flex gap-2"><Icon name="back" size={16} className="mt-[3px] flex-none" /><span>Opened herbal products can only be returned if damaged or faulty; tell us within 7 days. <Link to="/terms-and-conditions#returns" className="underline">Returns</Link></span></li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-moss">
                <button type="button" onClick={() => toggleCompare(p.id)} aria-pressed={compare.includes(p.id)} className="inline-flex min-h-[44px] items-center gap-2 hover:text-deep">
                  <Icon name={compare.includes(p.id) ? "check" : "scale"} size={18} />{compare.includes(p.id) ? "Added to compare" : "Compare"}
                </button>
                <a href={site.whatsappLink(`Hello, I have a question about ${p.name}.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-2 no-underline hover:text-deep"><WhatsAppIcon size={18} />Ask about this remedy</a>
                {p.label_image_url && <button type="button" onClick={() => setLabel(true)} className="inline-flex min-h-[44px] items-center gap-2 hover:text-deep"><Icon name="book" size={18} />See the label</button>}
              </div>
              {p.product_type === "raw_herb" && (
                <div className="rounded-[20px] bg-white/70 p-5 text-[16px] leading-relaxed">
                  <b className="font-medium">Bulk orders available.</b> Each order is 1 lb. Contact us for discounted pricing on 4 to 10 lbs.{" "}
                  <a href={site.whatsappLink(`Hi, I'd like to inquire about bulk pricing for ${p.name} (4-10 lbs).`)} target="_blank" rel="noreferrer" className="font-medium underline">WhatsApp for bulk pricing</a>
                </div>
              )}
              <Accordion items={sections} initial={sections[0]?.key} />
              <FDA />
            </div>
          </div>
        </div>
      </section>

      {label && p.label_image_url && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-deep/80 p-4" onClick={() => setLabel(false)} role="dialog" aria-modal="true" aria-label="Product label">
          <img src={p.label_image_url} alt={`${p.name} label and supplement facts`} className="max-h-[86vh] max-w-full rounded-2xl bg-white object-contain" />
          <button type="button" onClick={() => setLabel(false)} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-cream" aria-label="Close label"><Icon name="close" /></button>
        </div>
      )}

      {/* ---------- about ---------- */}
      {desc.length > 0 && (
        <section className="wrap grid gap-8 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal><h2 className="h-lg m-0">About this formulation</h2></Reveal>
          <Reveal delay={0.08} className="prose-mk max-w-[720px] text-[18px] leading-[1.7] text-moss">
            {desc.map((d, i) => <p key={i}>{d}</p>)}
          </Reveal>
        </section>
      )}

      {/* ---------- kitchen ---------- */}
      <section className="wrap flex flex-col gap-10 pb-20 md:flex-row md:items-center">
        <img src={sm(media.quinoaDalCallaloo)} alt="Turmeric quinoa with dal and callaloo greens" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[28px] object-cover md:w-1/2" />
        <Reveal className="flex flex-1 flex-col gap-4">
          <h2 className="h-lg m-0">Works best with what is on your plate</h2>
          <p className="m-0 text-[18px] leading-[1.6] text-moss">The kitchen at the centre cooks plant-based island food every day. Come and eat it on a retreat, or ask Priest Kailash how to pair your remedies with your diet.</p>
          <div className="flex flex-wrap gap-3"><Link to="/retreats" className="btn-line">See the retreats</Link><Link to="/consultations" className="btn-ghost">Book a consultation</Link></div>
        </Reveal>
      </section>

      <Reviews p={p} tint={c.tint} ink={c.ink} />

      {sameNeed.length > 0 && (
        <section className="wrap pb-24">
          <h2 className="m-0 mb-6 text-[32px] font-normal">{pNeeds[0] ? `More for ${pNeeds[0].name.replace(/&/g, "and").toLowerCase()}` : "You may also need"}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {sameNeed.map((r, i) => <ProductCard key={r.id} p={r} index={i} compact />)}
          </div>
        </section>
      )}
    </>
  );
}

function Reviews({ p, tint, ink }: { p: P; tint: string; ink: string }) {
  const reviews = useReviews(p.id);
  const [shown, setShown] = useState(6);
  const [form, setForm] = useState(false);
  const [sent, setSent] = useState(false);
  const [v, setV] = useState({ rating: 0, name: "", email: "", title: "", content: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: reviews.filter((r) => r.rating === n).length }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!v.rating) er.rating = "Please select a rating.";
    if (!v.name.trim()) er.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = "Valid email required.";
    if (!v.title.trim()) er.title = "Title is required.";
    if (v.content.trim().length < 10) er.content = "Review must be at least 10 characters.";
    setErrs(er);
    if (!Object.keys(er).length) setSent(true);
  };

  return (
    <section className="border-y border-line bg-white py-20" aria-labelledby="reviews">
      <div className="wrap grid gap-12 lg:grid-cols-[340px_1fr]">
        <div className="flex flex-col gap-5">
          <h2 id="reviews" className="h-md m-0">Customer reviews</h2>
          {reviews.length ? (
            <>
              <div className="flex items-end gap-3"><span className="text-[64px] leading-none">{avg.toFixed(1)}</span><span className="flex flex-col gap-1 pb-1.5"><Stars value={avg} size={18} /><span className="text-[15px] text-muted">Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}</span></span></div>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {dist.map((d) => (
                  <li key={d.n} className="flex items-center gap-3 text-[14px] text-muted">
                    <span className="w-3">{d.n}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full" style={{ width: `${(d.c / reviews.length) * 100}%`, background: ink }} /></span>
                    <span className="w-6 text-right">{d.c}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : <p className="m-0 text-[17px] text-moss">No reviews yet. Be the first to share your journey; your experience helps others on their wellness path.</p>}
          <button type="button" onClick={() => setForm(!form)} className="btn-line self-start">{form ? "Close" : "Write a review"}</button>
        </div>

        <div className="flex flex-col gap-4">
          {form && (
            sent ? <PreviewSent title="Thank you, your review would now wait for approval." tint={tint} ink={ink} onReset={() => { setSent(false); setForm(false); setV({ rating: 0, name: "", email: "", title: "", content: "" }); }}>On the live site your review is saved as pending and appears once the team approves it. Nothing has been sent from this preview.</PreviewSent> : (
              <form onSubmit={submit} noValidate className="fade grid gap-4 rounded-[24px] p-6 sm:grid-cols-2 sm:p-8" style={{ background: tint }}>
                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 text-[14px] text-muted">Your rating</legend>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setV({ ...v, rating: n })} aria-label={`${n} star${n > 1 ? "s" : ""}`} aria-pressed={v.rating === n} className="grid h-11 w-11 place-items-center">
                        <Icon name="star" size={28} className={n <= v.rating ? "text-[#C9962B]" : "text-deep/20"} />
                      </button>
                    ))}
                  </div>
                  {errs.rating && <span className="err">{errs.rating}</span>}
                </fieldset>
                <Field label="Name" error={errs.name}><input className="input" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errs.name} placeholder="Your name" /></Field>
                <Field label="Email" error={errs.email}><input className="input" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errs.email} placeholder="your@email.com" /></Field>
                <Field label="Review title" error={errs.title} className="sm:col-span-2"><input className="input" value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} aria-invalid={!!errs.title} placeholder="Summarise your experience" /></Field>
                <Field label="Your review" error={errs.content} className="sm:col-span-2"><textarea rows={5} className="input" value={v.content} onChange={(e) => setV({ ...v, content: e.target.value })} aria-invalid={!!errs.content} placeholder="Share your experience with this product…" /></Field>
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button className="btn-deep">Submit review</button><span className="text-[14px] text-muted">Preview: reviews are not saved from this site.</span></div>
              </form>
            )
          )}
          {reviews.length > 0 && (
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
              {reviews.slice(0, shown).map((r) => (
                <li key={r.id} className="flex flex-col gap-3 rounded-[22px] border border-sand bg-paper p-6">
                  <div className="flex items-center justify-between gap-3"><Stars value={r.rating} />{r.is_verified_purchase && <span className="inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: ink }}><Icon name="check" size={15} />Verified purchase</span>}</div>
                  {r.title && <p className="m-0 text-[19px] font-medium leading-snug">{r.title}</p>}
                  {r.content && <p className="m-0 text-[16px] leading-relaxed text-moss">{r.content}</p>}
                  <p className="m-0 mt-auto flex items-center gap-2.5 pt-1 text-[14px] text-muted">
                    <span className="grid h-8 w-8 place-items-center rounded-full text-[13px] font-medium" style={{ background: tint, color: ink }}>{(r.user_name ?? "?").trim().charAt(0).toUpperCase()}</span>
                    {r.user_name ?? "Customer"} · {fmtDate(r.created_at, { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </li>
              ))}
            </ul>
          )}
          {reviews.length > shown && <button type="button" onClick={() => setShown(shown + 6)} className="btn-line self-start">Load more reviews</button>}
        </div>
      </div>
    </section>
  );
}
