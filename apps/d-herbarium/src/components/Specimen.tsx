import { useState } from "react";
import { Link } from "react-router-dom";
import type { Condition, Product } from "@shared/lib/types";
import { useStore } from "@shared/lib/store";
import { useReviewStats } from "@shared/lib/data";
import { stockOf } from "@shared/lib/policy";
import { badgeText, formLabel, formOf, latinPlants, needLine, plateFor, saleOf, splitName } from "@/lib/catalog";
import { useUI } from "@/lib/ui-state";
import { Icon, Img } from "./ui";

/**
 * A product as a herbarium specimen: tinted plate, pinned label with catalogue number,
 * and a field note on the back (turn the card over).
 */
export function SpecimenCard({ p, no, needs, dark = false, compact = false }: { p: Product; no: string; needs: Condition[]; dark?: boolean; compact?: boolean }) {
  const [back, setBack] = useState(false);
  const { formatPrice, format, currency, add } = useStore();
  const { toast, compare, toggleCompare } = useUI();
  const tint = plateFor(p.slug);
  const sale = saleOf(p);
  const name = splitName(p.name);
  const plants = latinPlants(p);
  const form = formOf(p);
  const stock = stockOf(p);
  const rev = useReviewStats()[p.id];
  const orig = sale ? format(currency === "XCD" ? Number(p.original_price_xcd ?? (p.original_price_usd ?? 0) * 2.7) : Number(p.original_price_usd)) : null;
  const inCompare = compare.includes(p.id);
  const doAdd = () => { add(p.id, 1); toast({ title: `${name.common} is in your cart`, action: { label: "View cart", to: "/cart" } }); };

  return (
    <article className={`lift relative flex h-full flex-col gap-2.5 rounded-tag bg-card p-2 text-ink sm:gap-3.5 sm:p-3.5 ${compact ? "sm:min-h-[420px]" : "sm:min-h-[476px]"} ${dark ? "shadow-[0_1px_0_rgba(0,0,0,.2)]" : "shadow-[0_1px_0_rgba(29,42,34,.12)]"}`} style={{ perspective: 900 }}>
      {!back ? (
        <div key="front" className="flip flex flex-1 flex-col gap-2.5 sm:gap-3.5">
          <Link to={`/shop/${p.slug}`} className="group relative block overflow-hidden" style={{ background: tint.plate, aspectRatio: "5 / 4" }} aria-label={`${p.name}, catalogue number ${no}`}>
            <span className="absolute left-2 top-2 z-[1] font-mono text-[11px] sm:left-3 sm:top-2.5 sm:text-[12px]" style={{ color: tint.deep }}>No. {no}</span>
            {(sale || badgeText(p.badge)) && (
              <span className="absolute bottom-2 right-2 z-[1] rotate-[-4deg] rounded-tag border-[1.5px] border-seal bg-card/85 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em] text-seal sm:bottom-auto sm:right-2.5 sm:top-2.5 sm:px-2 sm:text-[11px] sm:tracking-[0.05em]">
                {sale ? sale.label : badgeText(p.badge)}
              </span>
            )}
            <span className="absolute inset-0 grid place-items-center p-[9%]">
              <Img src={p.image_url} alt={p.name} contain className="tilt-img h-full w-full mix-blend-multiply" />
            </span>
          </Link>
          <div className="grid grid-cols-1 border border-ink font-mono text-[12px] sm:grid-cols-2 sm:text-[13px]">
            <h3 className="border-b border-ink px-2.5 py-2 font-display text-[18px] leading-[1.1] sm:col-span-2 sm:px-3 sm:py-2.5 sm:text-[22px]">
              <Link to={`/shop/${p.slug}`} className="hover:text-moss">{name.common}</Link>
              {name.latin && <i className="mt-0.5 block font-sans text-[13px] text-ink-soft sm:text-[14px]">{name.latin}</i>}
            </h3>
            <span className="hidden border-r border-ink px-3 py-2 sm:block">Need<br /><b className="font-medium">{needLine(p, needs)}</b></span>
            <span className="px-2.5 py-1.5 sm:px-3 sm:py-2"><span className="hidden sm:inline">Price<br /></span><b className="font-medium">{formatPrice(p)}</b>{orig && <s className="ml-1.5 text-[11px] text-ink-mute">{orig}</s>}</span>
            <span className="flex flex-wrap justify-between gap-x-2 border-t border-ink px-2.5 py-1.5 text-[11px] text-ink-soft sm:col-span-2 sm:px-3 sm:text-[12px]">
              <span>{formLabel(form)}{p.size_info ? <span className="hidden sm:inline">{` · ${shortSize(p.size_info)}`}</span> : null}</span>
              {stock.tone !== "ok" && <span className="text-seal">{stock.label}</span>}
            </span>
          </div>
          {rev && rev.count > 0 && (
            <Link to={`/shop/${p.slug}#reviews`} className="-mt-1 font-mono text-[12px] text-ink-soft hover:text-ink">
              <span aria-hidden className="text-ink">★</span> {rev.avg.toFixed(1)} · {rev.count} review{rev.count === 1 ? "" : "s"}
            </Link>
          )}
          <div className="mt-auto flex flex-col gap-1.5 sm:flex-row sm:gap-2">
            <button type="button" onClick={doAdd} disabled={!stock.canBuy} className="min-h-[44px] flex-1 rounded-tag bg-canopy text-[14px] sm:text-[15px] text-paper transition-colors hover:bg-moss disabled:opacity-50">{stock.canBuy ? "Add to cart" : "Out of stock"}</button>
            <button type="button" onClick={() => setBack(true)} className="min-h-[40px] rounded-tag border border-ink px-3.5 text-[14px] transition-colors hover:bg-ink hover:text-paper sm:min-h-[44px] sm:text-[15px]" aria-label={`Turn over the label for ${name.common}`}>Turn over</button>
          </div>
        </div>
      ) : (
        <div key="back" className="flip flex flex-1 flex-col gap-2 border border-dashed border-ink p-2.5 font-mono text-[12px] leading-[1.55] sm:gap-2.5 sm:p-4 sm:text-[13px] sm:leading-[1.6]">
          <div className="flex items-start justify-between gap-3">
            <span className="font-display text-[19px] leading-[1.05] sm:text-[25px]">{name.common}</span>
            <span className="shrink-0 text-[12px] text-ink-soft">No. {no}</span>
          </div>
          <span className="font-medium text-seal">FIELD NOTE</span>
          {plants.length > 0 && <span><span className="text-ink-soft">Plant:</span> {plants.slice(0, 2).map((x) => `${x.common} (${x.latin})`).join("; ")}</span>}
          <span><span className="text-ink-soft">Form:</span> {formLabel(form)}{p.size_info ? `, ${p.size_info}` : ""}</span>
          {form !== "book" && <span><span className="text-ink-soft">Origin:</span> Saint Lucia</span>}
          {p.traditional_use && <span className="line-clamp-4"><span className="text-ink-soft">Traditionally:</span> {p.traditional_use}</span>}
          {!p.traditional_use && p.short_description && <span className="line-clamp-4"><span className="text-ink-soft">Note:</span> {p.short_description}</span>}
          {p.dosage_instructions && !compact && <span className="line-clamp-3"><span className="text-ink-soft">How to take:</span> {p.dosage_instructions}</span>}
          <div className="mt-auto flex flex-col gap-2 pt-2">
            <Link to={`/shop/${p.slug}`} className="inline-flex items-center gap-1.5 font-sans text-[15px] font-medium underline underline-offset-4">Read the full sheet <Icon.arrow className="h-4 w-4" /></Link>
            <div className="flex flex-col gap-1.5 sm:flex-row sm:gap-2">
              <button type="button" onClick={() => setBack(false)} className="min-h-[44px] flex-1 rounded-tag bg-sulfur font-sans text-[15px] text-ink hover:bg-[#d8c73a]">Turn back</button>
              <button type="button" onClick={() => toggleCompare(p.id)} aria-pressed={inCompare} className={`min-h-[44px] rounded-tag border border-ink px-3 font-sans text-[14px] ${inCompare ? "bg-ink text-paper" : "hover:bg-ink/5"}`}>{inCompare ? "On tray" : "Compare"}</button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

/** "4oz (118ml) Amber Glass Bottle with Dropper" -> "4oz (118ml)": the container is the same for every tincture. */
const shortSize = (s: string) => s.replace(/\s*Amber Glass Bottle( with Dropper)?/i, "").trim();

/** Small horizontal label used in cart rows, search results, compare tray. */
export function MiniPlate({ p, size = 72 }: { p: Product; size?: number }) {
  const t = plateFor(p.slug);
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-[2px]" style={{ width: size, height: size, background: t.plate }}>
      <Img src={p.image_url} alt="" contain className="h-[84%] w-[84%] mix-blend-multiply" />
    </span>
  );
}
