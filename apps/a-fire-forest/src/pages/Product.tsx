import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useProduct, useRelatedProducts, useReviewStats, useReviews } from "@shared/lib/data";
import { delivery, discount, returnsPolicy, sizeOf, stockOf } from "@shared/lib/policy";
import { useStore } from "@shared/lib/store";
import { labelFor, media, site } from "@shared/lib/site";
import { Btn, Fda, Field, PreviewDone, Price, ProductCard, Reveal, Stars, fmtDate, isEmail, useTitle } from "../lib/ui";
import { IMinus, IPlus, IScale, ITruck, IWhatsApp, IStar, ICheck, IShield } from "../lib/icons";
import { useCompare } from "../lib/compare";
import { useToast } from "../lib/toast";

const REDIRECT: Record<string, string> = { "blood-detox": "herbal-detox", dewormer: "gut-balance", "fey-duvan-syrup": "anamu-syrup", fertility: "feminine-balance", "virility-herbal-virility-supplement": "male-balance", virility: "male-balance" };

function ReviewForm({ onDone }: { onDone: () => void }) {
  const [f, setF] = useState({ rating: 0, name: "", email: "", title: "", content: "" });
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const err = { rating: f.rating ? "" : "Please select a rating", name: f.name.trim() ? "" : "Name is required", email: isEmail(f.email) ? "" : "Valid email required", title: f.title.trim() ? "" : "Title is required", content: f.content.trim().length >= 10 ? "" : "Review must be at least 10 characters" };
  const ok = Object.values(err).every((e) => !e);
  if (sent) return <PreviewDone title="Thank you. Your review is pending approval." onReset={onDone} resetLabel="Close">On the live site your review would be saved for the team to approve. Nothing was sent from this preview.</PreviewDone>;
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (ok) setSent(true); }} className="fade grid gap-5 rounded-[24px] bg-moss p-6 sm:grid-cols-2 sm:p-8">
      <fieldset className="m-0 border-0 p-0 sm:col-span-2">
        <legend className="mb-2 text-[15px] text-body">Rating</legend>
        <div className="flex gap-1">{[1, 2, 3, 4, 5].map((i) => <button key={i} type="button" aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setF({ ...f, rating: i })} className="grid h-11 w-11 place-items-center rounded-full hover:bg-hover"><IStar filled={i <= f.rating} size={26} /></button>)}</div>
        {tried && err.rating && <span className="text-[14px] text-[#f0a08a]">{err.rating}</span>}
      </fieldset>
      <Field label="Name" error={tried && err.name}><input className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Your name" /></Field>
      <Field label="Email" error={tried && err.email}><input className="field" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="your@email.com" /></Field>
      <Field label="Review title" error={tried && err.title} className="sm:col-span-2"><input className="field" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Summarise your experience" /></Field>
      <Field label="Your review" error={tried && err.content} className="sm:col-span-2"><textarea rows={4} className="field" value={f.content} onChange={(e) => setF({ ...f, content: e.target.value })} placeholder="Share your experience with this product…" /></Field>
      <div className="flex gap-3 sm:col-span-2"><button type="submit" className="btn-ember min-h-[50px] rounded-full px-7 font-medium">Submit review</button><button type="button" onClick={onDone} className="btn-ghost min-h-[50px] rounded-full px-6">Cancel</button></div>
    </form>
  );
}

export default function Product() {
  const { slug = "" } = useParams();
  const p = useProduct(REDIRECT[slug] ? undefined : slug);
  const related = useRelatedProducts(p, 4);
  const reviews = useReviews(p?.id);
  const stats = useReviewStats();
  const { add, price, format } = useStore();
  const cmp = useCompare();
  const toast = useToast();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"story" | "use" | "in">("story");
  const [img, setImg] = useState(0);
  const [added, setAdded] = useState(0);
  const [writing, setWriting] = useState(false);
  const [shown, setShown] = useState(6);
  useTitle(p ? `${p.name} | Mount Kailash Apothecary`.slice(0, 60) : "Remedy | Mount Kailash", p?.short_description ?? undefined);
  useEffect(() => { setImg(0); setQty(1); setAdded(0); setTab("story"); }, [slug]);

  if (REDIRECT[slug]) return <Navigate to={`/shop/${REDIRECT[slug]}`} replace />;
  if (!p) return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-20">
      <h1 className="m-0 text-[clamp(44px,6vw,88px)] font-light leading-none">Product not found</h1>
      <p className="m-0 text-[19px] text-ash">The product you're looking for doesn't exist or has been removed.</p>
      <Btn to="/shop">Back to the shop</Btn>
    </section>
  );

  const lab = labelFor(p.slug);
  const images = [p.image_url, ...(p.additional_images ?? []), p.label_image_url].filter(Boolean) as string[];
  // Same source as the shop card (review T1): useReviewStats, spam already filtered out.
  const st = stats[p.id];
  const avg = st?.avg ?? (reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0);
  const reviewCount = st?.count ?? reviews.length;
  const stock = stockOf(p);
  const out = !stock.canBuy;
  const size = sizeOf(p);
  const d = discount(p);
  const doAdd = () => { add(p.id, qty); setAdded((a) => a + qty); toast({ title: `Added ${qty} to cart`, body: p.name, to: "/cart", action: "View cart" }); };

  return (
    <>
      <section className="wrap flex flex-wrap items-start gap-12 pb-24 pt-6 lg:gap-16 lg:pt-12">
        {/* gallery */}
        <div className="flex w-full flex-[1_1_480px] flex-col gap-4 lg:sticky lg:top-[110px]">
          <div className="glow relative grid aspect-square place-items-center overflow-hidden rounded-[32px]" style={{ background: "radial-gradient(circle at 50% 62%, #6a3a1a 0%, #2a1a10 42%, #111711 75%)" }}>
            <span aria-hidden="true" className="absolute inset-x-[20%] bottom-[10%] h-[18%] rounded-full blur-3xl" style={{ background: `${lab.color}66` }} />
            {images[img] ? <img key={images[img]} src={images[img]} alt={img === 0 ? p.name : `${p.name}, view ${img + 1}`} className="fadein float relative aspect-square w-[60%] rounded-[24px] bg-[#e9e1d6] object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]" />
              : <span className="text-ash">No photo yet</span>}
            {d && <span className="absolute left-5 top-5 rounded-full bg-ember px-3 py-1 text-[14px] font-medium text-coal">Save {d.pct}</span>}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3" role="group" aria-label="Product photos">
              {images.slice(0, 4).map((src, i) => (
                <button key={src} type="button" onClick={() => setImg(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={img === i} className={`overflow-hidden rounded-2xl border-2 transition-colors ${img === i ? "border-ember" : "border-transparent hover:border-line2"}`}>
                  <img src={src} alt="" loading="lazy" decoding="async" className="aspect-square w-full bg-[#e9e1d6] object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* details */}
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
          <nav aria-label="Breadcrumb" className="text-[15px] text-ash"><Link to="/shop" className="no-underline hover:text-ember">Remedies</Link> / <Link to={p.product_categories?.slug ? `/shop?category=${p.product_categories.slug}` : "/shop"} className="no-underline hover:text-ember">{p.product_categories?.name ?? "Apothecary"}</Link></nav>
          <h1 className="m-0 text-[clamp(52px,6vw,96px)] font-light leading-[0.95] tracking-[-0.03em]">{p.name}</h1>
          <div className="flex flex-wrap items-center gap-3 text-[15px] text-ash">
            <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: lab.color }} />{lab.use ?? p.product_categories?.name}</span>
            {reviewCount > 0 && <button type="button" onClick={() => document.getElementById("reviews")?.scrollIntoView({ block: "start" })} className="flex min-h-[44px] items-center gap-2 hover:text-cream"><Stars value={avg} size={15} />{avg.toFixed(1)} · {reviewCount} review{reviewCount > 1 ? "s" : ""}</button>}
          </div>
          {p.short_description && <p className="m-0 whitespace-pre-line text-[20px] leading-[1.55] text-body">{p.short_description}</p>}

          {/* Purchase block (review S3): size, price, stock, quantity and Add to cart together. */}
          <div className="flex flex-col gap-4 rounded-[24px] bg-moss p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <Price p={p} size="lg" />
              {size && <span className="text-[16px] text-body"><span className="text-stone">Size </span>{size}</span>}
            </div>
            <p className={`m-0 flex items-center gap-2 text-[16px] ${stock.tone === "out" ? "text-[#f0a08a]" : stock.tone === "low" ? "text-flame" : "text-body"}`}>
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${stock.tone === "out" ? "bg-[#f0a08a]" : stock.tone === "low" ? "bg-flame" : "bg-[#7fc39d]"}`} />{stock.label}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-line2" role="group" aria-label="Quantity">
                <button type="button" aria-label="One fewer" disabled={qty <= 1} onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-12 w-12 place-items-center rounded-full hover:text-ember disabled:opacity-40"><IMinus size={18} /></button>
                <span className="min-w-[28px] text-center text-[18px]" aria-live="polite">{qty}</span>
                <button type="button" aria-label="One more" onClick={() => setQty(qty + 1)} className="grid h-12 w-12 place-items-center rounded-full hover:text-ember"><IPlus size={18} /></button>
              </div>
              <button type="button" disabled={out} onClick={doAdd} className="btn-ember min-h-[52px] min-w-0 flex-[1_1_200px] rounded-full px-6 text-[17px] font-medium">
                {out ? "Out of stock" : added ? `Added (${added}) · add ${qty} more` : `Add to cart · ${format(price(p) * qty)}`}
              </button>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2 border-t border-line2 p-0 pt-4 text-[15px] leading-relaxed text-body">
              <li className="flex items-start gap-2.5"><ITruck size={18} className="mt-0.5 shrink-0 text-ember" /><span>Delivery: {delivery.options.map((o) => `${o.label.replace(" in Saint Lucia", "")} ${o.price}`).join(" · ")}. You choose at checkout. <Link to="/terms-and-conditions#shipping" className="link-u text-cream">Shipping details</Link></span></li>
              <li className="flex items-start gap-2.5"><IShield size={18} className="mt-0.5 shrink-0 text-ember" /><span>{returnsPolicy.short} <Link to="/terms-and-conditions#returns" className="link-u text-cream">Returns policy</Link></span></li>
            </ul>
          </div>
          <button type="button" onClick={() => { const r = cmp.toggle(p.id); if (r === "full") toast({ title: "Maximum 3 items", body: "Remove one to add another." }); }} className="-mt-2 flex min-h-[44px] w-fit items-center gap-2 text-[15px] text-ash hover:text-cream" aria-pressed={cmp.has(p.id)}>
            <IScale size={18} className="text-ember" />{cmp.has(p.id) ? "In your comparison" : "Add to compare"}
          </button>

          {p.product_type === "raw_herb" && (
            <div className="rounded-[20px] bg-moss p-5">
              <p className="m-0 text-[18px]">Bulk orders available</p>
              <p className="m-0 mt-1 text-[16px] text-ash">Each order is 1 lb. Contact us for discounted pricing on quantities of 4-10 lbs.</p>
              <a href={site.whatsappLink(`Hi, I'd like to inquire about bulk pricing for ${p.name} (4-10 lbs).`)} target="_blank" rel="noreferrer" className="link-u mt-2 inline-flex min-h-[44px] items-center gap-2 text-[16px]"><IWhatsApp size={18} /> WhatsApp for bulk pricing</a>
            </div>
          )}

          <div role="tablist" aria-label="About this remedy" className="flex gap-2 border-b border-line">
            {([["story", "The story"], ["use", "How to take it"], ["in", "What is in it"]] as const).map(([k, l]) => (
              <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={`-mb-px min-h-[48px] border-b-2 px-1.5 text-[16px] transition-colors sm:px-3 ${tab === k ? "border-ember text-cream" : "border-transparent text-stone hover:text-cream"}`}>{l}</button>
            ))}
          </div>
          <div role="tabpanel" key={tab} className="fade text-[18px] leading-[1.65] text-body2">
            {tab === "story" && <div className="flex flex-col gap-4">{p.description && <p className="m-0 whitespace-pre-line">{p.description}</p>}{p.traditional_use && <p className="m-0 border-l-2 border-ember/60 pl-4 text-[17px] text-ash">{p.traditional_use}</p>}</div>}
            {tab === "use" && (
              <div className="grid grid-cols-1 gap-3 text-[16px] sm:grid-cols-2">
                <div className="rounded-2xl bg-moss p-4 sm:col-span-2"><span className="text-ash">Dose</span><p className="m-0 mt-1 whitespace-pre-line text-[17px] text-cream">{p.dosage_instructions ?? "Follow the directions on the label, or ask the herbalist."}</p></div>
                {size && <div className="rounded-2xl bg-moss p-4"><span className="text-ash">Size</span><p className="m-0 mt-1 text-cream">{size}</p></div>}
                <div className="rounded-2xl bg-moss p-4"><span className="text-ash">Form</span><p className="m-0 mt-1 capitalize text-cream">{(p.product_type ?? "remedy").replace("_", " ")}</p></div>
                {p.contraindications && <div className="rounded-2xl bg-char p-4 sm:col-span-2"><span className="text-flame">Take care</span><p className="m-0 mt-1 text-cream">{p.contraindications}</p></div>}
              </div>
            )}
            {tab === "in" && <div className="flex flex-col gap-4"><p className="m-0">{p.ingredients ?? "Ask us for the full ingredient list."}</p></div>}
          </div>

          <Fda />
        </div>
      </section>

      {/* help */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden">
        <img src={media.skilletWoodfire} alt="Smoke rising from a skillet over the fire" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,18,14,0.92) 0%, rgba(13,18,14,0.45) 70%)" }} />
        <Reveal className="px-site relative flex max-w-[680px] flex-col gap-5 py-16">
          <h2 className="m-0 text-[clamp(40px,4.5vw,68px)] font-light leading-none">Not sure it is the right one for you?</h2>
          <p className="m-0 text-[19px] leading-relaxed text-soft">Priest Kailash will tell you what to take and what to skip, in a one to one session online.</p>
          <div className="flex flex-wrap gap-3"><Btn to="/consultations" v="cream">Book a consultation</Btn><Btn href={site.whatsappLink(`Hello, I have a question about ${p.name}.`)} ext v="ghost">Ask on WhatsApp</Btn></div>
        </Reveal>
      </section>

      {/* reviews */}
      <section id="reviews" className="wrap scroll-mt-28 py-24">
        <div className="grid gap-12 lg:grid-cols-[360px_1fr]">
          <div className="flex flex-col gap-4 lg:sticky lg:top-[120px] lg:self-start">
            <h2 className="m-0 text-[clamp(36px,4vw,56px)] font-light leading-none">In their words</h2>
            {reviews.length ? (
              <>
                <div className="flex items-baseline gap-3"><span className="text-[64px] font-light leading-none">{avg.toFixed(1)}</span><Stars value={avg} size={20} /></div>
                <p className="m-0 text-[16px] text-ash">Based on {reviewCount} review{reviewCount > 1 ? "s" : ""}</p>
                <div className="flex flex-col gap-1.5">{[5, 4, 3, 2, 1].map((s) => { const n = reviews.filter((r) => r.rating === s).length; return <div key={s} className="flex items-center gap-3 text-[14px] text-ash"><span className="w-3">{s}</span><span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-ember" style={{ width: `${(n / reviews.length) * 100}%` }} /></span><span className="w-5 text-right">{n}</span></div>; })}</div>
              </>
            ) : <p className="m-0 text-[18px] text-ash">No reviews yet. Be the first to share your journey.</p>}
            {!writing && <button type="button" onClick={() => setWriting(true)} className="btn-ghost mt-2 min-h-[50px] w-fit rounded-full px-6">Write a review</button>}
          </div>
          <div className="flex flex-col gap-4">
            {writing && <ReviewForm onDone={() => setWriting(false)} />}
            {reviews.slice(0, shown).map((r) => (
              <article key={r.id} className="rounded-[24px] bg-moss p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3"><Stars value={r.rating} />{r.is_verified_purchase && <span className="flex items-center gap-1.5 text-[13px] text-ash"><ICheck size={14} className="text-ember" />Verified purchase</span>}</div>
                {r.title && <h3 className="m-0 mt-3 text-[22px] font-light">{r.title}</h3>}
                {r.content && <p className="m-0 mt-2 text-[17px] leading-relaxed text-body">{r.content}</p>}
                <p className="m-0 mt-4 text-[14px] text-stone">{r.user_name ?? "Customer"} · {fmtDate(r.created_at)}</p>
              </article>
            ))}
            {reviews.length > shown && <button type="button" onClick={() => setShown(shown + 6)} className="link-u min-h-[44px] w-fit text-[16px]">Load more reviews</button>}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap pb-28">
          <h2 className="m-0 mb-7 text-[36px] font-light">Taken alongside</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
        </section>
      )}
    </>
  );
}
