import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { weeklyRevenue } from "@shared/admin/model";
import { ageing, customerById, planBalance, type PaymentAlert, type PaymentPlan } from "@shared/admin/sample";
import { useAdmin, patch } from "../store";
import { isPaid, net } from "../derive";
import {
  Bar, Btn, Chip, DL, Dialog, Empty, Input, Note, PageHead, Panel, QueryTabs, Select, Stat, Table, TestToggle, TextArea, Th,
  cx, fdate, sortBy, td, tr, useSort, usd, xcd, useTarget,
} from "../ui";

/* ================= payment plans ================= */
const PLAN_TABS: PaymentPlan["status"][] = ["active", "overdue", "completed", "cancelled", "disputed"];
const BUCKETS = ["current", "1-30", "31-60", "61-90", "90+"] as const;

export function PaymentPlans() {
  const { s, act, showTest } = useAdmin();
  const [sp] = useSearchParams();
  const status = (sp.get("status") as PaymentPlan["status"]) || "active";
  const [openId, setOpenId] = useState<string | null>(null);
  const [pay, setPay] = useState({ amount: "", method: "Card" });
  const { sort, toggle } = useSort({ key: "due", dir: 1 });
  const plans = s.plans.filter((p) => showTest || !p.isTest);
  const rows = sortBy(plans.filter((p) => p.status === status), sort, (p, k) => k === "due" ? p.nextDue : k === "balance" ? planBalance(p) : k === "total" ? p.totalUsd : k === "customer" ? customerById(p.customerId).name : null);
  const owing = plans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue"));
  const buckets = BUCKETS.map((b) => ({ b, xs: owing.filter((p) => ageing(p) === b) }));
  const plan = s.plans.find((p) => p.id === openId) ?? null;
  const upd = (p: PaymentPlan, what: string, fn: (x: PaymentPlan) => PaymentPlan) => act(what, (st) => ({ ...st, plans: patch(st.plans, (x) => x.id === p.id, fn) }));
  const amt = Number(pay.amount);
  const schedule = plan && planBalance(plan) > 0 && plan.nextDue ? Array.from({ length: Math.min(4, Math.ceil(planBalance(plan) / (plan.totalUsd / 4))) }, (_, k) => {
    const d = new Date(plan.nextDue! + "T12:00:00Z"); d.setUTCMonth(d.getUTCMonth() + k);
    const each = plan.totalUsd / 4; const left = planBalance(plan) - each * k;
    return { at: d.toISOString().slice(0, 10), amount: Math.round(Math.min(each, left) * 100) / 100 };
  }) : [];
  return (
    <>
      <PageHead title="Payment plans" lede="Plans are split by status, so paid-up plans never sit next to plans that still owe money." actions={<TestToggle />} />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {buckets.map(({ b, xs }) => (
          <Stat key={b} label={b === "current" ? "Not yet due" : `${b} days overdue`} value={usd(xs.reduce((t, p) => t + planBalance(p), 0))} note={`${xs.length} plan${xs.length === 1 ? "" : "s"}`} tone={b === "current" || xs.length === 0 ? undefined : b === "1-30" ? "warn" : "bad"} />
        ))}
      </div>
      <QueryTabs param="status" label="Plan status" tabs={PLAN_TABS.map((t) => ({ value: t, label: t[0].toUpperCase() + t.slice(1), count: plans.filter((p) => p.status === t).length }))} />
      <Panel pad={false}>
        <Table label="Payment plans" minWidth={1000}>
          <thead><tr><Th k="customer" sort={sort} onSort={toggle}>Customer</Th><Th>Item</Th><Th>Kind</Th><Th k="total" sort={sort} onSort={toggle} right>Total</Th><Th right>Paid</Th><Th k="balance" sort={sort} onSort={toggle} right>Balance</Th><Th k="due" sort={sort} onSort={toggle}>Next due</Th><Th right>Reminders</Th></tr></thead>
          <tbody>{rows.map((p) => {
            const c = customerById(p.customerId);
            return (
              <tr key={p.id} className={tr}>
                <td className={td}><button type="button" onClick={() => setOpenId(p.id)} className="whitespace-nowrap text-left font-medium text-green underline-offset-4 hover:underline">{c.name}</button>{p.isTest && <span className="ml-2"><Chip tone="neutral">Test</Chip></span>}</td>
                <td className={cx(td, "text-ink-soft")}>{p.item}</td><td className={td}>{p.kind}</td>
                <td className={cx(td, "text-right")}>{usd(p.totalUsd)}</td><td className={cx(td, "text-right")}>{usd(p.paidUsd)}</td>
                <td className={cx(td, "text-right font-medium")}>{usd(planBalance(p))}</td>
                <td className={cx(td, "whitespace-nowrap", p.status === "overdue" && "text-[#8f2f22]")}>{p.nextDue ? fdate(p.nextDue) : "—"}{p.status === "overdue" && <span className="block text-[12px]">{ageing(p)} days late</span>}</td>
                <td className={cx(td, "text-right")}>{p.remindersSent}</td>
              </tr>
            );
          })}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No {status} plans.</Empty>}
      </Panel>

      <Dialog open={!!plan} onClose={() => setOpenId(null)} title={plan ? `${customerById(plan.customerId).name}: ${plan.item}` : ""} wide>
        {plan && <>
          <div className="flex flex-wrap items-center gap-2"><Chip status={plan.status} /><span className="text-[14px] text-ink-mute">{plan.kind} · auto-billing {plan.autobill ? "on" : "off"}</span></div>
          <div><div className="mb-1.5 flex justify-between text-[14px]"><span>{usd(plan.paidUsd)} paid</span><span className="text-ink-mute">{usd(planBalance(plan))} left of {usd(plan.totalUsd)}</span></div><Bar value={plan.paidUsd} max={plan.totalUsd} tone={plan.status === "overdue" ? "bad" : "good"} /></div>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-[14px] font-medium text-green">Payment history</h3>
              <ul className="divide-y divide-[#efe8dc] rounded-lg border border-[#e2d9cb] text-[14px]">
                {plan.payments.map((x, i) => <li key={i} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"><span>{fdate(x.at)}</span><span>{usd(x.amountUsd)} · {x.method}</span><Chip status={x.status} /></li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-[14px] font-medium text-green">Schedule</h3>
              {schedule.length ? <ul className="divide-y divide-[#efe8dc] rounded-lg border border-[#e2d9cb] text-[14px]">{schedule.map((x) => <li key={x.at} className="flex justify-between px-3 py-2"><span>{fdate(x.at)}</span><span>{usd(x.amount)}</span></li>)}</ul> : <p className="text-[14px] text-ink-mute">Nothing left to schedule.</p>}
            </div>
          </div>
          {(plan.status === "active" || plan.status === "overdue" || plan.status === "disputed") && (
            <form className="grid gap-3 rounded-lg bg-[#f6f1e9] p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={(e) => {
              e.preventDefault(); if (!(amt > 0 && amt <= planBalance(plan))) return;
              upd(plan, `Recorded ${usd(amt)} payment on ${plan.item} for ${customerById(plan.customerId).name}`, (x) => {
                const paid = Math.round((x.paidUsd + amt) * 100) / 100;
                return { ...x, paidUsd: paid, status: paid >= x.totalUsd ? "completed" : x.status === "overdue" ? "active" : x.status, nextDue: paid >= x.totalUsd ? null : x.nextDue, payments: [...x.payments, { at: new Date().toISOString().slice(0, 10), amountUsd: amt, method: pay.method, status: "succeeded" }] };
              });
              setPay({ amount: "", method: "Card" });
            }}>
              <Input label={`Record a payment (max ${usd(planBalance(plan))})`} type="number" step="0.01" min="0.01" value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} hint={amt > 0 ? xcd(amt) : undefined} />
              <Select label="Method" value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })} options={["Card", "PayPal", "Bank transfer", "Cash (Saint Lucia)"]} />
              <button type="submit" className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-green px-4 text-[14.5px] font-medium text-cream hover:bg-green-soft disabled:opacity-45" disabled={!(amt > 0 && amt <= planBalance(plan))}>Record</button>
            </form>
          )}
          <div className="flex flex-wrap gap-2">
            {planBalance(plan) > 0 && plan.status !== "cancelled" && <Btn onClick={() => upd(plan, `Sent payment reminder for ${plan.item} to ${customerById(plan.customerId).name}`, (x) => ({ ...x, remindersSent: x.remindersSent + 1 }))}>Send reminder ({plan.remindersSent} sent)</Btn>}
            {plan.status !== "disputed" && plan.status !== "completed" && <Btn onClick={() => upd(plan, `Marked plan for ${customerById(plan.customerId).name} as disputed`, (x) => ({ ...x, status: "disputed" }))}>Mark disputed</Btn>}
            <Link to={`/admin/customers/${plan.customerId}`} className="inline-flex min-h-[40px] items-center px-2 text-[14.5px] text-green underline underline-offset-4">Customer record</Link>
          </div>
        </>}
      </Dialog>
    </>
  );
}

/* ================= payment alerts ================= */
export function PaymentAlerts() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const status = sp.get("status") ?? "open";
  const retry = useTarget<PaymentAlert>();
  const resolve = useTarget<PaymentAlert>();
  const [note, setNote] = useState("");
  const rows = s.alerts.filter((a) => a.status === status);
  const upd = (a: PaymentAlert, what: string, fn: (x: PaymentAlert) => PaymentAlert) => act(what, (st) => ({ ...st, alerts: patch(st.alerts, (x) => x.id === a.id, fn) }));
  const h = (x: PaymentAlert, text: string): PaymentAlert => ({ ...x, history: [...x.history, { at: new Date().toISOString(), text, by: "Priest Kailash (sample login)" }] });
  return (
    <>
      <PageHead title="Payment alerts" lede="Payments that went wrong: money taken without an order, failed webhooks, declines and emails that did not send. Each one gets an owner and is closed with a note." />
      <QueryTabs param="status" label="Alert status" tabs={(["open", "retrying", "resolved"] as const).map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1), count: s.alerts.filter((a) => a.status === x).length }))} />
      <div className="space-y-4">
        {rows.length === 0 && <Panel><Empty>No {status} alerts.</Empty></Panel>}
        {rows.map((a) => {
          const c = customerById(a.customerId);
          return (
            <Panel key={a.id} title={<span className="flex flex-wrap items-center gap-2">{a.kind}<Chip status={a.status} /></span>}
              actions={a.status !== "resolved" ? <><Btn small onClick={() => retry.open(a)}>Retry safely</Btn><Btn small kind="primary" onClick={() => { setNote(""); resolve.open(a); }}>Mark resolved</Btn></> : undefined}>
              <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
                <div className="space-y-3">
                  <p className="text-[14.5px] text-ink-soft">{a.detail}</p>
                  <DL rows={[["Raised", fdate(a.at, true)], ["Amount", a.amountUsd != null ? `${usd(a.amountUsd)} (${xcd(a.amountUsd)})` : "No money involved"], ["Customer", <Link key="c" to={`/admin/customers/${c.id}`} className="text-green underline underline-offset-4">{c.name}</Link>]]} />
                  {a.status !== "resolved" && <Select label="Owner" value={a.owner ?? ""} onChange={(e) => upd(a, `Assigned payment alert to ${e.target.value || "nobody"}`, (x) => h({ ...x, owner: e.target.value || null }, `Owner set to ${e.target.value || "nobody"}`))} options={[["", "Nobody yet"], "Sample staff A", "Sample staff B", "Sample staff C"]} className="max-w-[260px]" />}
                  {a.status === "resolved" && <p className="text-[14px] text-ink-mute">Owner: {a.owner ?? "—"}</p>}
                </div>
                <div>
                  <h3 className="mb-2 text-[13px] font-medium uppercase tracking-[0.1em] text-ink-mute">History</h3>
                  <ol className="space-y-2 border-l border-[#e2d9cb] pl-4 text-[14px]">
                    {a.history.map((x, i) => <li key={i}><p>{x.text}</p><p className="text-[12.5px] text-ink-mute">{fdate(x.at, true)} · {x.by}</p></li>)}
                  </ol>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>
      <Dialog open={retry.isOpen} onClose={retry.close} title="Retry safely"
        footer={<><Btn onClick={retry.close}>Cancel</Btn><Btn kind="primary" onClick={() => { const a = retry.t!; upd(a, `Retried payment alert (${a.kind})`, (x) => h({ ...x, status: "retrying", owner: x.owner ?? "Priest Kailash (sample login)" }, "Checked the gateway, no duplicate found, retry scheduled")); retry.close(); }}>Check and retry</Btn></>}>
        <p className="text-[15px] text-ink-soft">Before retrying, we check the payment gateway for this {retry.t?.amountUsd != null ? usd(retry.t.amountUsd) : ""} payment so the customer is never charged twice. If the money was already taken, the order is created from the existing payment instead.</p>
      </Dialog>
      <Dialog open={resolve.isOpen} onClose={resolve.close} title={`Resolve: ${resolve.t?.kind ?? ""}`}
        footer={<><Btn onClick={resolve.close}>Cancel</Btn><Btn kind="primary" disabled={note.trim().length < 4} onClick={() => { const a = resolve.t!; upd(a, `Resolved payment alert (${a.kind})`, (x) => h({ ...x, status: "resolved", owner: x.owner ?? "Priest Kailash (sample login)" }, `Resolved: ${note.trim()}`)); resolve.close(); }}>Mark resolved</Btn></>}>
        <TextArea label="What was done (required)" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Created order MK-26481 from the PayPal capture and emailed the customer" />
      </Dialog>
    </>
  );
}

/* ================= reports ================= */
export function Reports() {
  const { s, toast } = useAdmin();
  const paid = s.orders.filter((o) => !o.isTest && isPaid(o));
  const total = paid.reduce((t, o) => t + net(o), 0);
  const channels = (["local", "pickup", "international"] as const).map((d) => ({ d, v: paid.filter((o) => o.delivery === d).reduce((t, o) => t + net(o), 0), n: paid.filter((o) => o.delivery === d).length }));
  const byProduct = new Map<string, number>();
  paid.forEach((o) => o.items.forEach((i) => byProduct.set(i.name, (byProduct.get(i.name) ?? 0) + i.qty * i.unitUsd)));
  const top = [...byProduct.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  const owing = s.plans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue" || p.status === "disputed"));
  const kinds = ["Retreat", "School", "Wholesale", "Consultation package"].map((k) => ({ k, xs: owing.filter((p) => p.kind === k) }));
  const excluded = s.orders.filter((o) => o.isTest || !isPaid(o));
  const maxW = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  return (
    <>
      <PageHead title="Reports" lede="Revenue counts paid orders only, net of refunds. Unpaid, failed, cancelled and test orders are left out."
        actions={<Btn onClick={() => toast("Export prepared in preview", "revenue-report.csv would download here (not generated in the preview)")}>Export CSV</Btn>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Paid revenue, all sample orders" value={usd(total)} note={xcd(total)} />
        <Stat label="Paid orders" value={paid.length} />
        <Stat label="Left out" value={excluded.length} note="Unpaid, failed, fully refunded or test orders" />
        <Stat label="Owed on plans" value={usd(owing.reduce((t, p) => t + planBalance(p), 0))} tone="warn" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="By week (last 8 weeks)">
          <Table label="Revenue by week" minWidth={360}>
            <thead><tr><Th>Week ending</Th><Th right>Revenue</Th><Th><span className="sr-only">Bar</span></Th></tr></thead>
            <tbody>{weeklyRevenue.map((w) => <tr key={w.label}><td className={td}>{w.label}</td><td className={cx(td, "text-right")}>{usd(w.usd)}</td><td className={cx(td, "w-[40%]")}><Bar value={w.usd} max={maxW} /></td></tr>)}</tbody>
          </Table>
        </Panel>
        <Panel title="By channel">
          <Table label="Revenue by channel" minWidth={360}>
            <thead><tr><Th>Channel</Th><Th right>Orders</Th><Th right>Revenue</Th><Th right>Share</Th></tr></thead>
            <tbody>{channels.map((c) => <tr key={c.d}><td className={td}>{c.d === "local" ? "Local delivery" : c.d === "pickup" ? "Pickup in Saint Lucia" : "International"}</td><td className={cx(td, "text-right")}>{c.n}</td><td className={cx(td, "text-right")}>{usd(c.v)}</td><td className={cx(td, "text-right")}>{total ? Math.round((c.v / total) * 100) : 0}%</td></tr>)}</tbody>
          </Table>
        </Panel>
        <Panel title="Top products (item value on paid orders)">
          <Table label="Revenue by product" minWidth={360}>
            <thead><tr><Th>Product</Th><Th right>Revenue</Th></tr></thead>
            <tbody>{top.map(([n, v]) => <tr key={n}><td className={td}>{n}</td><td className={cx(td, "text-right")}>{usd(v)}</td></tr>)}</tbody>
          </Table>
        </Panel>
        <Panel title="Payment plans still owing">
          <Table label="Plans outstanding" minWidth={360}>
            <thead><tr><Th>Kind</Th><Th right>Plans</Th><Th right>Outstanding</Th></tr></thead>
            <tbody>{kinds.map(({ k, xs }) => <tr key={k}><td className={td}>{k}</td><td className={cx(td, "text-right")}>{xs.length}</td><td className={cx(td, "text-right")}>{usd(xs.reduce((t, p) => t + planBalance(p), 0))}</td></tr>)}</tbody>
          </Table>
          <div className="mt-3"><Note>Consultation, retreat and school income paid in full at booking is not in these order figures yet; it will join once bookings and orders share one ledger.</Note></div>
        </Panel>
      </div>
    </>
  );
}
