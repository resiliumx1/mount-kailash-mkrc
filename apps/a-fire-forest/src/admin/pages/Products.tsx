import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { catName, categories } from "@shared/admin/sample";
import { discount } from "@shared/lib/policy";
import { useAdmin, type AProduct } from "../store";
import {
  Button, Card, Check, Confirm, Empty, Filter, Input, Note, Page, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Thumb, Toggle,
  plural, usd, useQ, useSort, xcd,
} from "../ui";

const TYPES = ["tincture", "capsule", "tea", "oil", "powder", "bundle", "sea moss", "soap", "book", "raw herb", "other"];
const catOptions: [string, string][] = [["", "Uncategorised"], ...categories.map((c) => [c.id, c.name] as [string, string])];

export function Products() {
  const { s, set } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useQ("category", "any");
  const [kind, setKind] = useQ("type", "any");
  const [vis, setVis] = useQ("visibility", "any");
  const [issues, setIssues] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const [bulkCat, setBulkCat] = useState("");
  const rows = s.products.filter((p) => (!q || `${p.name} ${p.sku}`.toLowerCase().includes(q.toLowerCase()))
    && (cat === "any" || (p.categoryId ?? "") === cat) && (kind === "any" || p.kind === kind)
    && (vis === "any" || (vis === "visible") === p.visible) && (!issues || p.issues.length > 0));
  const { sorted, SortTh } = useSort(rows, { name: (p) => p.name, category: (p) => catName(p.categoryId), price: (p) => p.priceUsd, stock: (p) => (p.kind === "Digital" ? 1e9 : p.stLucia + p.jamaica) }, "name");
  const all = sorted.length > 0 && sorted.every((p) => sel.includes(p.product.id));
  const bulk = (fn: (p: AProduct) => AProduct, log: string) => { set("products", (xs) => xs.map((p) => (sel.includes(p.product.id) ? fn(p) : p)), log); setSel([]); };
  return (
    <Page title="Products" sub={`${plural(s.products.length, "product")} in the catalogue. Open a row to edit it on its own page.`}
      actions={<Button v="primary" onClick={() => nav("/admin/products/new")}>Add product</Button>}>
      <div className="flex flex-wrap items-end gap-3">
        <Filter value={q} onChange={setQ} placeholder="Name or SKU" />
        <Select label="Category" className="w-[200px]" value={cat} onChange={setCat} options={[["any", "All categories"], ...catOptions]} />
        <Select label="Type" className="w-[150px]" value={kind} onChange={setKind} options={[["any", "All types"], "Physical", "Digital", "Event"]} />
        <Select label="Visibility" className="w-[200px]" value={vis} onChange={setVis} options={[["any", "Visible and hidden"], ["visible", "Visible in shop"], ["hidden", "Hidden"]]} />
        <div className="pb-2"><Toggle label="Only with issues" checked={issues} onChange={setIssues} /></div>
      </div>
      {sel.length > 0 && (
        <div className="flex flex-wrap items-end gap-2 rounded-2xl border border-ember/40 bg-char/50 p-3" role="region" aria-label="Bulk actions">
          <span className="pb-2.5 text-[14px] text-flame">{plural(sel.length, "product")} selected</span>
          <Button sm onClick={() => bulk((p) => ({ ...p, visible: true }), `Showed ${plural(sel.length, "product")} in the shop`)}>Show in shop</Button>
          <Button sm onClick={() => bulk((p) => ({ ...p, visible: false }), `Hid ${plural(sel.length, "product")} from the shop`)}>Hide from shop</Button>
          <Select label="Set category" className="w-[200px]" value={bulkCat} onChange={setBulkCat} options={[["", "Choose a category"], ...catOptions.slice(1)]} />
          <Button sm v="primary" disabled={!bulkCat} onClick={() => bulk((p) => ({ ...p, categoryId: bulkCat }), `Moved ${plural(sel.length, "product")} to ${catName(bulkCat)}`)}>Apply category</Button>
          <Button sm v="quiet" onClick={() => setSel([])}>Clear selection</Button>
        </div>
      )}
      <TableWrap caption="Products" empty={sorted.length === 0 && <Empty>No products match these filters.</Empty>}>
        <thead><tr>
          <Th><Check label="Select all shown" hideLabel checked={all} onChange={(v) => setSel(v ? sorted.map((p) => p.product.id) : [])} /></Th>
          <Th><span className="sr-only">Image</span></Th><SortTh k="name">Name</SortTh><SortTh k="category">Category</SortTh><Th>Type</Th>
          <SortTh k="price" right>Price US$ / EC$</SortTh><SortTh k="stock" right>Stock</SortTh><Th>Status</Th><Th>Issues</Th>
        </tr></thead>
        <tbody>
          {sorted.map((p) => (
            <tr key={p.product.id} className={`hover:bg-hover ${p.visible ? "" : "opacity-70"}`}>
              <Td><Check label={`Select ${p.name}`} hideLabel checked={sel.includes(p.product.id)} onChange={(v) => setSel((xs) => (v ? [...xs, p.product.id] : xs.filter((x) => x !== p.product.id)))} /></Td>
              <Td><Thumb src={p.images[0]} alt="" /></Td>
              <Td className="min-w-[200px]"><Link to={`/admin/products/${p.product.slug}`} className="text-cream no-underline hover:text-flame">{p.name}</Link><span className="block text-[12.5px] text-stone">{p.sku}</span></Td>
              <Td className="whitespace-nowrap text-ash">{catName(p.categoryId)}</Td>
              <Td className="text-ash">{p.kind}</Td>
              <Td right className="whitespace-nowrap">{usd(p.priceUsd)}<span className="block text-[12.5px] text-stone">EC${p.priceXcd.toFixed(2)}</span></Td>
              <Td right>{p.kind === "Digital" ? <span className="text-stone">n/a</span> : <>{p.stLucia + p.jamaica}{!p.tracked && <span className="block whitespace-nowrap text-[12px] text-flame">not tracked</span>}</>}</Td>
              <Td>{p.visible ? <Status tone="good">Visible</Status> : <Status tone="neutral">Hidden</Status>}</Td>
              <Td>{p.issues.length ? <Status tone="warn" title={p.issues.join("; ")}>{plural(p.issues.length, "issue")}</Status> : <span className="text-stone">None</span>}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </Page>
  );
}

const TABS = [{ id: "details", label: "Details" }, { id: "pricing", label: "Pricing" }, { id: "inventory", label: "Inventory" }, { id: "images", label: "Images" }, { id: "seo", label: "SEO" }, { id: "danger", label: "Danger zone" }];

export function ProductEdit() {
  const { slug } = useParams();
  return <ProductEditor key={slug} slug={slug ?? ""} />;
}

/** Recheck the catalogue problems after an edit, so fixed issues disappear. */
const recheck = (d: AProduct): AProduct => ({
  ...d, issues: d.issues.filter((i) =>
    i === "Stock tracking off" ? d.kind === "Physical" && !d.tracked
    : i === "No category" ? !d.categoryId
    : i === "Same primary and secondary category" ? !!d.categoryId && d.categoryId === d.secondaryCategoryId : true),
});

function ProductEditor({ slug }: { slug: string }) {
  const { s, set, toast } = useAdmin();
  const nav = useNavigate();
  const isNew = slug === "new";
  const orig = s.products.find((p) => p.product.slug === slug);
  const [tab, setTab] = useQ("tab", "details");
  const [d, setD] = useState<AProduct | null>(orig ?? (isNew ? blank(s.products.length) : null));
  const [del, setDel] = useState(false);
  if (!d) return <Page title="Product not found" back={{ to: "/admin/products", label: "Products" }}><p className="m-0 text-ash">No product with the address “{slug}”.</p></Page>;
  const f = <K extends keyof AProduct>(k: K, v: AProduct[K]) => setD({ ...d, [k]: v });
  const dirty = JSON.stringify(d) !== JSON.stringify(orig);
  const sale = discount({ price_usd: d.priceUsd, original_price_usd: d.product.original_price_usd });
  const save = () => {
    if (!d.name.trim() || !(d.priceUsd > 0)) { toast("Add a name and a US$ price first"); return; }
    const r = recheck(d);
    setD(r);
    if (isNew) { set("products", (xs) => [...xs, r], `Added product ${d.name}`); nav(`/admin/products`); }
    else set("products", (xs) => xs.map((p) => (p.product.id === d.product.id ? r : p)), `Updated product ${d.name}`);
  };
  return (
    <Page title={isNew ? "Add product" : d.name} back={{ to: "/admin/products", label: "Products" }}
      sub={isNew ? "New products start hidden until you show them." : <>{d.sku} · {catName(d.categoryId)} · {d.visible ? "Visible in the shop" : "Hidden from the shop"}</>}
      actions={<>{!isNew && <Button to={`/shop/${d.product.slug}`} target="_blank">View in shop</Button>}<Button v="primary" disabled={!dirty} onClick={save}>{dirty ? "Save changes" : "Saved"}</Button></>}>
      {d.issues.length > 0 && <Note tone="warn">Data problems found in the live catalogue: {d.issues.join("; ")}. Fix them here and save.</Note>}
      <Tabs label="Product sections" value={tab} onChange={setTab} items={TABS} />
      {tab === "details" && (
        <Card title="Details"><div className="grid gap-4 md:grid-cols-2">
          <Input label="Name" value={d.name} onChange={(e) => f("name", e.target.value)} />
          <Input label="Web address" value={isNew ? "Created from the name when saved" : `/shop/${d.product.slug}`} readOnly hint="Renaming a product does not change its web address, so old links keep working." />
          <Select label="Category" value={d.categoryId ?? ""} onChange={(v) => f("categoryId", v || null)} options={catOptions} />
          <Select label="Second category (optional)" value={d.secondaryCategoryId ?? ""} onChange={(v) => f("secondaryCategoryId", v || null)} options={[["", "None"], ...catOptions.slice(1).filter(([id]) => id !== d.categoryId)]} />
          <Select label="Product type" value={d.productType} onChange={(v) => f("productType", v)} options={TYPES} />
          <Select label="Kind" value={d.kind} onChange={(v) => f("kind", v as AProduct["kind"])} options={["Physical", "Digital", "Event"]} />
          <Textarea label="Short description" className="md:col-span-2" value={d.shortDescription} onChange={(e) => f("shortDescription", e.target.value)} />
        </div></Card>
      )}
      {tab === "pricing" && (
        <Card title="Pricing"><div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Price in US$" type="number" step="0.01" min="0" value={d.priceUsd} onChange={(e) => f("priceUsd", Math.round(Number(e.target.value) * 100) / 100)} hint={usd(d.priceUsd || 0)} />
            <Input label="Price in EC$" type="number" step="0.01" min="0" value={d.priceXcd} onChange={(e) => f("priceXcd", Math.round(Number(e.target.value) * 100) / 100)} hint={<>At the store rate this would be {xcd(d.priceUsd || 0)}. <button type="button" className="link-u" onClick={() => f("priceXcd", Math.round(d.priceUsd * 270) / 100)}>Use that</button></>} />
          </div>
          <p className="m-0 text-[14px] text-body">Promotion: {sale ? <>shown in the shop as <Status tone="warn">Save {sale.pct}</Status>, worked out from the earlier price {usd(Number(d.product.original_price_usd))}.</> : "none. A discount only shows when there is a higher earlier price."}</p>
          {(d.product.promotion_badge || d.product.promotion_text) && <Note tone="warn">Old promotion text is stored (“{d.product.promotion_badge ?? d.product.promotion_text}”). It is never shown to customers; the shop works the discount out from the prices instead.</Note>}
        </div></Card>
      )}
      {tab === "inventory" && (
        <Card title="Inventory"><div className="flex flex-col gap-4">
          <Toggle label="Track stock for this product" checked={d.tracked} onChange={(v) => f("tracked", v)} hint="When on, the shop shows Low stock and stops selling at zero." />
          <div className="grid gap-4 sm:grid-cols-3">
            <Input label="St Lucia quantity" type="number" min="0" value={d.stLucia} onChange={(e) => f("stLucia", Math.max(0, Number(e.target.value)))} />
            <Input label="Jamaica quantity (new, sample)" type="number" min="0" value={d.jamaica} onChange={(e) => f("jamaica", Math.max(0, Number(e.target.value)))} />
            <Input label="Low-stock level" type="number" min="0" value={d.lowAt} onChange={(e) => f("lowAt", Math.max(0, Number(e.target.value)))} />
          </div>
          <p className="m-0 text-[13.5px] text-ash">Supplier {d.supplier}, batch {d.batch || "n/a"}, unit cost {usd(d.costUsd)} (sample values). <Link className="link-u" to="/admin/inventory">Open inventory</Link> to transfer stock between locations.</p>
        </div></Card>
      )}
      {tab === "images" && (
        <Card title="Images"><div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {d.images.length === 0 && <p className="m-0 text-ash">No images yet.</p>}
            {d.images.map((src, i) => (
              <figure key={src} className="m-0 flex flex-col gap-2 rounded-xl border border-line p-2">
                <img src={src} alt={i === 0 ? d.alt : ""} loading="lazy" className="aspect-square w-full rounded-lg bg-[#e9e1d6] object-cover" />
                <figcaption className="flex items-center justify-between text-[12.5px] text-ash">{i === 0 ? "Main image" : `Image ${i + 1}`}
                  <button type="button" className="text-[#f0a08a] hover:underline" onClick={() => f("images", d.images.filter((x) => x !== src))}>Remove</button></figcaption>
              </figure>
            ))}
          </div>
          <Input label="Alt text for the main image" value={d.alt} onChange={(e) => f("alt", e.target.value)} hint="Describe the bottle or packet for people using screen readers." />
          <div><Button onClick={() => toast("Uploads are off in the preview", "On the live admin this opens the media library.")}>Add from media library</Button></div>
        </div></Card>
      )}
      {tab === "seo" && (
        <Card title="Search engines"><div className="flex flex-col gap-4">
          <Input label="Page title" value={d.seoTitle} onChange={(e) => f("seoTitle", e.target.value)} hint={`${d.seoTitle.length} of about 60 characters`} />
          <Textarea label="Meta description" value={d.seoDescription} onChange={(e) => f("seoDescription", e.target.value)} hint={`${d.seoDescription.length} of about 155 characters`} />
          <div className="rounded-xl border border-line bg-night2 p-4"><p className="m-0 text-[12.5px] text-stone">Preview in search results</p><p className="m-0 mt-1 text-[16px] text-[#bed3e8]">{d.seoTitle}</p><p className="m-0 text-[13px] text-leaf">mountkailashslu.com/shop/{d.product.slug}</p><p className="m-0 text-[13.5px] text-ash">{d.seoDescription || "No description yet."}</p></div>
        </div></Card>
      )}
      {tab === "danger" && (
        <Card title="Danger zone"><div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4">
            <p className="m-0 text-[14px] text-body">{d.visible ? "Hide this product from the shop. It keeps its orders and can be shown again." : "This product is hidden. Show it in the shop again."}</p>
            <Button onClick={() => { const v = { ...d, visible: !d.visible }; setD(v); if (!isNew) set("products", (xs) => xs.map((p) => (p.product.id === d.product.id ? v : p)), `${v.visible ? "Showed" : "Hid"} product ${d.name}`); }}>{d.visible ? "Hide from shop" : "Show in shop"}</Button>
          </div>
          {!isNew && <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e2775c]/40 p-4">
            <p className="m-0 text-[14px] text-body">Delete the product. Past orders keep their line items. Hiding is usually better.</p>
            <Button v="danger" onClick={() => setDel(true)}>Delete product</Button>
          </div>}
        </div></Card>
      )}
      <Confirm open={del} onClose={() => setDel(false)} title={`Delete “${d.name}”?`} confirmLabel="Delete product"
        onConfirm={() => { set("products", (xs) => xs.filter((p) => p.product.id !== d.product.id), `Deleted product ${d.name}`); nav("/admin/products"); }}>
        <p className="m-0">“{d.name}” ({d.sku}) will be removed from the catalogue and the shop. This cannot be undone on the live site.</p>
      </Confirm>
    </Page>
  );
}

function blank(n: number): AProduct {
  const id = `new_${Date.now()}`;
  return {
    product: { id, slug: `new-product-${n + 1}`, name: "", short_description: "", description: null, price_usd: 0, price_xcd: 0, original_price_usd: null, original_price_xcd: null, image_url: null, additional_images: [], label_image_url: null, product_type: "other", badge: null, promotion_badge: null, promotion_text: null, ingredients: null, dosage_instructions: null, contraindications: null, traditional_use: null, pharmaceutical_info: null, size_info: null, is_featured: false, is_digital: false, stock_status: null, category_id: null, secondary_category_id: null, display_order: 999, expires_at: null },
    sku: `MK-NEW-${String(n + 101).padStart(4, "0")}`, kind: "Physical", tracked: true, stLucia: 0, jamaica: 0, lowAt: 5, supplier: "To add", batch: "", expiry: null, costUsd: 0, marginPct: 0, issues: [],
    visible: false, priceUsd: 0, priceXcd: 0, name: "", shortDescription: "", categoryId: null, secondaryCategoryId: null, productType: "other", seoTitle: "", seoDescription: "", alt: "", images: [],
  };
}
