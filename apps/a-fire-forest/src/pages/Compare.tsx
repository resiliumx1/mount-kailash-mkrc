import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { labelFor } from "@shared/lib/site";
import { Btn, Eyebrow, Plate, useTitle } from "../lib/ui";
import { useCompare } from "../lib/compare";
import { IClose, IScale } from "../lib/icons";
import { useToast } from "../lib/toast";

export default function Compare() {
  useTitle("Compare remedies | Mount Kailash");
  const { ids, remove, clear } = useCompare();
  const products = useProducts();
  const { formatPrice, add } = useStore();
  const toast = useToast();
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!items.length) return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-16">
      <span className="grid h-16 w-16 place-items-center rounded-full border border-line2 text-ember"><IScale size={28} /></span>
      <h1 className="m-0 text-[clamp(44px,6vw,96px)] font-light leading-none tracking-[-0.03em]">Nothing to compare yet.</h1>
      <p className="m-0 max-w-lg text-[19px] text-ash">Select up to 3 remedies from the shop with “Add to compare”, and they will sit side by side here.</p>
      <Btn to="/shop">Browse remedies</Btn>
    </section>
  );

  const rows: [string, (p: (typeof items)[0]) => React.ReactNode][] = [
    ["Price", (p) => <span className="text-[22px] font-light">{formatPrice(p)}</span>],
    ["Good for", (p) => <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: labelFor(p.slug).color }} />{labelFor(p.slug).use ?? p.product_categories?.name ?? "—"}</span>],
    ["Category", (p) => p.product_categories?.name ?? "—"],
    ["Form", (p) => <span className="capitalize">{(p.product_type ?? "—").replace("_", " ")}</span>],
    ["Size", (p) => p.size_info ?? "—"],
    ["In short", (p) => p.short_description ?? "—"],
    ["Ingredients", (p) => p.ingredients ?? "—"],
    ["Stock", (p) => p.stock_status === "in_stock" || !p.stock_status ? "In stock" : p.stock_status === "low_stock" ? "Low stock" : "Out of stock"],
  ];
  return (
    <section className="wrap pb-24 pt-6 lg:pt-12">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div><Eyebrow>Side by side</Eyebrow><h1 className="m-0 mt-2 text-[clamp(48px,6vw,96px)] font-light leading-none tracking-[-0.03em]">Compare remedies</h1></div>
        <div className="flex gap-2"><button type="button" onClick={clear} className="btn-ghost min-h-[46px] rounded-full px-5 text-[15px]">Clear all</button><button type="button" onClick={() => print()} className="btn-ghost min-h-[46px] rounded-full px-5 text-[15px]">Print</button></div>
      </div>
      <div className="no-scrollbar -mx-[var(--pad)] overflow-x-auto px-[var(--pad)]">
        {/* Fixed layout (polish): with auto layout one long ingredients list made its column three times wider than the other. */}
        <table className="w-full table-fixed border-collapse text-left" style={{ minWidth: 140 + items.length * 230 }}>
          <colgroup><col className="w-[140px] lg:w-[180px]" />{items.map((p) => <col key={p.id} />)}</colgroup>
          <thead><tr>
            <th scope="col" className="align-bottom text-[14px] font-normal uppercase tracking-[0.14em] text-stone">Remedy</th>
            {items.map((p) => (
              <th key={p.id} scope="col" className="p-2 align-top font-normal">
                <div className="relative flex max-w-[320px] flex-col gap-3">
                  <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`} className="absolute right-2 top-2 z-10 grid h-9 w-9 place-items-center rounded-full bg-night/80 hover:text-ember"><IClose size={16} /></button>
                  <Plate p={p} />
                  <Link to={`/shop/${p.slug}`} className="text-[22px] font-light leading-snug no-underline hover:text-ember">{p.name}</Link>
                </div>
              </th>
            ))}
          </tr></thead>
          <tbody>
            {rows.map(([l, fn]) => (
              <tr key={l} className="border-t border-line">
                <th scope="row" className="py-5 pr-4 align-top text-[15px] font-normal text-ash">{l}</th>
                {items.map((p) => <td key={p.id} className="p-2 py-5 align-top text-[16px] leading-relaxed text-body2 [overflow-wrap:anywhere]">{fn(p)}</td>)}
              </tr>
            ))}
            <tr className="no-print border-t border-line"><td />{items.map((p) => <td key={p.id} className="p-2 pt-6"><button type="button" onClick={() => { add(p.id); toast({ title: "Added to cart", body: p.name, to: "/cart", action: "View cart" }); }} className="btn-ember min-h-[48px] w-full max-w-[320px] rounded-full font-medium">Add to cart</button></td>)}</tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
