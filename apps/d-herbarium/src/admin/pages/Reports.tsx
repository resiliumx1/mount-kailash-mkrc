import { weeklyRevenue } from "@shared/admin/model";
import { planBalance, usd } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Card, DataTable, Notice, PageHead, Section, Stat, type Col } from "../ui";

export default function Reports() {
  const { s, done } = useAdmin();
  const counted = s.orders.filter((o) => !o.isTest && (o.payment === "paid" || o.payment === "partially_refunded"));
  const net = (xs: typeof counted) => Math.round(xs.reduce((n, o) => n + o.totalUsd - o.refundedUsd, 0) * 100) / 100;
  const total = net(counted);
  const excluded = s.orders.filter((o) => o.isTest || !(o.payment === "paid" || o.payment === "partially_refunded"));
  const channels = (["pickup", "local", "international"] as const).map((d) => ({ d, label: d === "pickup" ? "Pickup in Saint Lucia" : d === "local" ? "Local delivery" : "International", v: net(counted.filter((o) => o.delivery === d)), n: counted.filter((o) => o.delivery === d).length }));
  const byProduct = Object.values(counted.flatMap((o) => o.items).reduce<Record<string, { name: string; qty: number; usd: number }>>((m, i) => {
    m[i.name] ??= { name: i.name, qty: 0, usd: 0 }; m[i.name].qty += i.qty; m[i.name].usd += i.qty * i.unitUsd; return m;
  }, {}));
  const plans = s.plans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue"));
  const kinds = Array.from(new Set(plans.map((p) => p.kind)));
  const maxW = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const cols: Col<(typeof byProduct)[number]>[] = [
    { key: "name", label: "Product", sort: (r) => r.name, cell: (r) => r.name },
    { key: "qty", label: "Units", right: true, sort: (r) => r.qty, cell: (r) => <span className="font-mono">{r.qty}</span> },
    { key: "usd", label: "Revenue (before refunds)", right: true, sort: (r) => r.usd, cell: (r) => <span className="font-mono">{usd(r.usd)}</span> },
  ];
  return (
    <>
      <PageHead code="No. 09" group="Finance" title="Reports" intro="Revenue counts paid orders only, net of refunds. Unpaid, failed, cancelled and test orders are left out."
        actions={<Btn kind="primary" onClick={() => done("Exported revenue report as CSV", "CSV export prepared", "Preview only: no file is downloaded.")}>Export CSV</Btn>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Net revenue, all sample orders" value={usd(total)} note={`${counted.length} paid orders.`} />
        <Stat label="Refunded" value={usd(counted.reduce((n, o) => n + o.refundedUsd, 0) + s.orders.filter((o) => !o.isTest && o.payment === "refunded").reduce((n, o) => n + o.refundedUsd, 0))} note="Already taken off the figures." />
        <Stat label="Left out" value={excluded.length} note="Orders not counted: unpaid, failed, fully refunded or test." />
        <Stat label="Owed on plans" value={usd(plans.reduce((n, p) => n + planBalance(p), 0))} note={`${plans.length} active or overdue plans.`} />
      </div>
      <Section title="Revenue by week" id="h-week">
        <Card className="p-4">
          <table className="w-full text-[14px]">
            <caption className="sr-only">Revenue by week, last 8 weeks</caption>
            <thead><tr className="text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="w-[90px] py-1.5">Week to</th><th scope="col" className="py-1.5">Paid revenue</th><th scope="col" className="w-[110px] py-1.5 text-right">US$</th></tr></thead>
            <tbody>{weeklyRevenue.map((w) => <tr key={w.label}><th scope="row" className="py-1.5 text-left font-mono text-[12.5px] font-normal">{w.label}</th><td className="py-1.5"><span className="block h-3 rounded-r-[2px] bg-moss" style={{ width: `${Math.max(1, (w.usd / maxW) * 100)}%` }} /></td><td className="py-1.5 text-right font-mono">{usd(w.usd)}</td></tr>)}</tbody>
          </table>
        </Card>
      </Section>
      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="By channel" id="h-chan">
          <Card className="relative overflow-x-auto">
            <table className="w-full text-[14.5px]">
              <caption className="sr-only">Revenue by delivery channel</caption>
              <thead><tr className="border-b border-ink/20 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-4 py-2">Channel</th><th scope="col" className="px-4 py-2 text-right">Orders</th><th scope="col" className="px-4 py-2 text-right">Net revenue</th><th scope="col" className="px-4 py-2 text-right">Share</th></tr></thead>
              <tbody>{channels.map((c) => <tr key={c.d} className="border-b border-ink/10"><th scope="row" className="px-4 py-2.5 text-left font-normal">{c.label}</th><td className="px-4 py-2.5 text-right font-mono">{c.n}</td><td className="px-4 py-2.5 text-right font-mono">{usd(c.v)}</td><td className="px-4 py-2.5 text-right font-mono">{total ? Math.round((c.v / total) * 100) : 0}%</td></tr>)}</tbody>
            </table>
          </Card>
        </Section>
        <Section title="Plans outstanding" id="h-plans">
          <Card className="relative overflow-x-auto">
            <table className="w-full text-[14.5px]">
              <caption className="sr-only">Balances owed on payment plans, by kind</caption>
              <thead><tr className="border-b border-ink/20 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-4 py-2">Kind</th><th scope="col" className="px-4 py-2 text-right">Plans</th><th scope="col" className="px-4 py-2 text-right">Owed</th></tr></thead>
              <tbody>{kinds.map((k) => { const xs = plans.filter((p) => p.kind === k); return <tr key={k} className="border-b border-ink/10"><th scope="row" className="px-4 py-2.5 text-left font-normal">{k}</th><td className="px-4 py-2.5 text-right font-mono">{xs.length}</td><td className="px-4 py-2.5 text-right font-mono">{usd(xs.reduce((n, p) => n + planBalance(p), 0))}</td></tr>; })}</tbody>
            </table>
          </Card>
        </Section>
      </div>
      <Section title="By product" id="h-prod">
        <DataTable caption="Revenue by product" rows={byProduct} cols={cols} rowKey={(r) => r.name} initialSort={{ key: "usd", dir: -1 }} pageSize={10} />
      </Section>
      <Notice>Retreat, school and consultation income is shown under Payment plans and Bookings until those payments are linked to orders in the live database.</Notice>
    </>
  );
}
