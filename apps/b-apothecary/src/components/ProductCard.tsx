import { Link } from "react-router-dom";
import type { Product } from "@shared/lib/types";
import { useStore } from "@shared/lib/store";
import { useReviewStats } from "@shared/lib/data";
import { sizeOf, stockOf } from "@shared/lib/policy";
import { Plate, Price, SaleFlag, Stars } from "./bits";
import { Icon } from "./Icon";
import { useProductMeta, useUI } from "../lib/ui";

export function ProductCard({ p, index = 0, compact = false, eager = false }: { p: Product; index?: number; compact?: boolean; eager?: boolean }) {
  const { lines } = useStore();
  const { addToCart, compare, toggleCompare } = useUI();
  const { pal, tag } = useProductMeta();
  const c = pal(p);
  const inCart = lines.find((l) => l.productId === p.id)?.quantity ?? 0;
  const comparing = compare.includes(p.id);
  const stock = stockOf(p);
  const size = sizeOf(p);
  // Same source and filter as the reviews on the product page, so the two numbers always agree.
  const rs = useReviewStats()[p.id];

  return (
    <article className="pc pop group relative flex flex-col overflow-hidden rounded-[24px] border border-sand bg-white" style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}>
      <Link to={`/shop/${p.slug}`} className="block" aria-label={p.name} tabIndex={-1}>
        <Plate src={p.image_url} alt={p.name} tint={c.tint} eager={eager} imgClass={compact ? "w-[66%]" : "w-[70%]"} />
      </Link>
      <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
        <SaleFlag p={p} />
        {stock.tone !== "ok" && <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[#a13a22]">{stock.label}</span>}
      </div>
      {!compact && (
        <button type="button" onClick={() => toggleCompare(p.id)} aria-pressed={comparing} title={comparing ? "Remove from compare" : "Add to compare"}
          aria-label={comparing ? `Remove ${p.name} from compare` : `Compare ${p.name}`}
          className={`absolute right-2 top-2 z-[2] hidden h-11 sm:grid w-11 place-items-center rounded-full border transition-all duration-300 ${comparing ? "border-transparent text-white" : "border-white/70 bg-white/80 text-deep backdrop-blur sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"}`}
          style={comparing ? { background: c.solid } : undefined}>
          <Icon name={comparing ? "check" : "scale"} size={18} />
        </button>
      )}
      <div className={`flex flex-1 flex-col gap-2.5 ${compact ? "px-4 pb-4 pt-3.5" : "px-[18px] pb-[18px] pt-4"}`}>
        <span className="chip max-w-full" style={{ color: c.ink, borderColor: c.ink }}><span className="truncate">{tag(p)}</span></span>
        <div className="flex flex-col gap-1">
          <h3 className={`m-0 font-medium leading-[1.2] ${compact ? "text-[16px] sm:text-[17px]" : "text-[17px] sm:text-[19px]"}`}>
            <Link to={`/shop/${p.slug}`} className="no-underline after:absolute after:inset-0 after:content-[''] hover:text-leaf" style={{ position: "static" }}>{p.name}</Link>
          </h3>
          <Price p={p} className={`flex-wrap ${compact ? "text-[16px]" : "text-[17px] sm:text-[18px]"}`} strikeClass="text-[13px] text-muted" />
        </div>
        {size && !compact && <span className="-mt-1 text-[14px] text-muted">{size}</span>}
        {rs && rs.count > 0 && (
          <span className="-mt-1 inline-flex items-center gap-1.5 text-[13px] text-muted"><Stars value={rs.avg} size={13} /><span className="whitespace-nowrap">{rs.avg.toFixed(1)}<span className="sm:hidden"> ({rs.count})</span><span className="hidden sm:inline"> · {rs.count} review{rs.count === 1 ? "" : "s"}</span></span></span>
        )}
        <button type="button" disabled={!stock.canBuy} onClick={() => addToCart(p)}
          className="relative z-[1] mt-auto min-h-[44px] rounded-full border-0 px-3 py-3 text-[15px] text-white transition-colors duration-300 hover:brightness-110 disabled:opacity-40"
          style={{ background: inCart ? c.solid : "#193325" }}>
          {!stock.canBuy ? "Out of stock" : inCart ? <>In cart ({inCart})<span className="hidden sm:inline"> · add another</span></> : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({ products, compact = false, className = "" }: { products: Product[]; compact?: boolean; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${compact ? "md:grid-cols-3 lg:grid-cols-4" : "md:grid-cols-3 xl:grid-cols-4"} ${className}`}>
      {products.map((p, i) => <ProductCard key={p.id} p={p} index={i} compact={compact} />)}
    </div>
  );
}
