import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { media, sm, site } from "@shared/lib/site";
import { discount, isBestSeller, shopLinks } from "@shared/lib/policy";
import { useCategories, useConditions, useProduct, useProducts, useReviewStats } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import type { Product } from "@shared/lib/types";
import { FDA, I, ProductCard, ProductPlate, Reveal, SectionHead, Stars } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { useTitle } from "../lib/util";

type Sort = "featured" | "low" | "high" | "newest";
const TYPE_LABEL: Record<string, string> = { tincture: "Liquid tinctures", capsule: "Capsules", raw_herb: "Raw herbs", bundle: "Bundles", book: "Books", soap: "Soaps" };
const SORTS: Sort[] = ["featured", "low", "high", "newest"];

/**
 * Every filter lives in the URL (review S1/S2): ?type= ?category= ?condition= ?q= ?sort= ?view=best-sellers|conditions.
 * The older ?need= and ?form= names still work. Options that would return nothing are hidden.
 */
export default function Shop() {
  useTitle("Herbal Tinctures & Remedies | Mount Kailash Apothecary");
  const products = useProducts();
  const categories = useCategories();
  const { conditions, assignments } = useConditions();
  const [params, setParams] = useSearchParams();
  const type = params.get("type");
  const cat = params.get("category") ?? params.get("form");
  const need = params.get("condition") ?? params.get("need");
  const view = params.get("view");
  const best = view === "best-sellers";
  const sortP = params.get("sort") as Sort | null;
  const sort: Sort = sortP && SORTS.includes(sortP) ? sortP : "featured";
  const [q, setQ] = useState(params.get("q") ?? "");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);
  useEffect(() => {
    if (view !== "conditions") return;
    const t = window.setTimeout(() => document.getElementById("conditions")?.scrollIntoView({ block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [view]);

  const byCondition = useMemo(() => {
    const m = new Map<string, Set<string>>();
    assignments.forEach((a) => { if (!m.has(a.condition_id)) m.set(a.condition_id, new Set()); m.get(a.condition_id)!.add(a.product_id); });
    return m;
  }, [assignments]);

  const term = q.trim().toLowerCase();
  // Each filter as a predicate, so option counts can be computed against the other active filters.
  const preds = useMemo(() => {
    const c = conditions.find((x) => x.slug === need); const ids = c ? byCondition.get(c.id) : null;
    const k = categories.find((x) => x.slug === cat);
    return {
      need: (p: Product) => !need || !!ids?.has(p.id),
      cat: (p: Product) => !cat || (!!k && (p.category_id === k.id || p.secondary_category_id === k.id)),
      type: (p: Product) => !type || p.product_type === type,
      best: (p: Product) => !best || isBestSeller(p),
      term: (p: Product) => !term || `${p.name} ${p.slug} ${p.short_description ?? ""} ${p.description ?? ""} ${p.product_type ?? ""}`.toLowerCase().includes(term),
    };
  }, [need, cat, type, best, term, conditions, categories, byCondition]);
  const except = (skip: keyof typeof preds) => products.filter((p) => (Object.keys(preds) as (keyof typeof preds)[]).every((k) => k === skip || preds[k](p)));

  const filtered = useMemo(() => {
    const list = products.filter((p) => Object.values(preds).every((f) => f(p)));
    if (sort === "low") list.sort((a, b) => (a.price_usd ?? 0) - (b.price_usd ?? 0));
    if (sort === "high") list.sort((a, b) => (b.price_usd ?? 0) - (a.price_usd ?? 0));
    if (sort === "newest") list.sort((a, b) => String((b as Product & { created_at?: string }).created_at ?? "").localeCompare(String((a as Product & { created_at?: string }).created_at ?? "")));
    return list;
  }, [products, preds, sort]);

  const forNeeds = except("need");
  const needs = conditions.filter((c) => forNeeds.some((p) => byCondition.get(c.id)?.has(p.id)) || c.slug === need);
  const forCats = except("cat");
  const cats = categories.filter((c) => forCats.some((p) => p.category_id === c.id || p.secondary_category_id === c.id) || c.slug === cat);
  const forTypes = except("type");
  const types = Object.keys(TYPE_LABEL).filter((t) => forTypes.some((p) => p.product_type === t) || t === type);

  const isDefault = !need && !cat && !type && !term && !best && sort === "featured";
  const setParam = (k: string, v: string | null, also: string[] = []) => {
    const next = new URLSearchParams(params);
    [k, ...also].forEach((x) => next.delete(x));
    if (v) next.set(k, v);
    if (k !== "view" && next.get("view") === "conditions") next.delete("view");
    setParams(next, { replace: true });
  };
  const chooseNeed = (s: string | null) => { setParam("condition", s, ["need"]); barRef.current?.scrollIntoView({ block: "start" }); };
  const chooseCat = (s: string | null) => setParam("category", s, ["form"]);
  const clearAll = () => { setQ(""); setParams({}, { replace: true }); };
  const needName = conditions.find((c) => c.slug === need)?.name;
  const catName = categories.find((c) => c.slug === cat)?.name;

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="wrap grid items-end gap-10 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-16">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The Mount Kailash apothecary</span>
          <h1 className="h-hero m-0"><span className="sr-only">Shop Caribbean wellness medicine tinctures and herbal remedies. </span>What we make <i className="text-gold">together.</i></h1>
          <p className="lede m-0 max-w-[540px]">Tinctures, teas, raw herbs and bundles, made in Saint Lucia under the guidance of Priest Kailash and bottled by hand.</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[14px]">
            {["Made in Saint Lucia", "Free pickup on the island", "International shipping US$30 flat"].map((t) => (
              <li key={t} className="rounded-full border border-cream/25 px-4 py-2 text-mist">{t}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[16px]">
            <Link to={shopLinks.bestSellers} className="link-u">Best sellers</Link>
            <Link to={shopLinks.byCondition} className="link-u">Shop by condition</Link>
          </div>
        </div>
        <figure className="m-0">
          <img decoding="async" src={sm(media.healerRootCalabash)} alt="Priest Kailash scraping a root into a calabash bowl" className="aspect-[4/3] w-full rounded-photo object-cover" loading="eager" />
          <figcaption className="mt-2 text-[14px] text-mist">Every bottle starts with a root, a leaf, and hands.</figcaption>
        </figure>
      </section>

      {/* Filter bar */}
      <div ref={barRef} id="filter-nav" className="sticky top-[68px] z-30 scroll-mt-[68px] border-y border-cream/15 bg-green/95 backdrop-blur-md">
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto pl-5 pr-12 [mask-image:linear-gradient(to_right,#000_calc(100%-56px),transparent)] lg:mx-0 lg:min-w-0 lg:flex-1 lg:pl-0 lg:pr-12" role="group" aria-label="Shop by condition (scroll for more)">
            <button type="button" className="chip" aria-pressed={!need} onClick={() => chooseNeed(null)}>All conditions</button>
            {needs.map((c) => (
              <button key={c.id} type="button" className="chip" aria-pressed={need === c.slug} onClick={() => chooseNeed(need === c.slug ? null : c.slug)}>{c.name}</button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-0 flex-[1_1_100%] sm:flex-1 lg:w-52 lg:flex-none">
              <span className="sr-only">Search products</span>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist">{I.search({ size: 18 })}</span>
              <input value={q} onChange={(e) => { setQ(e.target.value); setParam("q", e.target.value || null); }} placeholder="Search remedies" className="input min-h-[44px] rounded-full pl-11" />
            </label>
            <label className="sr-only" htmlFor="type-sel">Type</label>
            <select id="type-sel" value={type ?? ""} onChange={(e) => setParam("type", e.target.value || null)} className="input min-h-[44px] w-auto min-w-0 max-w-full rounded-full pr-8">
              <option value="">All types</option>
              {types.map((t) => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
            </select>
            <label className="sr-only" htmlFor="form-sel">Category</label>
            <select id="form-sel" value={cat ?? ""} onChange={(e) => chooseCat(e.target.value || null)} className="input min-h-[44px] w-auto min-w-0 max-w-full rounded-full pr-8">
              <option value="">All categories</option>
              {cats.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
            </select>
            <label className="sr-only" htmlFor="sort-sel">Sort</label>
            <select id="sort-sel" value={sort} onChange={(e) => setParam("sort", e.target.value === "featured" ? null : e.target.value)} className="input min-h-[44px] w-auto min-w-0 max-w-full rounded-full pr-8">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="newest">Newest</option>
            </select>
            <button type="button" className="chip" aria-pressed={best} onClick={() => setParam("view", best ? null : "best-sellers")}>Best sellers</button>
          </div>
        </div>
      </div>

      <div className="wrap pt-10">
        <FDA className="text-mist" />
      </div>

      {isDefault ? (
        <>
          <Featured />
          <section id="conditions" className="wrap scroll-mt-[150px] py-12" aria-labelledby="conditions-h">
            <h2 id="conditions-h" className="h-sec m-0 mb-8">Shop by <i className="text-gold">condition</i></h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {needs.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => chooseNeed(c.slug)} className="group flex min-h-[72px] w-full items-center justify-between gap-4 rounded-[20px] border border-cream/20 px-5 py-4 text-left transition-colors hover:border-gold">
                    <span className="flex flex-col"><span className="font-serif text-[26px] leading-tight group-hover:text-gold">{c.name}</span><span className="text-[14px] text-mist">{byCondition.get(c.id)?.size} remedies</span></span>
                    <span className="text-gold">{I.arrow({ size: 18 })}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className="wrap pb-24 pt-12">
            <SectionHead title={<>Every <i className="text-gold">remedy</i></>} aside={<span className="text-[15px] text-mist">{products.length} in the apothecary</span>} />
            <Grid list={products} />
          </section>
        </>
      ) : (
        <section className="wrap pb-24 pt-8" aria-live="polite">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <p className="m-0 font-serif text-[clamp(30px,3vw,44px)] leading-tight">
              {filtered.length} {best ? (filtered.length === 1 ? "best seller" : "best sellers") : filtered.length === 1 ? "remedy" : "remedies"}
              {type && <> · <i className="text-gold">{(TYPE_LABEL[type] ?? type).toLowerCase()}</i></>}
              {needName && <> for <i className="text-gold">{needName.toLowerCase()}</i></>}
              {catName && <> in <i className="text-gold">{catName.toLowerCase()}</i></>}
              {term && <> matching “<i className="text-gold">{q.trim()}</i>”</>}
            </p>
            <button type="button" onClick={clearAll} className="chip ml-auto">{I.close({ size: 16 })} Clear all filters</button>
          </div>
          {filtered.length ? <Grid list={filtered} /> : (
            <div className="grid items-center gap-10 rounded-[28px] bg-green-deep p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
              <img src={sm(media.healerRootCalabash)} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-photo object-cover" />
              <div className="flex flex-col gap-4">
                <h2 className="h-sub m-0">No remedies match{term ? ` “${q.trim()}”` : " these filters"}</h2>
                <p className="m-0 text-[17px] text-mist">Clear the filters to see all {products.length} remedies, or tell the team what you are looking for and they will point you to the right bottle.</p>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={clearAll} className="btn-gold">Reset filters and show all</button>
                  <a href={site.whatsappLink(`Hello, I'm looking for a remedy${term ? ` for: ${q.trim()}` : ""}.`)} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} Ask on WhatsApp</a>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      <ExploreAlso items={[
        { to: "/the-answer", t: "The Answer", b: "The story behind the tincture of Anamu, Vervain and Soursop leaves." },
        { to: "/wholesale", t: "Wholesale", b: "Saint Lucia botanicals for your clinic, practice or shop." },
        { to: "/consultations", t: "Not sure what to take?", b: "Book a consultation with Priest Kailash." },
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

function Featured() {
  const p = useProduct("the-answer");
  const { formatPrice, add, currency } = useStore();
  const stats = useReviewStats();
  const [added, setAdded] = useState(false);
  if (!p) return null;
  const orig = currency === "XCD" ? p.original_price_xcd : p.original_price_usd;
  const off = discount(p);
  const st = stats[p.id];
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
          <p className="m-0 max-w-md text-[18px] leading-relaxed text-ink-soft">Anamu, Vervain and Soursop leaves, wildcrafted in Saint Lucia. A daily traditional tonic for immune support.</p>
          {st && <Link to="/shop/the-answer#reviews" className="flex w-fit items-center gap-2 text-[15px] text-ink-soft"><Stars value={st.avg} tone="green" /> {st.count} review{st.count === 1 ? "" : "s"}</Link>}
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-[44px] leading-none">{formatPrice(p)}</span>
            {off && orig ? <s className="text-[18px] text-ink-mute">{currency === "XCD" ? "EC$" : "US$"}{orig.toFixed(2)}</s> : null}
            {off && <span className="rounded-full bg-gold px-3 py-1 text-[13px] text-ink">{off.pct} off</span>}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-green" onClick={() => { add(p.id); setAdded(true); window.setTimeout(() => setAdded(false), 1800); }}>{added ? <>{I.check({ size: 18 })} Added</> : <>{I.cart({ size: 18 })} Add to cart</>}</button>
            <Link to="/the-answer" className="btn-ghost-dark">Read its story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

