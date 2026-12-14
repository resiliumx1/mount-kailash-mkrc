import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { media, sm, site, liveAssets } from "@shared/lib/site";
import { useCategories, useConditions, useProduct, useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import type { Product } from "@shared/lib/types";
import { FDA, I, ProductCard, ProductPlate, Reveal, SectionHead } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { useTitle } from "../lib/util";

type Sort = "featured" | "low" | "high" | "newest";

export default function Shop() {
  useTitle("Herbal Tinctures & Sea Moss Apothecary | Mount Kailash");
  const products = useProducts();
  const categories = useCategories();
  const { conditions, assignments } = useConditions();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [need, setNeed] = useState<string | null>(params.get("need"));
  const [cat, setCat] = useState<string | null>(params.get("form"));
  const [sort, setSort] = useState<Sort>("featured");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);

  const byCondition = useMemo(() => {
    const m = new Map<string, Set<string>>();
    assignments.forEach((a) => { if (!m.has(a.condition_id)) m.set(a.condition_id, new Set()); m.get(a.condition_id)!.add(a.product_id); });
    return m;
  }, [assignments]);
  const needs = conditions.filter((c) => (byCondition.get(c.id)?.size ?? 0) > 0);
  const cats = categories.filter((c) => products.some((p) => p.category_id === c.id || p.secondary_category_id === c.id));

  const term = q.trim().toLowerCase();
  const filtered = useMemo(() => {
    let list = products.slice();
    if (need) { const c = conditions.find((x) => x.slug === need); const ids = c ? byCondition.get(c.id) : null; list = list.filter((p) => ids?.has(p.id)); }
    if (cat) { const c = categories.find((x) => x.slug === cat); list = list.filter((p) => c && (p.category_id === c.id || p.secondary_category_id === c.id)); }
    if (term) list = list.filter((p) => `${p.name} ${p.slug} ${p.short_description ?? ""} ${p.description ?? ""} ${p.product_type ?? ""}`.toLowerCase().includes(term));
    if (sort === "low") list.sort((a, b) => (a.price_usd ?? 0) - (b.price_usd ?? 0));
    if (sort === "high") list.sort((a, b) => (b.price_usd ?? 0) - (a.price_usd ?? 0));
    if (sort === "newest") list.sort((a, b) => String((b as Product & { created_at?: string }).created_at ?? "").localeCompare(String((a as Product & { created_at?: string }).created_at ?? "")));
    return list;
  }, [products, need, cat, term, sort, conditions, categories, byCondition]);

  const isDefault = !need && !cat && !term && sort === "featured";
  const setParam = (k: string, v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v); else next.delete(k);
    setParams(next, { replace: true });
  };
  const chooseNeed = (s: string | null) => { setNeed(s); setParam("need", s); barRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const chooseCat = (s: string | null) => { setCat(s); setParam("form", s); };
  const clearAll = () => { setNeed(null); setCat(null); setQ(""); setSort("featured"); setParams({}, { replace: true }); };
  const needName = conditions.find((c) => c.slug === need)?.name;
  const catName = categories.find((c) => c.slug === cat)?.name;

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="wrap grid items-end gap-10 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-16">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The Mount Kailash apothecary</span>
          <h1 className="h-hero m-0"><span className="sr-only">Shop Caribbean wellness medicine tinctures and herbal remedies. </span>What we make <i className="text-gold">together.</i></h1>
          <p className="lede m-0 max-w-[540px]">Complete protocols for inflammation, immunity, hormonal balance and cellular repair. Wildcrafted in Saint Lucia, bottled by hand, from our St. Lucian clinic to your doorstep.</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[14px]">
            {["3-day US shipping", "Wildcrafted in St. Lucia", "COA documentation", "100% natural · vegan · non-GMO"].map((t) => (
              <li key={t} className="rounded-full border border-cream/25 px-4 py-2 text-mist">{t}</li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-[1.3fr_1fr] gap-3">
          <figure className="m-0">
            <img src={sm(media.handsChoppingChives)} alt="Weathered hands chopping chives on a wooden board" className="aspect-[3/4] w-full rounded-photo object-cover" loading="eager" />
            <figcaption className="mt-2 text-[14px] text-mist-dim">Every bottle starts with hands.</figcaption>
          </figure>
          <div className="flex flex-col gap-3 pt-16">
            <img src={liveAssets.apothecaryDisplay} alt="The apothecary shelves at Mount Kailash" className="aspect-[3/4] w-full rounded-photo bg-green-soft object-cover" loading="eager" />
            <span className="text-[14px] text-mist-dim">The shelves at Marc</span>
          </div>
        </div>
      </section>

      <FormulaReel products={products} />

      {/* Filter bar */}
      <div ref={barRef} id="filter-nav" className="sticky top-[68px] z-30 scroll-mt-[68px] border-y border-cream/15 bg-green/95 backdrop-blur-md">
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-1 lg:px-0" role="group" aria-label="Shop by need">
            <button type="button" className="chip" aria-pressed={!need} onClick={() => chooseNeed(null)}>All needs</button>
            {needs.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={need === c.slug} onClick={() => chooseNeed(need === c.slug ? null : c.slug)}>
                {c.name} <span className="text-[12px] opacity-60">{byCondition.get(c.id)?.size}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative flex-1 lg:w-56 lg:flex-none">
              <span className="sr-only">Search products</span>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist">{I.search({ size: 18 })}</span>
              <input value={q} onChange={(e) => { setQ(e.target.value); setParam("q", e.target.value || null); }} placeholder="Search remedies" className="input min-h-[44px] rounded-full pl-11" />
            </label>
            <label className="sr-only" htmlFor="form-sel">Form</label>
            <select id="form-sel" value={cat ?? ""} onChange={(e) => chooseCat(e.target.value || null)} className="input min-h-[44px] w-auto rounded-full pr-8">
              <option value="">All forms</option>
              {cats.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
            </select>
            <label className="sr-only" htmlFor="sort-sel">Sort</label>
            <select id="sort-sel" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input min-h-[44px] w-auto rounded-full pr-8">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="wrap pt-10">
        <FDA className="text-mist" />
      </div>

      {isDefault ? (
        <>
          <Featured />
          {needs.slice(0, 4).map((c) => {
            const ids = byCondition.get(c.id)!;
            const list = products.filter((p) => ids.has(p.id)).slice(0, 8);
            return (
              <section key={c.id} className="wrap py-12" aria-label={c.name}>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="h-sub m-0">For <i className="text-gold">{c.name.toLowerCase()}</i></h2>
                  <button type="button" onClick={() => chooseNeed(c.slug)} className="link-u text-[15px]">All {ids.size}</button>
                </div>
                <div className="strip" tabIndex={0} aria-label={`${c.name} remedies`}>
                  {list.map((p) => <div key={p.id} className="!basis-[clamp(220px,22vw,300px)]"><ProductCard p={p} compact /></div>)}
                </div>
              </section>
            );
          })}
          <section className="wrap pb-24 pt-12">
            <SectionHead title={<>Every <i className="text-gold">remedy</i></>} aside={<span className="text-[15px] text-mist">{products.length} in the apothecary</span>} />
            <Grid list={products} />
          </section>
        </>
      ) : (
        <section className="wrap pb-24 pt-8" aria-live="polite">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <p className="m-0 font-serif text-[clamp(30px,3vw,44px)] leading-tight">
              {filtered.length} {filtered.length === 1 ? "remedy" : "remedies"}
              {needName && <> for <i className="text-gold">{needName.toLowerCase()}</i></>}
              {catName && <> in <i className="text-gold">{catName.toLowerCase()}</i></>}
              {term && <> matching “<i className="text-gold">{q.trim()}</i>”</>}
            </p>
            <button type="button" onClick={clearAll} className="chip ml-auto">{I.close({ size: 16 })} Clear all</button>
          </div>
          {filtered.length ? <Grid list={filtered} /> : (
            <div className="grid items-center gap-10 rounded-[28px] bg-green-deep p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
              <img src={sm(media.healerRootCalabash)} alt="" className="aspect-[4/3] w-full rounded-photo object-cover" />
              <div className="flex flex-col gap-4">
                <h2 className="h-sub m-0">No remedies found{term ? ` for “${q.trim()}”` : ""}</h2>
                <p className="m-0 text-[17px] text-mist">Try a different need or clear the filters. Or tell the team what you are looking for, and they will point you to the right bottle.</p>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={clearAll} className="btn-gold">Clear filters</button>
                  <a href={site.whatsappLink(`Hello, I'm looking for a remedy${term ? ` for: ${q.trim()}` : ""}.`)} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} Ask on WhatsApp</a>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      <ExploreAlso items={[
        { to: "/the-answer", t: "The Answer", b: "The story behind the oak-aged tincture of Anamu, Vervain and Soursop." },
        { to: "/wholesale", t: "Wholesale", b: "Practitioner-grade Saint Lucia botanicals for your clinic or dispensary." },
        { to: "/school", t: "The School", b: "Train as a herbal physician in Saint Lucia under Priest Kailash." },
      ]} />
    </div>
  );
}

function Grid({ list }: { list: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {list.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 0.05}><ProductCard p={p} compact /></Reveal>)}
    </div>
  );
}

function FormulaReel({ products }: { products: Product[] }) {
  const list = products.filter((p) => p.image_url).slice(0, 14);
  if (!list.length) return null;
  return (
    <section aria-label="Our formulas" className="relative overflow-hidden border-t border-cream/15 py-8">
      <div className="mq mq-slow hover:[animation-play-state:paused]">
        {[0, 1].map((k) => (
          <ul key={k} className="m-0 flex list-none gap-6 p-0 pr-6" aria-hidden={k === 1}>
            {list.map((p) => (
              <li key={p.id}>
                <Link to={`/shop/${p.slug}`} tabIndex={k === 1 ? -1 : 0} className="group flex w-[120px] flex-col items-center gap-2 text-center">
                  <ProductPlate p={p} shape="round" className="h-[96px] w-[96px]" />
                  <span className="line-clamp-2 text-[14px] leading-tight text-mist group-hover:text-gold">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const p = useProduct("the-answer");
  const { formatPrice, add, currency } = useStore();
  const [added, setAdded] = useState(false);
  if (!p) return null;
  const orig = currency === "XCD" ? p.original_price_xcd : p.original_price_usd;
  return (
    <section className="wrap py-12">
      <div className="grid overflow-hidden rounded-[32px] bg-cream text-green lg:grid-cols-[1fr_1.05fr]">
        <Link to="/shop/the-answer" className="relative block min-h-[360px] bg-gold/30" aria-label="The Answer">
          <ProductPlate p={p} shape="soft" size="hero" className="!absolute inset-0 !rounded-none" />
          <span className="absolute left-5 top-5 rounded-full bg-green px-4 py-1.5 text-[13px] text-gold">Flagship formula</span>
        </Link>
        <div className="on-cream flex flex-col gap-5 p-8 sm:p-12">
          <span className="eyebrow !text-green-leaf">Our foundational protocol</span>
          <h2 className="m-0 font-serif text-[clamp(48px,6vw,96px)] leading-[0.9]">The <i>Answer</i></h2>
          <p className="m-0 max-w-md text-[18px] leading-relaxed text-ink-soft">Anamu, Vervain and Soursop leaves, wildcrafted in Saint Lucia and steeped for 21 days in oak barrels. The daily tonic the whole mountain is built around.</p>
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-[44px] leading-none">{formatPrice(p)}</span>
            {orig && orig > (currency === "XCD" ? p.price_xcd ?? 0 : p.price_usd ?? 0) ? <s className="text-[18px] text-ink-mute">{currency === "XCD" ? "EC$" : "US$"}{orig.toFixed(2)}</s> : null}
            {p.promotion_badge && <span className="rounded-full bg-gold px-3 py-1 text-[13px] text-ink">{p.promotion_badge}</span>}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-green" onClick={() => { add(p.id); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }}>{added ? <>{I.check({ size: 18 })} Added</> : <>{I.bag({ size: 18 })} Add to cart</>}</button>
            <Link to="/the-answer" className="btn-ghost-dark">Read its story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

