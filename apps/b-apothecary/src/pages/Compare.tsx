import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { Plate, Price } from "../components/bits";
import { Icon } from "../components/Icon";
import { clean, formOf, useProductMeta, useTitle, useUI } from "../lib/ui";

export default function Compare() {
  useTitle("Compare remedies");
  const { compare, toggleCompare, clearCompare, addToCart } = useUI();
  const products = useProducts();
  const { pal, tag, needs } = useProductMeta();
  const { currency } = useStore();
  const items = compare.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!items.length) {
    return (
      <div className="wrap py-16">
        <div className="flex flex-col items-start gap-5 rounded-[32px] bg-[#DCE6F7] p-8 sm:p-14">
          <Icon name="scale" size={40} />
          <h1 className="h-xl m-0 text-[clamp(44px,6vw,84px)]">Nothing to compare yet.</h1>
          <p className="lede m-0 max-w-[560px]">Tap the scale on up to three remedies in the shop and they line up here, side by side, colour by colour.</p>
          <Link to="/shop" className="btn-deep">Browse remedies</Link>
        </div>
      </div>
    );
  }

  const rows: [string, (p: typeof items[number]) => React.ReactNode][] = [
    ["Price", (p) => <Price p={p} className="text-[20px]" />],
    ["Helps with", (p) => needs(p).map((n) => n.name.replace(/&/g, "and")).join(", ") || tag(p)],
    ["Form", (p) => formOf(p)],
    ["Size", (p) => p.size_info ?? "—"],
    ["Ingredients", (p) => clean(p.ingredients) || "—"],
    ["How to take it", (p) => clean(p.dosage_instructions) || "See label"],
    ["Stock", (p) => (p.stock_status === "in_stock" || !p.stock_status ? "In stock" : p.stock_status === "low_stock" ? "Low stock" : "Out of stock")],
  ];

  return (
    <div className="wrap pb-24 pt-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><span className="text-[16px] text-muted">Side by side</span><h1 className="h-xl m-0 text-[clamp(44px,6vw,84px)]">Compare</h1></div>
        <div className="flex gap-2 no-print"><button type="button" onClick={() => window.print()} className="btn-line"><Icon name="print" size={18} />Print</button><button type="button" onClick={clearCompare} className="btn bg-sand text-deep">Clear all</button></div>
      </div>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[640px] border-separate border-spacing-x-3 text-left" style={{ tableLayout: "fixed" }}>
          <caption className="sr-only">Comparison of {items.length} remedies, prices in {currency}</caption>
          <thead>
            <tr>
              <th className="w-[150px]" scope="col"><span className="sr-only">Detail</span></th>
              {items.map((p) => {
                const c = pal(p);
                return (
                  <th key={p.id} scope="col" className="align-top font-normal">
                    <div className="relative overflow-hidden rounded-[24px]" style={{ background: c.tint }}>
                      <Plate src={p.image_url} alt={p.name} tint={c.tint} ratio="5/4" imgClass="w-[62%]" />
                      <button type="button" onClick={() => toggleCompare(p.id)} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white no-print" aria-label={`Remove ${p.name}`}><Icon name="close" size={18} /></button>
                      <div className="flex flex-col gap-2 p-4">
                        <span className="chip" style={{ color: c.ink, borderColor: c.ink }}>{tag(p)}</span>
                        <Link to={`/shop/${p.slug}`} className="text-[20px] font-medium leading-tight no-underline hover:text-leaf">{p.name}</Link>
                      </div>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn]) => (
              <tr key={label}>
                <th scope="row" className="border-b border-line py-4 align-top text-[14px] font-medium uppercase tracking-[0.1em] text-muted">{label}</th>
                {items.map((p) => <td key={p.id} className="border-b border-line py-4 align-top text-[16px] leading-relaxed text-moss">{fn(p)}</td>)}
              </tr>
            ))}
            <tr className="no-print">
              <th scope="row"><span className="sr-only">Actions</span></th>
              {items.map((p) => <td key={p.id} className="py-5"><button type="button" onClick={() => addToCart(p)} className="btn w-full text-white" style={{ background: pal(p).solid }}>Add to cart</button></td>)}
            </tr>
          </tbody>
        </table>
      </div>
      {items.length < 3 && <p className="mt-6 text-[16px] text-moss"><Link to="/shop" className="underline">Add {3 - items.length} more from the shop</Link> to compare three at once.</p>}
    </div>
  );
}
