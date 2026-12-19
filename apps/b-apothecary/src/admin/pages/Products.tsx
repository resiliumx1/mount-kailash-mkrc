import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { categories, catName, TODAY } from "@shared/admin/sample";
import { labelFor } from "@shared/lib/site";
import { useAdmin, type InvX } from "../store";
import {
  Btn, Chip, Confirm, DL, Dialog, Dot, EmptyRow, Field, FilterBox, NewTag, Note, PageHeader, Panel, Select, SortTh, Swatch, Tabs, TableWrap,
  Toggle, Toolbar, cx, fmtDate, inputCls, td, th, useSorted, usd, xcd, type Sort,
} from "../ui";

/** Problems worth fixing, recomputed from the current record so a fix clears the badge. */
export function issuesOf(r: InvX): string[] {
  const out: string[] = [];
  if (r.kind === "Physical" && !r.tracked) out.push("Stock tracking off");
  if (!r.categoryId) out.push("No category");
  else if (r.categoryId === r.secondaryId) out.push("Same primary and secondary category");
  if (r.promoText) out.push("Old promotion text stored");
  if (!r.product.image_url) out.push("No image");
  return out;
}
const stockText = (r: InvX) => (r.kind === "Digital" ? "Digital" : !r.tracked ? "Not tracked" : String(r.stLucia + r.jamaica));
const typeOf = (r: InvX) => (/ticket|livestream|conference/i.test(r.name) ? "Event" : r.kind);
const CAT_OPTS: [string, string][] = categories.slice().sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99)).map((c) => [c.id, c.name]);

export function ProductsPage() {
  const { data, act } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("any");
  const [type, setType] = useState("any");
  const [vis, setVis] = useState("any");
  const [iss, setIss] = useState("any");
  const [sort, setSort] = useState<Sort>({ key: "name", dir: "asc" });
  const [sel, setSel] = useState<string[]>([]);
  const [bulkCat, setBulkCat] = useState(CAT_OPTS[0]?.[0] ?? "");
  const rows = data.inventory.filter((r) => {
    const s = q.trim().toLowerCase();
    return (!s || r.name.toLowerCase().includes(s) || r.sku.toLowerCase().includes(s) || r.slug.includes(s))
      && (cat === "any" || (cat === "none" ? !r.categoryId : r.categoryId === cat))
      && (type === "any" || typeOf(r) === type)
      && (vis === "any" || (vis === "visible") === r.visible)
      && (iss === "any" || (iss === "yes") === issuesOf(r).length > 0);
  });
  const sorted = useSorted(rows, sort, { name: (r) => r.name, cat: (r) => catName(r.categoryId), price: (r) => r.priceUsd, stock: (r) => (r.kind === "Digital" || !r.tracked ? -1 : r.stLucia + r.jamaica) });
  const allSel = sorted.length > 0 && sorted.every((r) => sel.includes(r.product.id));
  const withIssues = data.inventory.filter((r) => issuesOf(r).length).length;
  const bulk = (p: Partial<InvX>, what: string) => {
    act("inventory", (xs) => xs.map((x) => (sel.includes(x.product.id) ? { ...x, ...p } : x)), { log: `${what} for ${sel.length} products`, area: "Products" });
    setSel([]);
  };
  return (
    <>
      <PageHeader title="Products" desc={`${data.inventory.length} products in the catalogue, ${data.inventory.filter((r) => !r.visible).length} hidden. ${withIssues} have something to fix. Each row wears its formula label colour.`}
        actions={<Btn kind="primary" onClick={() => act("inventory", (x) => x, { toast: "New product form opens here in the live admin", detail: "Preview: no product was created." })}>Add product</Btn>} />
      <Toolbar>
        <FilterBox label="Filter products" value={q} onChange={setQ} placeholder="Name, SKU or web address" />
        <Select label="Category" value={cat} onChange={setCat} options={[["any", "All categories"], ["none", "Uncategorised"], ...CAT_OPTS]} />
        <Select label="Type" value={type} onChange={setType} options={[["any", "All types"], "Physical", "Digital", "Event"]} />
        <Select label="Visibility" value={vis} onChange={setVis} options={[["any", "Visible and hidden"], ["visible", "Visible in shop"], ["hidden", "Hidden"]]} />
        <Select label="Issues" value={iss} onChange={setIss} options={[["any", "With or without"], ["yes", "Has issues"], ["no", "No issues"]]} />
      </Toolbar>
      {sel.length > 0 && (
        <div className="mb-3 flex flex-wrap items-end gap-2 rounded-2xl border border-deep bg-white px-4 py-3" role="region" aria-label="Bulk actions">
          <p className="m-0 mr-2 self-center text-[15px] font-medium">{sel.length} selected</p>
          <Btn small onClick={() => bulk({ visible: true }, "Shown in shop")}>Show in shop</Btn>
          <Btn small onClick={() => bulk({ visible: false }, "Hidden from shop")}>Hide from shop</Btn>
          <Select label="Set category" hideLabel value={bulkCat} onChange={setBulkCat} options={CAT_OPTS} />
          <Btn small onClick={() => bulk({ categoryId: bulkCat }, `Category set to ${catName(bulkCat)}`)}>Set category</Btn>
          <Btn small kind="quiet" onClick={() => setSel([])}>Clear selection</Btn>
        </div>
      )}
      <TableWrap label="Products" minWidth={900}>
        <thead><tr>
          <th scope="col" className={cx(th, "w-10")}><input type="checkbox" aria-label="Select all products shown" className="h-4 w-4 accent-[#3D715D]" checked={allSel} onChange={() => setSel(allSel ? [] : sorted.map((r) => r.product.id))} /></th>
          <SortTh label="Product" k="name" sort={sort} setSort={setSort} />
          <SortTh label="Category and type" k="cat" sort={sort} setSort={setSort} />
          <SortTh label="Price US$ / EC$" k="price" sort={sort} setSort={setSort} className="text-right" />
          <SortTh label="Stock" k="stock" sort={sort} setSort={setSort} className="text-right" />
          <th scope="col" className={th}>Status</th>
          <th scope="col" className={th}>Issues</th>
        </tr></thead>
        <tbody>
          {sorted.map((r) => {
            const issues = issuesOf(r);
            const low = r.tracked && r.kind === "Physical" && r.stLucia + r.jamaica <= r.lowAt;
            const lab = labelFor(r.slug);
            return (
              <tr key={r.product.id} className={cx("cursor-pointer hover:bg-[#fbf9f6]", !r.visible && "bg-[#faf8f5] text-muted")} onClick={(e) => { if (!(e.target as HTMLElement).closest("a,button,input,label")) nav(`/admin/products/${r.slug}`); }}>
                <td className={td}><input type="checkbox" aria-label={`Select ${r.name}`} className="h-4 w-4 accent-[#3D715D]" checked={sel.includes(r.product.id)} onChange={() => setSel((s) => (s.includes(r.product.id) ? s.filter((x) => x !== r.product.id) : [...s, r.product.id]))} /></td>
                <td className={td}>
                  <span className="flex items-center gap-3">
                    <Swatch slug={r.slug} name={r.name} img={r.product.image_url} />
                    <span className="min-w-0">
                      <Link to={`/admin/products/${r.slug}`} className="block max-w-[260px] truncate font-medium text-deep no-underline hover:underline">{r.name}</Link>
                      <span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="font-mono">{r.sku}</span>{lab.use && <><span aria-hidden>·</span><Dot color={lab.color} size={7} />{lab.use}</>}</span>
                    </span>
                  </span>
                </td>
                <td className={td}>{r.categoryId ? catName(r.categoryId) : <span className="text-[#9b3520]">Uncategorised</span>}<span className="block text-[12px] text-muted">{typeOf(r)}</span></td>
                <td className={cx(td, "whitespace-nowrap text-right [font-variant-numeric:tabular-nums]")}>{usd(r.priceUsd)}<span className="block text-[12px] text-muted">EC${r.priceXcd.toFixed(2)}</span></td>
                <td className={cx(td, "text-right")}>{low ? <Chip tone="warn">{stockText(r)} low</Chip> : stockText(r)}</td>
                <td className={td}><Chip tone={r.visible ? "good" : "neutral"}>{r.visible ? "Visible" : "Hidden"}</Chip></td>
                <td className={td}>{issues.length ? <span title={issues.join(", ")}><Chip tone="warn">{issues.length} issue{issues.length > 1 ? "s" : ""}</Chip><span className="sr-only">: {issues.join(", ")}</span></span> : <span className="text-[13px] text-muted">None</span>}</td>
              </tr>
            );
          })}
          {!sorted.length && <EmptyRow cols={7}>No products match these filters.</EmptyRow>}
        </tbody>
      </TableWrap>
      <p className="mt-3 text-[13px] text-muted">{sorted.length} of {data.inventory.length} products shown. Click a row to open its edit view.</p>
    </>
  );
}

/* ---------- product edit view ---------- */
type PTab = "details" | "pricing" | "inventory" | "images" | "seo" | "danger";
const PTABS: { key: PTab; label: string }[] = [{ key: "details", label: "Details" }, { key: "pricing", label: "Pricing" }, { key: "inventory", label: "Inventory" }, { key: "images", label: "Images" }, { key: "seo", label: "SEO" }, { key: "danger", label: "Danger zone" }];

export function ProductEdit() {
  const { slug = "" } = useParams();
  const { data, act } = useAdmin();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const row = data.inventory.find((r) => r.slug === slug);
  const [d, setD] = useState<InvX | undefined>(row);
  const [del, setDel] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => { setD(row); }, [row?.product.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const tab = (PTABS.find((t) => t.key === sp.get("tab"))?.key ?? "details") as PTab;
  const dirty = useMemo(() => JSON.stringify(d) !== JSON.stringify(row), [d, row]);
  if (!row || !d) return <><PageHeader title="Product not found" back={{ to: "/admin/products", label: "All products" }} /><p>No product at /{slug}.</p></>;
  const set = (p: Partial<InvX>) => setD({ ...d, ...p });
  const save = () => act("inventory", (xs) => xs.map((x) => (x.product.id === d.product.id ? d : x)), { log: `Updated product ${d.name}`, area: "Products" });
  const issues = issuesOf(d);
  const orderCount = data.orders.filter((o) => o.items.some((i) => i.productId === d.product.id)).length;
  const discountPct = d.originalUsd && d.originalUsd > d.priceUsd ? Math.round(((d.originalUsd - d.priceUsd) / d.originalUsd) * 1000) / 10 : 0;
  const imgs = [d.product.image_url, ...(d.product.additional_images ?? [])].filter(Boolean) as string[];
  return (
    <>
      <PageHeader title={d.name} back={{ to: "/admin/products", label: "All products" }}
        desc={<span className="inline-flex flex-wrap items-center gap-2"><span className="font-mono text-[13px]">{d.sku}</span><Chip tone={d.visible ? "good" : "neutral"}>{d.visible ? "Visible in shop" : "Hidden"}</Chip>{labelFor(d.slug).use && <span className="inline-flex items-center gap-1.5"><Dot color={labelFor(d.slug).color} />{labelFor(d.slug).use} label</span>}</span>}
        actions={<><a href={`${import.meta.env.BASE_URL}${import.meta.env.VITE_HASH_ROUTER ? "#/" : ""}shop/${d.slug}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center rounded-full px-3 text-[15px] text-leaf underline underline-offset-2">View in shop</a><Btn kind="primary" disabled={!dirty} onClick={save}>{dirty ? "Save changes" : "Saved"}</Btn></>} />
      {issues.length > 0 && <div className="mb-4"><Note tone="warn" icon="flask">To fix: {issues.join(" · ")}.</Note></div>}
      <Tabs label="Product sections" value={tab} onChange={(k) => setSp(k === "details" ? {} : { tab: k }, { replace: true })} tabs={PTABS} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Panel>
          {tab === "details" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Product name" className="sm:col-span-2" hint="Renaming does not change the web address, so old links keep working.">{(id) => <input id={id} className={inputCls} value={d.name} onChange={(e) => set({ name: e.target.value })} />}</Field>
              <Field label="Web address" className="sm:col-span-2" hint="Changing this breaks links people already have. The old address will redirect.">{(id) => <div className="flex items-center gap-1 text-[15px]"><span className="text-muted">/shop/</span><input id={id} className={inputCls} value={d.slug} readOnly aria-readonly /></div>}</Field>
              <Field label="Primary category">{(id) => <select id={id} className={inputCls} value={d.categoryId ?? ""} onChange={(e) => set({ categoryId: e.target.value || null })}><option value="">Uncategorised</option>{CAT_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}</Field>
              <Field label="Second category (optional)" hint={d.secondaryId && d.secondaryId === d.categoryId ? "Same as primary: choose another or none." : undefined}>{(id) => <select id={id} className={inputCls} value={d.secondaryId ?? ""} onChange={(e) => set({ secondaryId: e.target.value || null })}><option value="">None</option>{CAT_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>}</Field>
              <Field label="Type">{(id) => <select id={id} className={inputCls} value={d.kind} onChange={(e) => set({ kind: e.target.value as InvX["kind"] })}>{["Physical", "Digital", "Event"].map((x) => <option key={x}>{x}</option>)}</select>}</Field>
              <Field label="Form">{(id) => <input id={id} className={inputCls} value={d.product.product_type ?? ""} readOnly />}</Field>
              <Field label="Short description" className="sm:col-span-2">{(id) => <textarea id={id} rows={4} className={inputCls} value={d.shortDesc} onChange={(e) => set({ shortDesc: e.target.value })} />}</Field>
            </div>
          )}
          {tab === "pricing" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price in US$">{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={d.priceUsd} onChange={(e) => set({ priceUsd: Number(e.target.value) })} onBlur={() => set({ priceUsd: Math.round(d.priceUsd * 100) / 100 })} />}</Field>
              <Field label="Price in EC$" hint={<>At EC$2.70 per US$ this would be EC${(d.priceUsd * 2.7).toFixed(2)}. <button type="button" className="text-leaf underline" onClick={() => set({ priceXcd: Math.round(d.priceUsd * 270) / 100 })}>Use that</button></>}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={d.priceXcd} onChange={(e) => set({ priceXcd: Number(e.target.value) })} />}</Field>
              <Field label="Was price in US$ (optional)" hint="Leave empty when there is no sale. Customers only see a discount worked out from the two prices.">{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={d.originalUsd ?? ""} onChange={(e) => set({ originalUsd: e.target.value ? Number(e.target.value) : null })} />}</Field>
              <div className="rounded-xl bg-[#fbf9f6] p-4 text-[15px]">
                <p className="m-0 text-[13px] font-medium text-muted">What the shop shows</p>
                <p className="m-0 mt-1 text-[22px]">{usd(d.priceUsd)} <span className="text-[15px] text-muted">EC${d.priceXcd.toFixed(2)}</span></p>
                {discountPct > 0 ? <p className="m-0 mt-1 text-[#1f6234]">Was {usd(d.originalUsd!)}: save {discountPct}%</p> : <p className="m-0 mt-1 text-muted">No discount</p>}
              </div>
              {d.promoText && (
                <div className="sm:col-span-2"><Note tone="warn" icon="star">Old promotion text is stored on this product: “{d.promoText}”. The shop no longer shows it, because the discount above is computed from real prices. <button type="button" className="underline" onClick={() => set({ promoText: null })}>Remove the old text</button></Note></div>
              )}
            </div>
          )}
          {tab === "inventory" && (
            d.kind === "Digital" ? <p className="m-0 text-muted">Digital product: no stock to count and no shipping.</p> : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><Toggle checked={d.tracked} onChange={(v) => set({ tracked: v })} label="Track stock for this product" hint="When on, the shop shows Low stock and stops selling at zero." /></div>
                <Field label="Stock in St Lucia">{(id) => <input id={id} type="number" min={0} className={inputCls} value={d.stLucia} onChange={(e) => set({ stLucia: Math.max(0, Number(e.target.value)) })} />}</Field>
                <Field label="Stock in Jamaica (new location)">{(id) => <input id={id} type="number" min={0} className={inputCls} value={d.jamaica} onChange={(e) => set({ jamaica: Math.max(0, Number(e.target.value)) })} />}</Field>
                <Field label="Warn when total stock is at or below">{(id) => <input id={id} type="number" min={0} className={inputCls} value={d.lowAt} onChange={(e) => set({ lowAt: Math.max(0, Number(e.target.value)) })} />}</Field>
                <Field label="SKU">{(id) => <input id={id} className={inputCls} value={d.sku} onChange={(e) => set({ sku: e.target.value })} />}</Field>
                <Field label="Supplier">{(id) => <input id={id} className={inputCls} value={d.supplier} onChange={(e) => set({ supplier: e.target.value })} />}</Field>
                <Field label="Batch">{(id) => <input id={id} className={inputCls} value={d.batch} onChange={(e) => set({ batch: e.target.value })} />}</Field>
                <Field label="Batch expiry">{(id) => <input id={id} type="date" className={inputCls} value={d.expiry ?? ""} onChange={(e) => set({ expiry: e.target.value || null })} />}</Field>
                <Field label="Unit cost in US$" hint={`Margin at the current price: ${d.priceUsd ? Math.round(((d.priceUsd - d.costUsd) / d.priceUsd) * 100) : 0}%`}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={d.costUsd} onChange={(e) => set({ costUsd: Number(e.target.value), marginPct: d.priceUsd ? Math.round(((d.priceUsd - Number(e.target.value)) / d.priceUsd) * 100) : 0 })} />}</Field>
                <p className="m-0 text-[13px] text-muted sm:col-span-2">SKU, supplier, batch, cost and Jamaica stock are new fields with sample values.</p>
              </div>
            )
          )}
          {tab === "images" && (
            <div>
              <p className="mt-0 text-[14px] text-muted">The first image is the main one. Alt text describes the photo for people using screen readers.</p>
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
                {imgs.map((src, i) => (
                  <li key={src} className="rounded-xl border border-line p-3">
                    <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-[#f7f3ee]"><img src={src} alt={d.alts[src] ?? ""} loading="lazy" className="h-full w-full object-contain" /></div>
                    <p className="m-0 mt-2 text-[13px] font-medium">{i === 0 ? "Main image" : `Extra image ${i}`}</p>
                    <Field label="Alt text">{(id) => <input id={id} className={inputCls} value={d.alts[src] ?? (i === 0 ? `${d.name} bottle` : "")} onChange={(e) => set({ alts: { ...d.alts, [src]: e.target.value } })} />}</Field>
                  </li>
                ))}
                {!imgs.length && <li className="text-muted">No images yet.</li>}
              </ul>
              <Btn className="mt-4" onClick={() => act("inventory", (x) => x, { toast: "Upload opens here in the live admin", detail: "Preview: nothing uploaded." })}>Upload image</Btn>
            </div>
          )}
          {tab === "seo" && (
            <div className="grid gap-4">
              <Field label="Search title" hint={`${d.seoTitle.length} of 60 characters`}>{(id) => <input id={id} className={inputCls} value={d.seoTitle} onChange={(e) => set({ seoTitle: e.target.value })} />}</Field>
              <Field label="Search description" hint={`${d.seoDesc.length} of 155 characters${d.seoDesc ? "" : ". Empty: search engines will pick text from the page."}`}>{(id) => <textarea id={id} rows={3} className={inputCls} value={d.seoDesc} onChange={(e) => set({ seoDesc: e.target.value })} />}</Field>
              <div className="rounded-xl border border-line p-4">
                <p className="m-0 text-[13px] font-medium text-muted">Search result preview</p>
                <p className="m-0 mt-1 text-[18px] text-[#1a4fb0]">{d.seoTitle || d.name}</p>
                <p className="m-0 text-[13px] text-[#1f6234]">mountkailashslu.com/shop/{d.slug}</p>
                <p className="m-0 text-[14px] text-moss">{d.seoDesc || d.shortDesc.slice(0, 150)}</p>
              </div>
            </div>
          )}
          {tab === "danger" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4">
                <div><p className="m-0 font-medium">{d.visible ? "Hide from the shop" : "Show in the shop"}</p><p className="m-0 text-[14px] text-muted">{d.visible ? "Customers stop seeing it. Orders and reviews stay." : "Customers can find and buy it again."}</p></div>
                <Btn onClick={() => (d.visible ? setHide(true) : act("inventory", (xs) => xs.map((x) => (x.product.id === d.product.id ? { ...x, visible: true } : x)), { log: `Showed ${d.name} in the shop`, area: "Products" }))}>{d.visible ? "Hide product" : "Show product"}</Btn>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#f0cbc3] bg-[#fdf6f4] p-4">
                <div><p className="m-0 font-medium text-[#9b3520]">Delete product</p><p className="m-0 text-[14px] text-muted">{orderCount} sample orders include it. Hiding is usually better.</p></div>
                <Btn kind="danger" onClick={() => setDel(true)}>Delete product</Btn>
              </div>
            </div>
          )}
        </Panel>
        <Panel title="At a glance" id="glance">
          <div className="mb-4 flex items-center gap-3"><Swatch slug={d.slug} name={d.name} size={56} /><span className="text-[14px] text-muted">Label colour from the shop’s formula labels</span></div>
          <DL rows={[["Category", catName(d.categoryId)], ["Price", `${usd(d.priceUsd)} · EC$${d.priceXcd.toFixed(2)}`], ["Stock", d.kind === "Digital" ? "Digital" : d.tracked ? `${d.stLucia} St Lucia · ${d.jamaica} Jamaica` : "Not tracked"], ["Expiry", fmtDate(d.expiry)], ["Margin", `${d.marginPct}%`], ["In orders", `${orderCount} (sample)`]]} />
        </Panel>
      </div>
      {dirty && (
        <div className="sticky bottom-[68px] z-30 mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-deep bg-white px-4 py-3 shadow-lg">
          <p className="m-0 text-[15px]">You have unsaved changes.</p>
          <div className="flex gap-2"><Btn onClick={() => setD(row)}>Discard</Btn><Btn kind="primary" onClick={save}>Save changes</Btn></div>
        </div>
      )}
      <Confirm open={hide} onClose={() => setHide(false)} title={`Hide ${d.name}?`} confirmLabel="Hide product" danger={false}
        onConfirm={() => { act("inventory", (xs) => xs.map((x) => (x.product.id === d.product.id ? { ...x, visible: false } : x)), { log: `Hid ${d.name} from the shop`, area: "Products" }); }}>
        <p className="m-0"><strong className="font-medium">{d.name}</strong> will disappear from the shop and search. You can show it again at any time.</p>
      </Confirm>
      <Confirm open={del} onClose={() => setDel(false)} title={`Delete ${d.name}?`} confirmLabel={`Delete ${d.name}`}
        onConfirm={() => { act("inventory", (xs) => xs.filter((x) => x.product.id !== d.product.id), { log: `Deleted product ${d.name}`, area: "Products" }); nav("/admin/products"); }}>
        <p className="m-0">This removes <strong className="font-medium">{d.name}</strong> ({d.sku}) from the catalogue. The {orderCount} orders that include it keep their history. In the live shop this cannot be undone.</p>
      </Confirm>
    </>
  );
}

/* ---------- inventory ---------- */
type IView = "all" | "attention" | "low" | "expiring" | "tracking-off";
const IVIEWS: { key: IView; label: string; test: (r: InvX) => boolean }[] = [
  { key: "all", label: "All physical", test: () => true },
  { key: "attention", label: "Needs attention", test: (r) => !r.tracked || r.stLucia <= r.lowAt },
  { key: "low", label: "Low stock", test: (r) => r.tracked && r.stLucia + r.jamaica <= r.lowAt },
  { key: "expiring", label: "Expiring within 90 days", test: (r) => !!r.expiry && new Date(r.expiry).getTime() - TODAY.getTime() <= 90 * 86400000 },
  { key: "tracking-off", label: "Tracking off", test: (r) => !r.tracked },
];
export function InventoryPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const view = (IVIEWS.find((v) => v.key === sp.get("view"))?.key ?? "all") as IView;
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>({ key: "name", dir: "asc" });
  const [xfer, setXfer] = useState<string | null>(null);
  const phys = data.inventory.filter((r) => r.kind === "Physical");
  const rows = phys.filter(IVIEWS.find((v) => v.key === view)!.test).filter((r) => !q.trim() || (r.name + r.sku + r.supplier).toLowerCase().includes(q.trim().toLowerCase()));
  const sorted = useSorted(rows, sort, { name: (r) => r.name, lc: (r) => r.stLucia, jm: (r) => r.jamaica, expiry: (r) => r.expiry ?? "9999", margin: (r) => r.marginPct, cost: (r) => r.costUsd });
  const stockValue = phys.filter((r) => r.tracked).reduce((s, r) => s + (r.stLucia + r.jamaica) * r.costUsd, 0);
  return (
    <>
      <PageHeader title="Inventory" desc="Stock by location, with batches, expiry and margins. Columns marked New are fields the live shop does not have yet; their values are samples."
        actions={<Btn kind="primary" onClick={() => setXfer(phys[0]?.product.id ?? null)}>Transfer stock</Btn>} />
      <Tabs label="Inventory views" value={view} onChange={(k) => setSp(k === "all" ? {} : { view: k })} tabs={IVIEWS.map((v) => ({ key: v.key, label: v.label, count: phys.filter(v.test).length }))} />
      <Toolbar>
        <FilterBox label="Filter inventory" value={q} onChange={setQ} placeholder="Product, SKU or supplier" />
        <p className="m-0 self-center text-[14px] text-muted">Tracked stock at cost: <span className="text-deep">{usd(stockValue)}</span> ({xcd(stockValue)}), sample costs.</p>
      </Toolbar>
      <TableWrap label="Inventory" minWidth={1180}>
        <thead><tr>
          <SortTh label="Product" k="name" sort={sort} setSort={setSort} />
          <th scope="col" className={th}>SKU<NewTag /></th>
          <SortTh label="St Lucia" k="lc" sort={sort} setSort={setSort} className="text-right" />
          <SortTh label={<>Jamaica<NewTag /></>} k="jm" sort={sort} setSort={setSort} className="text-right" />
          <th scope="col" className={cx(th, "text-right")}>Low at</th>
          <th scope="col" className={th}>Supplier<NewTag /></th>
          <th scope="col" className={th}>Batch<NewTag /></th>
          <SortTh label="Expiry" k="expiry" sort={sort} setSort={setSort} />
          <SortTh label={<>Unit cost<NewTag /></>} k="cost" sort={sort} setSort={setSort} className="text-right" />
          <SortTh label="Margin" k="margin" sort={sort} setSort={setSort} className="text-right" />
          <th scope="col" className={th}><span className="sr-only">Actions</span></th>
        </tr></thead>
        <tbody>
          {sorted.map((r) => {
            const low = r.tracked && r.stLucia + r.jamaica <= r.lowAt;
            const exp = r.expiry && new Date(r.expiry).getTime() - TODAY.getTime() <= 90 * 86400000;
            return (
              <tr key={r.product.id}>
                <td className={td}><span className="flex items-center gap-2.5"><Swatch slug={r.slug} name={r.name} size={32} /><Link to={`/admin/products/${r.slug}?tab=inventory`} className="max-w-[240px] truncate text-deep no-underline hover:underline">{r.name}</Link></span></td>
                <td className={cx(td, "font-mono text-[13px]")}>{r.sku}</td>
                <td className={cx(td, "text-right")}>{r.tracked ? (low ? <Chip tone="warn">{r.stLucia}</Chip> : r.stLucia) : <span title="Tracking off: this number is not kept up to date" className="text-muted">{r.stLucia}*</span>}</td>
                <td className={cx(td, "text-right")}>{r.jamaica}</td>
                <td className={cx(td, "text-right")}>{r.lowAt}</td>
                <td className={cx(td, "max-w-[180px] truncate")}>{r.supplier}</td>
                <td className={cx(td, "font-mono text-[13px]")}>{r.batch}</td>
                <td className={cx(td, "whitespace-nowrap")}>{exp ? <Chip tone="warn">{fmtDate(r.expiry)}</Chip> : fmtDate(r.expiry)}</td>
                <td className={cx(td, "text-right")}>{usd(r.costUsd)}</td>
                <td className={cx(td, "text-right")}>{r.marginPct}%</td>
                <td className={td}>{!r.tracked ? <Btn small onClick={() => act("inventory", (xs) => xs.map((x) => (x.product.id === r.product.id ? { ...x, tracked: true } : x)), { log: `Turned on stock tracking for ${r.name}`, area: "Inventory" })}>Track stock</Btn> : <Btn small onClick={() => setXfer(r.product.id)}>Transfer</Btn>}</td>
              </tr>
            );
          })}
          {!sorted.length && <EmptyRow cols={11}>No stock lines in this view. Try another tab or clear the filter.</EmptyRow>}
        </tbody>
      </TableWrap>
      <p className="mt-2 text-[13px] text-muted">* Tracking is off, so the St Lucia number is a sample and not kept up to date.</p>
      <TransferDialog id={xfer} onClose={() => setXfer(null)} />
    </>
  );
}
function TransferDialog({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { data, act } = useAdmin();
  const phys = data.inventory.filter((r) => r.kind === "Physical");
  const [pid, setPid] = useState(id ?? "");
  const [dir, setDir] = useState<"lc-jm" | "jm-lc">("lc-jm");
  const [qty, setQty] = useState(1);
  useEffect(() => { if (id) { setPid(id); setQty(1); } }, [id]);
  const r = phys.find((x) => x.product.id === pid);
  const avail = r ? (dir === "lc-jm" ? r.stLucia : r.jamaica) : 0;
  const ok = r && qty > 0 && qty <= avail;
  return (
    <Dialog open={!!id} onClose={onClose} title="Transfer stock between locations"
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => {
        if (!r) return;
        act("inventory", (xs) => xs.map((x) => (x.product.id === r.product.id ? { ...x, stLucia: x.stLucia + (dir === "lc-jm" ? -qty : qty), jamaica: x.jamaica + (dir === "lc-jm" ? qty : -qty) } : x)),
          { log: `Moved ${qty} × ${r.name} from ${dir === "lc-jm" ? "St Lucia to Jamaica" : "Jamaica to St Lucia"}`, area: "Inventory" });
        onClose();
      }}>Transfer {qty}</Btn></>}>
      <div className="flex flex-col gap-4">
        <Field label="Product">{(fid) => <select id={fid} className={inputCls} value={pid} onChange={(e) => setPid(e.target.value)}>{phys.map((x) => <option key={x.product.id} value={x.product.id}>{x.name}</option>)}</select>}</Field>
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-1 text-[14px] font-medium text-moss">Direction</legend>
          <div className="flex flex-wrap gap-4">
            {([["lc-jm", "St Lucia → Jamaica"], ["jm-lc", "Jamaica → St Lucia"]] as const).map(([v, l]) => <label key={v} className="flex min-h-[36px] items-center gap-2"><input type="radio" name="dir" className="accent-[#3D715D]" checked={dir === v} onChange={() => setDir(v)} />{l}</label>)}
          </div>
        </fieldset>
        <Field label="Quantity" hint={r ? `${avail} available to move. St Lucia ${r.stLucia}, Jamaica ${r.jamaica}.` : undefined}>{(fid) => <input id={fid} type="number" min={1} max={avail} className={inputCls} value={qty} onChange={(e) => setQty(Math.floor(Number(e.target.value)))} aria-invalid={!ok} />}</Field>
      </div>
    </Dialog>
  );
}
