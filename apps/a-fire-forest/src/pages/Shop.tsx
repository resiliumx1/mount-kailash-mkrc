import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCategories, useConditions, useProducts } from "@shared/lib/data";
import { isBestSeller } from "@shared/lib/policy";
import { useStore } from "@shared/lib/store";
import { media, sm } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { Btn, Eyebrow, Fda, HerbMarquee, Plate, Price, ProductCard, Reveal, Words, scrollToId, useTitle } from "../lib/ui";
import { IClose, ISearch } from "../lib/icons";
import { useToast } from "../lib/toast";

/** Product forms, read from ?type= (the footer's "Liquid tinctures" link is ?type=tincture). */
const TYPES: [string, string][] = [["tincture", "Liquid tinctures"], ["capsule", "Capsules"], ["raw_herb", "Raw herbs"], ["bundle", "Bundles & kits"], ["book", "Books"], ["soap", "Soap"]];
const SORTS = [["featured", "Featured"], ["low", "Price: low to high"], ["high", "Price: high to low"]] as const;
/** Old links (?need=, ?form=) still land on the right filter. */
const LEGACY_FORM: Record<string, [string, string]> = { tinctures: ["type", "tincture"], capsules: ["category", "capsules-powders"], teas: ["category", "traditional-teas"], bundles: ["category", "curated-bundles"], raw: ["category", "raw-herbs"], books: ["category", "books"] };

type Filters = { category: string; type: string; condition: string; view: string; q: string };

export default function Shop() {
  useTitle("Herbal Tinctures & Sea Moss Apothecary | Mount Kailash", "Hand-formulated herbal tinctures, capsules and teas from mineral-rich Saint Lucia botanicals.");
  const products = useProducts();
  const categories = useCategories();
  const { conditions, assignments } = useConditions();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const legacy = LEGACY_FORM[params.get("form") ?? ""];
  const f: Filters = {
    category: params.get("category") ?? (legacy?.[0] === "category" ? legacy[1] : ""),
    type: params.get("type") ?? (legacy?.[0] === "type" ? legacy[1] : ""),
    condition: params.get("condition") ?? params.get("need") ?? "",
    view: params.get("view") ?? "",
    q: params.get("q") ?? "",
  };
  const sort = params.get("sort") ?? "featured";
  const { add } = useStore();
  const toast = useToast();
  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);

  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params);
    n.delete("need"); n.delete("form");
    if (legacy) n.set(legacy[0], legacy[1]);
    if (params.get("need") && !n.get("condition")) n.set("condition", params.get("need")!);
    if (!v || v === "all" || (k === "sort" && v === "featured")) n.delete(k); else n.set(k, v);
    setParams(n, { replace: true });
  };
  const reset = () => { setQ(""); setParams({}, { replace: true }); };

  /** Does product p pass every filter in fl? */
  const condIds = useMemo(() => {
    const m: Record<string, Set<string>> = {};
    for (const c of conditions) m[c.slug] = new Set(assignments.filter((a) => a.condition_id === c.id).map((a) => a.product_id));
    return m;
  }, [conditions, assignments]);
  const pass = (p: Product, fl: Filters) => {
    const cat = categories.find((c) => c.slug === fl.category);
    const s = fl.q.trim().toLowerCase();
    return (!fl.category || (cat ? p.category_id === cat.id || (p as { secondary_category_id?: string | null }).secondary_category_id === cat.id : p.product_categories?.slug === fl.category))
      && (!fl.type || p.product_type === fl.type)
      && (!fl.condition || !!condIds[fl.condition]?.has(p.id))
      && (fl.view !== "best-sellers" || isBestSeller(p))
      && (!s || `${p.name} ${p.short_description ?? ""} ${p.description ?? ""} ${p.slug}`.toLowerCase().includes(s));
  };
  /** How many results an option would give with the other filters kept: options that give 0 are hidden (review S1). */
  const countWith = (k: keyof Filters, v: string) => products.filter((p) => pass(p, { ...f, [k]: v })).length;

  const list = useMemo(() => {
    let r = products.filter((p) => pass(p, f));
    if (sort === "low") r = [...r].sort((a, b) => (a.price_usd ?? 0) - (b.price_usd ?? 0));
    if (sort === "high") r = [...r].sort((a, b) => (b.price_usd ?? 0) - (a.price_usd ?? 0));
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, categories, condIds, f.category, f.type, f.condition, f.view, f.q, sort]);

  const catOpts = categories.map((c) => ({ c, n: countWith("category", c.slug) })).filter(({ c, n }) => n > 0 || c.slug === f.category);
  const typeOpts = TYPES.map(([k, l]) => ({ k, l, n: countWith("type", k) })).filter(({ k, n }) => n > 0 || k === f.type);
  const condOpts = conditions.map((c) => ({ c, n: countWith("condition", c.slug) })).filter(({ c, n }) => n > 0 || c.slug === f.condition);
  const bestN = countWith("view", "best-sellers");

  const filtered = !!(f.category || f.type || f.condition || f.view === "best-sellers" || q.trim() || sort !== "featured");
  const answer = products.find((p) => p.slug === "the-answer");
  const catName = categories.find((c) => c.slug === f.category)?.name;
  const typeName = TYPES.find(([k]) => k === f.type)?.[1];
  const condName = conditions.find((c) => c.slug === f.condition)?.name;
  const heading = q.trim() ? `Results for “${q.trim()}”` : [f.view === "best-sellers" ? "Best sellers" : "", condName, catName, typeName].filter(Boolean).join(" · ") || (filtered ? "Your selection" : "All remedies");

  // ?view=conditions opens the shop-by-condition section; ?view=best-sellers scrolls to the list.
  useEffect(() => {
    if (f.view !== "conditions" && f.view !== "best-sellers") return;
    const t = window.setTimeout(() => scrollToId(f.view === "conditions" ? "conditions" : "results"), 80);
    return () => window.clearTimeout(t);
  }, [f.view]);

  return (
    <>
      <section className="wrap grid items-end gap-10 pb-14 pt-8 lg:grid-cols-[1.4fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <Eyebrow>The Mount Kailash apothecary</Eyebrow>
          <Words text="Rejuvenation starts here." className="m-0 text-[clamp(52px,7.5vw,120px)] font-light leading-[0.92] tracking-[-0.035em]" glowLast />
          <p className="fade m-0 max-w-xl text-[19px] leading-relaxed text-body" style={{ animationDelay: ".7s" }}>Tinctures, teas, capsules and raw herbs made from Saint Lucian botanicals, shipped from the island or collected in person.</p>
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
            <label className="relative flex min-w-0 flex-[1_1_220px] items-center sm:max-w-sm">
              <span className="sr-only">Search remedies</span>
              <ISearch size={18} className="pointer-events-none absolute left-4 text-ash" />
              <input value={q} onChange={(e) => { setQ(e.target.value); set("q", e.target.value); }} placeholder="Search remedies…" className="field !min-h-[46px] !rounded-full !py-2 !pl-11" />
            </label>
            <label className="min-w-0 flex-[1_1_140px] sm:flex-none"><span className="sr-only">Form</span>
              <select value={f.type} onChange={(e) => set("type", e.target.value)} className="field !min-h-[46px] !rounded-full !py-2 !text-[15px] sm:w-[200px]">
                <option value="">All forms</option>{typeOpts.map(({ k, l, n }) => <option key={k} value={k}>{l} ({n})</option>)}
              </select>
            </label>
            <label className="min-w-0 flex-[1_1_140px] sm:flex-none"><span className="sr-only">Sort</span>
              <select value={sort} onChange={(e) => set("sort", e.target.value)} className="field !min-h-[46px] !rounded-full !py-2 !text-[15px] sm:w-[210px]">{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
            </label>
            <span className="ml-auto hidden text-[15px] text-ash md:inline" aria-live="polite">{filtered ? `${list.length} of ${products.length}` : products.length} remedies</span>
          </div>
          <div className="no-scrollbar -mx-[var(--pad)] flex gap-2 overflow-x-auto px-[var(--pad)]" role="group" aria-label="Category">
            <FilterChip active={!f.category && f.view !== "best-sellers"} onClick={() => { const n = new URLSearchParams(params); n.delete("category"); n.delete("view"); n.delete("form"); setParams(n, { replace: true }); }}>All categories</FilterChip>
            {bestN > 0 && <FilterChip active={f.view === "best-sellers"} onClick={() => set("view", f.view === "best-sellers" ? "" : "best-sellers")} n={bestN}>Best sellers</FilterChip>}
            {catOpts.map(({ c, n }) => <FilterChip key={c.slug} active={f.category === c.slug} onClick={() => set("category", f.category === c.slug ? "" : c.slug)} n={n}>{c.name}</FilterChip>)}
          </div>
        </div>
      </div>

      {/* shop by condition */}
      <section id="conditions" aria-labelledby="conditions-h" className={`wrap scroll-mt-[150px] pt-10 ${f.view === "conditions" ? "pb-4" : ""}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="conditions-h" className="m-0 text-[22px] font-normal text-ash">Shop by condition</h2>
          {f.condition && <button type="button" onClick={() => set("condition", "")} className="link-u inline-flex min-h-[44px] items-center gap-1 text-[16px]"><IClose size={16} /> Any condition</button>}
        </div>
        <div className={`mt-3 ${f.view === "conditions" ? "grid gap-2 sm:grid-cols-2 lg:grid-cols-3" : "no-scrollbar -mx-[var(--pad)] flex gap-2 overflow-x-auto px-[var(--pad)]"}`} role="group" aria-label="Shop by condition">
          {condOpts.map(({ c, n }) => (
            <button key={c.slug} type="button" onClick={() => { const nx = new URLSearchParams(params); nx.delete("need"); if (f.condition === c.slug) nx.delete("condition"); else nx.set("condition", c.slug); if (nx.get("view") === "conditions") nx.delete("view"); setParams(nx, { replace: true }); window.setTimeout(() => scrollToId("results"), 60); }} aria-pressed={f.condition === c.slug}
              className={f.view === "conditions"
                ? `row flex min-h-[64px] items-center justify-between gap-4 rounded-[18px] border px-5 text-left transition-colors ${f.condition === c.slug ? "border-ember bg-char" : "border-line2 hover:border-ember"}`
                : `min-h-[44px] shrink-0 rounded-full border px-4 text-[15px] transition-colors ${f.condition === c.slug ? "border-ember bg-ember text-coal" : "border-line2 text-body hover:border-ember hover:text-cream"}`}>
              {f.view === "conditions"
                ? <><span className="t text-[20px] font-light">{c.name}</span><span className="text-[15px] text-ash">{n} remedies</span></>
                : <>{c.name}<span className={f.condition === c.slug ? "text-coal" : "text-stone"}> {n}</span></>}
            </button>
          ))}
        </div>
      </section>

      <div className="wrap pb-24 pt-10">
        {!filtered && f.view !== "conditions" && answer && (
          <Reveal className="relative mb-16 grid overflow-hidden rounded-[32px] bg-moss lg:grid-cols-2">
            <div className="p-6 sm:p-10"><Plate p={answer} size="hero" glow floating eager /></div>
            <div className="flex flex-col justify-center gap-5 p-7 pt-0 sm:p-12 lg:pl-4">
              <Eyebrow>Our foundational protocol</Eyebrow>
              <h2 className="m-0 text-[clamp(44px,5vw,76px)] font-light leading-none tracking-[-0.02em]">The Answer</h2>
              <p className="m-0 text-[19px] leading-relaxed text-body">{answer.description}</p>
              <Price p={answer} />
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => { add(answer.id); toast({ title: "Added to cart", body: answer.name, to: "/cart", action: "View cart" }); }} className="btn-ember min-h-[50px] rounded-full px-7 text-[17px] font-medium">Add to cart</button>
                <Btn to="/shop/the-answer" v="ghost">See the remedy</Btn>
              </div>
            </div>
          </Reveal>
        )}

        <div id="results" className="mb-8 flex scroll-mt-[150px] flex-wrap items-baseline justify-between gap-4">
          <h2 className="m-0 text-[clamp(30px,3vw,40px)] font-light">{heading}</h2>
          {filtered && <button type="button" onClick={reset} className="link-u inline-flex min-h-[44px] items-center gap-1 text-[16px]"><IClose size={16} /> Clear all filters</button>}
        </div>

        {list.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-[28px] bg-moss p-10">
            <p className="m-0 text-[32px] font-light">No remedies found{q.trim() ? ` for “${q.trim()}”` : ""}.</p>
            <p className="m-0 text-[18px] text-ash">Nothing matches this combination. Show every remedy again, or tell the herbalist what you are dealing with.</p>
            <div className="flex flex-wrap gap-3"><button type="button" onClick={reset} className="btn-cream min-h-[50px] rounded-full px-6 font-medium">Show all remedies</button><Btn to="/consultations" v="ghost">Book a consultation</Btn></div>
          </div>
        )}
        <Fda className="mt-14 max-w-3xl" />
      </div>
    </>
  );
}

function FilterChip({ active, onClick, n, children }: { active: boolean; onClick: () => void; n?: number; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`min-h-[44px] shrink-0 rounded-full border px-4 text-[15px] transition-colors ${active ? "border-ember bg-ember text-coal" : "border-line2 text-body hover:border-ember hover:text-cream"}`}>
      {children}{n != null && <span className={active ? "text-coal" : "text-stone"}> {n}</span>}
    </button>
  );
}
