import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useRelatedProducts, useReviews } from "@shared/lib/data";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { site } from "@shared/lib/site";
import { badgeText, formLabel, formOf, ingredientList, latinPlants, plateFor, saleOf, splitName, stockText, useCatalogue } from "@/lib/catalog";
import { fmtDate, useTitle } from "@/lib/hooks";
import { useUI } from "@/lib/ui-state";
import { SpecimenCard } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { Accordion, Crumbs, FDA, Icon, Img, PreviewDone, Qty, Reveal, Stamp } from "@/components/ui";

const REDIRECTS: Record<string, string> = { "blood-detox": "herbal-detox", dewormer: "gut-balance", "fey-duvan-syrup": "anamu-syrup", fertility: "feminine-balance", "virility-herbal-virility-supplement": "male-balance", virility: "male-balance" };

function Stars({ n }: { n: number }) {
  return <span aria-label={`${n} out of 5`} className="font-mono text-[14px] tracking-[2px] text-moss">{"★".repeat(n)}<span className="text-ink/25">{"★".repeat(5 - n)}</span></span>;
}

function ReviewForm({ name, onClose }: { name: string; onClose: () => void }) {
  const [rating, setRating] = useState(0);
  const [f, setF] = useState({ name: "", email: "", title: "", content: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!rating) x.rating = "Please select a rating.";
    if (!f.name.trim()) x.name = "Name is required.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Valid email required.";
    if (!f.title.trim()) x.title = "Title is required.";
    if (f.content.trim().length < 10) x.content = "Review must be at least 10 characters.";
    setErr(x);
    if (!Object.keys(x).length) setDone(true);
  };
  if (done) return <PreviewDone title="Thank you. Your review would now await approval." onReset={onClose}><p>On the live site your review of {name} is saved as pending and appears once the team approves it. Nothing was sent from this preview.</p></PreviewDone>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-tag border border-ink bg-card p-6 sm:grid-cols-2 sm:p-8">
      <div className="sm:col-span-2">
        <p className="tag-mono mb-2 text-ink-soft">Your rating</p>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={rating === i} aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setRating(i)} className={`grid h-11 w-11 place-items-center rounded-tag border text-[20px] ${i <= rating ? "border-ink bg-sulfur" : "border-ink/30"}`}>★</button>
          ))}
        </div>
        {err.rating && <p className="err mt-1">{err.rating}</p>}
      </div>
      {([["name", "Your name", "text"], ["email", "Email", "email"]] as const).map(([k, l, t]) => (
        <label key={k} className="field"><span>{l}</span><input type={t} className="input" value={f[k]} aria-invalid={!!err[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />{err[k] && <em className="err not-italic">{err[k]}</em>}</label>
      ))}
      <label className="field sm:col-span-2"><span>Review title</span><input className="input" placeholder="Summarize your experience" value={f.title} aria-invalid={!!err.title} onChange={(e) => setF({ ...f, title: e.target.value })} />{err.title && <em className="err not-italic">{err.title}</em>}</label>
      <label className="field sm:col-span-2"><span>Your review</span><textarea rows={5} className="input" placeholder="Share your experience with this product…" value={f.content} aria-invalid={!!err.content} onChange={(e) => setF({ ...f, content: e.target.value })} />{err.content && <em className="err not-italic">{err.content}</em>}</label>
      <div className="flex flex-wrap gap-3 sm:col-span-2"><button className="btn-ink">Submit review</button><button type="button" onClick={onClose} className="btn-line">Cancel</button></div>
    </form>
  );
}

export default function Product() {
  const { slug = "" } = useParams();
  const { products, no, needs } = useCatalogue();
  const p = products.find((x) => x.slug === slug);
  const reviews = useReviews(p?.id);
  const related = useRelatedProducts(p, 4);
  const { formatPrice, format, currency, add, price } = useStore();
  const { toast, compare, toggleCompare } = useUI();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [writing, setWriting] = useState(false);
  const [shown, setShown] = useState(6);
  useTitle(p ? `${p.name} | Mount Kailash Apothecary`.slice(0, 60) : "Product not found | Mount Kailash");
  useEffect(() => { setImg(0); setQty(1); setWriting(false); }, [slug]);

  if (REDIRECTS[slug]) return <Navigate to={`/shop/${REDIRECTS[slug]}`} replace />;
  if (!p) return (
    <section className="wrap grid min-h-[60vh] items-center gap-10 py-20 md:grid-cols-[260px_1fr]">
      <Botanical kind="seed" className="mx-auto h-[260px] text-ink/70" />
      <div>
        <Stamp now>Not on file</Stamp>
        <h1 className="h-display mt-6 text-[clamp(44px,6vw,80px)]">Product not found</h1>
        <p className="lede mt-4 max-w-[520px]">The product you're looking for doesn't exist or has been removed from the cabinet.</p>
        <Link to="/shop" className="btn-ink mt-8">Back to the collection</Link>
      </div>
    </section>
  );

  const t = plateFor(p.slug);
  const name = splitName(p.name);
  const plants = latinPlants(p);
  const form = formOf(p);
  const sale = saleOf(p);
  const stock = stockText(p);
  const images = [p.image_url, ...(p.additional_images ?? [])].filter(Boolean) as string[];
  const ns = needs(p);
  const other = currency === "USD" ? `EC$${Number(p.price_xcd ?? Number(p.price_usd) * USD_TO_XCD).toFixed(2)}` : `US$${Number(p.price_usd).toFixed(2)}`;
  const orig = sale ? format(currency === "XCD" ? Number(p.original_price_xcd ?? Number(p.original_price_usd) * USD_TO_XCD) : Number(p.original_price_usd)) : null;
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const inCmp = compare.includes(p.id);
  const desc = (p.description ?? "").split(/\n+/).filter(Boolean);

  const ledger: [string, string][] = [
    ["Catalogue no.", no(p)],
    ...(plants.length ? [["Plant", plants.map((x) => `${x.common} (${x.latin})`).join("; ")] as [string, string]] : []),
    ["Form", formLabel(form)],
    ...(p.size_info ? [["Size", p.size_info] as [string, string]] : []),
    ...(form !== "book" ? [["Origin", "Saint Lucia, West Indies"] as [string, string]] : []),
    ...(ns.length ? [["Filed under", ns.map((c) => c.name).join(", ")] as [string, string]] : []),
    ["Drawer", p.product_categories?.name ?? formLabel(form)],
  ];

  const acc = [
    ...(p.ingredients ? [{ q: "Ingredients", a: <ul className="flex flex-col gap-1.5 font-mono text-[14px]">{ingredientList(p.ingredients).map((i) => <li key={i} className="flex gap-3"><span className="text-moss">—</span>{i}</li>)}</ul> }] : []),
    ...(p.pharmaceutical_info ? [{ q: "The science", a: <p>{p.pharmaceutical_info}</p> }] : []),
    { q: "Sourcing and integrity", a: <ul className="grid gap-1.5 sm:grid-cols-2">{["100% natural", "Vegan and non-GMO", "Made in Saint Lucia", "No synthetic fillers or artificial colouring"].map((x) => <li key={x} className="flex items-center gap-2"><Icon.check className="h-4 w-4 text-moss" />{x}</li>)}</ul> },
    { q: "Shipping and delivery", a: <div className="grid gap-4 sm:grid-cols-2"><div><p className="font-medium text-ink">St. Lucia, local delivery</p><p>Call our local number for expedited delivery in St. Lucia. Delivery fees EC$15–25 depending on zone, or collect in person at Mount Kailash.</p></div><div><p className="font-medium text-ink">International shipping</p><p>Orders ship from Saint Lucia and from a Miami fulfilment point. Tracking provided for all orders.</p></div></div> },
  ];

  return (
    <>
      <div className="wrap pb-6 pt-4"><Crumbs items={[{ to: "/", label: "Home" }, { to: "/shop", label: "Collection" }, { label: name.common }]} /></div>
      <section className="wrap grid gap-12 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 [&>*]:min-w-0">
        {/* plate */}
        <div className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="relative bg-card p-4 shadow-[0_24px_50px_rgba(29,42,34,.12)] sm:p-6">
            <span className="tape -top-2.5 left-8" aria-hidden /><span className="tape -top-2.5 right-8 rotate-[6deg]" aria-hidden />
            <div className="relative aspect-square overflow-hidden" style={{ background: t.plate }}>
              <span className="absolute left-4 top-3 z-[1] font-mono text-[13px]" style={{ color: t.deep }}>No. {no(p)}</span>
              <Botanical kind={form === "raw" ? "fern" : form === "tea" ? "vervain" : "sprig"} seed={no(p).charCodeAt(2)} className="absolute -right-[6%] bottom-0 h-[86%] opacity-30" stroke={t.deep} />
              <Img key={images[img]} src={images[img]} alt={`${p.name}${img ? `, view ${img + 1}` : ""}`} eager contain className="flip absolute inset-[8%] h-[84%] w-[84%] mix-blend-multiply" />
            </div>
            {images.length > 1 && (
              <div className="mt-4 flex gap-2.5 overflow-x-auto no-bar" role="tablist" aria-label="Product photographs">
                {images.map((src, i) => (
                  <button key={src} type="button" role="tab" aria-selected={img === i} aria-label={`Photograph ${i + 1} of ${images.length}`} onClick={() => setImg(i)}
                    className={`grid h-[72px] w-[72px] shrink-0 place-items-center border-2 ${img === i ? "border-ink" : "border-transparent"}`} style={{ background: t.plate }}>
                    <Img src={src} alt="" contain className="h-[86%] w-[86%] mix-blend-multiply" />
                  </button>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center justify-between font-mono text-[12px] text-ink-soft"><span>Mount Kailash herbarium</span><span>{images.length} plate{images.length === 1 ? "" : "s"}</span></div>
            {(sale || badgeText(p.badge)) && <Stamp className="absolute -right-2 top-10 sm:-right-5" rotate={7} delay={0.5}>{sale ? sale.label : badgeText(p.badge)}</Stamp>}
          </div>
          {p.label_image_url && (
            <figure className="mt-6 flex items-center gap-5 border border-dashed border-ink p-4">
              <Img src={p.label_image_url} alt={`${p.name} label and supplement facts`} contain className="h-24 w-24 shrink-0 bg-card" />
              <figcaption className="text-[15px] text-ink-soft"><span className="tag-mono block text-ink">Label and supplement facts</span><a href={p.label_image_url} target="_blank" rel="noreferrer" className="link-u mt-1 inline-block">Open the label full size</a></figcaption>
            </figure>
          )}
        </div>

        {/* label */}
        <div className="flex flex-col gap-6">
          <Link to={`/shop?form=${form}`} className="eyebrow self-start hover:underline">Specimen No. {no(p)} · {p.product_categories?.name ?? formLabel(form)}</Link>
          <div>
            <h1 className="h-display text-[clamp(46px,5.6vw,84px)]">{name.common}</h1>
            {name.latin && <p className="mt-2 font-display text-[24px] italic text-ink-soft">{name.latin}</p>}
          </div>
          {p.short_description && <p className="lede whitespace-pre-line">{p.short_description}</p>}
          <div className="flex flex-wrap items-end gap-x-4 gap-y-1 border-y border-ink py-5">
            <span className="font-mono text-[34px] leading-none">{formatPrice(p)}</span>
            {orig && <s className="font-mono text-[18px] text-ink-mute">{orig}</s>}
            <span className="font-mono text-[14px] text-ink-soft">≈ {other}</span>
            {stock && <span className="ml-auto font-mono text-[13px] text-seal">{stock}</span>}
            {p.promotion_text && sale && <span className="w-full pt-2 text-[15px] text-seal">{sale.label}</span>}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Qty value={qty} onChange={(n) => setQty(Math.max(1, n))} label={p.name} />
            <button type="button" disabled={p.stock_status === "out_of_stock"} onClick={() => { add(p.id, qty); toast({ title: `${qty} × ${name.common} in your basket`, action: { label: "View basket", to: "/cart" } }); }} className="btn-ink min-w-[200px] flex-1 disabled:opacity-50">
              {p.stock_status === "out_of_stock" ? "Out of stock" : `Add to basket · ${format(price(p) * qty)}`}
            </button>
            <button type="button" onClick={() => toggleCompare(p.id)} aria-pressed={inCmp} className={`btn ${inCmp ? "bg-ink text-paper" : "border border-ink"} !px-4`}><Icon.scale className="h-5 w-5" />{inCmp ? "On the tray" : "Compare"}</button>
          </div>
          <p className="font-mono text-[12.5px] text-ink-soft">{p.badge === "fermented" ? "Fermented formulation · " : ""}100% natural · Made in Saint Lucia · Non-GMO · Vegan</p>
          {form === "raw" && (
            <div className="rounded-tag bg-sulfur/60 p-5">
              <p className="font-display text-[22px]">Bulk orders available</p>
              <p className="mt-1 text-[15px]">Each order is 1 lb. Contact us for discounted pricing on larger quantities.</p>
              <a href={site.whatsappLink(`Hi, I'd like to inquire about bulk pricing for ${p.name} (4-10 lbs).`)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-medium underline underline-offset-4"><Icon.whatsapp className="h-5 w-5" />WhatsApp for bulk pricing</a>
            </div>
          )}

          {/* field note ledger */}
          <dl className="grid grid-cols-[130px_1fr] border border-ink font-mono text-[13px] sm:grid-cols-[160px_1fr]">
            <dt className="col-span-2 border-b border-ink bg-card px-4 py-2.5 font-medium text-seal">FIELD NOTE</dt>
            {ledger.map(([k, v], i) => (
              <div key={k} className={`contents`}>
                <dt className={`border-r border-ink px-4 py-2.5 text-ink-soft ${i < ledger.length - 1 ? "border-b" : ""}`}>{k}</dt>
                <dd className={`px-4 py-2.5 ${i < ledger.length - 1 ? "border-b border-ink" : ""}`}>{v}</dd>
              </div>
            ))}
          </dl>

          {p.traditional_use && <div><h2 className="tag-mono mb-2 text-moss">Traditionally used</h2><p className="font-display text-[23px] leading-[1.35]">{p.traditional_use}</p></div>}
          {p.dosage_instructions && <div><h2 className="tag-mono mb-2 text-moss">How to take</h2><p className="whitespace-pre-line text-[17px] leading-[1.6]">{p.dosage_instructions}</p></div>}
          {p.contraindications && <div className="border-l-[3px] border-seal pl-4"><h2 className="tag-mono mb-1 text-seal">Take care</h2><p className="text-[16px]">{p.contraindications}</p></div>}
          {desc.length > 0 && <div><h2 className="tag-mono mb-2 text-moss">About this formulation</h2>{desc.map((d, i) => <p key={i} className="mb-3 text-[17px] leading-[1.65] text-ink-soft">{d}</p>)}</div>}
          <Accordion items={acc} />
          <FDA />
        </div>
      </section>

      {/* reviews */}
      <section className="border-t border-ink/30 bg-paper py-20" aria-labelledby="rev-title">
        <div className="wrap grid gap-12 lg:grid-cols-[320px_1fr]">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">From the visitors' book</span>
            <h2 id="rev-title" className="h-display text-[clamp(34px,3.6vw,52px)]">Customer reviews</h2>
            {reviews.length ? (
              <p className="font-mono text-[14px] text-ink-soft"><span className="block font-display text-[48px] leading-none text-ink">{avg.toFixed(1)}</span>average of {reviews.length} approved review{reviews.length === 1 ? "" : "s"}</p>
            ) : <p className="text-ink-soft">No reviews yet. Be the first to share your journey; your experience helps others on their wellness path.</p>}
            {!writing && <button type="button" onClick={() => setWriting(true)} className="btn-line self-start">Write a review</button>}
          </div>
          <div className="flex flex-col gap-4">
            {writing && <ReviewForm name={p.name} onClose={() => setWriting(false)} />}
            {reviews.slice(0, shown).map((r, i) => (
              <Reveal as="article" key={r.id} delay={(i % 3) * 0.05} className="ruled relative rounded-tag bg-card p-6 pl-8">
                <span className="absolute left-3 top-6 bottom-6 w-px bg-seal/40" aria-hidden />
                <div className="flex flex-wrap items-center justify-between gap-3"><Stars n={r.rating} /><span className="font-mono text-[12px] text-ink-soft">{fmtDate(r.created_at)}</span></div>
                {r.title && <h3 className="mt-2 font-display text-[22px] leading-tight">{r.title}</h3>}
                {r.content && <p className="mt-2 text-[16px] leading-[2] text-ink-soft">{r.content}</p>}
                <p className="mt-3 font-mono text-[12px]">{r.user_name ?? "Customer"}{r.is_verified_purchase ? " · verified purchase" : ""}</p>
              </Reveal>
            ))}
            {reviews.length > shown && <button type="button" onClick={() => setShown(shown + 6)} className="btn-line self-start">More reviews</button>}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap py-20" aria-labelledby="rel-title">
          <div className="mb-9 flex items-baseline justify-between gap-4"><h2 id="rel-title" className="h-display text-[clamp(34px,3.6vw,52px)]">Filed alongside</h2><Link to="/shop" className="link-u">The whole collection</Link></div>
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
            {related.map((r) => <SpecimenCard key={r.id} p={r} no={no(r)} needs={needs(r)} compact />)}
          </div>
        </section>
      )}
    </>
  );
}
