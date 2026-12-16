import { useState } from "react";
import { Link } from "react-router-dom";
import type { Lead } from "@shared/admin/sample";
import { TODAY } from "@shared/admin/sample";
import { OWNERS, type Coupon } from "../data";
import { custName, useAdmin } from "../store";
import {
  Button, Card, Confirm, Dialog, Dl, Empty, Filter, Input, Kpi, Page, Panel, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Toggle,
  fmtDate, plural, usd, useQ, useSort,
} from "../ui";

/* ================= Discount codes ================= */
const emptyCoupon = (): Coupon => ({ id: `cp_${Date.now()}`, code: "", description: "", type: "percent", value: 10, minOrderUsd: null, maxUses: null, onePerCustomer: true, used: 0, startsAt: TODAY.toISOString().slice(0, 10), expiresAt: null, active: true, scope: "Whole shop" });
const expired = (c: Coupon) => !!c.expiresAt && new Date(c.expiresAt) < TODAY;

export function Discounts() {
  const { s, set } = useAdmin();
  const [edit, setEdit] = useState<Coupon | null>(null);
  const [del, setDel] = useState<Coupon | null>(null);
  const [q, setQ] = useState("");
  const isNew = edit && !s.coupons.some((c) => c.id === edit.id);
  const dup = edit && s.coupons.some((c) => c.id !== edit.id && c.code === edit.code);
  const valid = edit && edit.code.length >= 3 && !dup && edit.value > 0 && (edit.type === "fixed" || edit.value <= 100);
  const rows = s.coupons.filter((c) => !q || `${c.code} ${c.description}`.toLowerCase().includes(q.toLowerCase()));
  const E = <K extends keyof Coupon>(k: K, v: Coupon[K]) => setEdit({ ...edit!, [k]: v });
  return (
    <Page title="Discount codes" sub="Every code can be edited. Limits and dates apply at checkout." actions={<Button v="primary" onClick={() => setEdit(emptyCoupon())}>New code</Button>}>
      <Filter value={q} onChange={setQ} placeholder="Code or description" />
      <TableWrap caption="Discount codes" empty={rows.length === 0 && <Empty>No codes match.</Empty>}>
        <thead><tr><Th>Code</Th><Th>Discount</Th><Th>Applies to</Th><Th>Limits</Th><Th>Dates</Th><Th right>Redemptions</Th><Th>Status</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id} className="hover:bg-hover">
              <Td><span className="font-mono text-[14px] text-cream">{c.code}</span><span className="block text-[12.5px] text-stone">{c.description}</span></Td>
              <Td className="whitespace-nowrap">{c.type === "percent" ? `${c.value}% off` : `${usd(c.value)} off`}</Td>
              <Td className="text-ash">{c.scope}</Td>
              <Td className="text-[13px] text-ash">{[c.minOrderUsd ? `Min order ${usd(c.minOrderUsd)}` : null, c.maxUses ? `Max ${c.maxUses} uses` : null, c.onePerCustomer ? "Once per customer" : null].filter(Boolean).join(" · ") || "No limits"}</Td>
              <Td className="whitespace-nowrap text-[13px] text-ash">{fmtDate(c.startsAt)} to {c.expiresAt ? fmtDate(c.expiresAt) : "no end"}</Td>
              <Td right>{c.used}{c.maxUses ? ` / ${c.maxUses}` : ""}</Td>
              <Td>{expired(c) ? <Status tone="neutral">Expired</Status> : c.maxUses && c.used >= c.maxUses ? <Status tone="neutral">Used up</Status> : c.active ? <Status tone="good">Active</Status> : <Status tone="neutral">Paused</Status>}</Td>
              <Td className="whitespace-nowrap"><Button sm onClick={() => setEdit({ ...c })}>Edit</Button> <Button sm v="quiet" onClick={() => setDel(c)} ariaLabel={`Delete ${c.code}`}>Delete</Button></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Dialog open={!!edit} onClose={() => setEdit(null)} title={isNew ? "New discount code" : `Edit ${edit?.code}`}
        footer={<><Button onClick={() => setEdit(null)}>Cancel</Button><Button v="primary" disabled={!valid} onClick={() => {
          set("coupons", (xs) => (isNew ? [edit!, ...xs] : xs.map((c) => (c.id === edit!.id ? edit! : c))), `${isNew ? "Created" : "Edited"} discount code ${edit!.code}`);
          setEdit(null);
        }}>{isNew ? "Create code" : "Save changes"}</Button></>}>
        {edit && <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Code" value={edit.code} onChange={(e) => E("code", e.target.value.toUpperCase().replace(/\s/g, ""))} hint={dup ? "That code already exists." : "Letters and numbers, at least 3."} />
          <Input label="Internal description" value={edit.description} onChange={(e) => E("description", e.target.value)} />
          <Select label="Type" value={edit.type} onChange={(v) => E("type", v as Coupon["type"])} options={[["percent", "Percentage off"], ["fixed", "Fixed amount off (US$)"]]} />
          <Input label={edit.type === "percent" ? "Percent off" : "Amount off in US$"} type="number" step="0.01" min="0" value={edit.value} onChange={(e) => E("value", Number(e.target.value))} />
          <Select label="Applies to" value={edit.scope} onChange={(v) => E("scope", v)} options={["Whole shop", "Sea moss category", "Books", "Tinctures", "Teas"]} />
          <Input label="Minimum order (US$, optional)" type="number" step="0.01" value={edit.minOrderUsd ?? ""} onChange={(e) => E("minOrderUsd", e.target.value ? Number(e.target.value) : null)} />
          <Input label="Maximum uses (optional)" type="number" value={edit.maxUses ?? ""} onChange={(e) => E("maxUses", e.target.value ? Number(e.target.value) : null)} />
          <div className="flex items-end pb-2"><Toggle label="Once per customer" checked={edit.onePerCustomer} onChange={(v) => E("onePerCustomer", v)} /></div>
          <Input label="Starts" type="date" value={edit.startsAt ?? ""} onChange={(e) => E("startsAt", e.target.value || null)} />
          <Input label="Ends (optional)" type="date" value={edit.expiresAt?.slice(0, 10) ?? ""} onChange={(e) => E("expiresAt", e.target.value || null)} />
          <Toggle label="Active" checked={edit.active} onChange={(v) => E("active", v)} />
        </div>}
      </Dialog>
      <Confirm open={!!del} onClose={() => setDel(null)} title={`Delete code ${del?.code}?`} confirmLabel="Delete code"
        onConfirm={() => set("coupons", (xs) => xs.filter((c) => c.id !== del!.id), `Deleted discount code ${del!.code}`)}>
        <p className="m-0">Customers will no longer be able to use <strong className="text-cream">{del?.code}</strong>. The {plural(del?.used ?? 0, "past order")} that used it are not changed. Pausing the code is usually enough.</p>
      </Confirm>
    </Page>
  );
}

/* ================= Abandoned carts ================= */
export function Carts() {
  const { s, set } = useAdmin();
  const [status, setStatus] = useQ("status", "all");
  const [remind, setRemind] = useState<string | null>(null);
  const [channel, setChannel] = useState("email");
  const cart = s.carts.find((c) => c.id === remind);
  const cust = (id: string) => s.customers.find((c) => c.id === id)!;
  const recovered = s.carts.filter((c) => c.status === "recovered");
  const rate = Math.round((recovered.length / s.carts.length) * 100);
  const rows = s.carts.filter((c) => status === "all" || c.status === status);
  const consentFor = (cid: string) => { const c = cust(cid).consent; return { email: c.email, whatsapp: c.whatsapp, any: c.email || c.whatsapp }; };
  return (
    <Page title="Abandoned carts" sub="Reminders go only to customers who agreed to them. A cart counts as recovered only when it matches a real payment.">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Recovery rate" value={`${rate}%`} hint={`${recovered.length} of ${s.carts.length} carts`} />
        <Kpi label="Value recovered" value={usd(recovered.filter((c) => c.matchedToPayment).reduce((a, c) => a + c.valueUsd, 0))} hint="Only carts matched to a payment" />
        <Kpi label="Open, can be reminded" value={s.carts.filter((c) => c.status === "open" && consentFor(c.customerId).any).length} hint="Customer gave email or WhatsApp consent" />
        <Kpi label="Open, no consent" value={s.carts.filter((c) => c.status === "open" && !consentFor(c.customerId).any).length} hint="We cannot contact these" />
      </div>
      <Tabs label="Cart status" value={status} onChange={setStatus} items={["all", "open", "reminded", "recovered", "lost"].map((x) => ({ id: x, label: x === "all" ? "All" : x[0].toUpperCase() + x.slice(1), count: x === "all" ? s.carts.length : s.carts.filter((c) => c.status === x).length }))} />
      <TableWrap caption="Abandoned carts" empty={rows.length === 0 && <Empty>No carts in this view.</Empty>}>
        <thead><tr><Th>Customer</Th><Th>Left</Th><Th>Items</Th><Th right>Value</Th><Th>Status</Th><Th right>Reminders</Th><Th>Consent</Th><Th>Matched to payment</Th><Th><span className="sr-only">Action</span></Th></tr></thead>
        <tbody>
          {rows.map((c) => {
            const k = consentFor(c.customerId);
            return (
              <tr key={c.id} className="hover:bg-hover">
                <Td className="whitespace-nowrap"><Link to={`/admin/customers/${c.customerId}`} className="text-cream no-underline hover:text-flame">{custName(s, c.customerId)}</Link></Td>
                <Td className="whitespace-nowrap text-ash">{fmtDate(c.at)}</Td>
                <Td className="max-w-[240px] truncate text-ash">{c.items.map((x) => x.name).join(", ")}</Td>
                <Td right>{usd(c.valueUsd)}</Td>
                <Td><Status>{c.status[0].toUpperCase() + c.status.slice(1)}</Status></Td>
                <Td right>{c.remindersSent}</Td>
                <Td className="whitespace-nowrap text-[13px]"><span className={k.email ? "text-[#a9dcc6]" : "text-stone"}>Email {k.email ? "yes" : "no"}</span> · <span className={k.whatsapp ? "text-[#a9dcc6]" : "text-stone"}>WhatsApp {k.whatsapp ? "yes" : "no"}</span></Td>
                <Td>{c.status === "recovered" ? (c.matchedToPayment ? <Status tone="good">Yes, {c.recoveredOrder}</Status> : <Status tone="warn">Not matched yet</Status>) : <span className="text-stone">—</span>}</Td>
                <Td>{(c.status === "open" || c.status === "reminded") && (k.any
                  ? <Button sm onClick={() => { setChannel(k.email ? "email" : "whatsapp"); setRemind(c.id); }}>Send reminder</Button>
                  : <span className="text-[12.5px] text-stone">No consent</span>)}</Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
      <Dialog open={!!cart} onClose={() => setRemind(null)} title="Send a cart reminder"
        footer={<><Button onClick={() => setRemind(null)}>Cancel</Button><Button v="primary" onClick={() => {
          set("carts", (xs) => xs.map((c) => (c.id === remind ? { ...c, status: "reminded", remindersSent: c.remindersSent + 1 } : c)), `Cart reminder by ${channel} to ${custName(s, cart!.customerId)}`, "Reminder recorded in preview (nothing was sent)");
          setRemind(null);
        }}>Send reminder</Button></>}>
        {cart && <div className="flex flex-col gap-4">
          <p className="m-0 text-[14px] text-body">{custName(s, cart.customerId)} left {plural(cart.items.length, "item")} worth {usd(cart.valueUsd)} on {fmtDate(cart.at)}. {cart.remindersSent ? `${plural(cart.remindersSent, "reminder")} already sent.` : "No reminder sent yet."}</p>
          <Select label="Channel (only those the customer agreed to)" value={channel} onChange={setChannel} options={[...(consentFor(cart.customerId).email ? [["email", "Email"] as [string, string]] : []), ...(consentFor(cart.customerId).whatsapp ? [["whatsapp", "WhatsApp"] as [string, string]] : [])]} />
          <p className="m-0 text-[13px] text-stone">The cart is marked “reminded” only after the message is actually sent, not when the app opens.</p>
        </div>}
      </Dialog>
    </Page>
  );
}

/* ================= Wholesale ================= */
const STAGES: Lead["status"][] = ["new", "contacted", "quoted", "won", "lost"];
const stageLabel = (x: string) => x[0].toUpperCase() + x.slice(1);

export function Wholesale() {
  const { s, set } = useAdmin();
  const [view, setView] = useQ("view", "board");
  const [open, setOpen] = useState<string | null>(null);
  const [quote, setQuote] = useState(false);
  const [qAmount, setQAmount] = useState("");
  const [qItems, setQItems] = useState("");
  const lead = s.leads.find((l) => l.id === open);
  const leadsShown = view === "unassigned" ? s.leads.filter((l) => !l.owner) : s.leads;
  const upd = (patch: Partial<Lead>, log: string) => set("leads", (xs) => xs.map((l) => (l.id === open ? { ...l, ...patch } : l)), log);
  const { sorted, SortTh } = useSort(leadsShown, { company: (l) => l.company, date: (l) => +new Date(l.at), status: (l) => STAGES.indexOf(l.status) }, "date", "desc");
  return (
    <Page title="Wholesale" sub="Every lead has an owner, a next step and its quote history.">
      <Tabs label="Wholesale views" value={view} onChange={setView} items={[{ id: "board", label: "Board" }, { id: "table", label: "Table" }, { id: "unassigned", label: "No owner", count: s.leads.filter((l) => !l.owner).length }]} />
      {view === "board" ? (
        <div className="no-scrollbar relative -mx-3 overflow-x-auto px-3 sm:mx-0 sm:px-0">
          <div className="grid min-w-[980px] grid-cols-5 gap-3">
            {STAGES.map((st) => {
              const ls = s.leads.filter((l) => l.status === st);
              return (
                <section key={st} aria-label={`${stageLabel(st)} leads`} className="flex flex-col gap-2 rounded-2xl border border-line bg-night2 p-2.5">
                  <h2 className="m-0 flex items-center justify-between px-1.5 pt-1 text-[14px] font-normal text-ash">{stageLabel(st)} <span className="text-stone">{ls.length}</span></h2>
                  {ls.map((l) => (
                    <button key={l.id} type="button" onClick={() => setOpen(l.id)} className="flex flex-col gap-1.5 rounded-xl border border-line bg-moss p-3 text-left hover:border-ember">
                      <span className="text-[14px] leading-snug text-cream">{l.company}</span>
                      <span className="text-[12.5px] text-ash">{l.type} · {l.needs}</span>
                      <span className="text-[12.5px]">{l.owner ? <span className="text-body">Owner: {l.owner}</span> : <Status tone="warn">No owner</Status>}</span>
                      {l.nextStep && <span className="text-[12.5px] text-flame">Next: {l.nextStep}</span>}
                    </button>
                  ))}
                  {ls.length === 0 && <p className="m-0 px-1.5 py-2 text-[13px] text-stone">None</p>}
                </section>
              );
            })}
          </div>
        </div>
      ) : (
        <TableWrap caption="Wholesale leads" empty={sorted.length === 0 && <Empty>Every lead has an owner.</Empty>}>
          <thead><tr><SortTh k="company">Company</SortTh><Th>Contact</Th><Th>Needs</Th><SortTh k="status">Stage</SortTh><Th>Owner</Th><Th>Next step</Th><SortTh k="date">Received</SortTh><Th><span className="sr-only">Open</span></Th></tr></thead>
          <tbody>
            {sorted.map((l) => (
              <tr key={l.id} className="hover:bg-hover">
                <Td className="min-w-[200px]">{l.company}<span className="block text-[12.5px] text-stone">{l.type}</span></Td>
                <Td className="whitespace-nowrap text-ash">{l.contact}<span className="block text-[12.5px]">{l.email}</span></Td>
                <Td className="text-ash">{l.needs}</Td>
                <Td><Status>{stageLabel(l.status)}</Status></Td>
                <Td className="whitespace-nowrap">{l.owner ?? <Status tone="warn">No owner</Status>}</Td>
                <Td className="text-[13px] text-flame">{l.nextStep ?? "—"}</Td>
                <Td className="whitespace-nowrap text-ash">{fmtDate(l.at)}</Td>
                <Td><Button sm onClick={() => setOpen(l.id)}>Open</Button></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Panel open={!!lead} onClose={() => setOpen(null)} title={lead?.company ?? ""} footer={<Button v="primary" onClick={() => { setQAmount(""); setQItems(lead?.needs ?? ""); setQuote(true); }}>Create quote</Button>}>
        {lead && <div className="flex flex-col gap-5">
          <Dl rows={[["Contact", `${lead.contact}, ${lead.email}`], ["Business", lead.type], ["Needs", lead.needs], ["Received", fmtDate(lead.at)]]} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Select label="Stage" value={lead.status} onChange={(v) => upd({ status: v as Lead["status"] }, `Moved ${lead.company} to ${v}`)} options={STAGES.map((x) => [x, stageLabel(x)] as [string, string])} />
            <Select label="Owner" value={lead.owner ?? ""} onChange={(v) => upd({ owner: v || null }, `Assigned ${lead.company} to ${v || "nobody"}`)} options={[["", "Nobody yet"], ...OWNERS]} />
          </div>
          <NextStep key={lead.id} value={lead.nextStep ?? ""} onSave={(v) => upd({ nextStep: v || null }, `Set next step for ${lead.company}`)} />
          <Card title="Quote history" pad={false}>
            {lead.quotes.length === 0 ? <p className="m-0 px-4 py-4 text-[14px] text-ash">No quotes yet.</p> : (
              <ul className="m-0 list-none p-0">{lead.quotes.map((q) => (
                <li key={q.ref} className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 first:border-t-0 text-[14px]"><span>{q.ref} · {fmtDate(q.at)}</span><span className="flex items-center gap-2">{usd(q.amountUsd)} <Status>{q.status === "sent" ? "Sent" : q.status === "accepted" ? "Accepted" : "Expired"}</Status></span></li>
              ))}</ul>
            )}
          </Card>
        </div>}
      </Panel>
      <Dialog open={quote} onClose={() => setQuote(false)} title={`Create quote for ${lead?.company ?? ""}`}
        footer={<><Button onClick={() => setQuote(false)}>Cancel</Button><Button v="primary" disabled={!(Number(qAmount) > 0)} onClick={() => {
          const ref = `Q-26${50 + s.leads.reduce((a, l) => a + l.quotes.length, 0)}`;
          upd({ status: "quoted", nextStep: "Follow up on quote", quotes: [{ at: TODAY.toISOString().slice(0, 10), ref, amountUsd: Math.round(Number(qAmount) * 100) / 100, status: "sent" }, ...lead!.quotes] }, `Sent quote ${ref} to ${lead!.company}`);
          setQuote(false);
        }}>Create and mark as sent</Button></>}>
        <div className="flex flex-col gap-4">
          <Textarea label="What is being quoted" value={qItems} onChange={(e) => setQItems(e.target.value)} />
          <Input label="Quote total in US$" type="number" step="0.01" min="0" value={qAmount} onChange={(e) => setQAmount(e.target.value)} hint={Number(qAmount) > 0 ? usd(Number(qAmount)) : "Enter the total"} />
        </div>
      </Dialog>
    </Page>
  );
}
function NextStep({ value, onSave }: { value: string; onSave: (v: string) => void }) {
  const [v, setV] = useState(value);
  return <div className="flex flex-wrap items-end gap-2"><Input label="Next step" className="min-w-[200px] flex-1" value={v} onChange={(e) => setV(e.target.value)} /><Button disabled={v === value} onClick={() => onSave(v)}>Save next step</Button></div>;
}
