import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { paymentLabel, fulfilmentLabel } from "@shared/admin/model";
import { customers, customerById, planBalance, usd } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin, type State } from "../store";
import { Btn, Card, Chip, DataTable, Dl, FilterInput, Notice, PageHead, RowLink, Section, Select, Stat, Toolbar, fmtDate, useParam, type Col } from "../ui";
import NotFound from "./NotFound";

/** One customer, assembled from live preview state. Consultation notes are never part of it. */
function recordFor(s: State, id: string) {
  const c = customerById(id);
  const orders = s.orders.filter((o) => o.customerId === id && !o.isTest);
  const plans = s.plans.filter((p) => p.customerId === id && !p.isTest);
  const bookings = s.bookings.filter((b) => b.customerId === id);
  const spent = orders.filter((o) => o.payment === "paid" || o.payment === "partially_refunded").reduce((n, o) => n + o.totalUsd - o.refundedUsd, 0);
  return {
    c, orders, plans, bookings, carts: s.carts.filter((x) => x.customerId === id), school: s.students.filter((x) => x.customerId === id),
    spent, balance: plans.filter((p) => p.status !== "cancelled").reduce((n, p) => n + planBalance(p), 0),
    last: orders.map((o) => o.createdAt).sort().pop() ?? null,
  };
}
type Rec = ReturnType<typeof recordFor>;
const COUNTRY: Record<string, string> = { LC: "Saint Lucia", JM: "Jamaica", US: "United States", CA: "Canada", GB: "United Kingdom", TT: "Trinidad and Tobago", BB: "Barbados" };

export default function Customers() {
  const { s } = useAdmin();
  const [q, setQ] = useState("");
  const [country, setCountry] = useParam("country", "any");
  const all = useMemo(() => customers.map((c) => recordFor(s, c.id)), [s]);
  const rows = all.filter((r) => (country === "any" || r.c.country === country) && (!q || `${r.c.name} ${r.c.email} ${r.c.city}`.toLowerCase().includes(q.toLowerCase())));
  const cols: Col<Rec>[] = [
    { key: "n", label: "Name", sort: (r) => r.c.name, cell: (r) => <RowLink to={`/admin/customers/${r.c.id}`} sub={r.c.email}>{r.c.name}</RowLink> },
    { key: "loc", label: "Location", sort: (r) => r.c.country + r.c.city, cell: (r) => <span className="text-[13.5px]">{r.c.city}, {r.c.country}</span> },
    { key: "sp", label: "Total spent", right: true, sort: (r) => r.spent, cell: (r) => <span className="font-mono">{usd(r.spent)}</span> },
    { key: "bal", label: "Balance owed", right: true, sort: (r) => r.balance, cell: (r) => <span className={`font-mono ${r.balance > 0 ? "font-semibold" : "text-ink-mute"}`}>{usd(r.balance)}</span> },
    { key: "last", label: "Last order", sort: (r) => r.last ?? "", cell: (r) => <span className="font-mono text-[12.5px]">{fmtDate(r.last)}</span> },
    { key: "bk", label: "Bookings", right: true, sort: (r) => r.bookings.length, cell: (r) => <span className="font-mono">{r.bookings.length}</span> },
    { key: "con", label: "Consent", cell: (r) => <span className="flex gap-1"><Chip tone={r.c.consent.email ? "good" : "neutral"}>Email {r.c.consent.email ? "yes" : "no"}</Chip><Chip tone={r.c.consent.whatsapp ? "good" : "neutral"}>WA {r.c.consent.whatsapp ? "yes" : "no"}</Chip></span> },
  ];
  return (
    <>
      <PageHead code="No. 15" group="Customers" title="Customers" intro="One record per person: orders, plans, bookings, school and consent together. Sample people with example.com addresses." />
      <Toolbar>
        <FilterInput value={q} onChange={setQ} placeholder="Name, email or city" />
        <Select label="Country" value={country} onChange={(e) => setCountry(e.target.value)} options={[["any", "All countries"], ...Object.entries(COUNTRY)]} className="w-[200px]" />
      </Toolbar>
      <DataTable caption="Customers" rows={rows} cols={cols} rowKey={(r) => r.c.id} initialSort={{ key: "sp", dir: -1 }} pageSize={25} />
    </>
  );
}

export function CustomerRecord() {
  const { id } = useParams();
  const { s, done } = useAdmin();
  if (!id || !customers.some((c) => c.id === id)) return <NotFound what="This customer" back="/admin/customers" />;
  const r = recordFor(s, id);
  const { c } = r;
  const messages = [
    ...r.orders.slice(0, 3).map((o) => ({ at: o.createdAt, ch: "Email", text: `Order confirmation ${o.number}` })),
    ...r.carts.filter((x) => x.remindersSent).map((x) => ({ at: x.at, ch: "Email", text: `Cart reminder (${x.remindersSent})` })),
    ...r.plans.filter((p) => p.remindersSent).map((p) => ({ at: p.nextDue ?? p.payments[0]?.at ?? "", ch: "Email", text: `Instalment reminder for ${p.item}` })),
  ].sort((a, b) => b.at.localeCompare(a.at));
  return (
    <>
      <p className="mb-3 text-[14px]"><Link to="/admin/customers" className="inline-flex items-center gap-1.5 underline underline-offset-4"><Icon.back className="h-4 w-4" />All customers</Link></p>
      <PageHead code="No. 15" group="Customers" title={c.name} intro={<>{c.city}, {COUNTRY[c.country] ?? c.country} · customer since {fmtDate(c.since)} · {c.email} · <span className="whitespace-nowrap">{c.phone}</span></>}
        actions={<>
          <Btn onClick={() => done(`Opened email to ${c.name}`, "Email draft opened", "Preview only: nothing is sent.")}><Icon.mail className="h-4 w-4" />Email</Btn>
          <Btn disabled={!c.consent.whatsapp} title={c.consent.whatsapp ? undefined : "No WhatsApp consent"} onClick={() => done(`Opened WhatsApp to ${c.name}`, "WhatsApp chat opened", "Preview only: nothing is sent.")}><Icon.whatsapp className="h-4 w-4" />WhatsApp</Btn>
          <Btn onClick={() => done(`Called ${c.name}`, "Calling from your phone", "Preview only.")}><Icon.phone className="h-4 w-4" />Call</Btn>
        </>} />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total spent" value={usd(r.spent)} note="Paid orders, net of refunds." />
        <Stat label="Balance owed" value={usd(r.balance)} tone={r.balance > 0 ? "bad" : undefined} note={`${r.plans.length} payment plan(s).`} />
        <Stat label="Orders" value={r.orders.length} note={r.last ? `Last ${fmtDate(r.last)}` : "None yet"} />
        <Stat label="Bookings" value={r.bookings.length} note="Consultations and retreats." />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="Orders" id="h-o">
          <Card><ul className="divide-y divide-ink/10">
            {r.orders.map((o) => <li key={o.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5"><RowLink to={`/admin/orders/${o.number}`}>{o.number}</RowLink><span className="font-mono text-[12.5px] text-ink-soft">{fmtDate(o.createdAt)}</span><span className="flex-1" /><span className="font-mono text-[13.5px]">{usd(o.totalUsd)}</span><Chip status={paymentLabel[o.payment]}>{paymentLabel[o.payment]}</Chip><Chip status={fulfilmentLabel[o.fulfilment]}>{fulfilmentLabel[o.fulfilment]}</Chip></li>)}
            {r.orders.length === 0 && <li className="px-4 py-4 text-ink-soft">No orders.</li>}
          </ul></Card>
        </Section>
        <Section title="Payment plans and balances" id="h-p">
          <Card><ul className="divide-y divide-ink/10">
            {r.plans.map((p) => <li key={p.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5"><RowLink to={`/admin/payment-plans/${p.id}`}>{p.item}</RowLink><span className="flex-1" /><span className="font-mono text-[13px]">{usd(planBalance(p))} left of {usd(p.totalUsd)}</span><Chip status={p.status}>{p.status}</Chip></li>)}
            {r.plans.length === 0 && <li className="px-4 py-4 text-ink-soft">No payment plans.</li>}
          </ul></Card>
        </Section>
        <Section title="Bookings" id="h-b">
          <Card><ul className="divide-y divide-ink/10">
            {r.bookings.map((b) => <li key={b.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5"><span className="text-[14.5px]">{b.title}</span><span className="font-mono text-[12.5px] text-ink-soft">{fmtDate(b.start)}</span><span className="flex-1" /><Chip status={b.status}>{b.status.replace(/_/g, " ")}</Chip></li>)}
            {r.bookings.length === 0 && <li className="px-4 py-4 text-ink-soft">No bookings.</li>}
          </ul></Card>
          <div className="mt-3"><Notice tone="lock">Consultation notes are kept separately with restricted access and are not part of this record.</Notice></div>
        </Section>
        <Section title="School, carts and consent" id="h-s">
          <Card className="p-4">
            <Dl items={[
              ["School", r.school.length ? r.school.map((x) => `${x.status} · ${x.modulesDone}/${x.modulesTotal} modules · ${usd(x.feeUsd - x.paidUsd)} owed`).join("; ") : "Not a student"],
              ["Abandoned carts", r.carts.length ? r.carts.map((x) => `${usd(x.valueUsd)} (${x.status})`).join(", ") : "None"],
              ["Email marketing", c.consent.email ? "Agreed" : "Not agreed"],
              ["WhatsApp messages", c.consent.whatsapp ? "Agreed" : "Not agreed"],
            ]} />
          </Card>
        </Section>
      </div>
      <Section title="Messages sent" id="h-m">
        <Card><ul className="divide-y divide-ink/10">
          {messages.map((m, i) => <li key={i} className="flex items-center gap-3 px-4 py-2.5 text-[14.5px]"><span className="w-[110px] font-mono text-[12.5px] text-ink-soft">{fmtDate(m.at)}</span><Chip tone="neutral">{m.ch}</Chip><span>{m.text}</span></li>)}
          {messages.length === 0 && <li className="px-4 py-4 text-ink-soft">No messages on record.</li>}
        </ul></Card>
      </Section>
    </>
  );
}
