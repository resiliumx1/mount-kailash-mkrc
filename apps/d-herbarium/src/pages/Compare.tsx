import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { formLabel, formOf, latinPlants, needLine, plateFor, splitName, useCatalogue } from "@/lib/catalog";
import { stockOf } from "@shared/lib/policy";
import { useTitle } from "@/lib/hooks";
import { useUI } from "@/lib/ui-state";
import { Botanical } from "@/components/Botanical";
import { Icon, Img } from "@/components/ui";

export default function Compare() {
  useTitle("Compare specimens | Mount Kailash");
  const { products, no, needs } = useCatalogue();
  const { compare, removeCompare, clearCompare, setCompare } = useUI();
  const { formatPrice, currency, add } = useStore();
  const [params] = useSearchParams();
  useEffect(() => { const c = params.get("compare"); if (c) setCompare(c.split(",")); }, []);
  const items = compare.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!items.length) return (
    <section className="wrap grid min-h-[64vh] items-center gap-10 py-16 md:grid-cols-[1fr_1.3fr]">
      <div className="grid grid-cols-3 gap-3" aria-hidden>
        {(["sprig", "root", "vervain"] as const).map((k, i) => <div key={k} className="bg-card p-3 shadow-[0_10px_24px_rgba(29,42,34,.08)]"><Botanical kind={k} seed={i + 2} delay={i * 0.3} className="aspect-[2/3] w-full text-ink/60" /></div>)}
      </div>
      <div className="flex flex-col gap-5">
        <span className="eyebrow">Comparison tray · empty</span>
        <h1 className="h-display text-[clamp(44px,6vw,86px)]">Nothing laid out to compare</h1>
        <p className="lede">Turn a label over in the collection and press “Compare” to lay up to three specimens side by side.</p>
        <Link to="/shop" className="btn-ink self-start">Browse the collection</Link>
      </div>
    </section>
  );

  const rows: [string, (p: (typeof items)[number]) => React.ReactNode][] = [
    ["Price", (p) => <span className="font-mono text-[18px]">{formatPrice(p)}<span className="block text-[12px] text-ink-soft">≈ {currency === "USD" ? `EC$${Number(p.price_xcd ?? Number(p.price_usd) * USD_TO_XCD).toFixed(2)}` : `US$${Number(p.price_usd).toFixed(2)}`}</span></span>],
    ["Need", (p) => needLine(p, needs(p))],
    ["Form", (p) => formLabel(formOf(p))],
    ["Plant", (p) => latinPlants(p).map((x) => <i key={x.latin} className="block">{x.common} <span className="not-italic text-ink-soft">({x.latin})</span></i>)],
    ["Size", (p) => p.size_info ?? "—"],
    ["Drawer", (p) => p.product_categories?.name ?? "—"],
    ["Traditionally", (p) => <span className="line-clamp-5">{p.traditional_use ?? p.short_description ?? "—"}</span>],
    ["Stock", (p) => stockOf(p).label],
  ];

  return (
    <section className="wrap pb-24 pt-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div><span className="eyebrow">Comparison tray · {items.length}/3</span><h1 className="h-display mt-3 text-[clamp(46px,6vw,92px)]">Side by side</h1></div>
        <div className="flex gap-2 print:hidden"><button type="button" onClick={clearCompare} className="btn-line">Clear all</button><button type="button" onClick={() => window.print()} className="btn-line"><Icon.print className="h-5 w-5" />Print</button></div>
      </div>
      <div className="overflow-x-auto no-bar">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[150px]" scope="col"><span className="sr-only">Attribute</span></th>
              {items.map((p) => (
                <th key={p.id} scope="col" className="px-3 pb-6 align-bottom font-normal">
                  <div className="relative" style={{ background: plateFor(p.slug).plate }}>
                    <span className="absolute left-3 top-2 font-mono text-[12px]">No. {no(p)}</span>
                    <button type="button" onClick={() => removeCompare(p.id)} className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-card/90 print:hidden" aria-label={`Remove ${p.name}`}><Icon.close className="h-4 w-4" /></button>
                    <Img src={p.image_url} alt={p.name} contain className="mx-auto aspect-square w-[78%] mix-blend-multiply" />
                  </div>
                  <Link to={`/shop/${p.slug}`} className="mt-3 block font-display text-[26px] leading-tight hover:text-moss">{splitName(p.name).common}</Link>
                </th>
              ))}
              {Array.from({ length: 3 - items.length }).map((_, i) => (
                <th key={i} className="px-3 pb-6 align-bottom font-normal"><Link to="/shop" className="grid aspect-square place-items-center border border-dashed border-ink/50 text-center font-mono text-[13px] text-ink-soft hover:bg-card">+ add a specimen</Link></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, fn]) => (
              <tr key={k} className="border-t border-ink/30 align-top">
                <th scope="row" className="py-4 pr-3 font-mono text-[12px] font-normal uppercase tracking-[.08em] text-ink-soft">{k}</th>
                {items.map((p) => <td key={p.id} className="px-3 py-4 text-[15px] leading-[1.55]">{fn(p)}</td>)}
                {Array.from({ length: 3 - items.length }).map((_, i) => <td key={i} />)}
              </tr>
            ))}
            <tr className="border-t border-ink print:hidden">
              <td />
              {items.map((p) => <td key={p.id} className="px-3 py-5"><button type="button" onClick={() => add(p.id)} className="btn-ink w-full">Add to cart</button></td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
