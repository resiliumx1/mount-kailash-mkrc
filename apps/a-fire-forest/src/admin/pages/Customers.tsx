import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fulfilmentLabel, paymentLabel } from "@shared/admin/model";
import { planBalance } from "@shared/admin/sample";
import { isPaid, useAdmin, type State } from "../store";
import { Button, Card, Empty, Filter, Kpi, Lock, Page, Status, Td, Th, TableWrap, fmtDate, fmtDateTime, plural, usd, useSort } from "../ui";

/** One person's whole relationship, computed from live preview state. */
function record(s: State, id: string) {
  const c = s.customers.find((x) => x.id === id);
  const orders = s.orders.filter((o) => o.customerId === id && !o.isTest);
  const plans = s.plans.filter((p) => p.customerId === id && !p.isTest);
  const bookings = s.bookings.filter((b) => b.customerId === id);
  const carts = s.carts.filter((x) => x.customerId === id);
  const school = s.students.filter((x) => x.customerId === id);
  const spent = orders.filter(isPaid).reduce((a, o) => a + o.totalUsd - o.refundedUsd, 0);
  const balance = plans.filter((p) => p.status !== "cancelled" && p.status !== "completed").reduce((a, p) => a + planBalance(p), 0);
  const last = orders.map((o) => o.createdAt).sort().pop() ?? null;
  return { c, orders, plans, bookings, carts, school, spent, balance, last };
}

export function Customers() {
  const { s } = useAdmin();
  const [q, setQ] = useState("");
  const all = s.customers.map((c) => record(s, c.id));
  const rows = all.filter((r) => !q || `${r.c!.name} ${r.c!.email} ${r.c!.city}`.toLowerCase().includes(q.toLowerCase()));
  const { sorted, SortTh } = useSort(rows, { name: (r) => r.c!.name, spent: (r) => r.spent, balance: (r) => r.balance, last: (r) => r.last ?? "" }, "spent", "desc");
  return (
    <Page title="Customers" sub={`${plural(s.customers.length, "person", "people")}. One record each, with orders, balances, bookings and consent together.`}>
      <Filter value={q} onChange={setQ} placeholder="Name, email or town" />
      <TableWrap caption="Customers" empty={sorted.length === 0 && <Empty>No customers match.</Empty>}>
        <thead><tr><SortTh k="name">Name</SortTh><Th>Location</Th><SortTh k="spent" right>Total spent</SortTh><SortTh k="balance" right>Balance owed</SortTh><SortTh k="last">Last order</SortTh><Th right>Bookings</Th><Th>Consent</Th></tr></thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.c!.id} className="hover:bg-hover">
              <Td className="whitespace-nowrap"><Link to={`/admin/customers/${r.c!.id}`} className="text-cream no-underline hover:text-flame">{r.c!.name}</Link><span className="block text-[12.5px] text-stone">{r.c!.email}</span></Td>
              <Td className="whitespace-nowrap text-ash">{r.c!.city}, {r.c!.country}</Td>
              <Td right>{usd(r.spent)}</Td>
              <Td right className={r.balance ? "text-flame" : "text-stone"}>{usd(r.balance)}</Td>
              <Td className="whitespace-nowrap text-ash">{fmtDate(r.last)}</Td>
              <Td right>{r.bookings.length}</Td>
              <Td className="whitespace-nowrap text-[13px]"><Consent email={r.c!.consent.email} whatsapp={r.c!.consent.whatsapp} /></Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </Page>
  );
}
const Consent = ({ email, whatsapp }: { email: boolean; whatsapp: boolean }) => (
  <span className="inline-flex gap-1.5"><Status tone={email ? "good" : "neutral"}>Email {email ? "yes" : "no"}</Status><Status tone={whatsapp ? "good" : "neutral"}>WhatsApp {whatsapp ? "yes" : "no"}</Status></span>
);

export function CustomerRecord() {
  const { id } = useParams();
  const { s, toast } = useAdmin();
  const r = record(s, id ?? "");
  const c = r.c;
  if (!c) return <Page title="Customer not found" back={{ to: "/admin/customers", label: "Customers" }}><p className="m-0 text-ash">No customer with that id.</p></Page>;
  const msgs = [
    ...r.orders.slice(0, 3).map((o) => ({ at: o.createdAt, text: `Order confirmation for ${o.number}`, ch: "Email" })),
    ...r.carts.filter((x) => x.remindersSent).map((x) => ({ at: x.at, text: `${plural(x.remindersSent, "cart reminder")}`, ch: c.consent.email ? "Email" : "WhatsApp" })),
    ...r.plans.filter((p) => p.remindersSent).map((p) => ({ at: p.nextDue ?? p.payments[0]?.at ?? "", text: `${plural(p.remindersSent, "payment reminder")} for ${p.item}`, ch: "Email" })),
  ].filter((m) => m.at).sort((a, b) => b.at.localeCompare(a.at));
  return (
    <Page title={c.name} back={{ to: "/admin/customers", label: "Customers" }} sub={<>{c.city}, {c.country} · customer since {fmtDate(c.since)} · {c.email} · {c.phone}</>}
      actions={<>
        <Button onClick={() => toast("Email opened in preview", `Would write to ${c.email} from the team inbox.`)}>Email</Button>
        <Button disabled={!c.consent.whatsapp} title={c.consent.whatsapp ? undefined : "No WhatsApp consent"} onClick={() => toast("WhatsApp opened in preview", "Nothing was sent.")}>WhatsApp</Button>
        <Button onClick={() => toast("Call logged in preview")}>Log a call</Button>
      </>}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Total spent" value={usd(r.spent)} hint="Paid orders, net of refunds" />
        <Kpi label="Balance owed" value={usd(r.balance)} hint={plural(r.plans.filter((p) => p.status === "active" || p.status === "overdue").length, "open plan")} />
        <Kpi label="Orders" value={r.orders.length} hint={`Last on ${fmtDate(r.last)}`} />
        <Kpi label="Bookings" value={r.bookings.length} hint="Consultations and retreats" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Orders" pad={false}>
          {r.orders.length === 0 ? <p className="m-0 p-4 text-[14px] text-ash">No orders.</p> : <TableWrap caption="Orders">
            <thead><tr><Th>Order</Th><Th>Date</Th><Th right>Total</Th><Th>Payment</Th><Th>Fulfilment</Th></tr></thead>
            <tbody>{r.orders.map((o) => <tr key={o.id}><Td className="whitespace-nowrap"><Link to={`/admin/orders/${o.number}`} className="link-u">{o.number}</Link></Td><Td className="whitespace-nowrap text-ash">{fmtDate(o.createdAt)}</Td><Td right>{usd(o.totalUsd)}</Td><Td><Status>{paymentLabel[o.payment]}</Status></Td><Td><Status>{fulfilmentLabel[o.fulfilment]}</Status></Td></tr>)}</tbody>
          </TableWrap>}
        </Card>
        <Card title="Payment plans and balances" pad={false}>
          {r.plans.length === 0 ? <p className="m-0 p-4 text-[14px] text-ash">No payment plans.</p> : <TableWrap caption="Payment plans">
            <thead><tr><Th>Item</Th><Th>Status</Th><Th right>Paid</Th><Th right>Balance</Th><Th>Next due</Th></tr></thead>
            <tbody>{r.plans.map((p) => <tr key={p.id}><Td>{p.item}</Td><Td><Status>{p.status[0].toUpperCase() + p.status.slice(1)}</Status></Td><Td right>{usd(p.paidUsd)}</Td><Td right>{usd(planBalance(p))}</Td><Td className="whitespace-nowrap">{fmtDate(p.nextDue)}</Td></tr>)}</tbody>
          </TableWrap>}
        </Card>
        <Card title="Bookings" pad={false}>
          {r.bookings.length === 0 ? <p className="m-0 p-4 text-[14px] text-ash">No bookings.</p> : <ul className="m-0 list-none p-0">{r.bookings.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 first:border-t-0"><span className="min-w-0"><span className="block text-[14px]">{b.title}</span><span className="block text-[13px] text-ash">{fmtDateTime(b.start)} · {b.mode}{b.packageSession ? ` · ${b.packageSession}` : ""}</span></span><Status>{b.status === "pending_payment" ? "Awaiting payment" : b.status === "no_show" ? "No-show" : b.status[0].toUpperCase() + b.status.slice(1)}</Status></li>
          ))}</ul>}
          <div className="border-t border-line p-4"><Lock>Consultation notes are kept separately with restricted access.</Lock></div>
        </Card>
        <div className="flex flex-col gap-6">
          <Card title="School">
            {r.school.length === 0 ? <p className="m-0 text-[14px] text-ash">Not a student.</p> : r.school.map((x) => <p key={x.id} className="m-0 text-[14px]">{x.cohort}: <Status>{x.status[0].toUpperCase() + x.status.slice(1)}</Status> · paid {usd(x.paidUsd)} of {usd(x.feeUsd)} · certificate {x.certificate}</p>)}
          </Card>
          <Card title="Abandoned carts">
            {r.carts.length === 0 ? <p className="m-0 text-[14px] text-ash">None.</p> : r.carts.map((x) => <p key={x.id} className="m-0 text-[14px]">{fmtDate(x.at)} · {usd(x.valueUsd)} · <Status>{x.status[0].toUpperCase() + x.status.slice(1)}</Status></p>)}
          </Card>
        </div>
      </div>
      <Card title="Consent and messages">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-[14px] text-body">Agreed to reminders and offers: <Consent email={c.consent.email} whatsapp={c.consent.whatsapp} /></div>
          {msgs.length === 0 ? <p className="m-0 text-[14px] text-ash">No messages sent.</p> : <ul className="m-0 list-none p-0">{msgs.map((m, i) => <li key={i} className="flex justify-between gap-3 border-t border-line py-2 text-[14px] first:border-t-0"><span>{m.text}</span><span className="shrink-0 text-ash">{m.ch} · {fmtDate(m.at)}</span></li>)}</ul>}
        </div>
      </Card>
    </Page>
  );
}
