import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { labelFor, media, sm } from "@shared/lib/site";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { I, ProductCard, ProductPlate } from "../components/ui";
import { useCompare } from "../lib/compare";
import { clean, useTitle } from "../lib/util";

export default function Compare() {
  useTitle("Compare remedies | Mount Kailash");
  const products = useProducts();
  const { ids, remove, clear, toggle, has } = useCompare();
  const { formatPrice, add } = useStore();
  const [params] = useSearchParams();
  useEffect(() => {
    const deep = params.get("compare")?.split(",").filter(Boolean).slice(0, 3);
    if (deep?.length) { clear(); deep.forEach((id) => toggle(id)); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!items.length) {
    return (
      <div>
        <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1fr_1fr] lg:py-24">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Compare</span>
            <h1 className="h-hero m-0">Side by <i className="text-gold">side.</i></h1>
            <p className="lede m-0 max-w-md">Select up to three remedies to compare their use, form, size and price. Tap “Compare” on any product page, or start with a favourite below.</p>
            <Link to="/shop" className="btn-gold w-fit">Browse the apothecary</Link>
          </div>
          <img decoding="async" src={sm(media.quinoaDalCallaloo)} alt="" className="aspect-[4/3] w-full rounded-photo object-cover" />
        </section>
        <section className="wrap pb-24">
          <h2 className="h-sub m-0 mb-8">Start with</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.filter((p) => p.is_featured).slice(0, 4).map((p) => (
              <div key={p.id} className="flex flex-col gap-3">
                <ProductCard p={p} compact />
                <button type="button" onClick={() => toggle(p.id)} aria-pressed={has(p.id)} className="chip justify-center">{I.compare({ size: 16 })} Add to compare</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const rows: [string, (p: (typeof items)[number]) => React.ReactNode][] = [
    ["Price", (p) => <span className="font-serif text-[28px]">{formatPrice(p)}</span>],
    ["Used for", (p) => labelFor(p.slug).use ?? p.short_description?.split("\n")[0] ?? "—"],
    ["Category", (p) => p.product_categories?.name ?? "—"],
    ["Form", (p) => (p.product_type ?? "—").replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase())],
    ["Size", (p) => p.size_info ?? "—"],
    ["Traditional use", (p) => <span className="line-clamp-5">{clean(p.traditional_use) || "—"}</span>],
    ["Stock", (p) => (p.stock_status === "in_stock" || !p.stock_status ? "In stock" : p.stock_status === "low_stock" ? "Low stock" : "Out of stock")],
  ];

  return (
    <div className="wrap pb-24 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="m-0 font-serif text-[clamp(52px,7vw,104px)] font-normal leading-[0.92]">Side by <i className="text-gold">side</i></h1>
        <div className="flex gap-2 print:hidden">
          <button type="button" onClick={clear} className="btn-ghost">Clear all</button>
          <button type="button" onClick={() => window.print()} className="btn-ghost">Print</button>
        </div>
      </div>
      <div className="no-scrollbar -mx-5 mt-10 overflow-x-auto px-5">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">Product comparison</caption>
          <thead>
            <tr>
              <th scope="col" className="w-40 align-bottom text-[13px] font-normal uppercase tracking-[0.2em] text-mist">Remedy</th>
              {items.map((p) => (
                <th key={p.id} scope="col" className="px-3 pb-6 align-top font-normal">
                  <div className="relative">
                    <ProductPlate p={p} className="aspect-[4/5] w-full max-w-[260px]" />
                    <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`} className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-green text-cream print:hidden">{I.close({ size: 16 })}</button>
                  </div>
                  <Link to={`/shop/${p.slug}`} className="mt-4 block font-serif text-[30px] leading-tight hover:text-gold">{p.name}</Link>
                </th>
              ))}
              {Array.from({ length: 3 - items.length }).map((_, i) => (
                <th key={`e${i}`} className="px-3 pb-6 align-top font-normal">
                  <Link to="/shop" className="grid aspect-[4/5] w-full max-w-[260px] place-items-center rounded-[22px] border border-dashed border-cream/30 text-center text-[15px] text-mist hover:border-gold hover:text-gold print:hidden">
                    <span className="flex flex-col items-center gap-2">{I.plus()}Add a remedy</span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, fn]) => (
              <tr key={k} className="border-t border-cream/15">
                <th scope="row" className="py-5 pr-4 align-top text-[14px] font-normal uppercase tracking-[0.16em] text-gold">{k}</th>
                {items.map((p) => <td key={p.id} className="px-3 py-5 align-top text-[16px] leading-relaxed text-mist">{fn(p)}</td>)}
                {Array.from({ length: 3 - items.length }).map((_, i) => <td key={i} />)}
              </tr>
            ))}
            <tr className="border-t border-cream/15 print:hidden">
              <td />
              {items.map((p) => (
                <td key={p.id} className="px-3 py-6">
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => add(p.id)} className="btn-gold min-h-[44px] px-5 text-[15px]">{I.cart({ size: 16 })} Add</button>
                    <Link to={`/shop/${p.slug}`} className="btn-ghost min-h-[44px] px-5 text-[15px]">View</Link>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
