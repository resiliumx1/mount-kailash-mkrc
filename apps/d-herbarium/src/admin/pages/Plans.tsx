import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ageing, customerById, planBalance, usd, TODAY } from "@shared/admin/sample";
import type { PaymentPlan } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin } from "../store";
import { Btn, Card, Chip, Confirm, DataTable, Dialog, Dl, Input, Money, PageHead, RowLink, Section, Select, Stat, TestToggle, Toolbar, ViewTabs, fmtDate, useDialog, useParam, type Col } from "../ui";
import NotFound from "./NotFound";

const TABS: PaymentPlan["status"][] = ["active", "overdue", "completed", "cancelled", "disputed"];
const BUCKETS = ["current", "1-30", "31-60", "61-90", "90+"] as const;
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);

export default function Plans() {
  const { s, showTest } = useAdmin();
  const [status] = useParam("status", "active");
  const base = s.plans.filter((p) => showTest || !p.isTest);
  const rows = base.filter((p) => p.status === status);
  const owing = s.plans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue"));
  const bucket = (b: string) => owing.filter((p) => ageing(p) === b);
  const cols: Col<PaymentPlan>[] = [
    { key: "cust", label: "Customer", sort: (p) => customerById(p.customerId).name, cell: (p) => <RowLink to={`/admin/payment-plans/${p.id}`} sub={p.isTest ? "TEST record" : p.id}>{customerById(p.customerId).name}</RowLink> },
    { key: "item", label: "Item", sort: (p) => p.item, cell: (p) => <span className="block max-w-[220px] whitespace-normal text-[13.5px]">{p.item}</span> },
    { key: "kind", label: "Kind", sort: (p) => p.kind, cell: (p) => <span className="text-[13.5px]">{p.kind}</span> },
    { key: "total", label: "Total", right: true, sort: (p) => p.totalUsd, cell: (p) => <Money v={p.totalUsd} /> },
    { key: "paid", label: "Paid", right: true, sort: (p) => p.paidUsd, cell: (p) => <Money v={p.paidUsd} /> },
    { key: "bal", label: "Balance", right: true, sort: (p) => planBalance(p), cell: (p) => <Money v={planBalance(p)} className={planBalance(p) > 0 ? "font-semibold" : ""} /> },
    { key: "due", label: "Next due", sort: (p) => p.nextDue ?? "9999", cell: (p) => <span className={`font-mono text-[12.5px] ${p.status === "overdue" ? "text-seal" : ""}`}>{fmtDate(p.nextDue)}{p.status === "overdue" && <span className="block text-[11px]">{ageing(p)} days late</span>}</span> },
    { key: "rem", label: "Reminders", right: true, sort: (p) => p.remindersSent, cell: (p) => <span className="font-mono">{p.remindersSent}</span> },
    { key: "auto", label: "Autobill", cell: (p) => <span className="text-[13px]">{p.autobill ? "On" : "Off"}</span> },
  ];
  return (
    <>
      <PageHead code="No. 07" group="Finance" title="Payment plans" intro="Each tab holds one status only, so fully paid plans never sit with plans that still owe. Test plans are hidden and never counted." />
      <Section title="Ageing of balances owed" id="h-age" aside={<span className="text-[13px] text-ink-soft">Active and overdue plans · {usd(owing.reduce((n, p) => n + planBalance(p), 0))} in total</span>}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {BUCKETS.map((b) => { const xs = bucket(b); return <Stat key={b} label={b === "current" ? "Not yet due" : `${b} days late`} value={usd(xs.reduce((n, p) => n + planBalance(p), 0))} note={`${xs.length} plan${xs.length === 1 ? "" : "s"}`} tone={b !== "current" && xs.length ? "bad" : undefined} />; })}
        </div>
      </Section>
      <ViewTabs name="status" fallback="active" label="Plan status" items={TABS.map((t) => ({ v: t, label: cap(t), count: base.filter((p) => p.status === t).length }))} />
      <Toolbar><TestToggle /></Toolbar>
      <DataTable caption={`${cap(status)} payment plans`} rows={rows} cols={cols} rowKey={(p) => p.id} initialSort={{ key: "due", dir: 1 }} rowClass={(p) => (p.isTest ? "opacity-70" : "")} />
    </>
  );
}

export function PlanDetail() {
  const { id } = useParams();
  const { s, patch, done } = useAdmin();
  const p = s.plans.find((x) => x.id === id);
  const pay = useDialog();
  const cancel = useDialog();
  const [amt, setAmt] = useState("");
  const [method, setMethod] = useState("Card");
  if (!p) return <NotFound what="This payment plan" back="/admin/payment-plans" />;
  const c = customerById(p.customerId);
  const bal = planBalance(p);
  const n = Math.min(4, Math.max(1, Math.ceil(bal / Math.max(1, p.totalUsd / 4))));
  const schedule = bal > 0 ? Array.from({ length: n }, (_, i) => ({ due: new Date((p.nextDue ? new Date(p.nextDue).getTime() : TODAY.getTime()) + i * 30 * 86400000).toISOString().slice(0, 10), amount: Math.round((bal / n) * 100) / 100 })) : [];
  return (
    <>
      <p className="mb-3 text-[14px]"><Link to={`/admin/payment-plans?status=${p.status}`} className="inline-flex items-center gap-1.5 underline underline-offset-4"><Icon.back className="h-4 w-4" />Payment plans</Link></p>
      <PageHead code="No. 07" group="Finance · Payment plans" title={`${c.name}: ${p.item}`} intro={<>{p.kind} plan · <Link className="underline underline-offset-4" to={`/admin/customers/${c.id}`}>customer record</Link>{p.isTest && " · test record, not counted"}</>}
        actions={<>
          <Chip status={p.status}>{p.status}</Chip>
          {bal > 0 && p.status !== "cancelled" && <Btn kind="primary" onClick={() => pay.open(true)}>Record payment</Btn>}
          {bal > 0 && p.status !== "cancelled" && <Btn onClick={() => { patch("plans", (x) => x.id === p.id, (x) => ({ remindersSent: x.remindersSent + 1 })); done(`Sent payment plan reminder to ${c.name}`); }}>Send reminder</Btn>}
          {p.status !== "cancelled" && p.status !== "completed" && <Btn kind="danger" onClick={() => cancel.open(true)}>Cancel plan</Btn>}
        </>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total" value={usd(p.totalUsd)} /><Stat label="Paid" value={usd(p.paidUsd)} tone="good" /><Stat label="Balance" value={usd(bal)} tone={bal > 0 && p.status === "overdue" ? "bad" : undefined} />
        <Stat label="Next due" value={fmtDate(p.nextDue)} note={p.status === "overdue" ? `${ageing(p)} days late · ${p.remindersSent} reminders sent` : `Autobill ${p.autobill ? "on" : "off"}`} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="Payment history" id="h-hist">
          <Card>
            <ul className="divide-y divide-ink/10">
              {p.payments.slice().reverse().map((x, i) => (
                <li key={i} className="flex items-center gap-3 px-4 py-2.5 text-[14.5px]"><span className="w-[110px] font-mono text-[12.5px]">{fmtDate(x.at)}</span><span className="flex-1">{x.method}</span><Money v={x.amountUsd} /><Chip status={x.status === "succeeded" ? "paid" : x.status}>{x.status === "succeeded" ? "Paid" : x.status}</Chip></li>
              ))}
            </ul>
          </Card>
        </Section>
        <Section title="Schedule for the balance" id="h-sched">
          <Card className="p-4">
            {schedule.length === 0 ? <p className="text-ink-soft">Nothing left to schedule.</p> : (
              <ol className="flex flex-col gap-2">{schedule.map((x, i) => <li key={i} className="flex justify-between gap-3 border-b border-ink/10 pb-2 text-[14.5px] last:border-0"><span>Instalment {i + 1} · <span className="font-mono text-[13px]">{fmtDate(x.due)}</span></span><Money v={x.amount} /></li>)}</ol>
            )}
            <p className="mt-3 text-[13px] text-ink-soft">Monthly from the next due date. Reminders go 3 days before each date and on the day.</p>
          </Card>
          <div className="mt-4"><Dl items={[["Customer", c.name], ["Email", c.email], ["Plan ID", p.id], ["Autobill", p.autobill ? "On (card on file)" : "Off"]]} /></div>
        </Section>
      </div>
      {pay.value && (
        <Dialog title="Record a payment" onClose={pay.close} footer={<><Btn onClick={pay.close}>Cancel</Btn><Btn kind="primary" disabled={!(Number(amt) > 0 && Number(amt) <= bal)} onClick={() => {
          const a = Math.round(Number(amt) * 100) / 100; const paid = Math.round((p.paidUsd + a) * 100) / 100;
          patch("plans", (x) => x.id === p.id, (x) => ({ paidUsd: paid, status: paid >= x.totalUsd ? "completed" : x.status === "overdue" ? "active" : x.status, nextDue: paid >= x.totalUsd ? null : x.nextDue, payments: [...x.payments, { at: TODAY.toISOString().slice(0, 10), amountUsd: a, method, status: "succeeded" as const }] }));
          done(`Recorded ${usd(a)} payment on plan for ${c.name}`); pay.close(); setAmt("");
        }}>Record {amt ? usd(Number(amt)) : "payment"}</Btn></>}>
          <div className="flex flex-col gap-4">
            <Input label={`Amount US$ (balance ${usd(bal)})`} type="number" step="0.01" min="0.01" max={bal} value={amt} onChange={(e) => setAmt(e.target.value)} />
            <Select label="Method" value={method} onChange={(e) => setMethod(e.target.value)} options={["Card", "PayPal", "Bank transfer", "Cash (Saint Lucia)"]} />
            <p className="text-[13px] text-ink-soft">Use this for money received outside the website. Card payments through the site are recorded automatically.</p>
          </div>
        </Dialog>
      )}
      {cancel.value && <Confirm title="Cancel this plan?" record={`${c.name} · ${p.item} · balance ${usd(bal)}`} action="Cancel plan" needReason="Reason" onClose={cancel.close}
        onConfirm={(r) => { patch("plans", (x) => x.id === p.id, () => ({ status: "cancelled" as const, nextDue: null })); done(`Cancelled payment plan for ${c.name}: ${r}`); }}>
        No further reminders or charges. Payments already made stay on record; refund them separately if needed.
      </Confirm>}
    </>
  );
}
