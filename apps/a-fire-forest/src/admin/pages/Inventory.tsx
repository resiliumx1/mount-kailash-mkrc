import { useState } from "react";
import { Link } from "react-router-dom";
import { daysUntil, expiringSoon, lowStock, needsAttention, useAdmin, type AProduct } from "../store";
import { Button, Dialog, Empty, Filter, Input, NewTag, Note, Page, SampleTag, Select, Status, Tabs, Td, TableWrap, fmtDate, plural, usd, useQ, useSort } from "../ui";

const VIEWS = [
  { id: "all", label: "All physical", f: (p: AProduct) => p.kind === "Physical" },
  { id: "attention", label: "Needs attention", f: needsAttention },
  { id: "low", label: "Low stock", f: lowStock },
  { id: "expiring", label: "Expiring within 90 days", f: expiringSoon },
  { id: "tracking-off", label: "Tracking off", f: (p: AProduct) => p.kind === "Physical" && !p.tracked },
];

export default function Inventory() {
  const { s, set } = useAdmin();
  const [view, setView] = useQ("view", "all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [pid, setPid] = useState("");
  const [dir, setDir] = useState("sl-jm");
  const [qty, setQty] = useState("1");
  const v = VIEWS.find((x) => x.id === view) ?? VIEWS[0];
  const rows = s.products.filter((p) => v.f(p) && (!q || `${p.name} ${p.sku} ${p.supplier}`.toLowerCase().includes(q.toLowerCase())));
  const { sorted, SortTh } = useSort(rows, { name: (p) => p.name, sl: (p) => p.stLucia, jm: (p) => p.jamaica, expiry: (p) => p.expiry ?? "9999", margin: (p) => p.marginPct }, "name");
  const prod = s.products.find((p) => p.product.id === pid);
  const from = dir === "sl-jm" ? "St Lucia" : "Jamaica", to = dir === "sl-jm" ? "Jamaica" : "St Lucia";
  const avail = prod ? (dir === "sl-jm" ? prod.stLucia : prod.jamaica) : 0;
  const n = Math.floor(Number(qty));
  const ok = !!prod && n > 0 && n <= avail;
  const NewTh = ({ k, children, right }: { k?: string; children: React.ReactNode; right?: boolean }) =>
    k ? <SortTh k={k} right={right}>{children}<NewTag /></SortTh> : <th scope="col" className={`whitespace-nowrap border-b border-line bg-night2 px-3 py-2.5 text-[12.5px] font-medium text-ash ${right ? "text-right" : ""}`}>{children}<NewTag /></th>;
  return (
    <Page title="Inventory" sub="Stock by location, with batches, expiry and margins."
      actions={<Button v="primary" onClick={() => { setPid(""); setQty("1"); setOpen(true); }}>Transfer stock</Button>}>
      <Note>Columns marked <NewTag /> do not exist in the live database yet (SKU, Jamaica stock, supplier, batch, unit cost). They hold <SampleTag /> so the team can judge the layout. St Lucia stock, low-stock level and tracking are real.</Note>
      <Tabs label="Inventory views" value={view} onChange={setView} items={VIEWS.map((x) => ({ id: x.id, label: x.label, count: s.products.filter(x.f).length }))} />
      <Filter value={q} onChange={setQ} placeholder="Product, SKU or supplier" />
      <TableWrap caption="Inventory" empty={sorted.length === 0 && <Empty>Nothing in this view. Good news.</Empty>}>
        <thead><tr>
          <SortTh k="name">Product</SortTh><NewTh>SKU</NewTh><SortTh k="sl" right>St Lucia</SortTh><NewTh k="jm" right>Jamaica</NewTh>
          <th scope="col" className="whitespace-nowrap border-b border-line bg-night2 px-3 py-2.5 text-right text-[12.5px] font-medium text-ash">Low at</th>
          <NewTh>Supplier</NewTh><NewTh>Batch</NewTh><SortTh k="expiry">Expiry</SortTh><NewTh right>Unit cost</NewTh><SortTh k="margin" right>Margin</SortTh>
          <th scope="col" className="whitespace-nowrap border-b border-line bg-night2 px-3 py-2.5 pr-4 text-[12.5px] font-medium text-ash">Tracking</th>
        </tr></thead>
        <tbody>
          {sorted.map((p) => {
            const d = p.expiry ? daysUntil(p.expiry) : null;
            return (
              <tr key={p.product.id} className="hover:bg-hover">
                <Td className="min-w-[190px]"><Link to={`/admin/products/${p.product.slug}?tab=inventory`} className="text-cream no-underline hover:text-flame">{p.name}</Link></Td>
                <Td className="whitespace-nowrap text-ash">{p.sku}</Td>
                <Td right>{p.stLucia}{lowStock(p) && <span className="block"><Status tone="warn">Low</Status></span>}</Td>
                <Td right>{p.jamaica}</Td>
                <Td right className="text-ash">{p.lowAt}</Td>
                <Td className="whitespace-nowrap text-ash">{p.supplier}</Td>
                <Td className="text-ash">{p.batch || "—"}</Td>
                <Td className="whitespace-nowrap">{fmtDate(p.expiry)}{d !== null && d <= 90 && <span className="block text-[12px] text-flame">in {plural(d, "day")}</span>}</Td>
                <Td right>{usd(p.costUsd)}</Td>
                <Td right>{p.marginPct}%</Td>
                <Td>{p.tracked ? <Status tone="good">On</Status> : <Status tone="warn">Off</Status>}</Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
      <Dialog open={open} onClose={() => setOpen(false)} title="Transfer stock between locations"
        footer={<><Button onClick={() => setOpen(false)}>Cancel</Button><Button v="primary" disabled={!ok} onClick={() => {
          set("products", (xs) => xs.map((p) => (p.product.id !== pid ? p : dir === "sl-jm" ? { ...p, stLucia: p.stLucia - n, jamaica: p.jamaica + n } : { ...p, stLucia: p.stLucia + n, jamaica: p.jamaica - n })), `Transferred ${n} × ${prod!.name} from ${from} to ${to}`);
          setOpen(false);
        }}>Transfer {ok ? n : ""}</Button></>}>
        <div className="flex flex-col gap-4">
          <Select label="Product" value={pid} onChange={setPid} options={[["", "Choose a product"], ...s.products.filter((p) => p.kind === "Physical").map((p) => [p.product.id, `${p.name} (St Lucia ${p.stLucia}, Jamaica ${p.jamaica})`] as [string, string])]} />
          <Select label="Direction" value={dir} onChange={setDir} options={[["sl-jm", "St Lucia → Jamaica"], ["jm-sl", "Jamaica → St Lucia"]]} />
          <Input label="Quantity" type="number" min="1" max={avail} value={qty} onChange={(e) => setQty(e.target.value)} hint={prod ? `${avail} available in ${from}.` : "Choose a product first."} />
        </div>
      </Dialog>
    </Page>
  );
}
