import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { useCategories } from "@shared/lib/data";
import { delivery, isBestSeller, shopLinks } from "@shared/lib/policy";
import { FORMS, formOf, useCatalogue, type FormKey } from "@/lib/catalog";
import { useTitle } from "@/lib/hooks";
import { useUI } from "@/lib/ui-state";
import { SpecimenCard } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { FDA, Icon, Reveal } from "@/components/ui";

type Sort = "cabinet" | "low" | "high" | "az" | "new";

function Drawer({ code, label, count, on, onClick, sub }: { code: string; label: string; count: number; on: boolean; onClick: () => void; sub?: string }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} disabled={count === 0}
      className={`drawer-pull group relative flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-[3px] border px-3 pb-6 pt-4 text-center disabled:opacity-40 ${on ? "border-sulfur bg-[#29483a]" : "border-paper/15 bg-canopy-deep hover:bg-[#1c3528]"}`}>
      <span className={`w-full max-w-[200px] rounded-[2px] border px-2.5 py-2 transition-colors ${on ? "border-ink bg-sulfur text-ink" : "border-ink/60 bg-paper text-ink"}`}>
        <span className="flex justify-between font-mono text-[11px] text-ink-soft"><span>{code}</span><span>{String(count).padStart(2, "0")}</span></span>
        <span className="mt-0.5 block font-display text-[17px] leading-[1.1] sm:text-[19px]">{label}</span>
      </span>
      {sub && <span className="hidden font-mono text-[11px] leading-snug text-paper/85 lg:block">{sub}</span>}
      <span aria-hidden className={`absolute bottom-2.5 h-2 w-10 rounded-b-full ${on ? "bg-sulfur" : "bg-paper/40 group-hover:bg-paper/70"}`} />
    </button>
  );
}

/** Each drawer writes the same URL the footer and menu links use (shopLinks), so links and drawers agree. */
const FORM_URL: Record<FormKey, [string, string]> = {
  tincture: ["type", "tincture"], tea: ["category", "traditional-teas"], capsule: ["category", "capsules-powders"],
  raw: ["category", "raw-herbs"], bundle: ["category", "curated-bundles"], book: ["category", "books"], soap: ["category", "soaps"],
};
const TYPE_FORM: Record<string, FormKey> = { tincture: "tincture", tea: "tea", capsule: "capsule", raw: "raw", raw_herb: "raw", bundle: "bundle", book: "book", soap: "soap" };
const CAT_FORM: Record<string, FormKey> = { tonics: "tincture", "traditional-teas": "tea", "capsules-powders": "capsule", "raw-herbs": "raw", bulk: "raw", "curated-bundles": "bundle", books: "book", soaps: "soap" };

export default function Shop() {
  useTitle("Herbal Tinctures & Sea Moss Apothecary | Mount Kailash");
  const { products, conditions, no, needs } = useCatalogue();
  const categories = useCategories();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  // URL contract: ?type= / ?category= / ?condition= / ?view= (older ?form= / ?need= still read)
  const typeP = params.get("type"), catP = params.get("category");
  const form: FormKey | null = (params.get("form") as FormKey | null) ?? (typeP ? TYPE_FORM[typeP] ?? null : null) ?? (catP ? CAT_FORM[catP] ?? null : null);
  const extraCat = catP && !CAT_FORM[catP] ? categories.find((c) => c.slug === catP) ?? null : null; // e.g. womens, mens
  const need = params.get("condition") ?? params.get("need");
  const view = params.get("view");
  const best = view === "best-sellers";
  const [sort, setSort] = useState<Sort>("cabinet");
  const resultsRef = useRef<HTMLDivElement>(null);
  const needsRef = useRef<HTMLDivElement>(null);
  const { setChatOpen } = useUI();

  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);
  useEffect(() => {
    if (view !== "conditions") return;
    const t = window.setTimeout(() => needsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [view]);
  const scrollResults = () => setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  const update = (fn: (n: URLSearchParams) => void) => { const n = new URLSearchParams(params); fn(n); setParams(n, { replace: true }); };
  const setQuery = (v: string) => update((n) => { if (v) n.set("q", v); else n.delete("q"); });
  const pickForm = (k: FormKey) => {
    update((n) => {
      const on = form === k;
      ["form", "type", "category"].forEach((x) => n.delete(x));
      if (!on) { const [key, val] = FORM_URL[k]; n.set(key, val); }
    });
    scrollResults();
  };
  const pickNeed = (slug: string) => {
    update((n) => { const on = need === slug; n.delete("need"); n.delete("view"); if (on) n.delete("condition"); else n.set("condition", slug); });
    scrollResults();
  };
  const clearAll = () => { setQ(""); setParams(new URLSearchParams(), { replace: true }); };

  const inCat = (p: Product) => !extraCat || p.category_id === extraCat.id || (p as Product & { secondary_category_id?: string | null }).secondary_category_id === extraCat.id;
  const byForm = (p: Product) => !form || formOf(p) === form;
  const byNeed = (p: Product) => !need || needs(p).some((c) => c.slug === need);
  const byBest = (p: Product) => !best || isBestSeller(p);
  // counts follow the other active filters, so a drawer never opens onto an empty result
  const needCount = (slug: string) => products.filter((p) => byForm(p) && inCat(p) && byBest(p) && needs(p).some((c) => c.slug === slug)).length;
  const formCount = (k: FormKey) => products.filter((p) => byNeed(p) && inCat(p) && byBest(p) && formOf(p) === k).length;
  const term = q.trim().toLowerCase();
  const shown = useMemo(() => {
    let l = products.filter((p) => byForm(p) && byNeed(p) && inCat(p) && byBest(p));
    if (term) l = l.filter((p) => `${p.name} ${p.description ?? ""} ${p.short_description ?? ""} ${p.ingredients ?? ""} ${p.slug}`.toLowerCase().includes(term));
    const s = l.slice();
    if (sort === "low") s.sort((a, b) => Number(a.price_usd) - Number(b.price_usd));
    if (sort === "high") s.sort((a, b) => Number(b.price_usd) - Number(a.price_usd));
    if (sort === "az") s.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "new") s.sort((a, b) => String((b as Product & { created_at?: string }).created_at).localeCompare(String((a as Product & { created_at?: string }).created_at)));
    return s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, form, need, term, sort, needs, extraCat, best]);
  const filtered = !!(form || need || term || extraCat || best);
  const needName = conditions.find((c) => c.slug === need)?.name;
  const formName = FORMS.find((f) => f.key === form)?.plural;
  const heading = term ? `Matches for “${q.trim()}”` : [best ? "Best sellers" : null, extraCat?.name, needName, formName].filter(Boolean).join(" · ") || "Every specimen";
  const needDrawers = conditions.map((c, i) => ({ c, i, n: needCount(c.slug) })).filter((d) => d.n > 0 || d.c.slug === need);
  const formDrawers = FORMS.map((f) => ({ f, n: formCount(f.key) })).filter((d) => d.n > 0 || d.f.key === form);

  const grid = (list: Product[]) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:[grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
      {list.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 0.06} className="h-full"><SpecimenCard p={p} no={no(p)} needs={needs(p)} /></Reveal>)}
    </div>
  );

  return (
    <>
      {/* masthead */}
      <section className="wrap relative grid items-end gap-10 pb-12 pt-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">The Mount Kailash Apothecary · {products.length} specimens</span>
          <h1 className="h-display text-[clamp(52px,7.4vw,118px)]"><span className="sr-only">Shop Caribbean wellness medicine: </span>The collection</h1>
          <p className="lede max-w-[620px]">Herbal formulas from the Mount Kailash practice in Saint Lucia: tinctures, teas, capsules, raw herbs and bundles, each written up with what is in it and how it is traditionally taken.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-ink-soft">
            {delivery.options.map((o) => <li key={o.id}>{o.label}: {o.price}</li>)}
            <li><Link to="/terms-and-conditions#shipping" className="link-u">Shipping and returns</Link></li>
          </ul>
        </div>
        <div className="relative hidden h-[300px] lg:block" aria-hidden>
          <Botanical kind="fern" seed={4} className="absolute right-[34%] top-0 h-full text-ink/80" sway />
          <Botanical kind="cassia" seed={9} delay={0.6} className="absolute right-0 top-4 h-[92%] text-moss" sway />
        </div>
      </section>

      {/* the cabinet */}
      <section className="on-dark bg-canopy text-paper" aria-label="Browse the cabinet">
        <div className="wrap py-10 sm:py-12">
          <div className="mb-8 flex flex-wrap gap-2.5">
            <Link to={best ? shopLinks.all : shopLinks.bestSellers} aria-pressed={best} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[15px] ${best ? "border-sulfur bg-sulfur text-ink" : "border-paper/60 text-paper hover:bg-paper hover:text-ink"}`}>
              Best sellers <span className="font-mono text-[12px]">{products.filter(isBestSeller).length}</span>
            </Link>
            <Link to={shopLinks.byCondition} className="inline-flex min-h-[44px] items-center rounded-full border border-paper/60 px-4 text-[15px] text-paper hover:bg-paper hover:text-ink">Shop by condition</Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-[160px_1fr]">
            <div id="conditions" ref={needsRef} className="scroll-mt-[96px]"><h2 className="font-display text-[28px] leading-none">By condition</h2><p className="mt-2 font-mono text-[12px] text-paper/85">Drawers sorted by need</p></div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {needDrawers.map(({ c, i, n }) => <Drawer key={c.id} code={`N${String(i + 1).padStart(2, "0")}`} label={c.name.replace(/&/g, "and")} count={n} on={need === c.slug} onClick={() => pickNeed(c.slug)} />)}
            </div>
            <div><h2 className="font-display text-[28px] leading-none">By form</h2><p className="mt-2 font-mono text-[12px] text-paper/85">How the plant is prepared</p></div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {formDrawers.map(({ f, n }) => <Drawer key={f.key} code={f.code} label={f.plural} count={n} on={form === f.key} onClick={() => pickForm(f.key)} />)}
            </div>
          </div>
        </div>
      </section>

      {/* toolbar */}
      <div ref={resultsRef} className="sticky top-[72px] z-30 scroll-mt-[72px] border-b border-ink/20 bg-ash/95 backdrop-blur">
        <div className="wrap flex flex-wrap items-center gap-3 py-3">
          <label className="relative flex min-w-[220px] flex-1 items-center sm:max-w-[380px]">
            <span className="sr-only">Search the collection</span>
            <Icon.search className="pointer-events-none absolute left-3 h-5 w-5 text-ink-soft" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setQuery(e.target.value); }} placeholder="Search a remedy or a plant" className="input !min-h-[44px] pl-10" />
          </label>
          <label className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[.06em] text-ink-soft">
            Order
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input !min-h-[44px] !w-auto pr-8 font-sans normal-case tracking-normal text-ink">
              <option value="cabinet">Cabinet order</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="az">Name, A to Z</option><option value="new">Newest</option>
            </select>
          </label>
          <span className="ml-auto font-mono text-[13px] text-ink-soft" aria-live="polite">{shown.length} of {products.length}</span>
          {filtered && <button type="button" onClick={clearAll} className="min-h-[44px] rounded-full border border-ink px-4 text-[14px] hover:bg-ink hover:text-paper">Clear all</button>}
        </div>
      </div>

      <section className="wrap py-12" aria-live="polite">
        <FDA className="mb-10 max-w-[820px]" />
        {filtered || sort !== "cabinet" ? (
          <>
            <h2 className="h-display mb-8 text-[clamp(32px,3.6vw,52px)]">{heading}</h2>
            {shown.length ? grid(shown) : (
              <div className="grid items-center gap-10 border border-dashed border-ink p-8 sm:p-12 md:grid-cols-[200px_1fr]">
                <Botanical kind="leaf" seed={1} className="mx-auto h-[220px] text-ink/70" />
                <div>
                  <p className="tag-mono text-seal">Drawer empty</p>
                  <h3 className="mt-2 font-display text-[36px] leading-tight">{term ? `Nothing filed under “${q.trim()}”` : "No remedies in this drawer"}</h3>
                  <p className="mt-3 max-w-[460px] text-[17px] text-ink-soft">Try a plant name, a different need, or ask the herbalist which formula suits you.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={clearAll} className="btn-ink">Clear filters and show all {products.length}</button>
                    <button type="button" onClick={() => setChatOpen(true)} className="btn-line">Ask the herbalist</button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          FORMS.map((f) => {
            const list = shown.filter((p) => formOf(p) === f.key);
            if (!list.length) return null;
            return (
              <div key={f.key} className="mb-20 last:mb-0">
                <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[13px] text-ink-soft">Drawer {f.code}</span>
                    <h2 className="h-display text-[clamp(32px,3.6vw,52px)]">{f.plural}</h2>
                  </div>
                  <span className="font-mono text-[13px] text-ink-soft">{f.note} · {list.length}</span>
                </div>
                {grid(list)}
                {f.key === "tincture" && (
                  <Reveal className="mt-10 grid overflow-hidden rounded-tag bg-sulfur md:grid-cols-[1fr_1.3fr]">
                    <img src={sm(media.healerRootCalabash)} alt="Priest Kailash preparing a root in a calabash" loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto" />
                    <div className="flex flex-col justify-center gap-4 p-8 sm:p-12">
                      <span className="font-mono text-[13px]">Not sure which drawer?</span>
                      <p className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.02]">Book a consultation with Priest Kailash</p>
                      <p className="max-w-[460px] text-[17px] leading-[1.55]">One to one by video, or in person in Saint Lucia. Bring your health history and leave with a protocol written for you.</p>
                      <div className="flex flex-wrap gap-3"><Link to="/consultations" className="btn-ink">Book a time</Link><button type="button" onClick={() => setChatOpen(true)} className="btn-line">Ask the herbalist</button></div>
                    </div>
                  </Reveal>
                )}
              </div>
            );
          })
        )}
      </section>

      <section className="wrap grid gap-6 border-t border-ink/30 pb-24 pt-12 md:grid-cols-3" aria-label="Explore also">
        {[
          ["/the-answer", "The Answer, Caribbean immune elixir", "The story behind our immune-support tincture of Anamu and Soursop."],
          ["/wholesale", "Wholesale Caribbean botanicals", "Source practitioner-grade Saint Lucia botanicals for your clinic or dispensary."],
          ["/school", "Herbal Physician School", "The Level 1 programme: online theory, then a practical in Saint Lucia with Priest Kailash."],
        ].map(([to, t, d]) => (
          <Link key={to} to={to} className="group flex flex-col gap-2 py-2">
            <span className="font-mono text-[12px] uppercase tracking-[.08em] text-ink-soft">Explore also</span>
            <span className="font-display text-[26px] leading-tight group-hover:text-moss">{t} <Icon.arrow className="inline h-5 w-5 transition-transform group-hover:translate-x-1" /></span>
            <span className="text-[16px] text-ink-soft">{d}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
