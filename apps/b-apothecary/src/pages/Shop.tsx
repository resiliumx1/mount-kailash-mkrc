import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { liveAssets, media, sm } from "@shared/lib/site";
import { Dot, FDA, Plate, Price, Reveal, SaleFlag } from "../components/bits";
import { ProductCard } from "../components/ProductCard";
import { Icon } from "../components/Icon";
import { NEED_SHORT, needPalette } from "../lib/colour";
import { formOf, onSale, salePct, useProductMeta, useTitle, useUI } from "../lib/ui";
import { useNeedIndex } from "./Home";

const FORMS = ["Tincture", "Tea", "Capsules", "Bundle", "Raw herb", "Book", "Soap"];
const SORTS = [["featured", "Featured"], ["low", "Price, low to high"], ["high", "Price, high to low"], ["az", "Name, A to Z"]] as const;

export default function Shop() {
  useTitle("Herbal Tinctures & Sea Moss Apothecary");
  const products = useProducts();
  const { pal } = useProductMeta();
  const { addToCart } = useUI();
  const { conditions, map } = useNeedIndex();
  const [params, setParams] = useSearchParams();
  const need = params.get("need") ?? "all";
  const form = params.get("form") ?? "all";
  const sort = params.get("sort") ?? "featured";
  const [q, setQ] = useState(params.get("q") ?? "");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => { setQ(params.get("q") ?? ""); }, [params]);
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params);
    if (!v || v === "all" || (k === "sort" && v === "featured")) n.delete(k); else n.set(k, v);
    setParams(n, { replace: true });
  };

  const needs = conditions.filter((c) => (map.get(c.slug)?.length ?? 0) > 0);
  const cur = needs.find((c) => c.slug === need);
  const cp = cur ? needPalette(cur.slug) : null;

  const list = useMemo(() => {
    let l = need === "all" ? products : (map.get(need) ?? []);
    if (form !== "all") l = l.filter((p) => formOf(p) === form);
    const s = q.trim().toLowerCase();
    if (s) l = l.filter((p) => `${p.name} ${p.short_description ?? ""} ${p.description ?? ""} ${p.slug} ${p.product_type ?? ""}`.toLowerCase().includes(s));
    const price = (p: typeof l[number]) => p.price_usd ?? 0;
    if (sort === "low") l = [...l].sort((a, b) => price(a) - price(b));
    if (sort === "high") l = [...l].sort((a, b) => price(b) - price(a));
    if (sort === "az") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [need, form, sort, q, products, map]);

  const forms = FORMS.filter((f) => products.some((p) => formOf(p) === f));
  const answer = products.find((p) => p.slug === "the-answer");
  const pristine = need === "all" && form === "all" && !q && sort === "featured";
  const heading = q ? `“${q}”` : cur ? cur.name.replace(/&/g, "and") : form !== "all" ? `${form}${/s$/.test(form) ? "" : "s"}` : "All remedies";

  const Filters = (
    <div className="flex flex-col gap-1.5">
      <span className="mb-1 text-[14px] text-muted">Filter by need</span>
      {[{ slug: "all", name: "All remedies", base: "#193325" }, ...needs.map((c) => ({ slug: c.slug, name: c.name, base: needPalette(c.slug).base }))].map((n) => {
        const on = need === n.slug;
        const np = n.slug === "all" ? null : needPalette(n.slug);
        return (
          <button key={n.slug} type="button" onClick={() => { set("need", n.slug); setFiltersOpen(false); }} aria-pressed={on}
            className="flex min-h-[44px] items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-left text-[16px] text-deep transition-colors hover:bg-sand/60"
            style={{ background: on ? (np ? np.tint : "#ece6de") : undefined, fontWeight: on ? 500 : 400 }}>
            <Dot color={n.base} />
            <span className="flex-1">{n.name.replace(/&/g, "and")}</span>
            <span className="text-[13px] text-muted">{n.slug === "all" ? products.length : map.get(n.slug)?.length}</span>
          </button>
        );
      })}
      <span className="mb-1 mt-6 text-[14px] text-muted">Form</span>
      <div className="flex flex-wrap gap-2">
        {["all", ...forms].map((f) => (
          <button key={f} type="button" onClick={() => set("form", f)} aria-pressed={form === f}
            className={`min-h-[40px] rounded-full border px-3.5 text-[14px] transition-colors ${form === f ? "border-deep bg-deep text-white" : "border-[#ddd5cb] bg-white hover:border-deep"}`}>{f === "all" ? "Any form" : f}</button>
        ))}
      </div>
      <label className="field mt-6">Sort
        <select value={sort} onChange={(e) => set("sort", e.target.value)} className="input min-h-[46px] text-[16px]">
          {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
    </div>
  );

  return (
    <>
      <header className="wash" style={{ backgroundColor: cp ? cp.tint : "#F4EFEA" }}>
        <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10 pt-12 sm:pt-14">
          <div className="flex max-w-[860px] flex-col gap-3">
            <span className="text-[16px] text-muted">{cur ? "Shop by need" : "The shop"}</span>
            <h1 className="h-xl m-0 text-[clamp(46px,6vw,88px)]">{heading}</h1>
            {cur && <p className="lede m-0 max-w-[560px]">{cur.description}</p>}
            {!cur && !q && <p className="lede m-0 max-w-[560px]">Clinical formulas from our St. Lucia practice. Complete protocols for inflammation, immunity, hormonal balance and cellular repair.</p>}
          </div>
          <span className="text-[17px] text-moss">{list.length} {list.length === 1 ? "remedy" : "remedies"}</span>
        </div>
      </header>

      {pristine && (
        <section id="needs" className="wrap pt-10" aria-labelledby="needs-h">
          <h2 id="needs-h" className="h-md m-0 mb-5">Shop by need</h2>
          <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-4 xl:grid-cols-6">
            {needs.map((c, i) => {
              const np = needPalette(c.slug);
              const pick = map.get(c.slug)?.find((p) => p.image_url);
              return (
                <button key={c.id} type="button" onClick={() => set("need", c.slug)}
                  className="tile pop flex min-h-[150px] w-[64vw] max-w-[260px] flex-none snap-start flex-col justify-between gap-3 rounded-[22px] p-4 text-left sm:w-auto sm:max-w-none"
                  style={{ background: np.tint, animationDelay: `${i * 35}ms` }}>
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-[18px] font-medium leading-[1.12]">{c.name.replace(/&/g, "and")}</span>
                    <span className="tile-img h-12 w-12 flex-none overflow-hidden rounded-full bg-white/70">{pick && <img src={pick.image_url!} alt="" loading="lazy" className="h-full w-full object-contain mix-blend-multiply" />}</span>
                  </span>
                  <span className="text-[14px] leading-snug opacity-80">{NEED_SHORT[c.slug]}</span>
                  <span className="text-[13px] font-medium" style={{ color: np.ink }}>{map.get(c.slug)?.length} remedies</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <div className="wrap flex flex-col gap-8 pb-24 pt-10 lg:flex-row lg:gap-10">
        <aside className="hidden w-[260px] flex-none lg:block">
          <div className="sticky top-[96px] flex flex-col gap-6">
            <label className="relative block">
              <span className="sr-only">Search the shop</span>
              <Icon name="search" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input value={q} onChange={(e) => { setQ(e.target.value); set("q", e.target.value); }} placeholder="Search remedies" className="input pl-10 text-[16px]" />
            </label>
            {Filters}
          </div>
        </aside>

        {/* mobile filter bar */}
        <div className="flex flex-col gap-3 lg:hidden">
          <label className="relative block">
            <span className="sr-only">Search the shop</span>
            <Icon name="search" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => { setQ(e.target.value); set("q", e.target.value); }} placeholder="Search remedies" className="input pl-10" />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setFiltersOpen(true)} className="btn-line min-h-[46px] flex-1"><Dot color={cp?.base ?? "#193325"} />{cur ? cur.name.replace(/&/g, "and") : "Need, form and sort"}</button>
            {!pristine && <button type="button" onClick={() => { setParams({}, { replace: true }); setQ(""); }} className="btn min-h-[46px] bg-sand text-deep">Clear</button>}
          </div>
        </div>
        {filtersOpen && (
          <div className="fixed inset-0 z-[70] flex items-end bg-deep/40 lg:hidden" onClick={() => setFiltersOpen(false)}>
            <div role="dialog" aria-modal="true" aria-label="Filters" className="toast-in max-h-[88vh] w-full overflow-y-auto rounded-t-[28px] bg-paper p-5 pb-8" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between"><span className="text-[22px]">Filters</span><button type="button" onClick={() => setFiltersOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-sand" aria-label="Close filters"><Icon name="close" /></button></div>
              {Filters}
              <button type="button" onClick={() => setFiltersOpen(false)} className="btn-deep mt-6 w-full">Show {list.length} remedies</button>
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          {pristine && answer && (
            <Reveal className="mb-6">
              <article className="grid overflow-hidden rounded-[28px] md:grid-cols-[1.1fr_1fr]" style={{ background: pal(answer).tint }}>
                <Link to="/the-answer" className="relative block aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[360px]" style={{ background: pal(answer).tint }}>
                  <img src={liveAssets.answerChronixxStudio} alt="The Answer tincture in the studio" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <SaleFlag p={answer} className="absolute left-4 top-4" />
                </Link>
                <div className="flex flex-col justify-center gap-4 p-6 sm:p-9">
                  <span className="chip" style={{ color: pal(answer).ink, borderColor: pal(answer).ink }}>Our foundational protocol</span>
                  <h2 className="h-lg m-0">The Answer</h2>
                  <p className="m-0 text-[18px] leading-relaxed text-moss">Wildcrafted Vervine with Anamu and Soursop, steeped for 21 days in oak barrels. Our flagship daily tonic.</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Price p={answer} className="text-[30px]" strikeClass="text-[18px] opacity-60" />
                    {onSale(answer) && <span className="text-[14px] font-medium" style={{ color: pal(answer).ink }}>Save {salePct(answer)}%</span>}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={() => addToCart(answer)} className="btn-deep">Add to cart</button>
                    <Link to="/the-answer" className="btn-line">Read its story</Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {list.length === 0 ? (
            <div className="flex flex-col items-start gap-4 rounded-[28px] bg-cream p-8 sm:p-12">
              <Icon name="leaf" size={36} className="text-leaf" />
              <p className="m-0 text-[28px] leading-tight">{q ? `Nothing matches “${q}”` : "No remedies here yet"}</p>
              <p className="m-0 text-[17px] text-moss">{q ? "Try a herb like vervain, soursop or anamu, or clear the search." : "Try another need or form."}</p>
              <button type="button" onClick={() => { setParams({}, { replace: true }); setQ(""); }} className="btn-deep">Clear filters</button>
            </div>
          ) : (
            <div key={`${need}-${form}-${sort}`} className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 2xl:grid-cols-4">
              {list.map((p, i) => (
                <Fragment key={p.id}>{i === 9 && pristine && <ConsultBanner />}<ProductCard p={p} index={i} /></Fragment>
              ))}
              {(list.length <= 9 || !pristine) && <ConsultBanner />}
            </div>
          )}
          <FDA className="mt-10 max-w-[760px]" />
        </div>
      </div>
    </>
  );
}

function ConsultBanner() {
  return (
    <Link to="/consultations" className="zoom group relative col-span-full flex min-h-[260px] items-end overflow-hidden rounded-[24px] no-underline">
      <img src={sm(media.kitchenChefsPatties)} alt="The kitchen team at the centre" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-0 bg-gradient-to-r from-[rgba(25,51,37,.9)] via-[rgba(25,51,37,.55)] to-transparent" />
      <span className="relative flex max-w-[520px] flex-col gap-2 p-7 text-white sm:p-8">
        <span className="text-[30px] leading-[1.05] sm:text-[34px]">Not sure what you need?</span>
        <span className="text-[17px] text-white/90">Book a consultation with Priest Kailash</span>
        <span className="mt-2 inline-flex items-center gap-2 font-medium">Find a time <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" /></span>
      </span>
    </Link>
  );
}
