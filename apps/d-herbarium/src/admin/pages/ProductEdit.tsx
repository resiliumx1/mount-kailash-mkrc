import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { categories, usd } from "@shared/admin/sample";
import type { InventoryRow } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin } from "../store";
import { Btn, Card, Chip, Confirm, Input, New, Notice, PageHead, Select, TextArea, Toggle, ViewTabs, useDialog, useParam } from "../ui";
import { Thumb, fmtXcd, xcdOf, isHidden, withActive } from "./Products";
import NotFound from "./NotFound";

const TABS = [["details", "Details"], ["pricing", "Pricing"], ["inventory", "Inventory"], ["images", "Images"], ["seo", "SEO"], ["danger", "Danger zone"]] as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

export default function ProductEdit() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { s, patch, remove, done, setAlt } = useAdmin();
  const row = s.inventory.find((r) => r.product.slug === slug);
  const [tab] = useParam("tab", "details");
  const [d, setD] = useState<InventoryRow | null>(row ? JSON.parse(JSON.stringify(row)) : null);
  const [seo, setSeo] = useState({ title: row ? `${row.product.name} | Mount Kailash` : "", desc: row?.product.short_description?.slice(0, 155) ?? "" });
  const del = useDialog();
  const hide = useDialog();
  if (!row || !d) return <NotFound what="This product" back="/admin/products" />;
  const p = d.product;
  const set = (patchP: Partial<InventoryRow["product"]>) => setD({ ...d, product: { ...p, ...patchP } });
  const setInv = (x: Partial<InventoryRow>) => setD({ ...d, ...x });
  const dirty = JSON.stringify(d) !== JSON.stringify(row);
  const priceUsd = Number(p.price_usd ?? 0), orig = Number(p.original_price_usd ?? 0);
  const discountPct = orig > priceUsd && priceUsd > 0 ? Math.round(((orig - priceUsd) / orig) * 100) : 0;
  const ordersWith = s.orders.filter((o) => o.items.some((i) => i.productId === p.id)).length;
  const margin = priceUsd ? Math.round(((priceUsd - d.costUsd) / priceUsd) * 100) : 0;
  const images = [p.image_url, ...(p.additional_images ?? [])].filter(Boolean) as string[];
  const save = () => {
    const issues = d.issues.filter((i) => !(i === "No category" && p.category_id) && !(i === "Same primary and secondary category" && p.category_id !== p.secondary_category_id) && !(i === "Stock tracking off" && d.tracked) && !(i === "Old promotion text stored" && !p.promotion_badge && !p.promotion_text));
    patch("inventory", (r) => r.product.id === p.id, () => ({ ...d, issues, marginPct: margin }));
    setD({ ...d, issues });
    done(`Saved product ${p.name}`);
  };
  return (
    <>
      <p className="mb-3 text-[14px]"><Link to="/admin/products" className="inline-flex items-center gap-1.5 underline underline-offset-4"><Icon.back className="h-4 w-4" />All products</Link></p>
      <PageHead code="No. 02" group="Commerce · Products" title={row.product.name}
        intro={<>Web address <span className="font-mono">/shop/{row.product.slug}</span> · {row.sku} · {row.kind}</>}
        actions={<>
          {isHidden(p) ? <Chip tone="neutral">Hidden</Chip> : <Chip tone="good">Visible</Chip>}
          <Link to={`/shop/${row.product.slug}`} target="_blank" className="text-[14px] underline underline-offset-4">View in shop</Link>
          <Btn kind="ghost" disabled={!dirty} onClick={() => setD(JSON.parse(JSON.stringify(row)))}>Discard</Btn>
          <Btn kind="primary" disabled={!dirty} onClick={save}>{dirty ? "Save changes" : "Saved"}</Btn>
        </>} />
      {row.issues.length > 0 && (
        <div className="mb-5"><Notice tone="warn"><strong>Data to fix:</strong> {row.issues.join(" · ")}. These come from the live catalogue.</Notice></div>
      )}
      <ViewTabs name="tab" fallback="details" label="Product sections" items={TABS.map(([v, l]) => ({ v, label: l }))} />
      <Card className="p-5">
        {tab === "details" && (
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Name" value={p.name} onChange={(e) => set({ name: e.target.value })} hint="Renaming does not change the web address, so old links keep working." />
            <Input label="Web address (slug)" value={p.slug} onChange={(e) => set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} hint="Change only on purpose. A redirect from the old address is added automatically." />
            <Select label="Primary category" value={p.category_id ?? ""} onChange={(e) => set({ category_id: e.target.value || null })} options={[["", "No category (fix this)"], ...categories.map((c) => [c.id, c.name] as [string, string])]} />
            <div>
              <Select label="Secondary category" value={p.secondary_category_id ?? ""} onChange={(e) => set({ secondary_category_id: e.target.value || null })} options={[["", "None"], ...categories.map((c) => [c.id, c.name] as [string, string])]} />
              {p.category_id && p.category_id === p.secondary_category_id && <p className="mt-1 font-mono text-[12px] text-seal">Same as the primary category. Choose another or None.</p>}
            </div>
            <Select label="Type" value={d.kind} onChange={(e) => setInv({ kind: e.target.value as InventoryRow["kind"] })} options={["Physical", "Digital", "Event"]} />
            <Input label="Size" value={p.size_info ?? ""} onChange={(e) => set({ size_info: e.target.value })} />
            <TextArea label="Short description" value={p.short_description ?? ""} onChange={(e) => set({ short_description: e.target.value })} className="md:col-span-2" />
            <TextArea label="Description" rows={6} value={p.description ?? ""} onChange={(e) => set({ description: e.target.value })} className="md:col-span-2" />
            <TextArea label="Ingredients" value={p.ingredients ?? ""} onChange={(e) => set({ ingredients: e.target.value })} />
            <TextArea label="How to use" value={p.dosage_instructions ?? ""} onChange={(e) => set({ dosage_instructions: e.target.value })} />
          </div>
        )}
        {tab === "pricing" && (
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Price US$" type="number" step="0.01" min="0" value={String(p.price_usd ?? "")} onChange={(e) => set({ price_usd: r2(Number(e.target.value)) })} hint={`Shown as ${usd(priceUsd)}`} />
            <Input label="Price EC$" type="number" step="0.01" min="0" value={String(p.price_xcd ?? "")} onChange={(e) => set({ price_xcd: r2(Number(e.target.value)) })} hint={`Shown as ${fmtXcd(xcdOf(p))}. Leave empty to use the store rate (2.70) from Settings.`} />
            <Input label="Was price US$ (for a sale)" type="number" step="0.01" min="0" value={String(p.original_price_usd ?? "")} onChange={(e) => set({ original_price_usd: e.target.value ? r2(Number(e.target.value)) : null })} />
            <div className="rounded-tag border border-ink/20 bg-paper p-3">
              <p className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Promotion shown in the shop</p>
              <p className="mt-1 text-[15px]">{discountPct ? <>Save {discountPct}% <span className="text-ink-soft">(computed from the two prices)</span></> : "No promotion: the was-price is empty or not higher."}</p>
              {(p.promotion_badge || p.promotion_text) && (
                <div className="mt-2 border-t border-ink/15 pt-2 text-[13.5px]">
                  <p>Old typed promotion text is stored: <span className="font-mono">“{p.promotion_badge || p.promotion_text}”</span>. It is no longer shown.</p>
                  <Btn small className="mt-2" onClick={() => set({ promotion_badge: null, promotion_text: null })}>Clear old text</Btn>
                </div>
              )}
            </div>
          </div>
        )}
        {tab === "inventory" && (
          <>
            {d.kind === "Digital" ? <Notice>Digital product: no stock to count.</Notice> : (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="md:col-span-3"><Toggle label="Track stock for this product" checked={d.tracked} onChange={(b) => setInv({ tracked: b })} hint="When off, the shop never shows it as low or sold out." /></div>
                <Input label="St Lucia quantity" type="number" min="0" value={String(d.stLucia)} onChange={(e) => setInv({ stLucia: Math.max(0, Number(e.target.value)) })} />
                <Input label="Jamaica quantity (new)" type="number" min="0" value={String(d.jamaica)} onChange={(e) => setInv({ jamaica: Math.max(0, Number(e.target.value)) })} />
                <Input label="Low-stock level" type="number" min="0" value={String(d.lowAt)} onChange={(e) => setInv({ lowAt: Math.max(0, Number(e.target.value)) })} />
                <Input label="SKU (new)" value={d.sku} onChange={(e) => setInv({ sku: e.target.value })} />
                <Input label="Supplier (new)" value={d.supplier} onChange={(e) => setInv({ supplier: e.target.value })} />
                <Input label="Batch (new)" value={d.batch} onChange={(e) => setInv({ batch: e.target.value })} />
                <Input label="Expiry" type="date" value={d.expiry ?? ""} onChange={(e) => setInv({ expiry: e.target.value || null })} />
                <Input label="Unit cost US$ (new)" type="number" step="0.01" min="0" value={String(d.costUsd)} onChange={(e) => setInv({ costUsd: r2(Number(e.target.value)) })} />
                <div className="rounded-tag border border-ink/20 bg-paper p-3"><p className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Margin<New /></p><p className="mt-1 font-display text-[26px]">{margin}%</p></div>
                <p className="text-[13px] text-ink-soft md:col-span-3">Fields marked new are not in the live database yet; values here are samples.</p>
              </div>
            )}
          </>
        )}
        {tab === "images" && (
          <>
            <p className="mb-4 text-[14px] text-ink-soft">The first image is the main one. Alt text describes the photo for screen readers and search.</p>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((src, i) => (
                <li key={src} className="flex gap-3 rounded-tag border border-ink/20 bg-paper p-3">
                  <Thumb src={src} />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase text-ink-mute">{i === 0 ? "Main image" : `Extra ${i}`}</p>
                    <Input label="Alt text" value={s.altText[src] ?? `${p.name}${i ? `, view ${i + 1}` : ""}`} onChange={(e) => setAlt(src, e.target.value)} />
                  </div>
                </li>
              ))}
              {images.length === 0 && <li className="text-ink-soft">No images yet.</li>}
            </ul>
            <Btn className="mt-4" onClick={() => done(`Opened media library for ${p.name}`, "Choose from the media library", "In the live admin this opens the picker. Preview only.")}>Add from media library</Btn>
          </>
        )}
        {tab === "seo" && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Input label={`Search title (${seo.title.length}/60)`} value={seo.title} onChange={(e) => setSeo({ ...seo, title: e.target.value })} />
              <TextArea label={`Search description (${seo.desc.length}/160)`} value={seo.desc} onChange={(e) => setSeo({ ...seo, desc: e.target.value })} />
              <Btn className="self-start" onClick={() => done(`Saved search details for ${p.name}`)}>Save search details</Btn>
            </div>
            <div className="rounded-tag border border-ink/20 bg-paper p-4">
              <p className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Search result preview</p>
              <p className="mt-2 truncate text-[17px] text-[#1a4fa0]">{seo.title || p.name}</p>
              <p className="font-mono text-[12px] text-moss">mountkailashslu.com/shop/{p.slug}</p>
              <p className="mt-1 line-clamp-2 text-[13.5px] text-ink-soft">{seo.desc || "Add a description."}</p>
              {seo.title.length > 60 && <p className="mt-2 font-mono text-[12px] text-seal">Title is longer than 60 characters and may be cut.</p>}
              {seo.desc.length > 160 && <p className="mt-2 font-mono text-[12px] text-seal">Description is longer than 160 characters.</p>}
            </div>
          </div>
        )}
        {tab === "danger" && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-tag border border-ink/25 bg-paper p-4">
              <div><p className="font-medium">{isHidden(p) ? "Show in the shop" : "Hide from the shop"}</p><p className="text-[13.5px] text-ink-soft">Hidden products keep their orders and reviews and can be shown again.</p></div>
              <Btn onClick={() => hide.open(true)}>{isHidden(p) ? "Show product" : "Hide product"}</Btn>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-tag border border-seal/50 bg-seal/[.05] p-4">
              <div><p className="font-medium text-seal">Delete product</p><p className="text-[13.5px] text-ink-soft">{ordersWith ? `${ordersWith} orders include this product. Hiding is safer than deleting.` : "No orders include this product."}</p></div>
              <Btn kind="danger" onClick={() => del.open(true)}>Delete product…</Btn>
            </div>
          </div>
        )}
      </Card>
      {hide.value && (
        <Confirm danger={!isHidden(p)} title={isHidden(p) ? "Show this product?" : "Hide this product?"} record={`${p.name} · ${row.sku}`} action={isHidden(p) ? "Show product" : "Hide product"} onClose={hide.close}
          onConfirm={() => { const on = isHidden(p); patch("inventory", (r) => r.product.id === p.id, (r) => ({ product: withActive(r.product, on) })); setD({ ...d, product: withActive(p, on) }); done(`${on ? "Showed" : "Hid"} product ${p.name}`); }} />
      )}
      {del.value && (
        <Confirm title="Delete this product?" record={`${p.name} · ${row.sku} · /shop/${p.slug}`} action="Delete permanently" onClose={del.close}
          onConfirm={() => { remove("inventory", (r) => r.product.id === p.id); done(`Deleted product ${p.name}`); nav("/admin/products"); }}>
          This removes it from the shop and the catalogue. {ordersWith > 0 && `Its ${ordersWith} past orders keep their line items.`} It cannot be undone.
        </Confirm>
      )}
    </>
  );
}
