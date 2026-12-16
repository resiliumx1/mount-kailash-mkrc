import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { customers, planBalance } from "@shared/admin/sample";
import { site } from "@shared/lib/site";
import { useAdmin } from "../store";
import { customerRec } from "../derive";
import { Chip, Empty, FilterBox, Ico, Note, PageHead, Panel, Select, Stat, Table, Th, btn, cx, fdate, sortBy, td, tr, useSort, usd } from "../ui";

export default function Customers() {
  const { s } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("any");
  const [consent, setConsent] = useState("any");
  const { sort, toggle } = useSort({ key: "spent", dir: -1 });
  const list = useMemo(() => customers.map((c) => customerRec(s, c.id)), [s]);
  const rows = sortBy(list.filter((r) => {
    const c = r.customer, t = q.trim().toLowerCase();
    return (!t || c.name.toLowerCase().includes(t) || c.email.includes(t) || c.city.toLowerCase().includes(t))
      && (country === "any" || c.country === country)
      && (consent === "any" || (consent === "email" ? c.consent.email : consent === "whatsapp" ? c.consent.whatsapp : !c.consent.email && !c.consent.whatsapp));
  }), sort, (r, k) => k === "spent" ? r.spentUsd : k === "balance" ? r.balanceUsd : k === "name" ? r.customer.name : k === "last" ? r.lastOrder : k === "bookings" ? r.bookings.length : null);
  const countries = [...new Set(customers.map((c) => c.country))].sort();
  return (
    <>
      <PageHead title="Customers" lede="One record per person: orders, balances, bookings, school and consent together." />
      <Panel pad={false}>
        <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
          <FilterBox value={q} onChange={setQ} placeholder="Name, email or town" />
          <Select label="Country" value={country} onChange={(e) => setCountry(e.target.value)} options={[["any", "All countries"], ...countries]} className="w-[150px]" />
          <Select label="Consent" value={consent} onChange={(e) => setConsent(e.target.value)} options={[["any", "Any consent"], ["email", "Agreed to email"], ["whatsapp", "Agreed to WhatsApp"], ["none", "No consent"]]} className="w-[190px]" />
        </div>
        <Table label="Customers" minWidth={900}>
          <thead><tr><Th k="name" sort={sort} onSort={toggle}>Name</Th><Th>Location</Th><Th k="spent" sort={sort} onSort={toggle} right>Total spent</Th><Th k="balance" sort={sort} onSort={toggle} right>Balance owed</Th><Th k="last" sort={sort} onSort={toggle}>Last order</Th><Th k="bookings" sort={sort} onSort={toggle} right>Bookings</Th><Th>Consent</Th></tr></thead>
          <tbody>{rows.map((r) => {
            const c = r.customer;
            return (
              <tr key={c.id} className={cx(tr, "cursor-pointer")} onClick={(e) => { if (!(e.target as HTMLElement).closest("a")) nav(`/admin/customers/${c.id}`); }}>
                <td className={td}><Link to={`/admin/customers/${c.id}`} className="font-medium text-green underline-offset-4 hover:underline">{c.name}</Link><span className="block text-[12.5px] text-ink-mute">{c.email}</span></td>
                <td className={cx(td, "text-ink-soft")}>{c.city}, {c.country}</td>
                <td className={cx(td, "text-right")}>{usd(r.spentUsd)}</td>
                <td className={cx(td, "text-right", r.balanceUsd > 0 && "font-medium text-[#7a5415]")}>{r.balanceUsd > 0 ? usd(r.balanceUsd) : "—"}</td>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(r.lastOrder)}</td>
                <td className={cx(td, "text-right")}>{r.bookings.length || "—"}</td>
                <td className={cx(td, "whitespace-nowrap text-[13px]")}>{[c.consent.email && "Email", c.consent.whatsapp && "WhatsApp"].filter(Boolean).join(", ") || <span className="text-ink-mute">None</span>}</td>
              </tr>
            );
          })}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No customers match.</Empty>}
        <p className="border-t border-[#ebe3d6] px-4 py-3 text-[13px] text-ink-mute">{rows.length} of {customers.length} customers. Totals count paid orders only, net of refunds; test orders excluded.</p>
      </Panel>
    </>
  );
}

export function CustomerRecord() {
  const { id = "" } = useParams();
  const { s } = useAdmin();
  if (!customers.some((c) => c.id === id)) return <><PageHead title="Customer not found" back={{ to: "/admin/customers", label: "All customers" }} /><Empty>No customer “{id}”.</Empty></>;
  const r = customerRec(s, id);
  const c = r.customer;
  const real = r.orders.filter((o) => !o.isTest);
  return (
    <>
      <PageHead title={c.name} back={{ to: "/admin/customers", label: "All customers" }} lede={`${c.city}, ${c.country} · customer since ${fdate(c.since)}`}
        actions={<>
          <a href={`mailto:${c.email}`} className={btn("quiet")}>Email</a>
          <a href={`tel:${c.phone.replace(/\s/g, "")}`} className={btn("quiet")}>Call</a>
          {c.consent.whatsapp && <a href={site.whatsappLink(`Hello ${c.name.split(" ")[0]}`)} target="_blank" rel="noreferrer" className={btn("quiet")}>WhatsApp {Ico.ext()}</a>}
        </>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total spent" value={usd(r.spentUsd)} note={`${real.length} order${real.length === 1 ? "" : "s"}`} />
        <Stat label="Balance owed" value={usd(r.balanceUsd)} tone={r.balanceUsd > 0 ? "warn" : undefined} note={`${r.plans.length} payment plan${r.plans.length === 1 ? "" : "s"}`} />
        <Stat label="Bookings" value={r.bookings.length} />
        <Stat label="Consent" value={<span className="text-[16px]">Email {c.consent.email ? "yes" : "no"} · WhatsApp {c.consent.whatsapp ? "yes" : "no"}</span>} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel title="Orders" pad={false}>
            {r.orders.length ? (
              <Table label="Customer orders" minWidth={600}>
                <thead><tr><Th>Order</Th><Th>Date</Th><Th right>Total</Th><Th>Payment</Th><Th>Fulfilment</Th></tr></thead>
                <tbody>{r.orders.map((o) => (
                  <tr key={o.id} className={tr}>
                    <td className={td}><Link to={`/admin/orders/${o.number}`} className="font-medium text-green underline-offset-4 hover:underline">{o.number}</Link>{o.isTest && <span className="ml-2"><Chip tone="neutral">Test</Chip></span>}</td>
                    <td className={td}>{fdate(o.createdAt)}</td><td className={cx(td, "text-right")}>{usd(o.totalUsd)}</td>
                    <td className={td}><Chip status={paymentLabel[o.payment]} /></td><td className={td}><Chip status={fulfilmentLabel[o.fulfilment]} /></td>
                  </tr>
                ))}</tbody>
              </Table>
            ) : <Empty>No orders.</Empty>}
          </Panel>
          <Panel title="Payment plans and balances" pad={false}>
            {r.plans.length ? (
              <Table label="Customer plans" minWidth={560}>
                <thead><tr><Th>Item</Th><Th>Status</Th><Th right>Paid</Th><Th right>Balance</Th><Th>Next due</Th></tr></thead>
                <tbody>{r.plans.map((p) => (
                  <tr key={p.id} className={tr}><td className={td}><Link to={`/admin/payment-plans?status=${p.status}`} className="text-green underline-offset-4 hover:underline">{p.item}</Link></td><td className={td}><Chip status={p.status} /></td><td className={cx(td, "text-right")}>{usd(p.paidUsd)}</td><td className={cx(td, "text-right")}>{usd(planBalance(p))}</td><td className={td}>{fdate(p.nextDue)}</td></tr>
                ))}</tbody>
              </Table>
            ) : <Empty>No payment plans.</Empty>}
          </Panel>
          <Panel title="Bookings" pad={false}>
            {r.bookings.length ? (
              <ul className="divide-y divide-[#efe8dc]">{r.bookings.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5"><span className="text-[14.5px]">{b.kind}: {b.title}<span className="block text-[13px] text-ink-mute">{fdate(b.start)}{b.packageSession ? ` · ${b.packageSession}` : ""}</span></span><Chip status={b.status} /></li>
              ))}</ul>
            ) : <Empty>No bookings.</Empty>}
            <div className="border-t border-[#ebe3d6] px-4 py-3 sm:px-5"><p className="flex items-center gap-2 text-[13px] text-ink-mute">{Ico.lock()} Consultation notes are kept separately with restricted access.</p></div>
          </Panel>
        </div>
        <div className="space-y-6">
          <Panel title="Contact">
            <p className="text-[14.5px] leading-relaxed">{c.email}<br />{c.phone}<br />{c.city}, {c.country}</p>
          </Panel>
          <Panel title="School">
            {r.school.length ? r.school.map((x) => <div key={x.id} className="flex items-center justify-between gap-2 text-[14.5px]"><span>{x.cohort}</span><Chip status={x.status} /></div>) : <p className="text-[14px] text-ink-mute">Not a student.</p>}
          </Panel>
          <Panel title="Abandoned carts">
            {r.carts.length ? <ul className="space-y-2 text-[14px]">{r.carts.map((x) => <li key={x.id} className="flex items-center justify-between gap-2"><span>{fdate(x.at)} · {usd(x.valueUsd)}</span><Chip status={x.status} /></li>)}</ul> : <p className="text-[14px] text-ink-mute">None.</p>}
          </Panel>
          <Panel title="Messages">
            <ul className="space-y-3 text-[14px]">
              {real.slice(0, 3).map((o) => <li key={o.id}><p>Order confirmation for {o.number}</p><p className="text-[12.5px] text-ink-mute">Email · {fdate(o.createdAt)} · delivered (sample)</p></li>)}
              {r.carts.filter((x) => x.remindersSent > 0).map((x) => <li key={x.id}><p>Cart reminder ({x.remindersSent})</p><p className="text-[12.5px] text-ink-mute">Email · {fdate(x.at)} (sample)</p></li>)}
              {real.length === 0 && r.carts.length === 0 && <li className="text-ink-mute">No messages yet.</li>}
            </ul>
          </Panel>
          {!c.consent.email && !c.consent.whatsapp && <Note tone="warn">This customer has not agreed to marketing. Send only messages about their own orders and bookings.</Note>}
        </div>
      </div>
    </>
  );
}
