import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { weeklyRevenue } from "@shared/admin/model";
import { TODAY, ageing, customerById, planBalance, type PaymentAlert, type PaymentPlan } from "@shared/admin/sample";
import { useAdmin, patch, ME } from "../store";
import {
  Btn, Chip, Confirm, DL, Dialog, Drawer, EmptyRow, Field, Note, PageHeader, Panel, Select, Stat, Tabs, TableWrap, TestToggle, Timeline,
  cx, fmtDate, inputCls, td, th, usd, xcd,
} from "../ui";
import { Icon } from "../../components/Icon";

const round2 = (n: number) => Math.round(n * 100) / 100;
const BUCKETS = ["current", "1-30", "31-60", "61-90", "90+"] as const;
const ageOf = ageing;
const daysLate = (p: PaymentPlan) => (p.nextDue ? Math.floor((TODAY.getTime() - new Date(p.nextDue).getTime()) / 86400000) : 0);

/* ---------- payment plans ---------- */
type PStatus = PaymentPlan["status"];
const PTABS: { key: PStatus; label: string }[] = [{ key: "active", label: "Active" }, { key: "overdue", label: "Overdue" }, { key: "completed", label: "Completed" }, { key: "cancelled", label: "Cancelled" }, { key: "disputed", label: "Disputed" }];
export function PlansPage() {
  const { data, showTest } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const status = (PTABS.find((t) => t.key === sp.get("status"))?.key ?? "active") as PStatus;
  const planId = sp.get("plan");
  const plans = data.plans.filter((p) => showTest || !p.isTest);
  const real = data.plans.filter((p) => !p.isTest);
  const rows = plans.filter((p) => p.status === status);
  const open = real.filter((p) => p.status === "active" || p.status === "overdue");
  const ageing = BUCKETS.map((b) => ({ b, n: open.filter((p) => ageOf(p) === b).length, usd: open.filter((p) => ageOf(p) === b).reduce((s, p) => s + planBalance(p), 0) }));
  const setPlan = (id: string | null) => { const n = new URLSearchParams(sp); if (id) n.set("plan", id); else n.delete("plan"); setSp(n); };
  return (
    <>
      <PageHeader title="Payment plans" desc="Instalment plans by status. Fully paid plans live under Completed, never mixed with plans still owing." actions={<TestToggle />} />
      <Panel title="Ageing of money still owed" className="mb-6" id="ageing">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ageing.map((a) => (
            <div key={a.b} className={cx("rounded-xl border p-3", a.b === "current" || !a.n ? "border-line" : a.b === "1-30" ? "border-[#efdcae] bg-[#fcf3df]" : "border-[#f0cbc3] bg-[#fcebe7]")}>
              <p className="m-0 text-[13px] text-muted">{a.b === "current" ? "Not yet due" : `${a.b} days late`}</p>
              <p className="m-0 text-[20px] [font-variant-numeric:tabular-nums]">{usd(a.usd)}</p>
              <p className="m-0 text-[12px] text-muted">{a.n} plan{a.n === 1 ? "" : "s"}</p>
            </div>
          ))}
        </div>
        <p className="m-0 mt-3 text-[13px] text-muted">Total owed on active and overdue plans: {usd(open.reduce((s, p) => s + planBalance(p), 0))}. Test plans excluded.</p>
      </Panel>
      <Tabs label="Plan status" value={status} onChange={(k) => setSp({ status: k })} tabs={PTABS.map((t) => ({ ...t, count: plans.filter((p) => p.status === t.key).length }))} />
      <TableWrap label={`${status} payment plans`} minWidth={920}>
        <thead><tr>{["Customer", "Item", "Kind", "Total", "Paid", "Balance", "Next due", "Reminders"].map((h, i) => <th key={h} scope="col" className={cx(th, i >= 3 && i <= 5 && "text-right")}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((p) => {
            const c = customerById(p.customerId);
            return (
              <tr key={p.id} className="hover:bg-[#fbf9f6]">
                <td className={td}><button type="button" onClick={() => setPlan(p.id)} className="whitespace-nowrap text-left font-medium text-deep underline decoration-line underline-offset-4 hover:decoration-deep">{c.name}</button>{p.isTest && <Chip tone="neutral" className="ml-2">Test</Chip>}</td>
                <td className={cx(td, "max-w-[220px]")}>{p.item}</td>
                <td className={td}>{p.kind}</td>
                <td className={cx(td, "text-right")}>{usd(p.totalUsd)}</td>
                <td className={cx(td, "text-right")}>{usd(p.paidUsd)}</td>
                <td className={cx(td, "text-right font-medium")}>{usd(planBalance(p))}</td>
                <td className={cx(td, "whitespace-nowrap")}>{p.nextDue ? (p.status === "overdue" ? <Chip tone="bad">{fmtDate(p.nextDue)} · {daysLate(p)} days late</Chip> : fmtDate(p.nextDue)) : "–"}</td>
                <td className={td}>{p.remindersSent}</td>
              </tr>
            );
          })}
          {!rows.length && <EmptyRow cols={8}>No {status} plans.</EmptyRow>}
        </tbody>
      </TableWrap>
      <PlanDrawer plan={data.plans.find((p) => p.id === planId)} onClose={() => setPlan(null)} />
    </>
  );
}
function PlanDrawer({ plan, onClose }: { plan?: PaymentPlan; onClose: () => void }) {
  const { act } = useAdmin();
  const [pay, setPay] = useState(false);
  const [amt, setAmt] = useState("");
  const [method, setMethod] = useState("Card");
  const [ref, setRef] = useState("");
  const [cancel, setCancel] = useState(false);
  useEffect(() => { if (plan) setAmt(Math.min(planBalance(plan), round2(plan.totalUsd / 4)).toFixed(2)); }, [plan?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!plan) return null;
  const c = customerById(plan.customerId);
  const bal = planBalance(plan);
  const n = round2(Number(amt));
  const inst = round2(plan.totalUsd / 4);
  const schedule = bal > 0 && plan.status !== "cancelled" ? Array.from({ length: Math.ceil(bal / inst - 0.001) }, (_, i) => {
    const start = plan.nextDue ? new Date(plan.nextDue) : TODAY;
    return { at: new Date(start.getTime() + i * 30 * 86400000).toISOString().slice(0, 10), usd: i === Math.ceil(bal / inst - 0.001) - 1 ? round2(bal - inst * i) : inst };
  }) : [];
  const up = (p: Partial<PaymentPlan>, log: string) => act("plans", patch<PaymentPlan>(plan.id, p), { log, area: "Finance" });
  return (
    <Drawer open onClose={onClose} title={`${c.name}: ${plan.item}`}
      footer={plan.status !== "completed" && plan.status !== "cancelled" ? <>
        <Btn kind="quiet" className="!text-[#9b3520]" onClick={() => setCancel(true)}>Cancel plan</Btn>
        {plan.status !== "disputed" && <Btn onClick={() => up({ status: "disputed" }, `Marked plan for ${c.name} as disputed`)}>Mark disputed</Btn>}
        <Btn onClick={() => up({ remindersSent: plan.remindersSent + 1 }, `Sent payment reminder to ${c.name} (${plan.item})`)} disabled={!c.consent.email}>Send reminder</Btn>
        <Btn kind="primary" onClick={() => setPay(true)}>Record payment</Btn>
      </> : undefined}>
      <div className="mb-4 flex flex-wrap gap-2"><Chip>{plan.status[0].toUpperCase() + plan.status.slice(1)}</Chip>{plan.autobill && <Chip tone="info">Auto-billing on</Chip>}{!c.consent.email && <Chip tone="neutral">No email consent: call instead</Chip>}</div>
      <DL rows={[["Customer", <Link key="c" to={`/admin/customers/${c.id}`} className="text-leaf underline">{c.name}</Link>], ["Kind", plan.kind], ["Total", `${usd(plan.totalUsd)} · ${xcd(plan.totalUsd)}`], ["Paid", usd(plan.paidUsd)], ["Balance", <strong key="b" className="font-medium">{usd(bal)}</strong>], ["Next due", plan.nextDue ? `${fmtDate(plan.nextDue)}${plan.status === "overdue" ? ` (${daysLate(plan)} days late)` : ""}` : "–"], ["Reminders sent", plan.remindersSent]]} />
      <h3 className="mb-2 mt-6 text-[16px] font-medium">Payment history</h3>
      <ul className="m-0 list-none p-0">
        {plan.payments.map((p, i) => (
          <li key={i} className="flex items-center justify-between gap-2 border-b border-line py-2 text-[14px]">
            <span>{fmtDate(p.at)} · {p.method}</span>
            <span className="flex items-center gap-2">{usd(p.amountUsd)}<Chip>{p.status === "succeeded" ? "Paid" : p.status === "failed" ? "Failed" : "Refunded"}</Chip></span>
          </li>
        ))}
      </ul>
      {schedule.length > 0 && (<>
        <h3 className="mb-2 mt-6 text-[16px] font-medium">Remaining schedule</h3>
        <ol className="m-0 list-none p-0">{schedule.map((s, i) => <li key={i} className="flex justify-between border-b border-line py-2 text-[14px]"><span>{fmtDate(s.at)}</span><span>{usd(s.usd)}</span></li>)}</ol>
      </>)}
      <Dialog open={pay} onClose={() => setPay(false)} title={`Record payment from ${c.name}`} footer={<><Btn onClick={() => setPay(false)}>Cancel</Btn><Btn kind="primary" disabled={!(n > 0 && n <= bal && ref.trim().length >= 3)} onClick={() => {
        const paid = round2(plan.paidUsd + n);
        const done = paid >= plan.totalUsd - 0.001;
        up({ paidUsd: paid, status: done ? "completed" : plan.status === "overdue" ? "active" : plan.status, nextDue: done ? null : new Date(TODAY.getTime() + 30 * 86400000).toISOString().slice(0, 10), payments: [...plan.payments, { at: new Date().toISOString().slice(0, 10), amountUsd: n, method, status: "succeeded" }] }, `Recorded ${usd(n)} payment on ${c.name}'s plan (${ref}) by ${ME}`);
        setPay(false); setRef("");
      }}>Record {n > 0 ? usd(n) : "payment"}</Btn></>}>
        <div className="flex flex-col gap-4">
          <Field label="Amount in US$" hint={`Balance ${usd(bal)}. ${n > bal ? "More than the balance." : ""}`}>{(id) => <input id={id} type="number" step={0.01} min={0.01} max={bal} className={inputCls} value={amt} onChange={(e) => setAmt(e.target.value)} onBlur={() => setAmt(round2(Number(amt)).toFixed(2))} data-autofocus />}</Field>
          <Field label="Method">{(id) => <select id={id} className={inputCls} value={method} onChange={(e) => setMethod(e.target.value)}>{["Card", "PayPal", "Bank transfer", "Cash"].map((m) => <option key={m}>{m}</option>)}</select>}</Field>
          <Field label="Reference (required)" hint="Receipt or transaction number, so every payment has a record">{(id) => <input id={id} className={inputCls} value={ref} onChange={(e) => setRef(e.target.value)} />}</Field>
        </div>
      </Dialog>
      <Confirm open={cancel} onClose={() => setCancel(false)} title={`Cancel ${c.name}'s plan?`} confirmLabel="Cancel plan"
        onConfirm={() => up({ status: "cancelled", nextDue: null }, `Cancelled payment plan for ${c.name} (${plan.item})`)}>
        <p className="m-0">The plan for <strong className="font-medium">{plan.item}</strong> stops. {usd(plan.paidUsd)} already paid stays recorded; {usd(bal)} will no longer be collected. Restoring it later puts it back in the right tab by what is owed.</p>
      </Confirm>
    </Drawer>
  );
}

/* ---------- payment alerts ---------- */
const OWNERS = ["Sample staff A", "Sample staff B", "Sample staff C", "Priest Kailash (sample login)"];
export function AlertsPage() {
  const { data, act } = useAdmin();
  const [tab, setTab] = useState<PaymentAlert["status"]>("open");
  const [resolve, setResolve] = useState<PaymentAlert | null>(null);
  const [retry, setRetry] = useState<PaymentAlert | null>(null);
  const [note, setNote] = useState("");
  const rows = data.alerts.filter((a) => a.status === tab);
  const up = (a: PaymentAlert, p: Partial<PaymentAlert>, text: string) =>
    act("alerts", patch<PaymentAlert>(a.id, (x) => ({ ...p, history: [...x.history, { at: new Date().toISOString(), text, by: ME }] })), { log: `${a.kind} alert: ${text}`, area: "Finance" });
  return (
    <>
      <PageHeader title="Payment alerts" desc="Payments that went wrong: money taken without an order, failed webhooks, declines and emails that did not send. Each one gets an owner and a resolution." />
      <Tabs label="Alert status" value={tab} onChange={setTab} tabs={(["open", "retrying", "resolved"] as const).map((k) => ({ key: k, label: k[0].toUpperCase() + k.slice(1), count: data.alerts.filter((a) => a.status === k).length }))} />
      <div className="grid gap-4 lg:grid-cols-2">
        {rows.map((a) => {
          const c = customerById(a.customerId);
          return (
            <Panel key={a.id} title={<span className="flex flex-wrap items-center gap-2">{a.kind}<Chip>{a.status[0].toUpperCase() + a.status.slice(1)}</Chip></span>} id={`al-${a.id}`}>
              <p className="mt-0 text-[15px]">{a.detail}</p>
              <DL rows={[["When", fmtDate(a.at)], ["Amount", a.amountUsd != null ? usd(a.amountUsd) : "–"], ["Customer", <Link key="c" to={`/admin/customers/${c.id}`} className="text-leaf underline">{c.name}</Link>]]} />
              <div className="mt-3 max-w-[280px]">
                <Select label="Owner" value={a.owner ?? ""} onChange={(v) => up(a, { owner: v || null }, `Owner set to ${v || "nobody"}`)} options={[["", "Nobody yet"], ...OWNERS.map((o) => [o, o] as [string, string])]} />
              </div>
              <h3 className="mb-2 mt-4 text-[14px] font-medium text-muted">History</h3>
              <Timeline items={a.history} />
              {a.status !== "resolved" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {(a.kind === "Webhook failed" || a.kind === "Captured, no order" || a.kind === "Email not sent") && <Btn onClick={() => setRetry(a)}><Icon name="clock" size={16} />Retry safely</Btn>}
                  <Btn kind="primary" onClick={() => { setNote(""); setResolve(a); }}>Mark resolved…</Btn>
                </div>
              )}
            </Panel>
          );
        })}
        {!rows.length && <p className="text-muted">No {tab} alerts.</p>}
      </div>
      <Dialog open={!!retry} onClose={() => setRetry(null)} title={`Retry: ${retry?.kind}`} footer={<><Btn onClick={() => setRetry(null)}>Cancel</Btn><Btn kind="primary" onClick={() => { if (retry) up(retry, { status: "retrying" }, "Retry started: gateway checked first, no new charge"); setRetry(null); }}>Retry now</Btn></>}>
        <p className="m-0">A safe retry first asks the payment gateway whether the money was already taken, so the customer is never charged twice. {retry?.kind === "Captured, no order" ? "If it was, the missing order is created from the captured payment." : ""}</p>
      </Dialog>
      <Dialog open={!!resolve} onClose={() => setResolve(null)} title={`Resolve: ${resolve?.kind}`} footer={<><Btn onClick={() => setResolve(null)}>Cancel</Btn><Btn kind="primary" disabled={note.trim().length < 5} onClick={() => { if (resolve) up(resolve, { status: "resolved", owner: resolve.owner ?? ME }, `Resolved: ${note.trim()}`); setResolve(null); }}>Mark resolved</Btn></>}>
        <Field label="What was done (required)" hint="Saved in the history with your name and the time">{(id) => <textarea id={id} rows={3} className={inputCls} value={note} onChange={(e) => setNote(e.target.value)} data-autofocus />}</Field>
      </Dialog>
    </>
  );
}

/* ---------- reports ---------- */
export function ReportsPage() {
  const { data, notify } = useAdmin();
  const paid = data.orders.filter((o) => !o.isTest && (o.payment === "paid" || o.payment === "partially_refunded"));
  const net = (xs: typeof paid) => xs.reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  const channel = [
    { k: "Local delivery", v: net(paid.filter((o) => o.delivery === "local")), color: "#2F7D3A" },
    { k: "International", v: net(paid.filter((o) => o.delivery === "international")), color: "#3567B5" },
    { k: "Pickup", v: net(paid.filter((o) => o.delivery === "pickup")), color: "#A87A0C" },
  ];
  const ctot = channel.reduce((s, c) => s + c.v, 0) || 1;
  const byProduct = useMemo(() => {
    const m = new Map<string, { name: string; qty: number; usd: number }>();
    for (const o of paid) for (const it of o.items) { const x = m.get(it.productId) ?? { name: it.name, qty: 0, usd: 0 }; x.qty += it.qty; x.usd += it.qty * it.unitUsd; m.set(it.productId, x); }
    return [...m.values()].sort((a, b) => b.usd - a.usd).slice(0, 10);
  }, [paid]);
  const plans = data.plans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue"));
  const kinds = ["Retreat", "School", "Wholesale", "Consultation package"].map((k) => ({ k, usd: plans.filter((p) => p.kind === k).reduce((s, p) => s + planBalance(p), 0), n: plans.filter((p) => p.kind === k).length }));
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const exportCsv = () => notify("CSV export prepared in preview", "In the live admin this downloads the report as a spreadsheet.");
  return (
    <>
      <PageHeader title="Reports" desc="Revenue counts paid orders only, net of refunds. Unpaid, cancelled and test orders are left out." actions={<Btn onClick={exportCsv}><Icon name="download" size={17} />Export CSV</Btn>} />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Revenue, all sample orders" value={usd(net(paid))} note={xcd(net(paid))} tone="#2F7D3A" />
        <Stat label="Refunded" value={usd(data.orders.filter((o) => !o.isTest).reduce((s, o) => s + o.refundedUsd, 0))} note="Already subtracted above" />
        <Stat label="Owed on plans" value={usd(plans.reduce((s, p) => s + planBalance(p), 0))} note={`${plans.length} active or overdue plans`} tone="#A87A0C" />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="By week, last 8 weeks" id="wk">
          <TableWrap label="Revenue by week" minWidth={360}>
            <thead><tr><th scope="col" className={th}>Week ending</th><th scope="col" className={th}><span className="sr-only">Bar</span></th><th scope="col" className={cx(th, "text-right")}>Revenue</th></tr></thead>
            <tbody>{weeklyRevenue.map((w) => <tr key={w.label}><td className={td}>{w.label}</td><td className={cx(td, "w-1/2")}><span aria-hidden className="block h-2.5 rounded-full bg-[#9fc2ad]" style={{ width: `${(w.usd / max) * 100}%` }} /></td><td className={cx(td, "text-right")}>{usd(w.usd)}</td></tr>)}</tbody>
          </TableWrap>
        </Panel>
        <Panel title="By channel" id="ch">
          <div aria-hidden className="mb-4 flex h-4 overflow-hidden rounded-full">{channel.map((c) => <span key={c.k} style={{ width: `${(c.v / ctot) * 100}%`, background: c.color }} />)}</div>
          <ul className="m-0 list-none p-0">{channel.map((c) => <li key={c.k} className="flex items-center justify-between border-b border-line py-2.5 text-[15px] last:border-0"><span className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 rounded-full" style={{ background: c.color }} />{c.k}</span><span>{usd(c.v)} <span className="text-[13px] text-muted">({Math.round((c.v / ctot) * 100)}%)</span></span></li>)}</ul>
        </Panel>
        <Panel title="Top 10 products by revenue" pad={false} id="tp">
          <TableWrap label="Revenue by product" minWidth={420}>
            <thead><tr><th scope="col" className={th}>Product</th><th scope="col" className={cx(th, "text-right")}>Units</th><th scope="col" className={cx(th, "text-right")}>Revenue</th></tr></thead>
            <tbody>{byProduct.map((p) => <tr key={p.name}><td className={td}>{p.name}</td><td className={cx(td, "text-right")}>{p.qty}</td><td className={cx(td, "text-right")}>{usd(p.usd)}</td></tr>)}</tbody>
          </TableWrap>
        </Panel>
        <Panel title="Plans outstanding by kind" id="po">
          <ul className="m-0 list-none p-0">{kinds.map((k) => <li key={k.k} className="flex items-center justify-between border-b border-line py-2.5 text-[15px] last:border-0"><span>{k.k} <span className="text-[13px] text-muted">({k.n})</span></span><span>{usd(k.usd)}</span></li>)}</ul>
          <div className="mt-4"><Note icon="lock">Figures use sample orders; the live version reads paid orders from the shop.</Note></div>
        </Panel>
      </div>
    </>
  );
}
