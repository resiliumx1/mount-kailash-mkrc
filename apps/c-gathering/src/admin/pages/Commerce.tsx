import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { customerById, type AbandonedCart, type Lead } from "@shared/admin/sample";
import { useAdmin, patch, type Coupon } from "../store";
import {
  Btn, Check, Chip, Confirm, Dialog, Empty, FilterBox, Input, LocalTabs, Note, PageHead, Panel, QueryTabs, Select, Stat, Table, TextArea, Th,
  cx, fdate, sortBy, td, tr, useSort, usd, xcd, useTarget,
} from "../ui";

/* ================= discount codes ================= */
const blank: Coupon = { id: "", code: "", description: "", type: "percent", value: 10, minOrderUsd: 0, maxUses: null, perCustomer: 1, used: 0, startsAt: "2026-12-16", endsAt: null, active: true, redemptions: [] };
const couponValue = (c: Coupon) => (c.type === "percent" ? `${c.value}% off` : `${usd(c.value)} off`);

export function Discounts() {
  const { s, act } = useAdmin();
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Coupon | null>(null);
  const del = useTarget<Coupon>();
  const { sort, toggle } = useSort({ key: "code", dir: 1 });
  const rows = sortBy(s.coupons.filter((c) => !q || c.code.toLowerCase().includes(q.toLowerCase()) || c.description.toLowerCase().includes(q.toLowerCase())), sort,
    (c, k) => k === "code" ? c.code : k === "used" ? c.used : k === "ends" ? c.endsAt : null);
  const valid = edit && /^[A-Z0-9-]{3,20}$/.test(edit.code) && edit.value > 0 && (edit.type === "fixed" || edit.value <= 100) && !s.coupons.some((c) => c.code === edit.code && c.id !== edit.id);
  const save = () => {
    if (!edit) return;
    const isNew = !edit.id;
    const rec = isNew ? { ...edit, id: "cp" + Date.now() } : edit;
    act(`${isNew ? "Created" : "Updated"} discount code ${rec.code}`, (st) => ({ ...st, coupons: isNew ? [rec, ...st.coupons] : patch(st.coupons, (c) => c.id === rec.id, () => rec) }));
    setEdit(null);
  };
  return (
    <>
      <PageHead title="Discount codes" lede="Codes customers type at checkout. Every field can be edited after the code is created." actions={<Btn kind="primary" onClick={() => setEdit({ ...blank })}>New code</Btn>} />
      <Panel pad={false}>
        <div className="border-b border-[#ebe3d6] p-4"><FilterBox value={q} onChange={setQ} placeholder="Code or description" /></div>
        <Table label="Discount codes" minWidth={960}>
          <thead><tr><Th k="code" sort={sort} onSort={toggle}>Code</Th><Th>Discount</Th><Th right>Min order</Th><Th k="used" sort={sort} onSort={toggle} right>Used</Th><Th>Per customer</Th><Th>Starts</Th><Th k="ends" sort={sort} onSort={toggle}>Ends</Th><Th>Status</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} className={tr}>
                <td className={td}><span className="font-mono text-[14px] font-medium text-green">{c.code}</span><span className="block text-[12.5px] text-ink-mute">{c.description}</span></td>
                <td className={td}>{couponValue(c)}</td>
                <td className={cx(td, "text-right")}>{c.minOrderUsd ? usd(c.minOrderUsd) : "—"}</td>
                <td className={cx(td, "text-right")}>{c.used}{c.maxUses ? ` of ${c.maxUses}` : ""}</td>
                <td className={td}>{c.perCustomer ? `${c.perCustomer} use` : "No limit"}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(c.startsAt)}</td>
                <td className={cx(td, "whitespace-nowrap")}>{c.endsAt ? fdate(c.endsAt) : "No end date"}</td>
                <td className={td}>{c.active ? <Chip tone="good">Active</Chip> : <Chip tone="neutral">Off</Chip>}</td>
                <td className={cx(td, "whitespace-nowrap text-right")}><Btn small onClick={() => setEdit({ ...c })}>Edit</Btn> <Btn small kind="danger" onClick={() => del.open(c)}>Delete</Btn></td>
              </tr>
            ))}
          </tbody>
        </Table>
        {rows.length === 0 && <Empty>No codes match.</Empty>}
      </Panel>
      <Dialog open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? `Edit ${edit.code}` : "New discount code"} wide
        footer={<><Btn onClick={() => setEdit(null)}>Cancel</Btn><Btn kind="primary" disabled={!valid} onClick={save}>Save code</Btn></>}>
        {edit && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Code" value={edit.code} onChange={(e) => setEdit({ ...edit, code: e.target.value.toUpperCase().replace(/\s/g, "") })} hint="Capital letters, numbers and dashes, 3 to 20 characters." />
            <Input label="Description (staff only)" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
            <Select label="Type" value={edit.type} onChange={(e) => setEdit({ ...edit, type: e.target.value as Coupon["type"] })} options={[["percent", "Percentage off"], ["fixed", "Fixed amount off (US$)"]]} />
            <Input label={edit.type === "percent" ? "Percent off" : "Amount off (US$)"} type="number" step={edit.type === "percent" ? "1" : "0.01"} min="0" value={edit.value} onChange={(e) => setEdit({ ...edit, value: Number(e.target.value) })} hint={edit.type === "fixed" ? `${usd(edit.value)} · ${xcd(edit.value)}` : undefined} />
            <Input label="Minimum order (US$)" type="number" step="0.01" min="0" value={edit.minOrderUsd} onChange={(e) => setEdit({ ...edit, minOrderUsd: Number(e.target.value) })} />
            <Input label="Total uses allowed (empty = no limit)" type="number" min="1" value={edit.maxUses ?? ""} onChange={(e) => setEdit({ ...edit, maxUses: e.target.value ? Number(e.target.value) : null })} />
            <Input label="Uses per customer (empty = no limit)" type="number" min="1" value={edit.perCustomer ?? ""} onChange={(e) => setEdit({ ...edit, perCustomer: e.target.value ? Number(e.target.value) : null })} />
            <Check label="Active" checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} className="self-end" />
            <Input label="Starts" type="date" value={edit.startsAt} onChange={(e) => setEdit({ ...edit, startsAt: e.target.value })} />
            <Input label="Ends (optional)" type="date" value={edit.endsAt ?? ""} onChange={(e) => setEdit({ ...edit, endsAt: e.target.value || null })} />
            {edit.id && (
              <div className="sm:col-span-2">
                <p className="mb-2 text-[13px] font-medium text-ink-soft">Recent redemptions</p>
                {edit.redemptions.length ? (
                  <ul className="divide-y divide-[#efe8dc] rounded-lg border border-[#e2d9cb] text-[14px]">
                    {edit.redemptions.map((r) => <li key={r.order + r.at} className="flex justify-between gap-3 px-3 py-2"><span>{r.order}</span><span className="text-ink-mute">{fdate(r.at)} · saved {usd(r.savedUsd)}</span></li>)}
                  </ul>
                ) : <p className="text-[14px] text-ink-mute">Not used yet.</p>}
              </div>
            )}
          </div>
        )}
      </Dialog>
      <Confirm open={del.isOpen} onClose={del.close} title={`Delete code ${del.t?.code}?`} confirmLabel={`Delete ${del.t?.code}`}
        body={<>Customers will no longer be able to use <strong>{del.t?.code}</strong>. Its {del.t?.used} past uses stay on their orders. To pause it instead, edit it and untick Active.</>}
        onConfirm={() => del.t && act(`Deleted discount code ${del.t.code}`, (st) => ({ ...st, coupons: st.coupons.filter((c) => c.id !== del.t!.id) }))} />
    </>
  );
}

/* ================= abandoned carts ================= */
export function AbandonedCarts() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const status = sp.get("status") ?? "all";
  const remind = useTarget<AbandonedCart>();
  const recover = useTarget<AbandonedCart>();
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [orderNo, setOrderNo] = useState("");
  const all = s.carts;
  const rows = all.filter((c) => status === "all" || c.status === status);
  const recovered = all.filter((c) => c.status === "recovered");
  const rate = Math.round((recovered.length / all.length) * 100);
  const atRisk = all.filter((c) => c.status === "open" || c.status === "reminded").reduce((t, c) => t + c.valueUsd, 0);
  const cust = remind.t ? customerById(remind.t.customerId) : null;
  return (
    <>
      <PageHead title="Abandoned carts" lede="Shoppers who gave their details at checkout and did not pay. Reminders go only to people who agreed to them." />
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Recovery rate" value={`${rate}%`} note={`${recovered.length} of ${all.length} carts became orders`} />
        <Stat label="Value still open" value={usd(atRisk)} note="Open and reminded carts" tone="warn" />
        <Stat label="Recovered value" value={usd(recovered.reduce((t, c) => t + c.valueUsd, 0))} />
        <Stat label="Matched to a payment" value={`${recovered.filter((c) => c.matchedToPayment).length} of ${recovered.length}`} note="Recovered carts with a paid order found" />
      </div>
      <QueryTabs param="status" label="Cart status" tabs={[{ value: "all", label: "All", count: all.length }, ...(["open", "reminded", "recovered", "lost"] as const).map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1), count: all.filter((c) => c.status === x).length }))]} />
      <Panel pad={false}>
        <Table label="Abandoned carts" minWidth={1040}>
          <thead><tr><Th>Customer</Th><Th>Left</Th><Th>Items</Th><Th right>Value</Th><Th right>Reminders</Th><Th>Consent</Th><Th>Status</Th><Th>Matched to payment</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>
            {rows.map((c) => {
              const p = customerById(c.customerId);
              const can = p.consent.email || p.consent.whatsapp;
              return (
                <tr key={c.id} className={tr}>
                  <td className={td}><Link to={`/admin/customers/${p.id}`} className="font-medium text-green underline-offset-4 hover:underline">{p.name}</Link><span className="block text-[12.5px] text-ink-mute">{p.city}</span></td>
                  <td className={cx(td, "whitespace-nowrap")}>{fdate(c.at)}</td>
                  <td className={cx(td, "max-w-[220px] text-ink-soft")}><span className="line-clamp-2">{c.items.map((i) => i.name).join(", ")}</span></td>
                  <td className={cx(td, "text-right")}>{usd(c.valueUsd)}</td>
                  <td className={cx(td, "text-right")}>{c.remindersSent}</td>
                  <td className={cx(td, "whitespace-nowrap text-[13px]")}>Email {p.consent.email ? "yes" : "no"} · WhatsApp {p.consent.whatsapp ? "yes" : "no"}</td>
                  <td className={td}><Chip status={c.status} /></td>
                  <td className={td}>{c.status === "recovered" ? (c.matchedToPayment ? <Chip tone="good">{c.recoveredOrder}</Chip> : <Chip tone="warn">No payment found</Chip>) : "—"}</td>
                  <td className={cx(td, "whitespace-nowrap text-right")}>
                    {(c.status === "open" || c.status === "reminded") && <>
                      <Btn small disabled={!can} title={can ? undefined : "No consent to contact"} onClick={() => { setChannel(p.consent.email ? "email" : "whatsapp"); remind.open(c); }}>{can ? "Send reminder" : "No consent"}</Btn>{" "}
                      <Btn small kind="plain" onClick={() => { setOrderNo(""); recover.open(c); }}>Mark recovered</Btn>
                    </>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && <Empty>No carts in this view.</Empty>}
      </Panel>
      <Dialog open={remind.isOpen} onClose={remind.close} title="Send a reminder"
        footer={<><Btn onClick={remind.close}>Cancel</Btn><Btn kind="primary" onClick={() => {
          const c = remind.t!;
          act(`Sent a ${channel === "email" ? "email" : "WhatsApp"} reminder to ${cust!.name}`, (st) => ({ ...st, carts: patch(st.carts, (x) => x.id === c.id, (x) => ({ ...x, remindersSent: x.remindersSent + 1, status: "reminded" })) }));
          remind.close();
        }}>Send reminder</Btn></>}>
        {cust && remind.t && <>
          <p className="text-[15px] text-ink-soft">To <strong className="font-medium text-ink">{cust.name}</strong> about {remind.t.items.length} item{remind.t.items.length > 1 ? "s" : ""} worth {usd(remind.t.valueUsd)}. The reminder counts as sent only after it actually goes out.</p>
          <fieldset className="space-y-1"><legend className="mb-1 text-[13px] font-medium text-ink-soft">Channel</legend>
            <label className="flex items-center gap-2 text-[14.5px]"><input type="radio" name="ch" checked={channel === "email"} disabled={!cust.consent.email} onChange={() => setChannel("email")} /> Email {cust.consent.email ? `(${cust.email})` : "(no consent)"}</label>
            <label className="flex items-center gap-2 text-[14.5px]"><input type="radio" name="ch" checked={channel === "whatsapp"} disabled={!cust.consent.whatsapp} onChange={() => setChannel("whatsapp")} /> WhatsApp {cust.consent.whatsapp ? `(${cust.phone})` : "(no consent)"}</label>
          </fieldset>
          <div className="rounded-lg bg-[#f6f1e9] p-3 text-[14px] text-ink-soft">Hello {cust.name.split(" ")[0]}, you left {remind.t.items.map((i) => i.name).join(", ")} in your basket. It is saved for you here: mountkailashslu.com/cart?recover={remind.t.id}</div>
        </>}
      </Dialog>
      <Dialog open={recover.isOpen} onClose={recover.close} title="Mark as recovered"
        footer={<><Btn onClick={recover.close}>Cancel</Btn><Btn kind="primary" disabled={!s.orders.some((o) => o.number === orderNo.trim())} onClick={() => {
          const c = recover.t!;
          act(`Linked cart to order ${orderNo.trim()}`, (st) => ({ ...st, carts: patch(st.carts, (x) => x.id === c.id, (x) => ({ ...x, status: "recovered", recoveredOrder: orderNo.trim(), matchedToPayment: st.orders.some((o) => o.number === orderNo.trim() && o.payment === "paid") })) }));
          recover.close();
        }}>Link order</Btn></>}>
        <Input label="Order number" value={orderNo} onChange={(e) => setOrderNo(e.target.value.toUpperCase())} placeholder="MK-26470" hint="A cart is recovered only when it is linked to a real order. We check that the order exists and was paid." />
      </Dialog>
    </>
  );
}

/* ================= wholesale ================= */
const STAGES: Lead["status"][] = ["new", "contacted", "quoted", "won", "lost"];
const OWNERS = ["Goddess Itopia (sales)", "Sample staff B"];
export function Wholesale() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const unassigned = sp.get("view") === "unassigned";
  const [mode, setMode] = useState<"board" | "table">("board");
  const [open, setOpen] = useState<Lead | null>(null);
  const [quote, setQuote] = useState({ amount: "", items: "", valid: "2027-01-31" });
  const [quoting, setQuoting] = useState(false);
  const [q, setQ] = useState("");
  const leads = useMemo(() => s.leads.filter((l) => (!unassigned || !l.owner) && (!q || (l.company + l.contact + l.needs).toLowerCase().includes(q.toLowerCase()))), [s.leads, unassigned, q]);
  const cur = open ? s.leads.find((l) => l.id === open.id) ?? null : null;
  const upd = (l: Lead, what: string, fn: (x: Lead) => Lead) => act(what, (st) => ({ ...st, leads: patch(st.leads, (x) => x.id === l.id, fn) }));
  const card = (l: Lead) => (
    <button type="button" key={l.id} onClick={() => setOpen(l)} className="w-full rounded-lg border border-[#e2d9cb] bg-white p-3 text-left hover:border-green/40">
      <p className="text-[14.5px] font-medium text-ink">{l.company}</p>
      <p className="text-[13px] text-ink-mute">{l.type} · {l.needs}</p>
      <p className={cx("mt-2 text-[12.5px]", l.owner ? "text-ink-soft" : "font-medium text-[#8f2f22]")}>{l.owner ?? "No owner yet"}</p>
      {l.nextStep && <p className="mt-0.5 text-[12.5px] text-ink-mute">Next: {l.nextStep}</p>}
    </button>
  );
  return (
    <>
      <PageHead title="Wholesale" lede="Business enquiries from shops, spas and practitioners. Every lead has an owner and a next step."
        actions={<LocalTabs label="Layout" value={mode} onChange={setMode} tabs={[{ value: "board", label: "Board" }, { value: "table", label: "Table" }]} />} />
      <QueryTabs param="view" label="Lead filter" tabs={[{ value: "all", label: "All leads", count: s.leads.length }, { value: "unassigned", label: "No owner", count: s.leads.filter((l) => !l.owner).length }]} />
      <div className="mb-4"><FilterBox value={q} onChange={setQ} placeholder="Company, contact or need" /></div>
      {mode === "board" ? (
        <div className="adm-scroll relative -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="region" aria-label="Leads board" tabIndex={0}>
          <div className="grid min-w-[1050px] grid-cols-5 gap-3">
            {STAGES.map((st) => (
              <section key={st} aria-label={st} className="rounded-xl bg-[#ebe4d8] p-2.5">
                <h2 className="mb-2 flex items-center justify-between px-1 text-[13.5px] font-medium capitalize text-green">{st}<span className="text-ink-mute">{leads.filter((l) => l.status === st).length}</span></h2>
                <div className="space-y-2">{leads.filter((l) => l.status === st).map(card)}</div>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <Panel pad={false}>
          <Table label="Wholesale leads" minWidth={900}>
            <thead><tr><Th>Company</Th><Th>Contact</Th><Th>Need</Th><Th>Stage</Th><Th>Owner</Th><Th>Next step</Th><Th>Received</Th></tr></thead>
            <tbody>{leads.map((l) => (
              <tr key={l.id} className={tr}>
                <td className={td}><button type="button" onClick={() => setOpen(l)} className="text-left font-medium text-green underline-offset-4 hover:underline">{l.company}</button></td>
                <td className={td}>{l.contact}<span className="block text-[12.5px] text-ink-mute">{l.email}</span></td>
                <td className={cx(td, "text-ink-soft")}>{l.needs}</td><td className={td}><Chip status={l.status} /></td>
                <td className={td}>{l.owner ?? <span className="text-[#8f2f22]">No owner</span>}</td><td className={cx(td, "text-ink-soft")}>{l.nextStep ?? "—"}</td><td className={cx(td, "whitespace-nowrap")}>{fdate(l.at)}</td>
              </tr>
            ))}</tbody>
          </Table>
        </Panel>
      )}
      {leads.length === 0 && <Empty>No leads in this view.</Empty>}

      <Dialog open={!!cur} onClose={() => setOpen(null)} title={cur?.company ?? ""} wide>
        {cur && <>
          <p className="text-[14.5px] text-ink-soft">{cur.contact} · <a className="text-green underline underline-offset-4" href={`mailto:${cur.email}`}>{cur.email}</a> · {cur.type} · received {fdate(cur.at)}</p>
          <p className="text-[14.5px]">Needs: {cur.needs}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Select label="Stage" value={cur.status} onChange={(e) => upd(cur, `Moved ${cur.company} to ${e.target.value}`, (x) => ({ ...x, status: e.target.value as Lead["status"] }))} options={STAGES.map((x) => [x, x[0].toUpperCase() + x.slice(1)] as [string, string])} />
            <Select label="Owner" value={cur.owner ?? ""} onChange={(e) => upd(cur, `Assigned ${cur.company} to ${e.target.value || "nobody"}`, (x) => ({ ...x, owner: e.target.value || null, status: x.status === "new" && e.target.value ? "contacted" : x.status }))} options={[["", "No owner"], ...OWNERS]} />
            <Input label="Next step" defaultValue={cur.nextStep ?? ""} key={cur.id + (cur.nextStep ?? "")} onBlur={(e) => e.target.value !== (cur.nextStep ?? "") && upd(cur, `Set next step for ${cur.company}`, (x) => ({ ...x, nextStep: e.target.value || null }))} />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between"><h3 className="text-[14px] font-medium text-green">Quote history</h3><Btn small kind="primary" onClick={() => { setQuote({ amount: "", items: cur.needs, valid: "2027-01-31" }); setQuoting(true); }}>Create quote</Btn></div>
            {cur.quotes.length ? (
              <ul className="divide-y divide-[#efe8dc] rounded-lg border border-[#e2d9cb] text-[14px]">
                {cur.quotes.map((x) => <li key={x.ref} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"><span className="font-medium">{x.ref}</span><span>{usd(x.amountUsd)}</span><span className="text-ink-mute">{fdate(x.at)}</span><Chip status={x.status} /></li>)}
              </ul>
            ) : <p className="text-[14px] text-ink-mute">No quotes yet.</p>}
          </div>
        </>}
      </Dialog>
      <Dialog open={quoting} onClose={() => setQuoting(false)} title={`Quote for ${cur?.company ?? ""}`}
        footer={<><Btn onClick={() => setQuoting(false)}>Cancel</Btn><Btn kind="primary" disabled={!(Number(quote.amount) > 0)} onClick={() => {
          if (!cur) return;
          const ref = `Q-${2650 + s.leads.reduce((t, l) => t + l.quotes.length, 0)}`;
          upd(cur, `Sent quote ${ref} (${usd(Number(quote.amount))}) to ${cur.company}`, (x) => ({ ...x, status: "quoted", nextStep: "Follow up on quote", quotes: [{ at: new Date().toISOString().slice(0, 10), ref, amountUsd: Number(quote.amount), status: "sent" }, ...x.quotes] }));
          setQuoting(false);
        }}>Send quote</Btn></>}>
        <TextArea label="Products and quantities" value={quote.items} onChange={(e) => setQuote({ ...quote, items: e.target.value })} />
        <Input label="Quote total (US$)" type="number" step="0.01" min="0" value={quote.amount} onChange={(e) => setQuote({ ...quote, amount: e.target.value })} hint={Number(quote.amount) > 0 ? `${usd(Number(quote.amount))} · ${xcd(Number(quote.amount))}` : undefined} />
        <Input label="Valid until" type="date" value={quote.valid} onChange={(e) => setQuote({ ...quote, valid: e.target.value })} />
        <Note>In the preview the quote is not emailed.</Note>
      </Dialog>
    </>
  );
}
