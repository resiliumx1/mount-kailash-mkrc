import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import { Field, I, PreviewDone, cx } from "../components/ui";
import { Pill, SampleBanner } from "../components/Sample";
import { SAMPLE_PLAN, SAMPLE_USER, orderTotal, useSample, type SampleOrder } from "../lib/sample";
import { emailOk, fmtLong, usd, useTitle } from "../lib/util";

const CARRIERS: Record<string, string> = {
  USPS: "https://tools.usps.com/go/TrackConfirmAction?tLabels=",
  UPS: "https://www.ups.com/track?tracknum=",
  FedEx: "https://www.fedex.com/fedextrack/?trknbr=",
  DHL: "https://www.dhl.com/en/express/tracking.html?AWB=",
};
export default function Account() {
  useTitle("Your Account | Mount Kailash");
  const [params, setParams] = useSearchParams();
  const view = params.get("view") === "sample" ? "sample" : "guest";
  const setView = (v: string) => { const p = new URLSearchParams(params); if (v === "sample") p.set("view", "sample"); else p.delete("view"); setParams(p, { replace: true }); };

  return (
    <div>
      <section className="wrap flex flex-col gap-6 pb-10 pt-10 lg:pt-14">
        <Link to="/shop" className="link-u inline-flex w-fit items-center gap-2 text-[15px]">{I.arrowL({ size: 14 })} Back to shop</Link>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="h-hero m-0">Your <i className="text-gold">account.</i></h1>
          <div role="tablist" aria-label="Account view" className="flex rounded-full border border-cream/20 p-1">
            {[["guest", "Signed out"], ["sample", "Sample: signed in"]].map(([k, l]) => (
              <button key={k} role="tab" type="button" aria-selected={view === k} onClick={() => setView(k)} className={cx("min-h-[44px] rounded-full px-5 text-[15px]", view === k ? "bg-gold text-green" : "text-mist hover:text-cream")}>{l}</button>
            ))}
          </div>
        </div>
      </section>
      {view === "guest" ? <Guest onSample={() => setView("sample")} /> : <Portal />}
    </div>
  );
}

function Guest({ onSample }: { onSample: () => void }) {
  const [params] = useSearchParams();
  const [f, setF] = useState({ email: params.get("email") ?? "", order: params.get("order") ?? params.get("order_number") ?? "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const [trk, setTrk] = useState({ no: params.get("track") ?? params.get("tracking") ?? "", carrier: params.get("carrier") ?? "USPS" });
  const errors: Record<string, string> = {};
  if (!emailOk(f.email)) errors.email = "Enter the email you used at checkout.";
  if (!f.order.trim()) errors.order = "Enter the order number from your confirmation email.";
  const err = (k: string) => (tried ? errors[k] : undefined);

  return (
    <section className="wrap grid gap-6 pb-24 lg:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col gap-6">
        <div className="overflow-hidden rounded-[28px] bg-cream text-green">
          <img decoding="async" src={sm(media.trayOfPatties)} alt="" className="aspect-[16/9] w-full bg-mist object-cover" />
          <div className="flex flex-col gap-4 p-7">
            <h2 className="m-0 font-serif text-[34px] font-normal leading-tight">See everything <i>in one place.</i></h2>
            <p className="m-0 text-[16px] text-ink-soft">Sign in with the email you used with us to view all your orders, payment plans and retreat bookings.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login" state={{ from: "/account" }} className="btn btn-green">Sign in or create account {I.arrow({ size: 16 })}</Link>
              <button type="button" onClick={onSample} className="btn btn-ghost-dark">Preview a sample account</button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {done ? (
          <PreviewDone title="We'd look that up." body={<>Preview: this would submit on the live site. Orders for <b>{f.email}</b> matching <b className="font-mono">{f.order}</b> would appear here with their tracking. Nothing was sent.</>}>
            <button type="button" className="btn btn-ghost" onClick={() => { setDone(false); setTried(false); }}>Different email</button>
            <button type="button" className="btn btn-gold" onClick={onSample}>See a sample result</button>
          </PreviewDone>
        ) : (
          <form noValidate className="flex flex-col gap-5 rounded-[28px] border border-cream/15 p-7 sm:p-9" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.keys(errors).length) setDone(true); }}>
            <div className="flex items-center gap-3 text-gold">{I.leaf({ size: 20 })}<span className="eyebrow">Guest order lookup</span></div>
            <p className="m-0 text-[17px] text-mist">Enter the email you used at checkout to view your orders and tracking.</p>
            <Field label="Email address" error={err("email")}><input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err("email")} /></Field>
            <Field label="Order number" error={err("order")} hint="It's in your confirmation email (e.g. MK20260101-0001)."><input className="input font-mono" placeholder="MK20260101-0001" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} aria-invalid={!!err("order")} /></Field>
            <button type="submit" className="btn btn-gold w-full">Find my orders</button>
            <p className="m-0 text-center text-[13px] text-mist">Preview: nothing is looked up or sent.</p>
          </form>
        )}

        <form className="flex flex-col gap-4 rounded-[28px] bg-green-deep p-7 sm:p-9" onSubmit={(e) => { e.preventDefault(); if (trk.no.trim()) window.open(CARRIERS[trk.carrier] + encodeURIComponent(trk.no.trim()), "_blank", "noopener"); }}>
          <h2 className="m-0 font-serif text-[30px] font-normal">Track a shipment</h2>
          <div className="grid gap-3 sm:grid-cols-[1fr_140px_auto] sm:items-end">
            <Field label="Tracking number"><input className="input font-mono" value={trk.no} onChange={(e) => setTrk({ ...trk, no: e.target.value })} placeholder="Enter tracking number" /></Field>
            <Field label="Carrier"><select className="input" value={trk.carrier} onChange={(e) => setTrk({ ...trk, carrier: e.target.value })}>{Object.keys(CARRIERS).map((c) => <option key={c}>{c}</option>)}</select></Field>
            <button type="submit" className="btn btn-ghost" disabled={!trk.no.trim()}>Track {I.ext({ size: 14 })}</button>
          </div>
          <p className="m-0 text-[13px] text-mist">Opens the carrier's own tracking page in a new tab.</p>
        </form>
      </div>
    </section>
  );
}

function OrderRow({ o }: { o: SampleOrder }) {
  const n = o.items.reduce((s, x) => s + x.qty, 0);
  return (
    <details className="group rounded-2xl bg-cream-card text-green">
      <summary className="flex min-h-[72px] cursor-pointer list-none flex-wrap items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
        <span className="flex -space-x-3">{o.items.map((x) => <span key={x.p.id} className="h-11 w-11 overflow-hidden rounded-full border-2 border-cream-card bg-white">{x.p.image_url && <img decoding="async" src={x.p.image_url} alt="" className="h-full w-full object-contain p-1" />}</span>)}</span>
        <span className="flex-1">
          <span className="block font-mono text-[15px]">#{o.number}</span>
          <span className="text-[14px] text-ink-mute">{fmtLong(o.date)} · {n} item{n === 1 ? "" : "s"} · {usd(orderTotal(o))}</span>
        </span>
        <Pill s={o.status} />
        <span className="text-green-leaf transition-transform group-open:rotate-45">{I.plus({ size: 16 })}</span>
      </summary>
      <div className="border-t border-green/10 px-5 pb-5 pt-3 text-[15px]">
        {o.items.map((x) => <div key={x.p.id} className="flex justify-between py-1"><span>{x.qty}× {x.p.name}</span><span>{usd((x.p.price_usd ?? 0) * x.qty)}</span></div>)}
        <div className="flex justify-between py-1 text-ink-mute"><span>Shipping</span><span>{o.shipping ? usd(o.shipping) : "Pickup"}</span></div>
        {o.tracking && <div className="py-1 text-ink-mute">Tracking: <span className="font-mono">{o.tracking.no}</span> ({o.tracking.carrier})</div>}
        <Link to={`/account/orders/${o.number}`} className="link-u mt-2 inline-block">View details</Link>
      </div>
    </details>
  );
}

function Portal() {
  const { orders, booking } = useSample();
  const [tab, setTab] = useState<"overview" | "orders" | "plans" | "retreats">("overview");
  const left = SAMPLE_PLAN.total - SAMPLE_PLAN.paid;
  const due = left + (booking ? booking.total - booking.paid : 0);
  const moving = orders.filter((o) => o.status !== "delivered");
  const tabs = [["overview", "Overview"], ["orders", `Orders (${orders.length})`], ["plans", "Payment plans (1)"], ["retreats", `Retreats (${booking ? 1 : 0})`]] as const;

  const Plan = (
    <div className="rounded-2xl bg-cream-card p-6 text-green">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="m-0 font-serif text-[26px] leading-tight">{SAMPLE_PLAN.package_name}</p><p className="m-0 text-[14px] text-ink-mute">Started {fmtLong(SAMPLE_PLAN.started)}</p></div>
        <span className="rounded-full bg-gold px-3 py-1 text-[12px] font-medium">In progress</span>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-green/10"><div className="h-full rounded-full bg-green-leaf" style={{ width: `${(SAMPLE_PLAN.paid / SAMPLE_PLAN.total) * 100}%` }} /></div>
      <div className="mt-2 flex justify-between text-[14px]"><span>{usd(SAMPLE_PLAN.paid)} paid</span><span className="text-ink-mute">{usd(left)} left of {usd(SAMPLE_PLAN.total)}</span></div>
      <ul className="m-0 mt-4 list-none space-y-1 p-0 text-[14px] text-ink-soft">{SAMPLE_PLAN.payments.map(([d, a]) => <li key={d} className="flex justify-between"><span>{fmtLong(d)} · Payment</span><span>{usd(a)}</span></li>)}</ul>
      <Link to={`/pay/${SAMPLE_PLAN.id}`} className="btn btn-green mt-5">Make a payment {I.arrow({ size: 16 })}</Link>
    </div>
  );
  const Booking = booking && (
    <div className="flex gap-5 rounded-2xl bg-cream-card p-5 text-green">
      {booking.image && <img decoding="async" src={booking.image} alt="" className="hidden h-24 w-24 flex-none rounded-xl object-cover sm:block" />}
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3"><p className="m-0 font-serif text-[24px] leading-tight">{booking.name}</p><span className="rounded-full bg-green-leaf px-3 py-1 text-[12px] text-cream">Confirmed</span></div>
        <p className="m-0 mt-1 text-[14px] text-ink-mute">{fmtLong(booking.start)} – {fmtLong(booking.end)} · {booking.guests} guest</p>
        <p className="m-0 mt-2 text-[14px]">Total {usd(booking.total)} · Paid {usd(booking.paid)} · <span className="font-medium text-[#8a5a00]">Balance due {usd(booking.total - booking.paid)}</span></p>
      </div>
    </div>
  );

  return (
    <section className="wrap flex flex-col gap-6 pb-24">
      <SampleBanner />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="m-0 font-serif text-[30px]">{SAMPLE_USER.name}</p><p className="m-0 text-[15px] text-mist">{SAMPLE_USER.email}</p></div>
        <Link to="/account" className="btn btn-ghost">Sign out</Link>
      </div>
      <div role="tablist" aria-label="Account sections" className="no-scrollbar flex gap-2 overflow-x-auto">
        {tabs.map(([k, l]) => <button key={k} role="tab" type="button" className="chip whitespace-nowrap" aria-pressed={tab === k} aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </div>

      {tab === "overview" && (
        <div className="flex flex-col gap-8">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { k: "Balance due", v: usd(due), to: "plans" as const, ic: I.calendar },
              { k: "Upcoming retreats", v: String(booking ? 1 : 0), to: "retreats" as const, ic: I.leaf },
              { k: "Orders in progress", v: String(moving.length), to: "orders" as const, ic: I.cart },
            ].map((s) => (
              <button key={s.k} type="button" onClick={() => setTab(s.to)} className="flex flex-col gap-3 rounded-2xl border border-cream/15 p-6 text-left transition-colors hover:border-gold">
                <span className="text-gold">{s.ic({ size: 20 })}</span>
                <span className="font-serif text-[44px] leading-none">{s.v}</span>
                <span className="text-[14px] text-mist">{s.k}</span>
              </button>
            ))}
          </div>
          <div><h2 className="m-0 mb-3 font-serif text-[28px] font-normal">Payments to finish</h2>{Plan}</div>
          {Booking && <div><h2 className="m-0 mb-3 font-serif text-[28px] font-normal">Upcoming retreats</h2>{Booking}</div>}
          <div><h2 className="m-0 mb-3 font-serif text-[28px] font-normal">Orders on the way</h2><div className="grid gap-3">{moving.map((o) => <OrderRow key={o.number} o={o} />)}</div></div>
        </div>
      )}
      {tab === "orders" && (
        <div className="grid gap-3">
          {orders.map((o) => <OrderRow key={o.number} o={o} />)}
          <Link to="/account/orders" className="link-u mt-2 w-fit">Full order history</Link>
        </div>
      )}
      {tab === "plans" && Plan}
      {tab === "retreats" && (Booking ?? <p className="text-mist">No upcoming retreats booked.</p>)}
    </section>
  );
}
