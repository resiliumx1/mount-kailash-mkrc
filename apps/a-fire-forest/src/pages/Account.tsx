import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { Btn, Eyebrow, Field, Plate, PreviewDone, PreviewRibbon, fmtDate, isEmail, usd, useTitle } from "../lib/ui";
import { orderTotal, sampleOrders, samplePlan, type SampleOrder } from "../lib/sample";
import { ICalendar, ILeaf, ILock, ITruck, IUser } from "../lib/icons";

const STATUS: Record<SampleOrder["status"], [string, string]> = {
  processing: ["Being prepared", "bg-char text-flame"],
  shipped: ["Shipped", "bg-[#1d2a3a] text-[#9cc4f0]"],
  delivered: ["Delivered", "bg-leaf/30 text-[#9fd6b4]"],
};
export const StatusPill = ({ s }: { s: SampleOrder["status"] }) => <span className={`rounded-full px-3 py-1 text-[13px] ${STATUS[s][1]}`}>{STATUS[s][0]}</span>;

export function SampleBadge() {
  return <span className="rounded-full border border-dashed border-ember/60 px-3 py-1 text-[12px] uppercase tracking-[0.14em] text-flame">Sample</span>;
}

function OrderRow({ o }: { o: SampleOrder }) {
  const n = o.lines.reduce((s, l) => s + l.qty, 0);
  return (
    <Link to={`/account/orders/${o.number}`} className="row flex items-center gap-4 border-b border-line py-5 no-underline">
      <div className="flex -space-x-4">{o.lines.slice(0, 2).map((l) => <Plate key={l.p.id} p={l.p} size="thumb" className="w-14 ring-2 ring-night" />)}</div>
      <span className="t flex flex-1 flex-col gap-1"><span className="font-mono text-[15px]">{o.number}</span><span className="text-[14px] text-stone">{fmtDate(o.date)} · {n} item{n > 1 ? "s" : ""} · {usd(orderTotal(o))}</span></span>
      <StatusPill s={o.status} />
    </Link>
  );
}

function Portal() {
  const products = useProducts();
  const orders = sampleOrders(products);
  const [tab, setTab] = useState<"overview" | "orders" | "plans" | "retreats">("overview");
  const left = samplePlan.total - samplePlan.paid;
  const tabs: [typeof tab, string][] = [["overview", "Overview"], ["orders", `Orders (${orders.length})`], ["plans", "Payment plans (1)"], ["retreats", "Retreats (0)"]];
  return (
    <section aria-label="Sample signed-in account" className="rounded-[32px] border border-dashed border-ember/40 bg-moss p-6 sm:p-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-char text-ember"><IUser size={22} /></span><div className="flex flex-col"><span className="text-[22px] font-light">Your account</span><span className="text-[14px] text-stone">guest@example.com</span></div></div>
        <SampleBadge />
      </div>
      <div role="tablist" className="no-scrollbar -mx-2 mb-8 flex gap-2 overflow-x-auto px-2">
        {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`min-h-[44px] shrink-0 rounded-full px-5 text-[15px] ${tab === k ? "bg-cream text-coal" : "border border-line2 hover:border-ember"}`}>{l}</button>)}
      </div>

      {tab === "overview" && (
        <div className="fade flex flex-col gap-8">
          <div className="grid gap-3 sm:grid-cols-3">
            {[["Balance due", usd(left), "plans"], ["Upcoming retreats", "0", "retreats"], ["Orders in progress", String(orders.filter((o) => o.status !== "delivered").length), "orders"]].map(([l, v, t]) => (
              <button key={l} type="button" onClick={() => setTab(t as typeof tab)} className="card flex flex-col gap-1 rounded-[20px] bg-night p-5 text-left"><span className="text-[14px] text-ash">{l}</span><span className="text-[32px] font-light">{v}</span></button>
            ))}
          </div>
          <div><h3 className="m-0 mb-2 text-[20px] font-light">Orders on the way</h3>{orders.filter((o) => o.status !== "delivered").map((o) => <OrderRow key={o.number} o={o} />)}</div>
        </div>
      )}
      {tab === "orders" && <div className="fade">{orders.map((o) => <OrderRow key={o.number} o={o} />)}<Link to="/account/orders" className="link-u mt-5 inline-flex min-h-[44px] items-center">All orders</Link></div>}
      {tab === "plans" && (
        <div className="fade flex flex-col gap-4 rounded-[24px] bg-night p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><span className="text-[20px]">{samplePlan.name}</span><span className="rounded-full bg-char px-3 py-1 text-[13px] text-flame">In progress</span></div>
          <span className="text-[14px] text-stone">Started {fmtDate(samplePlan.started)}</span>
          <div className="h-2 overflow-hidden rounded-full bg-line2"><div className="h-full bg-ember" style={{ width: `${(samplePlan.paid / samplePlan.total) * 100}%` }} /></div>
          <div className="flex justify-between text-[15px]"><span>{usd(samplePlan.paid)} paid</span><span className="text-ash">{usd(left)} left of {usd(samplePlan.total)}</span></div>
          <div><Btn to="/pay/sample">Make a payment</Btn></div>
        </div>
      )}
      {tab === "retreats" && (
        <div className="fade flex flex-col items-start gap-3 py-6">
          <ICalendar size={28} className="text-ember" />
          <p className="m-0 text-[20px] font-light">No retreat bookings yet.</p>
          <Link to="/retreats" className="link-u min-h-[44px]">Explore the retreats</Link>
        </div>
      )}
    </section>
  );
}

export default function Account() {
  useTitle("Your Account | Mount Kailash", "Look up your orders and track shipments.");
  const [email, setEmail] = useState("");
  const [num, setNum] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const [track, setTrack] = useState("");
  const [carrier, setCarrier] = useState("USPS");
  const eE = isEmail(email) ? "" : "Enter the email you used at checkout.";
  const eN = /^MK[\w-]{6,}$/i.test(num.trim()) ? "" : "Enter the order number from your confirmation email.";
  const trackUrl: Record<string, string> = { USPS: "https://tools.usps.com/go/TrackConfirmAction?tLabels=", UPS: "https://www.ups.com/track?tracknum=", FedEx: "https://www.fedex.com/fedextrack/?trknbr=", DHL: "https://www.dhl.com/en/express/tracking.html?AWB=" };

  return (
    <div className="wrap max-w-[1100px] pb-24 pt-8 lg:pt-14">
      <Eyebrow>Your account</Eyebrow>
      <h1 className="m-0 mt-3 text-[clamp(44px,6vw,84px)] font-light leading-[0.95] tracking-[-0.03em]">Your orders, plans and stays.</h1>
      <p className="m-0 mt-4 text-[19px] text-ash">Look up an order and track a shipment, or sign in to see everything in one place.</p>

      <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-[28px] bg-moss p-7 sm:p-9">
          <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-char text-ember"><ILeaf size={22} /></span>
          <h2 className="m-0 text-[28px] font-light">Find an order</h2>
          <p className="m-0 mb-6 mt-2 text-[16px] text-ash">Enter the email you used at checkout to see your order and tracking.</p>
          {done ? (
            <PreviewDone title="We'd look up your order here" onReset={() => { setDone(false); setTried(false); }} resetLabel="Look up another order">On the live site your order {num.toUpperCase()} and its tracking would appear. Previews don't read real orders. See the sample account below for the layout.</PreviewDone>
          ) : (
            <form noValidate className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!eE && !eN) setDone(true); }}>
              <Field label="Email address" error={tried && eE}><input className="field" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
              <Field label="Order number" error={tried && eN} hint="It's in your confirmation email, e.g. MK20260101-0001"><input className="field uppercase" placeholder="MK20260101-0001" value={num} onChange={(e) => setNum(e.target.value)} /></Field>
              <button type="submit" className="btn-ember min-h-[54px] rounded-full text-[17px] font-medium">Find my order</button>
            </form>
          )}
        </section>
        <div className="flex flex-col gap-4">
          <section className="flex flex-col gap-3 rounded-[28px] bg-ember p-7 text-coal sm:p-9">
            <ILock size={24} />
            <h2 className="m-0 text-[28px] font-light">See everything in one place</h2>
            <p className="m-0 text-[16px] leading-relaxed">Sign in with the email you used with us to view all your orders, payment plans and retreat bookings.</p>
            <Link to="/login" className="mt-2 inline-flex min-h-[50px] w-fit items-center rounded-full bg-coal px-6 text-[16px] font-medium text-cream no-underline hover:text-flame">Sign in or create account</Link>
          </section>
          <section className="flex flex-col gap-3 rounded-[28px] bg-moss p-7">
            <h2 className="m-0 flex items-center gap-2 text-[22px] font-light"><ITruck size={22} className="text-ember" /> Track a shipment</h2>
            <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (track.trim() && trackUrl[carrier]) window.open(trackUrl[carrier] + encodeURIComponent(track.trim()), "_blank", "noopener"); }}>
              <label className="sr-only" htmlFor="trk">Tracking number</label>
              <input id="trk" className="field" placeholder="Enter tracking number" value={track} onChange={(e) => setTrack(e.target.value)} />
              <div className="flex gap-3">
                <label className="sr-only" htmlFor="car">Carrier</label>
                <select id="car" className="field flex-1" value={carrier} onChange={(e) => setCarrier(e.target.value)}>{["USPS", "UPS", "FedEx", "DHL"].map((c) => <option key={c}>{c}</option>)}</select>
                <button type="submit" className="btn-ghost min-h-[50px] rounded-full px-6">Track</button>
              </div>
            </form>
            <span className="text-[13px] text-stone">Opens the carrier's own tracking page.</span>
          </section>
        </div>
      </div>

      <div className="mb-6 mt-16"><PreviewRibbon>Below is a sample of the signed-in account, with example orders built from real products. It is not anyone's real account.</PreviewRibbon></div>
      <Portal />
    </div>
  );
}
