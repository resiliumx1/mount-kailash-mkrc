import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { planBalance, type Customer } from "@shared/admin/sample";
import { useAdmin, patch, type Data } from "../store";
import { Btn, Chip, DL, EmptyRow, FilterBox, Note, PageHeader, Panel, Select, SortTh, TableWrap, Toggle, Toolbar, cx, fmtDate, td, th, useSorted, usd, xcd, type Sort } from "../ui";
import { Icon, WhatsAppIcon } from "../../components/Icon";

const COUNTRY: Record<string, string> = { LC: "Saint Lucia", JM: "Jamaica", US: "United States", CA: "Canada", GB: "United Kingdom", TT: "Trinidad and Tobago", BB: "Barbados" };
export function recordFor(d: Data, id: string) {
  const customer = d.customers.find((c) => c.id === id)!;
  const orders = d.orders.filter((o) => o.customerId === id && !o.isTest);
  const plans = d.plans.filter((p) => p.customerId === id && !p.isTest);
  const bookings = d.bookings.filter((b) => b.customerId === id);
  const carts = d.carts.filter((c) => c.customerId === id);
  const school = d.students.filter((s) => s.customerId === id);
  const spent = orders.filter((o) => o.payment === "paid" || o.payment === "partially_refunded").reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  const balance = plans.filter((p) => p.status !== "cancelled").reduce((s, p) => s + planBalance(p), 0);
  const last = orders.map((o) => o.createdAt).sort().pop() ?? null;
  return { customer, orders, plans, bookings, carts, school, spent, balance, last };
}

export function CustomersPage() {
  const { data } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("any");
  const [sort, setSort] = useState<Sort>({ key: "spent", dir: "desc" });
  const all = useMemo(() => data.customers.map((c) => recordFor(data, c.id)), [data]);
  const rows = all.filter((r) => (country === "any" || r.customer.country === country) && (!q.trim() || (r.customer.name + r.customer.email + r.customer.city).toLowerCase().includes(q.trim().toLowerCase())));
  const sorted = useSorted(rows, sort, { name: (r) => r.customer.name, spent: (r) => r.spent, balance: (r) => r.balance, last: (r) => r.last ?? "", bookings: (r) => r.bookings.length });
  return (
    <>
      <PageHeader title="Customers" desc={`${data.customers.length} sample customers. One record per person: orders, balances, bookings, school and consent together.`} />
      <Toolbar>
        <FilterBox label="Filter customers" value={q} onChange={setQ} placeholder="Name, email or town" />
        <Select label="Country" value={country} onChange={setCountry} options={[["any", "All countries"], ...Object.entries(COUNTRY)]} />
      </Toolbar>
      <TableWrap label="Customers" minWidth={960}>
        <thead><tr>
          <SortTh label="Name" k="name" sort={sort} setSort={setSort} />
          <th scope="col" className={th}>Location</th>
          <SortTh label="Total spent" k="spent" sort={sort} setSort={setSort} className="text-right" />
          <SortTh label="Balance owed" k="balance" sort={sort} setSort={setSort} className="text-right" />
          <SortTh label="Last order" k="last" sort={sort} setSort={setSort} />
          <SortTh label="Bookings" k="bookings" sort={sort} setSort={setSort} className="text-right" />
          <th scope="col" className={th}>Consent</th>
        </tr></thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.customer.id} className="cursor-pointer hover:bg-[#fbf9f6]" onClick={(e) => { if (!(e.target as HTMLElement).closest("a")) nav(`/admin/customers/${r.customer.id}`); }}>
              <td className={td}><Link to={`/admin/customers/${r.customer.id}`} className="font-medium text-deep no-underline hover:underline">{r.customer.name}</Link><span className="block text-[12px] text-muted">{r.customer.email}</span></td>
              <td className={td}>{r.customer.city}<span className="block text-[12px] text-muted">{COUNTRY[r.customer.country]}</span></td>
              <td className={cx(td, "text-right")}>{usd(r.spent)}</td>
              <td className={cx(td, "text-right")}>{r.balance > 0 ? <span className="font-medium text-[#7f5300]">{usd(r.balance)}</span> : <span className="text-muted">{usd(0)}</span>}</td>
              <td className={cx(td, "whitespace-nowrap")}>{fmtDate(r.last)}</td>
              <td className={cx(td, "text-right")}>{r.bookings.length}</td>
              <td className={td}><span className="flex gap-1">{r.customer.consent.email && <Chip tone="good">Email</Chip>}{r.customer.consent.whatsapp && <Chip tone="good">WhatsApp</Chip>}{!r.customer.consent.email && !r.customer.consent.whatsapp && <Chip tone="neutral">None</Chip>}</span></td>
            </tr>
          ))}
          {!sorted.length && <EmptyRow cols={7}>No customers match.</EmptyRow>}
        </tbody>
      </TableWrap>
    </>
  );
}

export function CustomerRecord() {
  const { id = "" } = useParams();
  const { data, act, notify } = useAdmin();
  if (!data.customers.some((c) => c.id === id)) return <><PageHeader title="Customer not found" back={{ to: "/admin/customers", label: "All customers" }} /></>;
  const r = recordFor(data, id);
  const c = r.customer;
  const setConsent = (k: keyof Customer["consent"], v: boolean) => act("customers", patch<Customer>(c.id, { consent: { ...c.consent, [k]: v } }), { log: `${v ? "Recorded" : "Withdrew"} ${k === "email" ? "email" : "WhatsApp"} consent for ${c.name}`, area: "Customers" });
  const messages = [
    ...r.orders.map((o) => ({ at: o.createdAt, text: `Order confirmation for ${o.number}`, ch: "Email" })),
    ...r.orders.filter((o) => o.fulfilment === "dispatched" || o.fulfilment === "delivered").map((o) => ({ at: o.timeline[o.timeline.length - 1].at, text: `Dispatch notice for ${o.number}`, ch: "Email" })),
    ...r.carts.filter((x) => x.remindersSent > 0).map((x) => ({ at: x.at, text: `Cart reminder (${x.remindersSent} sent)`, ch: c.consent.email ? "Email" : "WhatsApp" })),
    ...r.plans.filter((p) => p.remindersSent > 0).map((p) => ({ at: p.nextDue ?? p.payments[0].at, text: `Payment reminder for ${p.item} (${p.remindersSent} sent)`, ch: "Email" })),
  ].sort((a, b) => b.at.localeCompare(a.at));
  const contact = (how: string) => notify(`${how} opens here in the live admin`, `Preview: nothing was sent to ${c.name}.`);
  return (
    <>
      <PageHeader title={c.name} back={{ to: "/admin/customers", label: "All customers" }} desc={`${c.city}, ${COUNTRY[c.country]} · customer since ${fmtDate(c.since)}`}
        actions={<>
          <Btn onClick={() => contact("Email")} disabled={!c.consent.email} title={c.consent.email ? undefined : "No email consent"}><Icon name="mail" size={17} />Email</Btn>
          <Btn onClick={() => contact("WhatsApp")} disabled={!c.consent.whatsapp} title={c.consent.whatsapp ? undefined : "No WhatsApp consent"}><WhatsAppIcon size={17} />WhatsApp</Btn>
          <Btn onClick={() => contact("Calling")}><Icon name="phone" size={17} />Call</Btn>
        </>} />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total spent", usd(r.spent), xcd(r.spent)], ["Balance owed", usd(r.balance), `${r.plans.filter((p) => p.status !== "completed" && p.status !== "cancelled").length} open plans`], ["Orders", String(r.orders.length), r.last ? `Last ${fmtDate(r.last)}` : "None yet"], ["Bookings", String(r.bookings.length), `${r.school.length ? "School student" : "Not in the school"}`]].map(([k, v, n]) => (
          <div key={k} className="rounded-2xl border border-line bg-white p-4"><p className="m-0 text-[13px] text-muted">{k}</p><p className="m-0 text-[22px]">{v}</p><p className="m-0 text-[13px] text-muted">{n}</p></div>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title={`Orders (${r.orders.length})`} pad={false} id="c-orders">
            <TableWrap label="Orders" minWidth={560}>
              <thead><tr>{["Order", "Date", "Total", "Payment", "Fulfilment"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
              <tbody>
                {r.orders.map((o) => <tr key={o.id}><td className={td}><Link to={`/admin/orders/${o.number}`} className="text-deep underline decoration-line underline-offset-4">{o.number}</Link></td><td className={td}>{fmtDate(o.createdAt)}</td><td className={td}>{usd(o.totalUsd)}</td><td className={td}><Chip>{paymentLabel[o.payment]}</Chip></td><td className={td}><Chip>{fulfilmentLabel[o.fulfilment]}</Chip></td></tr>)}
                {!r.orders.length && <EmptyRow cols={5}>No orders yet.</EmptyRow>}
              </tbody>
            </TableWrap>
          </Panel>
          <Panel title="Payment plans and balances" id="c-plans">
            {r.plans.length ? <ul className="m-0 list-none p-0">{r.plans.map((p) => <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-2.5 last:border-0"><Link to={`/admin/payment-plans?status=${p.status}&plan=${p.id}`} className="text-deep">{p.item}</Link><span className="flex items-center gap-2 text-[14px]">{usd(p.paidUsd)} of {usd(p.totalUsd)}<Chip>{p.status[0].toUpperCase() + p.status.slice(1)}</Chip></span></li>)}</ul> : <p className="m-0 text-muted">No payment plans.</p>}
          </Panel>
          <Panel title="Bookings" id="c-bk">
            {r.bookings.length ? <ul className="m-0 list-none p-0">{r.bookings.map((b) => <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-2.5 last:border-0"><span>{b.kind}: {b.title}<span className="block text-[13px] text-muted">{fmtDate(b.start, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}{b.packageSession ? ` · ${b.packageSession}` : ""}</span></span><Chip>{b.status === "pending_payment" ? "Awaiting payment" : b.status === "no_show" ? "No-show" : b.status[0].toUpperCase() + b.status.slice(1)}</Chip></li>)}</ul> : <p className="m-0 text-muted">No bookings.</p>}
            <div className="mt-3"><Note>Consultation notes are kept separately with restricted access.</Note></div>
          </Panel>
          {(r.school.length > 0 || r.carts.length > 0) && (
            <Panel title="School and carts" id="c-more">
              {r.school.map((s) => <p key={s.id} className="m-0 mb-2">School: <Chip>{s.status[0].toUpperCase() + s.status.slice(1)}</Chip> {s.cohort}, fees {usd(s.paidUsd)} of {usd(s.feeUsd)}</p>)}
              {r.carts.map((x) => <p key={x.id} className="m-0 mb-2">Cart left {fmtDate(x.at)}: {usd(x.valueUsd)} <Chip>{x.status[0].toUpperCase() + x.status.slice(1)}</Chip></p>)}
            </Panel>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title="Contact details" id="c-contact"><DL rows={[["Email", c.email], ["Phone", c.phone], ["Town", c.city], ["Country", COUNTRY[c.country]]]} /></Panel>
          <Panel title="Consent" id="c-consent">
            <div className="flex flex-col gap-2">
              <Toggle checked={c.consent.email} onChange={(v) => setConsent("email", v)} label="Email updates and reminders" />
              <Toggle checked={c.consent.whatsapp} onChange={(v) => setConsent("whatsapp", v)} label="WhatsApp messages" />
            </div>
            <p className="m-0 mt-3 text-[13px] text-muted">Reminders are only offered on channels switched on here.</p>
          </Panel>
          <Panel title={`Messages (${messages.length})`} id="c-msg">
            {messages.length ? <ul className="m-0 list-none p-0">{messages.slice(0, 10).map((m, i) => <li key={i} className="border-b border-line py-2 text-[14px] last:border-0">{m.text}<span className="block text-[12px] text-muted">{m.ch} · {fmtDate(m.at)}</span></li>)}</ul> : <p className="m-0 text-muted">No messages yet.</p>}
          </Panel>
        </div>
      </div>
    </>
  );
}
