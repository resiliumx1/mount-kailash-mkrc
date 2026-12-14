import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useConditions, useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { media, sm } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { Btn, Eyebrow, Fda, HerbMarquee, Plate, Price, ProductCard, Reveal, Words, onSale, useTitle } from "../lib/ui";
import { IClose, ISearch } from "../lib/icons";
import { useToast } from "../lib/toast";

const FORMS: [string, string, (p: Product) => boolean][] = [
  ["all", "All forms", () => true],
  ["tinctures", "Tinctures & syrups", (p) => p.product_type === "tincture" && !/tea|bundle|kit|package/i.test(p.name)],
  ["teas", "Teas", (p) => /tea/i.test(p.name) && !/bundle/i.test(p.name)],
  ["capsules", "Capsules", (p) => p.product_type === "capsule"],
  ["bundles", "Bundles & kits", (p) => p.product_categories?.slug === "curated-bundles" || p.product_type === "bundle"],
  ["raw", "Raw herbs", (p) => p.product_type === "raw_herb" || p.product_categories?.slug === "raw-herbs"],
  ["books", "Books & soap", (p) => p.product_type === "book" || p.product_type === "soap"],
];
const SORTS = [["featured", "Featured"], ["low", "Price: low to high"], ["high", "Price: high to low"]] as const;

export default function Shop() {
  useTitle("Herbal Tinctures & Sea Moss Apothecary | Mount Kailash", "Hand-formulated herbal tinctures, capsules and teas from mineral-rich Saint Lucia botanicals.");
  const products = useProducts();
  const { conditions, assignments } = useConditions();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const need = params.get("need") ?? "all";
  const form = params.get("form") ?? "all";
  const sort = params.get("sort") ?? "featured";
  const { add } = useStore();
  const toast = useToast();
  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);

  const set = (k: string, v: string) => { const n = new URLSearchParams(params); if (!v || v === "all" || (k === "sort" && v === "featured")) n.delete(k); else n.set(k, v); setParams(n, { replace: true }); };
  const counts = useMemo(() => Object.fromEntries(conditions.map((c) => [c.slug, assignments.filter((a) => a.condition_id === c.id).length])), [conditions, assignments]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const cond = conditions.find((c) => c.slug === need);
    const ids = cond ? new Set(assignments.filter((a) => a.condition_id === cond.id).map((a) => a.product_id)) : null;
    const f = FORMS.find((x) => x[0] === form)?.[2] ?? (() => true);
    let r = products.filter((p) => (!ids || ids.has(p.id)) && f(p) && (!s || `${p.name} ${p.short_description ?? ""} ${p.description ?? ""} ${p.slug}`.toLowerCase().includes(s)));
    if (sort === "low") r = [...r].sort((a, b) => (a.price_usd ?? 0) - (b.price_usd ?? 0));
    if (sort === "high") r = [...r].sort((a, b) => (b.price_usd ?? 0) - (a.price_usd ?? 0));
    return r;
  }, [products, conditions, assignments, need, form, sort, q]);

  const filtered = need !== "all" || form !== "all" || q.trim() !== "" || sort !== "featured";
  const answer = products.find((p) => p.slug === "the-answer");
  const needName = conditions.find((c) => c.slug === need)?.name;

  return (
    <>
      <section className="wrap grid items-end gap-10 pb-14 pt-8 lg:grid-cols-[1.4fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <Eyebrow>The Mount Kailash apothecary</Eyebrow>
          <Words text="Rejuvenation starts here." className="m-0 text-[clamp(52px,7.5vw,120px)] font-light leading-[0.92] tracking-[-0.035em]" glowLast />
          <p className="fade m-0 max-w-xl text-[19px] leading-relaxed text-body" style={{ animationDelay: ".7s" }}>Complete protocols for inflammation, immunity, hormonal balance, and cellular repair. From our St. Lucian clinic to your doorstep.</p>
        </div>
        <div className="ph relative hidden h-[420px] rounded-[220px_220px_28px_28px] lg:block">
          <img src={sm(media.skilletWoodfire)} alt="Herbs and tomatoes stirred in a skillet over the wood fire" className="kb2 h-full w-full rounded-[220px_220px_28px_28px] object-cover" />
          <span className="absolute inset-0 rounded-[220px_220px_28px_28px] bg-gradient-to-t from-night/50 to-transparent" />
        </div>
      </section>

      <HerbMarquee />

      {/* filter bar */}
      <div id="filters" className="sticky top-[64px] z-30 border-b border-line bg-night/90 backdrop-blur-md lg:top-[70px]">
        <div className="wrap flex flex-col gap-3 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex min-w-[220px] flex-1 items-center sm:max-w-sm">
              <span className="sr-only">Search remedies</span>
              <ISearch size={18} className="pointer-events-none absolute left-4 text-ash" />
              <input value={q} onChange={(e) => { setQ(e.target.value); set("q", e.target.value); }} placeholder="Search remedies…" className="field !min-h-[46px] !rounded-full !py-2 !pl-11" />
            </label>
            <label className="flex-1 sm:flex-none"><span className="sr-only">Form</span>
              <select value={form} onChange={(e) => set("form", e.target.value)} className="field !min-h-[46px] !rounded-full !py-2 !text-[15px] sm:w-[200px]">{FORMS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <label className="flex-1 sm:flex-none"><span className="sr-only">Sort</span>
              <select value={sort} onChange={(e) => set("sort", e.target.value)} className="field !min-h-[46px] !rounded-full !py-2 !text-[15px] sm:w-[210px]">{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <span className="ml-auto hidden text-[15px] text-ash md:inline" aria-live="polite">{filtered ? `${list.length} of ${products.length}` : products.length} remedies</span>
          </div>
          <div className="no-scrollbar -mx-[var(--pad)] flex gap-2 overflow-x-auto px-[var(--pad)]" role="group" aria-label="Shop by need">
            {[{ slug: "all", name: "Every need" }, ...conditions].filter((c) => c.slug === "all" || counts[c.slug]).map((c) => (
              <button key={c.slug} type="button" onClick={() => set("need", c.slug)} aria-pressed={need === c.slug}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 text-[15px] transition-colors ${need === c.slug ? "border-ember bg-ember text-coal" : "border-line2 text-body hover:border-ember hover:text-cream"}`}>
                {c.name}{c.slug !== "all" && <span className={need === c.slug ? "text-coal/70" : "text-stone"}> {counts[c.slug]}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pb-24 pt-10">
        {!filtered && answer && (
          <Reveal className="relative mb-16 grid overflow-hidden rounded-[32px] bg-moss lg:grid-cols-2">
            <div className="p-6 sm:p-10"><Plate p={answer} size="hero" glow floating eager /></div>
            <div className="flex flex-col justify-center gap-5 p-7 pt-0 sm:p-12 lg:pl-4">
              <Eyebrow>Our foundational protocol</Eyebrow>
              <h2 className="m-0 text-[clamp(44px,5vw,76px)] font-light leading-none tracking-[-0.02em]">The Answer</h2>
              <p className="m-0 text-[19px] leading-relaxed text-body">{answer.description}</p>
              <Price p={answer} />
              {onSale(answer) && answer.promotion_badge && <span className="w-fit rounded-full bg-char px-3 py-1 text-[14px] text-flame">{answer.promotion_badge}</span>}
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => { add(answer.id); toast({ title: "Added to cart", body: answer.name, to: "/cart", action: "View cart" }); }} className="btn-ember min-h-[50px] rounded-full px-7 text-[17px] font-medium">Add to cart</button>
                <Btn to="/shop/the-answer" v="ghost">See the remedy</Btn>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 text-[clamp(30px,3vw,40px)] font-light">{q.trim() ? <>Results for “{q.trim()}”</> : needName ? needName : filtered ? "Your selection" : "All remedies"}</h2>
          {filtered && <button type="button" onClick={() => { setQ(""); setParams({}, { replace: true }); }} className="link-u inline-flex min-h-[44px] items-center gap-1 text-[16px]"><IClose size={16} /> Clear filters</button>}
        </div>

        {list.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-[28px] bg-moss p-10">
            <p className="m-0 text-[32px] font-light">No remedies found{q.trim() ? ` for “${q.trim()}”` : ""}.</p>
            <p className="m-0 text-[18px] text-ash">Try a different word or clear the filters. Or tell the herbalist what you are dealing with.</p>
            <div className="flex flex-wrap gap-3"><button type="button" onClick={() => { setQ(""); setParams({}, { replace: true }); }} className="btn-cream min-h-[50px] rounded-full px-6 font-medium">Clear filters</button><Btn to="/consultations" v="ghost">Book a consultation</Btn></div>
          </div>
        )}
        <Fda className="mt-14 max-w-3xl" />
      </div>
    </>
  );
}
