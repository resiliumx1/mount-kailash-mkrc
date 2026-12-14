import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fmtDate, usd, useTitle } from "@/lib/hooks";
import { SAMPLE_EMAIL, orderCount, orderTotal, useSampleAccount, type SampleOrder } from "@/lib/sample";
import { MiniPlate } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { Icon, PreviewDone, PreviewRibbon, Stamp } from "@/components/ui";

const CARRIERS: Record<string, string> = {
  USPS: "https://tools.usps.com/go/TrackConfirmAction?tLabels=", UPS: "https://www.ups.com/track?tracknum=",
  FedEx: "https://www.fedex.com/fedextrack/?trknbr=", DHL: "https://www.dhl.com/en/express/tracking.html?AWB=",
};
export const STATUS: Record<string, [string, string]> = {
  processing: ["Being prepared", "border-sulfur bg-sulfur-soft"], shipped: ["Shipped", "border-moss text-moss"],
  delivered: ["Delivered", "border-ink bg-ink text-paper"], cancelled: ["Cancelled", "border-seal text-seal"],
};

export function ViewSwitch({ sample, base = "/account" }: { sample: boolean; base?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-center gap-3 border-y border-dashed border-ink/40 py-3">
      <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">Preview view</span>
      <div className="flex rounded-full border border-ink p-1" role="group" aria-label="Choose view">
        <Link to={base} aria-current={!sample ? "page" : undefined} className={`flex min-h-[40px] items-center rounded-full px-4 text-[14px] ${!sample ? "bg-ink text-paper" : ""}`}>Signed out</Link>
        <Link to={`${base}?view=sample`} aria-current={sample ? "page" : undefined} className={`flex min-h-[40px] items-center rounded-full px-4 text-[14px] ${sample ? "bg-ink text-paper" : ""}`}>Sample: signed in</Link>
      </div>
      {sample && <span className="font-mono text-[12px] text-seal">Sample data, not a real customer.</span>}
    </div>
  );
}

function Card({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return <div className={`border border-ink/25 p-6 sm:p-8 ${/\bbg-/.test(className) ? "" : "bg-card"} ${className}`}>{title && <h2 className="mb-4 font-display text-[28px] leading-none">{title}</h2>}{children}</div>;
}

function GuestView() {
  const [email, setEmail] = useState(""); const [no, setNo] = useState(""); const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const [track, setTrack] = useState(""); const [carrier, setCarrier] = useState("USPS");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter the email you used at checkout.");
    if (!no.trim()) return setErr("Order number required. Please enter the order number from your confirmation email.");
    setErr(""); setDone(true);
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <Card title="See everything in one place" className="relative overflow-hidden bg-canopy text-paper">
        <p className="max-w-[420px] text-[17px] leading-[1.6] text-paper/80">Sign in with the email you used with us to view all your orders, payment plans and retreat bookings.</p>
        <Link to="/login" state={{ from: "/account" }} className="btn-sulfur mt-7">Sign in or create account</Link>
        <Botanical kind="sprig" seed={31} className="pointer-events-none absolute -bottom-8 right-0 h-52 w-32 text-paper/25" sway />
      </Card>
      <Card title="Look up an order">
        {done ? (
          <PreviewDone title="Order lookup" onReset={() => setDone(false)} cta={<Link to="/account?view=sample" className="btn-ink">See a sample result</Link>}>
            <p>On the live site this checks <b className="text-ink">{no}</b> for <b className="text-ink">{email}</b> and lists the order with its tracking. The preview has no access to real orders.</p>
          </PreviewDone>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4">
            <p className="text-[16px] text-ink-soft">Enter the email you used at checkout to view your orders and tracking info.</p>
            <label className="field"><span>Email address</span><input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label className="field"><span>Order number</span><input className="input font-mono" placeholder="MK20260101-0001" value={no} onChange={(e) => setNo(e.target.value)} /></label>
            {err && <p className="err" role="alert">{err}</p>}
            <button className="btn-ink justify-self-start">Find my orders</button>
            <p className="font-mono text-[12px] text-ink-mute">Your order number is in your confirmation email (e.g. MK20260101-0001).</p>
            <PreviewRibbon>Preview: lookups don't query real orders.</PreviewRibbon>
          </form>
        )}
      </Card>
      <Card title="Track a shipment" className="lg:col-span-2">
        <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); if (track.trim() && CARRIERS[carrier]) window.open(CARRIERS[carrier] + encodeURIComponent(track.trim()), "_blank", "noopener"); }}>
          <label className="field min-w-[240px] flex-1"><span>Tracking number</span><input className="input font-mono" value={track} onChange={(e) => setTrack(e.target.value)} placeholder="Enter tracking number" /></label>
          <label className="field"><span>Carrier</span><select className="input" value={carrier} onChange={(e) => setCarrier(e.target.value)}>{[...Object.keys(CARRIERS), "Other"].map((c) => <option key={c}>{c}</option>)}</select></label>
          <button className="btn-line" disabled={carrier === "Other"}>Track <Icon.external className="h-4 w-4" /></button>
        </form>
        <p className="mt-3 font-mono text-[12px] text-ink-mute">Opens the carrier's own tracking page in a new tab.</p>
      </Card>
    </div>
  );
}

export function OrderRow({ o }: { o: SampleOrder }) {
  const [label, cls] = STATUS[o.status];
  return (
    <li className="border-b border-ink/20">
      <Link to={`/account/orders/${o.number}?view=sample`} className="group grid items-center gap-4 py-5 sm:grid-cols-[auto_1fr_auto]">
        <div className="flex -space-x-3">{o.lines.slice(0, 3).map((l) => <MiniPlate key={l.p.id} p={l.p} size={52} />)}</div>
        <div>
          <p className="font-mono text-[15px] group-hover:underline">#{o.number}</p>
          <p className="mt-1 text-[14px] text-ink-soft">{fmtDate(o.date)} · {orderCount(o)} item{orderCount(o) > 1 ? "s" : ""} · {o.lines.map((l) => `${l.p.name} ×${l.qty}`).join(", ")}</p>
        </div>
        <div className="flex items-center gap-4 sm:justify-end">
          <span className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase ${cls}`}>{label}</span>
          <span className="font-mono text-[15px]">{usd(orderTotal(o))}</span>
          <Icon.arrow className="h-4 w-4" />
        </div>
      </Link>
    </li>
  );
}

function SampleView() {
  const { orders, plan, booking } = useSampleAccount();
  const [tab, setTab] = useState<"overview" | "orders" | "plans" | "retreats">("overview");
  const left = plan.total - plan.paid;
  const tabs: [typeof tab, string][] = [["overview", "Overview"], ["orders", `Orders (${orders.length})`], ["plans", "Payment plans (1)"], ["retreats", "Retreats (1)"]];
  const planCard = (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="font-display text-[26px] leading-none">{plan.name}</h3><p className="mt-2 font-mono text-[12px] text-ink-mute">Started {fmtDate(plan.started)}</p></div>
        <span className="rounded-full border border-sulfur bg-sulfur-soft px-3 py-1 font-mono text-[11px] uppercase">In progress</span>
      </div>
      <div className="mt-5 h-2 bg-ink/10"><div className="h-full bg-moss" style={{ width: `${(plan.paid / plan.total) * 100}%` }} /></div>
      <p className="mt-2 flex justify-between font-mono text-[13px]"><span>{usd(plan.paid)} paid</span><span>{usd(left)} left of {usd(plan.total)}</span></p>
      <ul className="mt-4 border-t border-ink/20 pt-3 text-[14px] text-ink-soft">{plan.payments.map((p) => <li key={p.date} className="flex justify-between"><span>{fmtDate(p.date)} · {p.kind}</span><span className="font-mono">{usd(p.amount)}</span></li>)}</ul>
      <Link to="/pay/sample" className="btn-ink mt-5">Make a payment</Link>
    </Card>
  );
  const bookingCard = (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="font-display text-[26px] leading-none">{booking.name}</h3><p className="mt-2 font-mono text-[12px] text-ink-mute">{fmtDate(booking.start)} – {fmtDate(booking.end)} · {booking.guests} guest</p></div>
        <span className="rounded-full border border-ink/40 px-3 py-1 font-mono text-[11px] uppercase">{booking.status}</span>
      </div>
      <p className="mt-4 font-mono text-[13px]">Total {usd(booking.total)} · Paid {usd(booking.paid)} · <span className="text-seal">Balance due {usd(booking.total - booking.paid)}</span></p>
    </Card>
  );
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="font-mono text-[13px] text-ink-soft">{SAMPLE_EMAIL}</p></div>
        <button type="button" className="btn-line" disabled title="Preview: sample session">Sign out</button>
      </div>
      <div className="no-bar -mx-1 mb-8 flex gap-2 overflow-x-auto px-1" role="tablist">
        {tabs.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)} className={`min-h-[44px] shrink-0 rounded-full border px-5 text-[15px] ${tab === k ? "border-canopy bg-canopy text-paper" : "border-ink/30 hover:border-ink"}`}>{t}</button>)}
      </div>
      {tab === "overview" && (
        <div className="grid gap-8">
          <div className="grid gap-px bg-ink/20 sm:grid-cols-3">
            {[["Balance due", usd(left + booking.total - booking.paid), "plans"], ["Upcoming retreats", "1", "retreats"], ["Orders in progress", String(orders.filter((o) => o.status !== "delivered").length), "orders"]].map(([k, v, t]) => (
              <button key={k} type="button" onClick={() => setTab(t as typeof tab)} className="bg-card p-6 text-left hover:bg-paper"><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">{k}</p><p className="mt-2 font-display text-[44px] leading-none">{v}</p></button>
            ))}
          </div>
          <div><h2 className="mb-4 font-display text-[30px]">Payments to finish</h2>{planCard}</div>
          <div><h2 className="mb-4 font-display text-[30px]">Upcoming retreats</h2>{bookingCard}</div>
          <div><h2 className="mb-2 font-display text-[30px]">Orders on the way</h2><ul className="border-t border-ink/20">{orders.filter((o) => o.status !== "delivered").map((o) => <OrderRow key={o.number} o={o} />)}</ul></div>
        </div>
      )}
      {tab === "orders" && <><ul className="border-t border-ink/20">{orders.map((o) => <OrderRow key={o.number} o={o} />)}</ul><Link to="/account/orders?view=sample" className="btn-line mt-6">Full order history</Link></>}
      {tab === "plans" && planCard}
      {tab === "retreats" && bookingCard}
    </div>
  );
}

export default function Account() {
  useTitle("Your Account | Mount Kailash", true);
  const [params] = useSearchParams();
  const sample = params.get("view") === "sample";
  return (
    <section className="wrap max-w-[1100px] pb-24 pt-8">
      <Link to="/shop" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> Back to the collection</Link>
      <div className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="h-display text-[clamp(52px,7vw,100px)]">Your account</h1>
          <p className="lede mt-3">{sample ? "Your orders, payment plans and retreat bookings." : "Look up your orders and track shipments."}</p>
        </div>
        {sample && <Stamp now rotate={-6}>Sample</Stamp>}
      </div>
      <ViewSwitch sample={sample} />
      {sample ? <SampleView /> : <GuestView />}
    </section>
  );
}
