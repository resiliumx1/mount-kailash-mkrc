import { useState } from "react";
import { Link } from "react-router-dom";
import { weeklyRevenue } from "@shared/admin/model";
import { TODAY, ageing, planBalance, type PaymentAlert, type PaymentPlan } from "@shared/admin/sample";
import { OWNERS } from "../data";
import { custName, isPaid, useAdmin } from "../store";
import {
  Button, Card, Confirm, Dialog, Dl, Empty, Input, Kpi, Note, Page, Panel, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Timeline, Toggle,
  fmtDate, plural, usd, useQ, useSort, xcd,
} from "../ui";

/* ================= Payment plans ================= */
const PLAN_TABS: PaymentPlan["status"][] = ["active", "overdue", "completed", "cancelled", "disputed"];
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
const BUCKETS = ["current", "1-30", "31-60", "61-90", "90+"] as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** The remaining balance split into monthly instalments from the next due date. */
function schedule(p: PaymentPlan) {
  const bal = planBalance(p);
  if (!p.nextDue || bal <= 0) return [];
  const n = Math.min(3, Math.max(1, Math.ceil(bal / (p.totalUsd / 4))));
  return Array.from({ length: n }, (_, i) => { const d = new Date(p.nextDue!); d.setMonth(d.getMonth() + i); return { due: d.toISOString().slice(0, 10), amount: i === n - 1 ? r2(bal - r2(bal / n) * (n - 1)) : r2(bal / n) }; });
}

export function Plans() {
  const { s, set } = useAdmin();
  const [tab, setTab] = useQ("status", "active");
  const [tests, setTests] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [pay, setPay] = useState(false);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Card");
  const [cancel, setCancel] = useState(false);
  const plans = s.plans.filter((p) => tests || !p.isTest);
  const rows = plans.filter((p) => p.status === tab);
  const { sorted, SortTh } = useSort(rows, { customer: (p) => custName(s, p.customerId), balance: (p) => planBalance(p), due: (p) => p.nextDue ?? "9999" }, "due");
  const p = s.plans.find((x) => x.id === open);
  const counted = s.plans.filter((x) => !x.isTest && (x.status === "active" || x.status === "overdue"));
  const amt = Number(amount);
  const upd = (fn: (p: PaymentPlan) => PaymentPlan, log: string, t?: string) => set("plans", (xs) => xs.map((x) => (x.id === open ? fn(x) : x)), log, t);
  return (
    <Page title="Payment plans" sub="Each tab holds one kind of plan, so paid and unpaid are never mixed.">
      <Card title="Money still owed, by how late it is">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {BUCKETS.map((b) => {
            const xs = counted.filter((x) => ageing(x) === b);
            return (
              <div key={b} className={`rounded-xl border p-3 ${b === "current" ? "border-line" : "border-[#e2775c]/40"}`}>
                <p className="m-0 text-[13px] text-ash">{b === "current" ? "Not yet due" : `${b} days late`}</p>
                <p className="m-0 text-[20px] font-light">{usd(xs.reduce((a, x) => a + planBalance(x), 0))}</p>
                <p className="m-0 text-[12.5px] text-stone">{plural(xs.length, "plan")}</p>
              </div>
            );
          })}
        </div>
        <p className="m-0 mt-3 text-[13px] text-stone">Active and overdue plans only, test plans excluded. Total owed {usd(counted.reduce((a, x) => a + planBalance(x), 0))} ({xcd(counted.reduce((a, x) => a + planBalance(x), 0))}).</p>
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs label="Plan status" value={tab} onChange={setTab} items={PLAN_TABS.map((t) => ({ id: t, label: cap(t), count: plans.filter((x) => x.status === t).length }))} />
        <Toggle label="Show test records" checked={tests} onChange={setTests} />
      </div>
      <TableWrap caption={`${cap(tab)} payment plans`} empty={sorted.length === 0 && <Empty>No {tab} plans.</Empty>}>
        <thead><tr><SortTh k="customer">Customer</SortTh><Th>Item</Th><Th>Kind</Th><Th right>Total</Th><Th right>Paid</Th><SortTh k="balance" right>Balance</SortTh><SortTh k="due">Next due</SortTh><Th right>Reminders</Th><Th><span className="sr-only">Open</span></Th></tr></thead>
        <tbody>
          {sorted.map((x) => (
            <tr key={x.id} className="hover:bg-hover">
              <Td className="whitespace-nowrap"><Link to={`/admin/customers/${x.customerId}`} className="text-cream no-underline hover:text-flame">{custName(s, x.customerId)}</Link>{x.isTest && <> <Status tone="neutral">Test</Status></>}</Td>
              <Td className="min-w-[180px] text-ash">{x.item}</Td>
              <Td className="text-ash">{x.kind}</Td>
              <Td right>{usd(x.totalUsd)}</Td><Td right>{usd(x.paidUsd)}</Td><Td right className="text-cream">{usd(planBalance(x))}</Td>
              <Td className="whitespace-nowrap">{fmtDate(x.nextDue)}{x.status === "overdue" && <span className="block"><Status tone="bad">{ageing(x)} days late</Status></span>}</Td>
              <Td right>{x.remindersSent}</Td>
              <Td><Button sm onClick={() => setOpen(x.id)}>Open</Button></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Panel open={!!p} onClose={() => setOpen(null)} title={p ? `${custName(s, p.customerId)}: ${p.item}` : ""}
        footer={p && (p.status === "active" || p.status === "overdue" || p.status === "disputed") ? <>
          <Button v="danger" onClick={() => setCancel(true)}>Cancel plan</Button>
          <Button onClick={() => upd((x) => ({ ...x, remindersSent: x.remindersSent + 1 }), `Sent payment reminder for ${p.id}`, "Reminder recorded in preview (nothing was sent)")}>Send reminder</Button>
          <Button v="primary" onClick={() => { setAmount(String(schedule(p)[0]?.amount ?? planBalance(p))); setPay(true); }}>Record payment</Button>
        </> : undefined}>
        {p && <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2"><Status>{cap(p.status)}</Status><Status tone="neutral">{p.kind}</Status>{p.autobill && <Status tone="info">Card auto-pay on</Status>}</div>
          <div className="grid grid-cols-3 gap-2">
            <Kpi label="Total" value={usd(p.totalUsd)} /><Kpi label="Paid" value={usd(p.paidUsd)} /><Kpi label="Balance" value={usd(planBalance(p))} />
          </div>
          <Card title="Schedule" pad={false}>
            {schedule(p).length === 0 ? <p className="m-0 px-4 py-4 text-[14px] text-ash">Nothing left to schedule.</p> : (
              <ul className="m-0 list-none p-0">{schedule(p).map((x, i) => (
                <li key={i} className="flex justify-between border-t border-line px-4 py-2.5 text-[14px] first:border-t-0"><span>{fmtDate(x.due)}{i === 0 && p.status === "overdue" && <> <Status tone="bad">Overdue</Status></>}</span><span>{usd(x.amount)}</span></li>
              ))}</ul>
            )}
          </Card>
          <Card title="Payment history" pad={false}>
            <ul className="m-0 list-none p-0">{[...p.payments].reverse().map((x, i) => (
              <li key={i} className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[14px] first:border-t-0"><span>{fmtDate(x.at)} · {x.method}</span><span className="flex items-center gap-2">{usd(x.amountUsd)} <Status>{x.status === "succeeded" ? "Paid" : x.status === "failed" ? "Failed" : "Refunded"}</Status></span></li>
            ))}</ul>
          </Card>
        </div>}
      </Panel>
      <Dialog open={pay} onClose={() => setPay(false)} title="Record a payment"
        footer={<><Button onClick={() => setPay(false)}>Cancel</Button><Button v="primary" disabled={!p || !(amt > 0) || amt > planBalance(p)} onClick={() => {
          upd((x) => {
            const paid = r2(x.paidUsd + amt);
            const done = paid >= x.totalUsd;
            const next = done ? null : new Date(new Date(x.nextDue ?? TODAY).setMonth(new Date(x.nextDue ?? TODAY).getMonth() + 1)).toISOString().slice(0, 10);
            return { ...x, paidUsd: paid, status: done ? "completed" : x.status === "overdue" ? "active" : x.status, nextDue: next, payments: [...x.payments, { at: TODAY.toISOString().slice(0, 10), amountUsd: amt, method, status: "succeeded" }] };
          }, `Recorded ${usd(amt)} payment on ${p!.id}`);
          setPay(false);
        }}>Record {amt > 0 ? usd(amt) : "payment"}</Button></>}>
        {p && <div className="flex flex-col gap-4">
          <Input label={`Amount in US$ (balance ${usd(planBalance(p))})`} type="number" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
          <Select label="Method" value={method} onChange={setMethod} options={["Card", "PayPal", "Bank transfer", "Cash"]} />
        </div>}
      </Dialog>
      <Confirm open={cancel} onClose={() => setCancel(false)} title="Cancel this payment plan?" confirmLabel="Cancel plan"
        onConfirm={() => { upd((x) => ({ ...x, status: "cancelled", nextDue: null }), `Cancelled payment plan ${p!.id}`); setOpen(null); }}>
        <p className="m-0">The plan for <strong className="text-cream">{p && custName(s, p.customerId)}</strong> ({p?.item}) will stop. {p && usd(p.paidUsd)} already paid is kept on record; refunds are separate.</p>
      </Confirm>
    </Page>
  );
}

/* ================= Payment alerts ================= */
export function Alerts() {
  const { s, set } = useAdmin();
  const [tab, setTab] = useQ("status", "open");
  const [open, setOpen] = useState<string | null>(null);
  const [resolve, setResolve] = useState(false);
  const [note, setNote] = useState("");
  const a = s.alerts.find((x) => x.id === open);
  const rows = s.alerts.filter((x) => tab === "all" || x.status === tab);
  const upd = (fn: (x: PaymentAlert) => PaymentAlert, log: string) => set("alerts", (xs) => xs.map((x) => (x.id === open ? fn(x) : x)), log);
  const h = (text: string) => ({ at: new Date().toISOString(), text, by: "You (preview)" });
  return (
    <Page title="Payment alerts" sub="Payments that went wrong: money taken without an order, webhook failures, declines and unsent emails. Each one stays here until someone resolves it with a note.">
      <Tabs label="Alert status" value={tab} onChange={setTab} items={["open", "retrying", "resolved", "all"].map((x) => ({ id: x, label: cap(x), count: x === "all" ? s.alerts.length : s.alerts.filter((y) => y.status === x).length }))} />
      <TableWrap caption="Payment alerts" empty={rows.length === 0 && <Empty>No alerts in this view.</Empty>}>
        <thead><tr><Th>Raised</Th><Th>Kind</Th><Th>Customer</Th><Th right>Amount</Th><Th>Detail</Th><Th>Owner</Th><Th>Status</Th><Th><span className="sr-only">Open</span></Th></tr></thead>
        <tbody>
          {rows.map((x) => (
            <tr key={x.id} className="hover:bg-hover">
              <Td className="whitespace-nowrap text-ash">{fmtDate(x.at)}</Td>
              <Td className="whitespace-nowrap">{x.kind}</Td>
              <Td className="whitespace-nowrap">{custName(s, x.customerId)}</Td>
              <Td right>{x.amountUsd === null ? "—" : usd(x.amountUsd)}</Td>
              <Td className="min-w-[240px] text-ash">{x.detail}</Td>
              <Td className="whitespace-nowrap">{x.owner ?? <Status tone="warn">Nobody</Status>}</Td>
              <Td><Status>{cap(x.status)}</Status></Td>
              <Td><Button sm onClick={() => setOpen(x.id)}>Open</Button></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Panel open={!!a} onClose={() => setOpen(null)} title={a ? `${a.kind}` : ""}
        footer={a && a.status !== "resolved" ? <>
          <Button onClick={() => upd((x) => ({ ...x, status: "retrying", history: [...x.history, h("Safe retry started: gateway checked first, no second charge")] }), `Retried payment alert ${a.id} safely`)}>Retry safely</Button>
          <Button v="primary" onClick={() => { setNote(""); setResolve(true); }}>Mark resolved</Button>
        </> : undefined}>
        {a && <div className="flex flex-col gap-5">
          <Dl rows={[["Customer", <Link key="c" to={`/admin/customers/${a.customerId}`} className="link-u">{custName(s, a.customerId)}</Link>], ["Amount", a.amountUsd === null ? "No money involved" : `${usd(a.amountUsd)} (${xcd(a.amountUsd)})`], ["Detail", a.detail], ["Status", <Status key="s">{cap(a.status)}</Status>]]} />
          <Select label="Owner" value={a.owner ?? ""} onChange={(v) => upd((x) => ({ ...x, owner: v || null, history: [...x.history, h(`Assigned to ${v || "nobody"}`)] }), `Assigned payment alert ${a.id} to ${v || "nobody"}`)} options={[["", "Nobody yet"], ...OWNERS, "Sample staff A", "Sample staff C"]} />
          <Note>“Retry safely” first asks the gateway whether the money already arrived, so a customer is never charged twice.</Note>
          <Card title="History"><Timeline items={[...a.history].reverse()} /></Card>
        </div>}
      </Panel>
      <Dialog open={resolve} onClose={() => setResolve(false)} title="Mark this alert resolved"
        footer={<><Button onClick={() => setResolve(false)}>Cancel</Button><Button v="primary" disabled={note.trim().length < 5} onClick={() => {
          upd((x) => ({ ...x, status: "resolved", history: [...x.history, h(`Resolved: ${note}`)] }), `Resolved payment alert ${a!.id}`); setResolve(false);
        }}>Mark resolved</Button></>}>
        <Textarea label="What was done (kept in the history)" value={note} onChange={(e) => setNote(e.target.value)} hint="For example: order created by hand, customer refunded, or email re-sent." />
      </Dialog>
    </Page>
  );
}

/* ================= Reports ================= */
export function Reports() {
  const { s, toast } = useAdmin();
  const paid = s.orders.filter((o) => !o.isTest && isPaid(o));
  const net = (o: (typeof paid)[number]) => o.totalUsd - o.refundedUsd;
  const total = paid.reduce((a, o) => a + net(o), 0);
  const channels = (["local", "pickup", "international"] as const).map((d) => {
    const xs = paid.filter((o) => o.delivery === d);
    return { label: d === "local" ? "Local delivery (Saint Lucia)" : d === "pickup" ? "Pickup (Saint Lucia)" : "International", n: xs.length, v: xs.reduce((a, o) => a + net(o), 0) };
  });
  const byProduct = Object.values(paid.flatMap((o) => o.items).reduce<Record<string, { name: string; qty: number; v: number }>>((m, it) => {
    m[it.name] ??= { name: it.name, qty: 0, v: 0 }; m[it.name].qty += it.qty; m[it.name].v += it.qty * it.unitUsd; return m;
  }, {})).sort((a, b) => b.v - a.v).slice(0, 10);
  const owed = (["Retreat", "School", "Wholesale", "Consultation package"] as const).map((k) => {
    const xs = s.plans.filter((p) => !p.isTest && p.kind === k && (p.status === "active" || p.status === "overdue"));
    return { k, n: xs.length, v: xs.reduce((a, p) => a + planBalance(p), 0), late: xs.filter((p) => p.status === "overdue").reduce((a, p) => a + planBalance(p), 0) };
  });
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const exp = () => toast("CSV export prepared in preview", "No file is downloaded from the preview.");
  return (
    <Page title="Reports" sub="Revenue counts paid orders only, net of refunds. Unpaid, cancelled and test orders are never included." actions={<Button v="primary" onClick={exp}>Export CSV</Button>}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Net revenue, all sample orders" value={usd(total)} hint={xcd(total)} />
        <Kpi label="Paid orders" value={paid.length} />
        <Kpi label="Refunded" value={usd(paid.reduce((a, o) => a + o.refundedUsd, 0))} hint="Already taken off the revenue" />
        <Kpi label="Owed on plans" value={usd(owed.reduce((a, o) => a + o.v, 0))} hint="Not counted as revenue until paid" />
      </div>
      <Card title="By week, last 8 weeks">
        <TableWrap caption="Revenue by week">
          <thead><tr><Th>Week ending</Th><Th right>Net revenue</Th><Th><span className="sr-only">Bar</span></Th></tr></thead>
          <tbody>{weeklyRevenue.map((w) => (
            <tr key={w.label}><Td>{w.label}</Td><Td right>{usd(w.usd)}</Td><Td className="w-1/2"><span className="block h-2 rounded-full bg-leaf" style={{ width: `${(w.usd / max) * 100}%` }} /></Td></tr>
          ))}</tbody>
        </TableWrap>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="By channel">
          <TableWrap caption="Revenue by delivery channel">
            <thead><tr><Th>Channel</Th><Th right>Orders</Th><Th right>Net revenue</Th><Th right>Share</Th></tr></thead>
            <tbody>{channels.map((c) => <tr key={c.label}><Td>{c.label}</Td><Td right>{c.n}</Td><Td right>{usd(c.v)}</Td><Td right>{total ? Math.round((c.v / total) * 100) : 0}%</Td></tr>)}</tbody>
          </TableWrap>
        </Card>
        <Card title="Plans outstanding">
          <TableWrap caption="Payment plan balances by kind">
            <thead><tr><Th>Kind</Th><Th right>Plans</Th><Th right>Owed</Th><Th right>Of which late</Th></tr></thead>
            <tbody>{owed.map((o) => <tr key={o.k}><Td>{o.k}</Td><Td right>{o.n}</Td><Td right>{usd(o.v)}</Td><Td right className={o.late ? "text-[#f3a990]" : ""}>{usd(o.late)}</Td></tr>)}</tbody>
          </TableWrap>
        </Card>
      </div>
      <Card title="Top 10 products by sales">
        <TableWrap caption="Top products">
          <thead><tr><Th>Product</Th><Th right>Units</Th><Th right>Sales before refunds</Th></tr></thead>
          <tbody>{byProduct.map((p) => <tr key={p.name}><Td>{p.name}</Td><Td right>{p.qty}</Td><Td right>{usd(p.v)}</Td></tr>)}</tbody>
        </TableWrap>
        <p className="m-0 mt-3 text-[13px] text-stone">Per-product figures are item prices on paid orders; delivery and discounts are counted at order level above.</p>
      </Card>
    </Page>
  );
}
