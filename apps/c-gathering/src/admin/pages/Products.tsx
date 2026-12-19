import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { categories, catName, TODAY, type InventoryRow } from "@shared/admin/sample";
import type { Product as BaseProduct } from "@shared/lib/types";
type Product = BaseProduct & { is_active?: boolean | null };
const hidden = (p: BaseProduct) => (p as Product).is_active === false;
import { useAdmin, patch } from "../store";
import {
  Btn, Check, Chip, Confirm, Dialog, Empty, FilterBox, Input, LocalTabs, Note, PageHead, Panel, QueryTabs, Select, Table, TextArea, Th,
  btn, cx, fdate, sortBy, td, tr, useSort, usd, xcd, Stat,
} from "../ui";

const RATE = 2.7;
const kindOf = (r: InventoryRow) => (r.product.product_type === "event" ? "Event" : r.kind);
const priceX = (p: Product) => (p.price_xcd != null ? Number(p.price_xcd) : Number(p.price_usd ?? 0) * RATE);
const fx = (n: number) => `EC$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function Thumb({ p }: { p: Product }) {
  const [bad, setBad] = useState(false);
  return p.image_url && !bad
    ? <img src={p.image_url} alt="" width={40} height={40} loading="lazy" onError={() => setBad(true)} className="h-10 w-10 rounded-md bg-[#ece7df] object-cover" />
    : <span className="grid h-10 w-10 place-items-center rounded-md bg-[#ece7df] text-[11px] text-ink-mute" aria-hidden="true">{p.name.slice(0, 2)}</span>;
}

export default function Products() {
  const { s, act } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("any");
  const [kind, setKind] = useState("any");
  const [vis, setVis] = useState("any");
  const [issuesOnly, setIssuesOnly] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const { sort, toggle } = useSort({ key: "name", dir: 1 });
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    const xs = s.inventory.filter((r) => (!t || r.product.name.toLowerCase().includes(t) || r.sku.toLowerCase().includes(t))
      && (cat === "any" || r.product.category_id === cat) && (kind === "any" || kindOf(r) === kind)
      && (vis === "any" || (vis === "visible" ? !hidden(r.product) : hidden(r.product))) && (!issuesOnly || r.issues.length > 0));
    return sortBy(xs, sort, (r, k) => k === "name" ? r.product.name : k === "price" ? Number(r.product.price_usd ?? 0) : k === "stock" ? r.stLucia + r.jamaica : k === "cat" ? catName(r.product.category_id) : k === "issues" ? r.issues.length : null);
  }, [s.inventory, q, cat, kind, vis, issuesOnly, sort]);
  const allSel = rows.length > 0 && rows.every((r) => sel.includes(r.product.id));
  const bulk = (visible: boolean) => {
    const n = sel.length;
    act(`${visible ? "Showed" : "Hid"} ${n} product${n === 1 ? "" : "s"} on the shop`, (st) => ({ ...st, inventory: st.inventory.map((r) => sel.includes(r.product.id) ? { ...r, product: { ...r.product, is_active: visible } as BaseProduct } : r) }));
    setSel([]);
  };
  const withIssues = s.inventory.filter((r) => r.issues.length).length;
  const [add, setAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const create = () => {
    const name = newName.trim();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-draft";
    const base = s.inventory[0];
    const product: Product = { ...base.product, id: "new_" + slug, slug, name, is_active: false, is_featured: false, image_url: null, additional_images: [], label_image_url: null, promotion_badge: null, promotion_text: null, original_price_usd: null, price_xcd: null, short_description: "", description: "" };
    act(`Created draft product ${name} (hidden)`, (st) => ({ ...st, inventory: [{ ...base, product, sku: "MK-NEW-" + String(st.inventory.length + 1).padStart(4, "0"), stLucia: 0, jamaica: 0, tracked: true, issues: [] }, ...st.inventory] }));
    setAdd(false); setNewName(""); nav(`/admin/products/${slug}`);
  };
  return (
    <>
      <Dialog open={add} onClose={() => setAdd(false)} title="New product"
        footer={<><Btn onClick={() => setAdd(false)}>Cancel</Btn><Btn kind="primary" disabled={newName.trim().length < 2} onClick={create}>Create hidden draft</Btn></>}>
        <Input label="Product name" value={newName} onChange={(e) => setNewName(e.target.value)} hint="It starts hidden. Fill in the tabs, then show it on the shop." />
      </Dialog>
      <PageHead title="Products" lede={`${s.inventory.length} products from the real catalogue. Open a row to edit it on its own page.`}
        actions={<Btn kind="primary" onClick={() => setAdd(true)}>New product</Btn>} />
      {withIssues > 0 && <div className="mb-4"><Note tone="warn">{withIssues} products have data problems from the live catalogue (tracking off, missing category, duplicate categories, old promotion text). Tick “Has issues” to see them.</Note></div>}
      <Panel pad={false}>
        <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
          <FilterBox value={q} onChange={setQ} placeholder="Product name or SKU" />
          <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={[["any", "All categories"], ...categories.map((c) => [c.id, c.name] as [string, string])]} className="w-[180px]" />
          <Select label="Type" value={kind} onChange={(e) => setKind(e.target.value)} options={[["any", "All types"], "Physical", "Digital", "Event"]} className="w-[140px]" />
          <Select label="Visibility" value={vis} onChange={(e) => setVis(e.target.value)} options={[["any", "Visible and hidden"], ["visible", "Visible"], ["hidden", "Hidden"]]} className="w-[170px]" />
          <Check label="Has issues" checked={issuesOnly} onChange={setIssuesOnly} />
        </div>
        {sel.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-[#ebe3d6] bg-[#f6f1e9] px-4 py-2.5">
            <span className="text-[14px] font-medium">{sel.length} selected</span>
            <Btn small onClick={() => bulk(false)}>Hide on shop</Btn><Btn small onClick={() => bulk(true)}>Show on shop</Btn><Btn small kind="plain" onClick={() => setSel([])}>Clear</Btn>
          </div>
        )}
        <Table label="Products" minWidth={920}>
          <thead><tr>
            <Th><input type="checkbox" className="adm-check" aria-label="Select all shown products" checked={allSel} onChange={(e) => setSel(e.target.checked ? rows.map((r) => r.product.id) : [])} /></Th>
            <Th k="name" sort={sort} onSort={toggle}>Product</Th><Th k="cat" sort={sort} onSort={toggle}>Category</Th><Th>Type</Th>
            <Th k="price" sort={sort} onSort={toggle} right>Price</Th><Th k="stock" sort={sort} onSort={toggle} right>Stock</Th><Th>Status</Th><Th k="issues" sort={sort} onSort={toggle}>Issues</Th>
          </tr></thead>
          <tbody>
            {rows.map((r) => {
              const p = r.product;
              return (
                <tr key={p.id} className={cx(tr, "cursor-pointer")} onClick={(e) => { if (!(e.target as HTMLElement).closest("a,input")) nav(`/admin/products/${p.slug}`); }}>
                  <td className={td}><input type="checkbox" className="adm-check" aria-label={`Select ${p.name}`} checked={sel.includes(p.id)} onChange={(e) => setSel((xs) => e.target.checked ? [...xs, p.id] : xs.filter((x) => x !== p.id))} /></td>
                  <td className={td}><div className="flex items-center gap-3"><Thumb p={p} /><div className="min-w-0"><Link to={`/admin/products/${p.slug}`} className="font-medium text-green underline-offset-4 hover:underline">{p.name}</Link><span className="block text-[12.5px] text-ink-mute">{r.sku}</span></div></div></td>
                  <td className={cx(td, "text-ink-soft")}>{catName(p.category_id)}</td>
                  <td className={td}>{kindOf(r)}</td>
                  <td className={cx(td, "whitespace-nowrap text-right")}>{usd(Number(p.price_usd ?? 0))}<span className="block text-[12.5px] text-ink-mute">{fx(priceX(p))}</span></td>
                  <td className={cx(td, "text-right")}>{r.kind === "Digital" ? <span className="text-ink-mute">n/a</span> : !r.tracked ? <span className="text-[#7a5415]">Not tracked</span> : <span className={r.stLucia <= r.lowAt ? "text-[#8f2f22]" : ""}>{r.stLucia + r.jamaica}</span>}</td>
                  <td className={td}>{hidden(p) ? <Chip tone="neutral">Hidden</Chip> : <Chip tone="good">Visible</Chip>}</td>
                  <td className={td}>{r.issues.length ? <span title={r.issues.join("; ")}><Chip tone="warn">{r.issues.length}</Chip><span className="sr-only"> issues: {r.issues.join("; ")}</span></span> : <span className="text-ink-mute">—</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && <Empty>No products match these filters.</Empty>}
        <p className="border-t border-[#ebe3d6] px-4 py-3 text-[13px] text-ink-mute">{rows.length} of {s.inventory.length} products.</p>
      </Panel>
    </>
  );
}

type Tab = "details" | "pricing" | "inventory" | "images" | "seo" | "danger";
export function ProductEdit() {
  const { slug } = useParams();
  const { s, act } = useAdmin();
  const nav = useNavigate();
  const row = s.inventory.find((r) => r.product.slug === slug);
  const [tab, setTab] = useState<Tab>("details");
  const [draft, setDraft] = useState<Product | null>(row ? { ...row.product } : null);
  const [inv, setInv] = useState(row ? { tracked: row.tracked, stLucia: row.stLucia, jamaica: row.jamaica, lowAt: row.lowAt, sku: row.sku } : null);
  const [slugEdit, setSlugEdit] = useState(false);
  const [del, setDel] = useState(false);
  const [alt, setAlt] = useState<Record<string, string>>({});
  const [seo, setSeo] = useState({ title: row ? `${row.product.name} | Mount Kailash` : "", desc: row?.product.short_description ?? "" });
  if (!row || !draft || !inv) return <><PageHead title="Product not found" back={{ to: "/admin/products", label: "All products" }} /><Empty>No product “{slug}”.</Empty></>;
  const p = row.product;
  const set = <K extends keyof Product>(k: K, v: Product[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
  const dirty = JSON.stringify(draft) !== JSON.stringify(p) || inv.tracked !== row.tracked || inv.stLucia !== row.stLucia || inv.jamaica !== row.jamaica || inv.lowAt !== row.lowAt;
  const save = () => act(`Saved changes to ${draft.name}`, (st) => ({ ...st, inventory: patch(st.inventory, (r) => r.product.id === p.id, (r) => ({ ...r, product: draft, ...inv, issues: r.issues.filter((x) => !(x === "Stock tracking off" && inv.tracked)) })) }));
  const price = Number(draft.price_usd ?? 0), orig = Number(draft.original_price_usd ?? 0);
  const off = orig > price && price > 0 ? Math.round((1 - price / orig) * 100) : 0;
  const images = [draft.image_url, ...(draft.additional_images ?? []), draft.label_image_url].filter(Boolean) as string[];
  const expiringSoon = row.expiry && (new Date(row.expiry).getTime() - TODAY.getTime()) / 86400000 < 90;
  return (
    <>
      <PageHead title={p.name} back={{ to: "/admin/products", label: "All products" }}
        lede={<>{row.sku} · {catName(p.category_id)} · {kindOf(row)} · {hidden(p) ? "Hidden from the shop" : "Visible on the shop"}</>}
        actions={<>
          <Link to={`/shop/${p.slug}`} className={btn("quiet")}>View on shop</Link>
          <Btn kind="primary" disabled={!dirty} onClick={save}>{dirty ? "Save changes" : "Saved"}</Btn>
        </>} />
      {row.issues.length > 0 && <div className="mb-4"><Note tone="warn"><strong className="font-medium">Data problems found in the live catalogue:</strong> {row.issues.join("; ")}.</Note></div>}
      <LocalTabs label="Product sections" value={tab} onChange={setTab} tabs={[
        { value: "details", label: "Details" }, { value: "pricing", label: "Pricing" }, { value: "inventory", label: "Inventory" },
        { value: "images", label: "Images" }, { value: "seo", label: "SEO" }, { value: "danger", label: "Danger zone" },
      ]} />
      <Panel>
        {tab === "details" && (
          <div className="grid gap-4 lg:grid-cols-2">
            <Input label="Name" value={draft.name} onChange={(e) => set("name", e.target.value)} hint="Renaming does not change the web address." />
            <div className="flex flex-col gap-1">
              <Input label="Web address" value={draft.slug} disabled={!slugEdit} onChange={(e) => set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} hint={`/shop/${draft.slug}`} />
              {!slugEdit && <Btn small kind="plain" className="self-start" onClick={() => setSlugEdit(true)}>Change web address (old links will need a redirect)</Btn>}
            </div>
            <Select label="Main category" value={draft.category_id ?? ""} onChange={(e) => set("category_id", e.target.value || null)} options={[["", "No category"], ...categories.map((c) => [c.id, c.name] as [string, string])]} />
            <Select label="Second category (optional)" value={draft.secondary_category_id ?? ""} onChange={(e) => set("secondary_category_id", e.target.value || null)} options={[["", "None"], ...categories.filter((c) => c.id !== draft.category_id).map((c) => [c.id, c.name] as [string, string])]} />
            <TextArea label="Short description" value={draft.short_description ?? ""} onChange={(e) => set("short_description", e.target.value)} className="lg:col-span-2" />
            <TextArea label="Full description" rows={6} value={draft.description ?? ""} onChange={(e) => set("description", e.target.value)} className="lg:col-span-2" />
            <TextArea label="Ingredients" value={draft.ingredients ?? ""} onChange={(e) => set("ingredients", e.target.value)} />
            <TextArea label="Directions" value={draft.dosage_instructions ?? ""} onChange={(e) => set("dosage_instructions", e.target.value)} />
            <Input label="Size" value={draft.size_info ?? ""} onChange={(e) => set("size_info", e.target.value)} />
            <Check label="Featured on the homepage" checked={!!draft.is_featured} onChange={(v) => set("is_featured", v)} className="self-end" />
          </div>
        )}
        {tab === "pricing" && (
          <div className="grid max-w-[720px] gap-4 sm:grid-cols-2">
            <Input label="Price (US$)" type="number" step="0.01" min="0" value={draft.price_usd ?? ""} onChange={(e) => set("price_usd", e.target.value === "" ? null : Math.round(Number(e.target.value) * 100) / 100)} hint={usd(price)} />
            <Input label="Price (EC$)" type="number" step="0.01" min="0" value={draft.price_xcd ?? ""} placeholder={(price * RATE).toFixed(2)} onChange={(e) => set("price_xcd", e.target.value === "" ? null : Math.round(Number(e.target.value) * 100) / 100)}
              hint={draft.price_xcd == null ? `Empty: uses the exchange rate setting, ${fx(price * RATE)}` : fx(Number(draft.price_xcd))} />
            <Input label="Was price (US$), for a sale" type="number" step="0.01" min="0" value={draft.original_price_usd ?? ""} onChange={(e) => set("original_price_usd", e.target.value === "" ? null : Number(e.target.value))} />
            <div className="rounded-lg bg-[#f6f1e9] p-4 text-[14px]">
              <p className="text-ink-mute">Shown to customers</p>
              {off ? <p className="mt-1"><strong className="font-medium">{usd(price)}</strong> <s className="text-ink-mute">{usd(orig)}</s> · {off}% off (worked out from the two prices)</p> : <p className="mt-1">{usd(price)} · {xcd(price)} · no sale</p>}
            </div>
            {(p.promotion_badge || p.promotion_text) && (
              <div className="sm:col-span-2"><Note tone="warn">Old promotion text is stored on this product (“{p.promotion_badge ?? p.promotion_text}”). It is no longer shown: sales are shown only as the discount worked out from the was-price.</Note>
                <Btn small className="mt-2" onClick={() => { set("promotion_badge", null); set("promotion_text", null); }}>Clear old promotion text</Btn></div>
            )}
          </div>
        )}
        {tab === "inventory" && (
          <div className="space-y-4">
            {row.kind === "Digital" ? <Note>Digital product: no stock to track.</Note> : (
              <>
                <Check label="Track stock for this product" checked={inv.tracked} onChange={(v) => setInv({ ...inv, tracked: v })} />
                {!inv.tracked && <Note tone="warn">Tracking is off, so the shop cannot warn when this runs out.</Note>}
                <div className="grid max-w-[720px] gap-4 sm:grid-cols-3">
                  <Input label="Stock in St Lucia" type="number" min="0" value={inv.stLucia} onChange={(e) => setInv({ ...inv, stLucia: Number(e.target.value) })} />
                  <Input label="Stock in Jamaica (new)" type="number" min="0" value={inv.jamaica} onChange={(e) => setInv({ ...inv, jamaica: Number(e.target.value) })} />
                  <Input label="Warn when St Lucia stock is at" type="number" min="0" value={inv.lowAt} onChange={(e) => setInv({ ...inv, lowAt: Number(e.target.value) })} />
                </div>
                <div className="grid gap-3 sm:grid-cols-4">
                  <Stat label="Supplier (sample)" value={<span className="text-[15px]">{row.supplier}</span>} />
                  <Stat label="Batch (sample)" value={<span className="text-[15px]">{row.batch}</span>} />
                  <Stat label="Expiry (sample)" value={<span className="text-[15px]">{fdate(row.expiry)}</span>} tone={expiringSoon ? "warn" : undefined} />
                  <Stat label="Unit cost · margin (sample)" value={<span className="text-[15px]">{usd(row.costUsd)} · {row.marginPct}%</span>} />
                </div>
                <Link to="/admin/inventory" className={btn("plain", true)}>Open inventory to transfer stock</Link>
              </>
            )}
          </div>
        )}
        {tab === "images" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.length === 0 && <Note tone="warn">No images yet.</Note>}
            {images.map((src, i) => (
              <figure key={src + i} className="rounded-lg border border-[#e2d9cb] p-3">
                <div className="mb-3 aspect-square overflow-hidden rounded-md bg-[#ece7df]"><img src={src} alt={alt[src] ?? ""} loading="lazy" className="h-full w-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.visibility = "hidden"; }} /></div>
                <figcaption className="space-y-2 text-[13px] text-ink-mute">
                  <p>{i === 0 ? "Main image" : src === draft.label_image_url ? "Label close-up" : `Extra image ${i}`}</p>
                  <Input label="Alt text" value={alt[src] ?? ""} placeholder={`${draft.name}, bottle`} onChange={(e) => setAlt({ ...alt, [src]: e.target.value })} />
                </figcaption>
              </figure>
            ))}
            <div className="grid min-h-[160px] place-items-center rounded-lg border border-dashed border-green/25 p-4 text-center text-[14px] text-ink-mute">
              <div><p>Add from the media library or upload</p><Link to="/admin/media" className={cx(btn("quiet", true), "mt-2")}>Media library</Link></div>
            </div>
          </div>
        )}
        {tab === "seo" && (
          <div className="grid max-w-[760px] gap-4">
            <Input label="Search title" value={seo.title} onChange={(e) => setSeo({ ...seo, title: e.target.value })} hint={`${seo.title.length} of 60 characters`} />
            <TextArea label="Search description" value={seo.desc} onChange={(e) => setSeo({ ...seo, desc: e.target.value })} />
            <p className={cx("text-[12.5px]", seo.desc.length > 160 ? "text-[#8f2f22]" : "text-ink-mute")}>{seo.desc.length} of 160 characters</p>
            <div className="rounded-lg border border-[#e2d9cb] bg-white p-4">
              <p className="text-[12.5px] text-ink-mute">How it may look in search results</p>
              <p className="mt-1 text-[18px] text-[#1a4fa0]">{seo.title}</p>
              <p className="text-[13px] text-[#1e6b3a]">mountkailashslu.com/shop/{draft.slug}</p>
              <p className="text-[14px] text-ink-soft">{seo.desc.slice(0, 160)}</p>
            </div>
          </div>
        )}
        {tab === "danger" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e2d9cb] p-4">
              <div><p className="font-medium">{hidden(p) ? "Show on the shop" : "Hide from the shop"}</p><p className="text-[14px] text-ink-mute">Hidden products keep their orders and reviews and can be shown again.</p></div>
              <Btn onClick={() => act(`${hidden(p) ? "Showed" : "Hid"} ${p.name} on the shop`, (st) => ({ ...st, inventory: patch(st.inventory, (r) => r.product.id === p.id, (r) => ({ ...r, product: { ...r.product, is_active: hidden(p) } as BaseProduct })) }))}>{hidden(p) ? "Show product" : "Hide product"}</Btn>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#ebbdb3] bg-[#fbf1ee] p-4">
              <div><p className="font-medium text-[#8f2f22]">Delete product</p><p className="text-[14px] text-ink-mute">Only for products that were never sold. Products with orders should be hidden instead.</p></div>
              <Btn kind="danger" onClick={() => setDel(true)}>Delete…</Btn>
            </div>
          </div>
        )}
      </Panel>
      <Confirm open={del} onClose={() => setDel(false)} title={`Delete ${p.name}?`} confirmLabel={`Delete ${p.name}`}
        body={<>This removes <strong>{p.name}</strong> ({row.sku}) from the catalogue. {s.orders.some((o) => o.items.some((i) => i.productId === p.id)) ? <strong className="font-medium text-[#8f2f22]">It appears on past orders: hiding it is safer.</strong> : "It has no orders in the preview."}</>}
        onConfirm={() => { act(`Deleted product ${p.name}`, (st) => ({ ...st, inventory: st.inventory.filter((r) => r.product.id !== p.id), deleted: [...st.deleted, p.id] })); nav("/admin/products"); }} />
    </>
  );
}

const INV_VIEWS = [
  { value: "all", label: "All", test: () => true },
  { value: "attention", label: "Needs attention", test: (r: InventoryRow) => r.kind === "Physical" && (!r.tracked || r.stLucia <= r.lowAt) },
  { value: "low", label: "Low stock", test: (r: InventoryRow) => r.kind === "Physical" && r.tracked && r.stLucia <= r.lowAt },
  { value: "expiring", label: "Expiring within 90 days", test: (r: InventoryRow) => !!r.expiry && (new Date(r.expiry).getTime() - TODAY.getTime()) / 86400000 <= 90 },
  { value: "untracked", label: "Tracking off", test: (r: InventoryRow) => r.kind === "Physical" && !r.tracked },
];
const New = () => <span className="ml-1 rounded bg-gold/30 px-1 text-[10px] font-medium normal-case tracking-normal text-[#7a5415]">new</span>;

export function Inventory() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const view = INV_VIEWS.find((v) => v.value === sp.get("view")) ?? INV_VIEWS[0];
  const [q, setQ] = useState("");
  const { sort, toggle } = useSort({ key: "name", dir: 1 });
  const [xfer, setXfer] = useState(false);
  const [xf, setXf] = useState({ id: "", from: "stLucia" as "stLucia" | "jamaica", qty: 1 });
  const phys = s.inventory.filter((r) => r.kind !== "Digital");
  const rows = sortBy(phys.filter((r) => view.test(r) && (!q || r.product.name.toLowerCase().includes(q.toLowerCase()) || r.sku.toLowerCase().includes(q.toLowerCase()))), sort,
    (r, k) => k === "name" ? r.product.name : k === "sl" ? r.stLucia : k === "jm" ? r.jamaica : k === "exp" ? r.expiry : k === "margin" ? r.marginPct : null);
  const xRow = s.inventory.find((r) => r.product.id === xf.id);
  const avail = xRow ? xRow[xf.from] : 0;
  return (
    <>
      <PageHead title="Inventory" lede="Stock by location, batch and margin for physical products."
        actions={<Btn kind="primary" onClick={() => { setXf({ id: phys[0]?.product.id ?? "", from: "stLucia", qty: 1 }); setXfer(true); }}>Transfer stock</Btn>} />
      <div className="mb-4"><Note tone="info">Columns marked <New /> (SKU, Jamaica, supplier, batch, unit cost, margin) do not exist in the live shop yet. Their values here are sample values to show how it would work.</Note></div>
      <QueryTabs param="view" label="Inventory views" tabs={INV_VIEWS.map((v) => ({ value: v.value, label: v.label, count: phys.filter(v.test).length }))} />
      <Panel pad={false}>
        <div className="border-b border-[#ebe3d6] p-4"><FilterBox value={q} onChange={setQ} placeholder="Product or SKU" /></div>
        <Table label="Inventory" minWidth={1180}>
          <thead><tr>
            <Th k="name" sort={sort} onSort={toggle}>Product</Th><Th>SKU<New /></Th><Th k="sl" sort={sort} onSort={toggle} right>St Lucia</Th><Th k="jm" sort={sort} onSort={toggle} right>Jamaica<New /></Th>
            <Th right>Low at</Th><Th>Supplier<New /></Th><Th>Batch<New /></Th><Th k="exp" sort={sort} onSort={toggle}>Expiry</Th><Th right>Unit cost<New /></Th><Th k="margin" sort={sort} onSort={toggle} right>Margin<New /></Th>
          </tr></thead>
          <tbody>
            {rows.map((r) => {
              const low = r.tracked && r.stLucia <= r.lowAt;
              const days = r.expiry ? (new Date(r.expiry).getTime() - TODAY.getTime()) / 86400000 : 999;
              return (
                <tr key={r.product.id} className={tr}>
                  <td className={cx(td, "min-w-[220px]")}><Link to={`/admin/products/${r.product.slug}`} className="font-medium text-green underline-offset-4 hover:underline">{r.product.name}</Link>{!r.tracked && <span className="mt-1 block"><Chip tone="warn">Tracking off</Chip></span>}</td>
                  <td className={cx(td, "whitespace-nowrap text-ink-soft")}>{r.sku}</td>
                  <td className={cx(td, "text-right", low && "font-medium text-[#8f2f22]")}>{r.stLucia}{low && <span className="sr-only"> (low)</span>}</td>
                  <td className={cx(td, "text-right")}>{r.jamaica}</td>
                  <td className={cx(td, "text-right text-ink-mute")}>{r.lowAt}</td>
                  <td className={cx(td, "text-ink-soft")}>{r.supplier}</td>
                  <td className={cx(td, "text-ink-soft")}>{r.batch}</td>
                  <td className={cx(td, "whitespace-nowrap", days <= 90 && "text-[#7a5415]")}>{fdate(r.expiry)}</td>
                  <td className={cx(td, "text-right")}>{usd(r.costUsd)}</td>
                  <td className={cx(td, "text-right")}>{r.marginPct}%</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && <Empty>Nothing in this view.</Empty>}
      </Panel>
      <Dialog open={xfer} onClose={() => setXfer(false)} title="Transfer stock"
        footer={<><Btn onClick={() => setXfer(false)}>Cancel</Btn><Btn kind="primary" disabled={!xRow || xf.qty < 1 || xf.qty > avail} onClick={() => {
          const to = xf.from === "stLucia" ? "jamaica" : "stLucia";
          act(`Moved ${xf.qty} × ${xRow!.product.name} from ${xf.from === "stLucia" ? "St Lucia to Jamaica" : "Jamaica to St Lucia"}`, (st) => ({ ...st, inventory: patch(st.inventory, (r) => r.product.id === xf.id, (r) => ({ ...r, [xf.from]: r[xf.from] - xf.qty, [to]: r[to] + xf.qty })) }));
          setXfer(false);
        }}>Transfer {xf.qty}</Btn></>}>
        <Select label="Product" value={xf.id} onChange={(e) => setXf({ ...xf, id: e.target.value })} options={phys.map((r) => [r.product.id, r.product.name] as [string, string])} />
        <Select label="Direction" value={xf.from} onChange={(e) => setXf({ ...xf, from: e.target.value as "stLucia" | "jamaica" })} options={[["stLucia", "St Lucia → Jamaica"], ["jamaica", "Jamaica → St Lucia"]]} />
        <Input label={`Quantity (available: ${avail})`} type="number" min={1} max={avail} value={xf.qty} onChange={(e) => setXf({ ...xf, qty: Number(e.target.value) })} aria-invalid={xf.qty > avail} />
        {xRow && <p className="text-[14px] text-ink-mute">After the transfer: St Lucia {xf.from === "stLucia" ? xRow.stLucia - xf.qty : xRow.stLucia + xf.qty}, Jamaica {xf.from === "jamaica" ? xRow.jamaica - xf.qty : xRow.jamaica + xf.qty}.</p>}
      </Dialog>
    </>
  );
}
