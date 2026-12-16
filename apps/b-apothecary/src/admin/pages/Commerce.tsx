import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { customerById, type AbandonedCart, type Lead } from "@shared/admin/sample";
import { useAdmin, patch, ME, type Coupon } from "../store";
import {
  Btn, Chip, Confirm, DL, Dialog, Drawer, EmptyRow, Field, FilterBox, PageHeader, Panel, Select, Stat, Tabs, TableWrap, Toggle, Toolbar,
  cx, fmtDate, inputCls, td, th, usd, xcd,
} from "../ui";

/* ---------- discount codes ---------- */
const blank: Coupon = { id: "", code: "", kind: "percent", value: 10, minOrderUsd: 0, limitTotal: null, limitPerCustomer: 1, startsAt: null, endsAt: null, redemptions: 0, active: true, scope: "Whole shop" };
const couponState = (c: Coupon) => (!c.active ? "Paused" : c.endsAt && c.endsAt < "2026-12-16" ? "Ended" : c.limitTotal != null && c.redemptions >= c.limitTotal ? "Used up" : c.startsAt && c.startsAt > "2026-12-16" ? "Scheduled" : "Active");
export function DiscountsPage() {
  const { data, act } = useAdmin();
  const [edit, setEdit] = useState<Coupon | null>(null);
  const [del, setDel] = useState<Coupon | null>(null);
  return (
    <>
      <PageHeader title="Discount codes" desc="Every code can be edited: limits, dates and what it applies to." actions={<Btn kind="primary" onClick={() => setEdit({ ...blank })}>New code</Btn>} />
      <TableWrap label="Discount codes" minWidth={940}>
        <thead><tr>{["Code", "Discount", "Applies to", "Limits", "Dates", "Redemptions", "Status"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {data.coupons.map((c) => (
            <tr key={c.id}>
              <td className={cx(td, "font-mono font-medium")}>{c.code}</td>
              <td className={td}>{c.kind === "percent" ? `${c.value}% off` : `${usd(c.value)} off`}{c.minOrderUsd > 0 && <span className="block text-[12px] text-muted">Orders over {usd(c.minOrderUsd)}</span>}</td>
              <td className={td}>{c.scope}</td>
              <td className={td}>{c.limitTotal ?? "No"} total cap<span className="block text-[12px] text-muted">{c.limitPerCustomer ? `${c.limitPerCustomer} per customer` : "No per-customer limit"}</span></td>
              <td className={cx(td, "whitespace-nowrap")}>{c.startsAt ? fmtDate(c.startsAt) : "Any time"} → {c.endsAt ? fmtDate(c.endsAt) : "no end"}</td>
              <td className={td}>{c.redemptions}{c.limitTotal ? ` of ${c.limitTotal}` : ""}</td>
              <td className={td}><Chip tone={couponState(c) === "Active" ? "good" : couponState(c) === "Scheduled" ? "info" : "neutral"}>{couponState(c)}</Chip></td>
              <td className={cx(td, "whitespace-nowrap")}><Btn small onClick={() => setEdit({ ...c })}>Edit</Btn> <Btn small kind="quiet" className="!text-[#9b3520]" onClick={() => setDel(c)}>Delete</Btn></td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <CouponDialog c={edit} onClose={() => setEdit(null)} onSave={(c) => {
        const isNew = !c.id;
        act("coupons", (xs) => (isNew ? [...xs, { ...c, id: `cp_${Date.now()}` }] : xs.map((x) => (x.id === c.id ? c : x))), { log: `${isNew ? "Created" : "Edited"} discount code ${c.code}`, area: "Commerce" });
        setEdit(null);
      }} />
      <Confirm open={!!del} onClose={() => setDel(null)} title={`Delete code ${del?.code}?`} confirmLabel={`Delete ${del?.code}`}
        onConfirm={() => del && act("coupons", (xs) => xs.filter((x) => x.id !== del.id), { log: `Deleted discount code ${del.code}`, area: "Commerce" })}>
        <p className="m-0">Customers will no longer be able to use <strong className="font-mono font-medium">{del?.code}</strong>. Its {del?.redemptions} past redemptions stay on their orders. Pausing keeps the history visible here.</p>
      </Confirm>
    </>
  );
}
function CouponDialog({ c, onClose, onSave }: { c: Coupon | null; onClose: () => void; onSave: (c: Coupon) => void }) {
  const [d, setD] = useState<Coupon>(c ?? blank);
  useEffect(() => { if (c) setD(c); }, [c]);
  const set = (p: Partial<Coupon>) => setD({ ...d, ...p });
  const ok = /^[A-Z0-9-]{3,}$/.test(d.code) && d.value > 0 && (d.kind === "fixed" || d.value <= 100) && (!d.startsAt || !d.endsAt || d.startsAt <= d.endsAt);
  return (
    <Dialog open={!!c} onClose={onClose} wide title={c?.id ? `Edit ${c.code}` : "New discount code"} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => onSave(d)}>Save code</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Code" hint="Capital letters, numbers and dashes">{(id) => <input id={id} className={cx(inputCls, "font-mono uppercase")} value={d.code} onChange={(e) => set({ code: e.target.value.toUpperCase().replace(/\s/g, "") })} data-autofocus />}</Field>
        <Field label="Applies to">{(id) => <select id={id} className={inputCls} value={d.scope} onChange={(e) => set({ scope: e.target.value })}>{["Whole shop", "The Answer only", "Tinctures", "Teas", "Retreat bookings", "Consultations"].map((x) => <option key={x}>{x}</option>)}</select>}</Field>
        <Field label="Type">{(id) => <select id={id} className={inputCls} value={d.kind} onChange={(e) => set({ kind: e.target.value as Coupon["kind"] })}><option value="percent">Percentage off</option><option value="fixed">Fixed amount off (US$)</option></select>}</Field>
        <Field label={d.kind === "percent" ? "Percent off" : "Amount off in US$"} hint={d.kind === "fixed" ? `${xcd(d.value)}` : undefined}>{(id) => <input id={id} type="number" min={0} step={d.kind === "fixed" ? 0.01 : 1} className={inputCls} value={d.value} onChange={(e) => set({ value: Number(e.target.value) })} />}</Field>
        <Field label="Minimum order in US$">{(id) => <input id={id} type="number" min={0} step={0.01} className={inputCls} value={d.minOrderUsd} onChange={(e) => set({ minOrderUsd: Number(e.target.value) })} />}</Field>
        <Field label="Total uses allowed" hint="Empty for no cap">{(id) => <input id={id} type="number" min={1} className={inputCls} value={d.limitTotal ?? ""} onChange={(e) => set({ limitTotal: e.target.value ? Number(e.target.value) : null })} />}</Field>
        <Field label="Uses per customer" hint="Empty for no limit">{(id) => <input id={id} type="number" min={1} className={inputCls} value={d.limitPerCustomer ?? ""} onChange={(e) => set({ limitPerCustomer: e.target.value ? Number(e.target.value) : null })} />}</Field>
        <div className="self-end pb-1"><Toggle checked={d.active} onChange={(v) => set({ active: v })} label="Code is active" /></div>
        <Field label="Starts">{(id) => <input id={id} type="date" className={inputCls} value={d.startsAt ?? ""} onChange={(e) => set({ startsAt: e.target.value || null })} />}</Field>
        <Field label="Ends" hint={d.startsAt && d.endsAt && d.startsAt > d.endsAt ? "Ends before it starts" : undefined}>{(id) => <input id={id} type="date" className={inputCls} value={d.endsAt ?? ""} onChange={(e) => set({ endsAt: e.target.value || null })} />}</Field>
      </div>
    </Dialog>
  );
}

/* ---------- abandoned carts ---------- */
export function CartsPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const status = (sp.get("status") ?? "all") as "all" | AbandonedCart["status"];
  const [remind, setRemind] = useState<AbandonedCart | null>(null);
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const carts = data.carts;
  const recovered = carts.filter((c) => c.status === "recovered");
  const rate = carts.length ? Math.round((recovered.length / carts.length) * 100) : 0;
  const rows = carts.filter((c) => status === "all" || c.status === status);
  const consentOf = (c: AbandonedCart) => data.customers.find((x) => x.id === c.customerId)!.consent;
  return (
    <>
      <PageHeader title="Abandoned carts" desc="Reminders go only to customers who agreed to hear from us, and a cart is only marked reminded when a reminder was actually sent." />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Recovery rate" value={`${rate}%`} note={`${recovered.length} of ${carts.length} carts became orders`} tone="#2F7D3A" />
        <Stat label="Recovered value" value={usd(recovered.reduce((s, c) => s + c.valueUsd, 0))} note={`${recovered.filter((c) => c.matchedToPayment).length} matched to a real payment`} />
        <Stat label="Open and reachable" value={carts.filter((c) => c.status === "open" && (consentOf(c).email || consentOf(c).whatsapp)).length} note="Open carts whose customer gave consent" tone="#A87A0C" />
      </div>
      <Tabs label="Cart status" value={status} onChange={(k) => setSp(k === "all" ? {} : { status: k })}
        tabs={(["all", "open", "reminded", "recovered", "lost"] as const).map((k) => ({ key: k, label: k === "all" ? "All" : k[0].toUpperCase() + k.slice(1), count: k === "all" ? carts.length : carts.filter((c) => c.status === k).length }))} />
      <TableWrap label="Abandoned carts" minWidth={1000}>
        <thead><tr>{["Customer", "Left", "Items", "Value", "Status", "Reminders", "Consent", "Matched to payment"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {rows.map((c) => {
            const cu = customerById(c.customerId), con = consentOf(c);
            const can = con.email || con.whatsapp;
            return (
              <tr key={c.id}>
                <td className={td}><Link to={`/admin/customers/${cu.id}`} className="text-deep no-underline hover:underline">{cu.name}</Link></td>
                <td className={cx(td, "whitespace-nowrap text-muted")}>{fmtDate(c.at)}</td>
                <td className={cx(td, "max-w-[220px]")}><span className="block truncate">{c.items.map((i) => i.name).join(", ")}</span></td>
                <td className={td}>{usd(c.valueUsd)}</td>
                <td className={td}><Chip>{c.status[0].toUpperCase() + c.status.slice(1)}</Chip>{c.recoveredOrder && <span className="block text-[12px] text-muted">Order {c.recoveredOrder}</span>}</td>
                <td className={td}>{c.remindersSent}</td>
                <td className={td}><span className="flex flex-wrap gap-1">{con.email ? <Chip tone="good">Email</Chip> : <Chip tone="neutral">No email</Chip>}{con.whatsapp ? <Chip tone="good">WhatsApp</Chip> : <Chip tone="neutral">No WhatsApp</Chip>}</span></td>
                <td className={td}>{c.status === "recovered" ? (c.matchedToPayment ? <Chip tone="good">Yes</Chip> : <Chip tone="warn">Not matched</Chip>) : <span className="text-muted">–</span>}</td>
                <td className={cx(td, "whitespace-nowrap")}>
                  {(c.status === "open" || c.status === "reminded") && (can
                    ? <Btn small onClick={() => { setChannel(con.email ? "email" : "whatsapp"); setRemind(c); }}>Send reminder</Btn>
                    : <span className="text-[13px] text-muted">No consent to contact</span>)}
                </td>
              </tr>
            );
          })}
          {!rows.length && <EmptyRow cols={9}>No carts with this status.</EmptyRow>}
        </tbody>
      </TableWrap>
      <Dialog open={!!remind} onClose={() => setRemind(null)} title="Send a cart reminder" footer={<><Btn onClick={() => setRemind(null)}>Cancel</Btn><Btn kind="primary" onClick={() => {
        if (!remind) return;
        act("carts", patch<AbandonedCart>(remind.id, (x) => ({ status: "reminded", remindersSent: x.remindersSent + 1 })), { log: `Sent ${channel === "email" ? "email" : "WhatsApp"} cart reminder to ${customerById(remind.customerId).name}`, area: "Commerce", toast: "Reminder recorded in preview (nothing was sent)" });
        setRemind(null);
      }}>Send by {channel === "email" ? "email" : "WhatsApp"}</Btn></>}>
        {remind && (() => { const con = consentOf(remind); return (
          <div className="flex flex-col gap-4">
            <p className="m-0">{customerById(remind.customerId).name} left {remind.items.length} item{remind.items.length > 1 ? "s" : ""} worth {usd(remind.valueUsd)}. Reminders sent so far: {remind.remindersSent}.</p>
            <fieldset className="m-0 border-0 p-0"><legend className="mb-1 text-[14px] font-medium text-moss">Channel (only those the customer agreed to)</legend>
              <div className="flex gap-4">
                <label className={cx("flex min-h-[36px] items-center gap-2", !con.email && "opacity-50")}><input type="radio" name="ch" className="accent-[#3D715D]" disabled={!con.email} checked={channel === "email"} onChange={() => setChannel("email")} />Email</label>
                <label className={cx("flex min-h-[36px] items-center gap-2", !con.whatsapp && "opacity-50")}><input type="radio" name="ch" className="accent-[#3D715D]" disabled={!con.whatsapp} checked={channel === "whatsapp"} onChange={() => setChannel("whatsapp")} />WhatsApp</label>
              </div>
            </fieldset>
            <div className="rounded-xl bg-[#fbf9f6] p-3 text-[14px] text-moss">Template: “Your remedies are still waiting. Complete your order and we will pack it in Saint Lucia within 2 working days.”</div>
          </div>); })()}
      </Dialog>
    </>
  );
}

/* ---------- wholesale ---------- */
const STAGES: Lead["status"][] = ["new", "contacted", "quoted", "won", "lost"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const OWNERS = ["Goddess Itopia (sales)", "Sample staff B", "Priest Kailash (sample login)"];
export function WholesalePage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const [mode, setMode] = useState<"board" | "table">("board");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const unassigned = sp.get("view") === "unassigned";
  const leads = data.leads.filter((l) => (!unassigned || !l.owner) && (!q.trim() || (l.company + l.contact + l.needs).toLowerCase().includes(q.trim().toLowerCase())));
  const lead = data.leads.find((l) => l.id === open);
  return (
    <>
      <PageHeader title="Wholesale" desc="Every lead has an owner, a next step and its quotes in one place." />
      <Toolbar>
        <FilterBox label="Filter leads" value={q} onChange={setQ} placeholder="Company, contact or needs" />
        <Select label="Show" value={unassigned ? "unassigned" : "all"} onChange={(v) => setSp(v === "all" ? {} : { view: v })} options={[["all", "All leads"], ["unassigned", "Without an owner"]]} />
        <div role="group" aria-label="Layout" className="flex gap-1 self-end">
          {(["board", "table"] as const).map((m) => <Btn key={m} small kind={mode === m ? "primary" : "line"} aria-pressed={mode === m} onClick={() => setMode(m)}>{cap(m)}</Btn>)}
        </div>
      </Toolbar>
      {mode === "board" ? (
        <div className="relative -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="region" aria-label="Lead pipeline" tabIndex={0}>
          <div className="grid min-w-[1000px] grid-cols-5 gap-3">
            {STAGES.map((s) => {
              const col = leads.filter((l) => l.status === s);
              return (
                <section key={s} aria-label={`${cap(s)} leads`} className="rounded-2xl border border-line bg-[#f7f3ee] p-2">
                  <h2 className="m-0 flex items-center justify-between px-2 py-1.5 text-[14px] font-medium">{cap(s)}<span className="rounded-full bg-white px-2 text-[12px] text-muted">{col.length}</span></h2>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0">
                    {col.map((l) => (
                      <li key={l.id}>
                        <button type="button" onClick={() => setOpen(l.id)} className="w-full rounded-xl border border-line bg-white p-3 text-left hover:border-deep">
                          <span className="block text-[14px] font-medium">{l.company}</span>
                          <span className="block text-[12px] text-muted">{l.type} · {fmtDate(l.at)}</span>
                          <span className="mt-1 block text-[13px]">{l.needs}</span>
                          <span className="mt-2 flex flex-wrap gap-1">{l.owner ? <Chip tone="neutral">{l.owner.split(" (")[0]}</Chip> : <Chip tone="warn">No owner</Chip>}{l.quotes.length > 0 && <Chip tone="info">{l.quotes.length} quote</Chip>}</span>
                        </button>
                      </li>
                    ))}
                    {!col.length && <li className="px-2 py-3 text-[13px] text-muted">None</li>}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      ) : (
        <TableWrap label="Wholesale leads" minWidth={900}>
          <thead><tr>{["Company", "Contact", "Needs", "Status", "Owner", "Next step", "Quotes"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}>
                <td className={td}><button type="button" onClick={() => setOpen(l.id)} className="text-left font-medium text-deep underline decoration-line underline-offset-4 hover:decoration-deep">{l.company}</button><span className="block text-[12px] text-muted">{l.type}</span></td>
                <td className={td}>{l.contact}<span className="block text-[12px] text-muted">{l.email}</span></td>
                <td className={td}>{l.needs}</td>
                <td className={td}><Chip>{cap(l.status)}</Chip></td>
                <td className={td}>{l.owner ?? <Chip tone="warn">No owner</Chip>}</td>
                <td className={td}>{l.nextStep ?? "–"}</td>
                <td className={td}>{l.quotes.length}</td>
              </tr>
            ))}
            {!leads.length && <EmptyRow cols={7}>No leads match.</EmptyRow>}
          </tbody>
        </TableWrap>
      )}
      <LeadDrawer lead={lead} onClose={() => setOpen(null)} onChange={(p, log) => lead && act("leads", patch<Lead>(lead.id, p), { log, area: "Wholesale" })} />
    </>
  );
}
function LeadDrawer({ lead, onClose, onChange }: { lead?: Lead; onClose: () => void; onChange: (p: Partial<Lead>, log: string) => void }) {
  const [quote, setQuote] = useState(false);
  const [amt, setAmt] = useState("1200.00");
  const [items, setItems] = useState("");
  const [next, setNext] = useState(lead?.nextStep ?? "");
  useEffect(() => setNext(lead?.nextStep ?? ""), [lead?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!lead) return null;
  return (
    <Drawer open onClose={onClose} title={lead.company}>
      <DL rows={[["Contact", lead.contact], ["Email", lead.email], ["Business type", lead.type], ["Needs", lead.needs], ["Enquired", fmtDate(lead.at)]]} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Owner">{(id) => <select id={id} className={inputCls} value={lead.owner ?? ""} onChange={(e) => onChange({ owner: e.target.value || null, status: lead.status === "new" && e.target.value ? "contacted" : lead.status }, `Assigned ${lead.company} to ${e.target.value || "nobody"}`)}><option value="">No owner yet</option>{OWNERS.map((o) => <option key={o}>{o}</option>)}</select>}</Field>
        <Field label="Stage">{(id) => <select id={id} className={inputCls} value={lead.status} onChange={(e) => onChange({ status: e.target.value as Lead["status"] }, `Moved ${lead.company} to ${cap(e.target.value)}`)}>{STAGES.map((s) => <option key={s} value={s}>{cap(s)}</option>)}</select>}</Field>
        <Field label="Next step" className="sm:col-span-2">{(id) => <div className="flex gap-2"><input id={id} className={inputCls} value={next} onChange={(e) => setNext(e.target.value)} /><Btn onClick={() => onChange({ nextStep: next || null }, `Updated next step for ${lead.company}`)}>Save</Btn></div>}</Field>
      </div>
      <div className="mt-6 flex items-center justify-between"><h3 className="m-0 text-[16px] font-medium">Quote history</h3><Btn small kind="primary" onClick={() => setQuote(true)}>Create quote</Btn></div>
      <ul className="m-0 mt-2 list-none p-0">
        {lead.quotes.map((qq) => <li key={qq.ref} className="flex items-center justify-between border-b border-line py-2 text-[14px]"><span><span className="font-mono">{qq.ref}</span> · {fmtDate(qq.at)}</span><span className="flex items-center gap-2">{usd(qq.amountUsd)}<Chip>{cap(qq.status)}</Chip></span></li>)}
        {!lead.quotes.length && <li className="py-2 text-[14px] text-muted">No quotes yet.</li>}
      </ul>
      <Dialog open={quote} onClose={() => setQuote(false)} title={`New quote for ${lead.company}`} footer={<><Btn onClick={() => setQuote(false)}>Cancel</Btn><Btn kind="primary" disabled={!(Number(amt) > 0)} onClick={() => {
        const ref = `Q-${2650 + Math.floor(Math.random() * 300)}`;
        onChange({ status: "quoted", quotes: [...lead.quotes, { at: new Date().toISOString().slice(0, 10), ref, amountUsd: Math.round(Number(amt) * 100) / 100, status: "sent" }], nextStep: "Follow up on quote" }, `Sent quote ${ref} to ${lead.company} by ${ME}`);
        setQuote(false); setItems("");
      }}>Save and send quote</Btn></>}>
        <div className="flex flex-col gap-4">
          <Field label="What is included">{(id) => <textarea id={id} rows={3} className={inputCls} value={items} onChange={(e) => setItems(e.target.value)} placeholder="e.g. 50 × The Answer 4oz, 20 × Pure Green" data-autofocus />}</Field>
          <Field label="Quote total in US$" hint={Number(amt) > 0 ? xcd(Number(amt)) : undefined}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={amt} onChange={(e) => setAmt(e.target.value)} onBlur={() => setAmt((Math.round(Number(amt) * 100) / 100).toFixed(2))} />}</Field>
          <p className="m-0 text-[13px] text-muted">Valid for 30 days. In the preview no email is sent.</p>
        </div>
      </Dialog>
    </Drawer>
  );
}
