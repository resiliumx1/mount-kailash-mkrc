import { useMemo, useState } from "react";
import { categories, catName, usd } from "@shared/admin/sample";
import type { InventoryRow } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Chip, Confirm, DataTable, FilterInput, PageHead, RowLink, Select, Toolbar, useDialog, useParam, type Col } from "../ui";

type P = InventoryRow["product"];
/** The live products table has is_active; the shared Product type does not declare it. */
export const isHidden = (p: P) => (p as P & { is_active?: boolean | null }).is_active === false;
export const withActive = (p: P, on: boolean): P => ({ ...p, is_active: on }) as P;
export const xcdOf = (p: InventoryRow["product"]) => Number(p.price_xcd ?? 0) || Math.round(Number(p.price_usd ?? 0) * 270) / 100;
export const fmtXcd = (n: number) => `EC$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function Thumb({ src, alt = "" }: { src?: string | null; alt?: string }) {
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-tag border border-ink/20 bg-paper">
      {src ? <img src={src} alt={alt} width={44} height={44} loading="lazy" decoding="async" className="h-full w-full object-cover" /> : <span className="font-mono text-[10px] text-ink-mute">no img</span>}
    </span>
  );
}

export default function Products() {
  const { s, patch, done } = useAdmin();
  const [cat, setCat] = useParam("category", "any");
  const [kind, setKind] = useParam("type", "any");
  const [vis, setVis] = useParam("visibility", "any");
  const [iss, setIss] = useParam("issues", "any");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Set<string>>(new Set());
  const bulk = useDialog<"hide" | "show">();
  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return s.inventory.filter((r) => (cat === "any" || r.product.category_id === cat) && (kind === "any" || r.kind === kind)
      && (vis === "any" || (vis === "visible") === !isHidden(r.product)) && (iss === "any" || (iss === "yes") === r.issues.length > 0)
      && (!t || `${r.product.name} ${r.product.slug} ${r.sku}`.toLowerCase().includes(t)));
  }, [s.inventory, cat, kind, vis, iss, q]);
  const cols: Col<InventoryRow>[] = [
    { key: "img", label: "Image", srLabel: "Image", cell: (r) => <Thumb src={r.product.image_url} /> },
    { key: "name", label: "Name", sort: (r) => r.product.name, cell: (r) => <span className="block max-w-[260px] whitespace-normal"><RowLink to={`/admin/products/${r.product.slug}`} sub={r.sku}>{r.product.name}</RowLink></span> },
    { key: "cat", label: "Category", sort: (r) => catName(r.product.category_id), cell: (r) => <span className="text-[13.5px]">{catName(r.product.category_id)}</span> },
    { key: "type", label: "Type", sort: (r) => r.kind, cell: (r) => <span className="text-[13.5px]">{r.kind}</span> },
    { key: "price", label: "Price", right: true, sort: (r) => Number(r.product.price_usd ?? 0), cell: (r) => <span className="font-mono text-[13.5px] tabular-nums">{usd(Number(r.product.price_usd ?? 0))}<span className="block text-[11.5px] text-ink-mute">{fmtXcd(xcdOf(r.product))}</span></span> },
    { key: "stock", label: "Stock", right: true, sort: (r) => (r.kind === "Digital" ? 1e6 : r.stLucia + r.jamaica), cell: (r) => r.kind === "Digital" ? <span className="text-[13px] text-ink-mute">n/a</span> : <span className={`font-mono text-[13.5px] ${r.tracked && r.stLucia <= r.lowAt ? "text-seal" : ""}`}>{r.stLucia + r.jamaica}{!r.tracked && <span className="block text-[11px] text-ink-mute">not tracked</span>}</span> },
    { key: "vis", label: "Status", sort: (r) => (isHidden(r.product) ? 1 : 0), cell: (r) => isHidden(r.product) ? <Chip tone="neutral">Hidden</Chip> : <Chip tone="good">Visible</Chip> },
    { key: "iss", label: "Issues", sort: (r) => r.issues.length, cell: (r) => r.issues.length ? <span title={r.issues.join("; ")} className="flex flex-col items-start gap-0.5"><Chip tone="warn">{r.issues.length} issue{r.issues.length > 1 ? "s" : ""}</Chip><span className="max-w-[150px] truncate text-[11.5px] text-ink-mute">{r.issues[0]}</span></span> : <span className="text-[13px] text-ink-mute">None</span> },
  ];
  const issueCount = s.inventory.filter((r) => r.issues.length).length;
  return (
    <>
      <PageHead code="No. 02" group="Commerce" title="Products" intro={<>The real catalogue, {s.inventory.length} products. {issueCount} have data problems to fix (flagged in Issues). Open a row to edit it on its own page; renaming never changes the web address.</>} />
      <Toolbar>
        <FilterInput value={q} onChange={setQ} placeholder="Name, SKU or web address" />
        <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={[["any", "All categories"], ...categories.map((c) => [c.id, c.name] as [string, string])]} className="w-[190px]" />
        <Select label="Type" value={kind} onChange={(e) => setKind(e.target.value)} options={[["any", "All types"], "Physical", "Digital", "Event"]} className="w-[140px]" />
        <Select label="Visibility" value={vis} onChange={(e) => setVis(e.target.value)} options={[["any", "Visible and hidden"], ["visible", "Visible"], ["hidden", "Hidden"]]} className="w-[190px]" />
        <Select label="Issues" value={iss} onChange={(e) => setIss(e.target.value)} options={[["any", "Any"], ["yes", "Has issues"], ["no", "No issues"]]} className="w-[140px]" />
      </Toolbar>
      <div className="mb-2 flex min-h-[40px] flex-wrap items-center gap-2" aria-live="polite">
        <span className="font-mono text-[12px] text-ink-soft">{rows.length} shown{sel.size > 0 && ` · ${sel.size} selected`}</span>
        {sel.size > 0 && <>
          <Btn small onClick={() => bulk.open("hide")}>Hide selected</Btn>
          <Btn small onClick={() => bulk.open("show")}>Show selected</Btn>
          <Btn small kind="ghost" onClick={() => setSel(new Set())}>Clear selection</Btn>
        </>}
      </div>
      <DataTable caption="Products" rows={rows} cols={cols} rowKey={(r) => r.product.id} initialSort={{ key: "name", dir: 1 }}
        select={{ selected: sel, set: setSel, label: (r) => r.product.name }} />
      {bulk.value && (
        <Confirm danger={bulk.value === "hide"} title={bulk.value === "hide" ? "Hide these products from the shop?" : "Show these products in the shop?"} record={`${sel.size} products: ${s.inventory.filter((r) => sel.has(r.product.id)).map((r) => r.product.name).slice(0, 4).join(", ")}${sel.size > 4 ? "…" : ""}`}
          action={bulk.value === "hide" ? "Hide products" : "Show products"} onClose={bulk.close}
          onConfirm={() => { const on = bulk.value === "show"; patch("inventory", (r) => sel.has(r.product.id), (r) => ({ product: withActive(r.product, on) })); done(`${on ? "Showed" : "Hid"} ${sel.size} products`); setSel(new Set()); }}>
          {bulk.value === "hide" ? "Hidden products stay in past orders and can be shown again at any time." : "They appear in the shop straight away."}
        </Confirm>
      )}
    </>
  );
}
