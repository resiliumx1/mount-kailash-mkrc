import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { SECTION, palette } from "../lib/colour";
import { useProductMeta, useTitle, fmtDate } from "../lib/ui";
import { useSampleOrders, orderSubtotal, SAMPLE_EMAIL, STATUS_COL, type SampleOrder } from "../lib/sample";
import { Icon } from "../components/Icon";
import { Field, Plate, PreviewSent, Reveal } from "../components/bits";

const C = SECTION.account;
const CARRIERS: Record<string, string> = {
  USPS: "https://tools.usps.com/go/TrackConfirmAction?tLabels=",
  UPS: "https://www.ups.com/track?tracknum=",
  FedEx: "https://www.fedex.com/fedextrack/?trknbr=",
  DHL: "https://www.dhl.com/en/express/tracking.html?AWB=",
};

export function SampleBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[18px] border border-dashed px-4 py-3 text-[15px]" style={{ borderColor: palette("#A87A0C").base, background: palette("#A87A0C", 0.12).tint }}>
      <span className="rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white" style={{ background: palette("#A87A0C").solid }}>Sample</span>
      <span className="flex-1">{children ?? "This is a sample signed-in view with illustrative data. It is not a real customer account."}</span>
    </div>
  );
}

export function OrderRow({ o, open, onToggle }: { o: SampleOrder; open: boolean; onToggle: () => void }) {
  const { price, format, currency } = useStore();
  const { pal } = useProductMeta();
  const ship = currency === "XCD" ? o.shipping * 2.7 : o.shipping;
  const items = o.lines.reduce((s, l) => s + l.qty, 0);
  const total = o.lines.reduce((s, l) => s + price(l.p) * l.qty, 0) + ship;
  const col = STATUS_COL[o.status];
  return (
    <div className="overflow-hidden rounded-[22px] bg-white" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full flex-wrap items-center gap-4 p-5 text-left">
        <span className="flex -space-x-3">
          {o.lines.slice(0, 3).map((l) => <span key={l.p.id} className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-white"><Plate src={l.p.image_url} alt="" tint={pal(l.p).tint} ratio="1/1" round="rounded-full" imgClass="w-[78%]" /></span>)}
        </span>
        <span className="flex min-w-[160px] flex-1 flex-col">
          <span className="font-mono text-[15px]">{o.number}</span>
          <span className="text-[14px] text-muted">{fmtDate(o.date, { day: "numeric", month: "short", year: "numeric" })} · {items} item{items > 1 ? "s" : ""} · {format(total)}</span>
        </span>
        <span className="rounded-full px-3 py-1 text-[13px] font-medium text-white" style={{ background: col }}>{o.status}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-full bg-cream transition-transform ${open ? "rotate-45" : ""}`}><Icon name="plus" size={16} /></span>
      </button>
      {open && (
        <div className="fade flex flex-col gap-2 border-t border-line p-5 text-[15px]">
          {o.lines.map((l) => <div key={l.p.id} className="flex justify-between gap-3"><span>{l.qty}× {l.p.name}</span><span className="font-mono">{format(price(l.p) * l.qty)}</span></div>)}
          <div className="flex justify-between gap-3 text-muted"><span>Shipping</span><span className="font-mono">{format(ship)}</span></div>
          {o.tracking && <div className="text-muted">Tracking: {o.carrier} {o.tracking} (sample)</div>}
          <Link to={`/account/orders/${o.number}`} className="mt-2 inline-flex min-h-[44px] items-center gap-2 self-start font-medium" style={{ color: C.ink }}>View details <Icon name="arrow" size={16} /></Link>
        </div>
      )}
    </div>
  );
}

function GuestLookup() {
  const [email, setEmail] = useState("");
  const [num, setNum] = useState("");
  const [errs, setErrs] = useState<{ email?: string; num?: string }>({});
  const [done, setDone] = useState(false);
  const [track, setTrack] = useState("");
  const [carrier, setCarrier] = useState("DHL");
  if (done) {
    return (
      <div className="flex flex-col gap-5">
        <PreviewSent title="Order lookup" tint={C.tint} ink={C.ink} onReset={() => setDone(false)}>
          On the live site this would look up order <span className="font-mono">{num}</span> for {email} and show its items, status and tracking. No lookup was made in this preview.
        </PreviewSent>
        <form className="flex flex-col gap-4 rounded-[24px] bg-white p-6" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }} onSubmit={(e) => { e.preventDefault(); if (track.trim()) window.open(CARRIERS[carrier] + encodeURIComponent(track.trim()), "_blank", "noopener"); }}>
          <span className="text-[20px]">Track a shipment</span>
          <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
            <Field label="Tracking number"><input className="input" value={track} onChange={(e) => setTrack(e.target.value)} placeholder="Enter tracking number" /></Field>
            <Field label="Carrier"><select className="input" value={carrier} onChange={(e) => setCarrier(e.target.value)}>{Object.keys(CARRIERS).map((c) => <option key={c}>{c}</option>)}</select></Field>
          </div>
          <button type="submit" className="btn btn-deep self-start">Track <Icon name="external" size={16} /></button>
        </form>
      </div>
    );
  }
  return (
    <form noValidate className="flex flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-8" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}
      onSubmit={(e) => {
        e.preventDefault();
        const n: typeof errs = {};
        if (!/^\S+@\S+\.\S+$/.test(email)) n.email = "Enter the email you used at checkout.";
        if (!num.trim()) n.num = "Enter the order number from your confirmation email.";
        setErrs(n); if (!Object.keys(n).length) setDone(true);
      }}>
      <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: C.solid }}><Icon name="leaf" size={20} /></span>
      <span className="text-[24px] leading-tight">Look up a guest order</span>
      <p className="m-0 text-moss">Enter the email you used at checkout to see your order and tracking.</p>
      <Field label="Email address" error={errs.email}><input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errs.email} /></Field>
      <Field label="Order number" error={errs.num} hint="It's in your confirmation email, for example MK20260101-0001."><input className="input font-mono" placeholder="MK20260101-0001" value={num} onChange={(e) => setNum(e.target.value)} aria-invalid={!!errs.num} /></Field>
      <button type="submit" className="btn btn-deep">Find my order</button>
    </form>
  );
}

function Portal() {
  const orders = useSampleOrders();
  const { format, currency } = useStore();
  const [tab, setTab] = useState<"overview" | "orders" | "plans" | "retreats">("overview");
  const [open, setOpen] = useState<string | null>(null);
  const plan = { name: "Herbal Physician Course · 4 payments", started: "2026-10-01", total: 8300, paid: 4150 };
  const k = currency === "XCD" ? 2.7 : 1;
  const inProgress = orders.filter((o) => o.status !== "Delivered");
  const stats = [
    { label: "Balance due", value: format((plan.total - plan.paid) * k), c: palette("#A87A0C"), icon: "lock", to: "plans" as const },
    { label: "Upcoming retreats", value: "0", c: SECTION.retreats, icon: "calendar", to: "retreats" as const },
    { label: "Orders in progress", value: String(inProgress.length), c: SECTION.shop, icon: "truck", to: "orders" as const },
  ];
  const tabs = [["overview", "Overview"], ["orders", `Orders (${orders.length})`], ["plans", "Payment plans (1)"], ["retreats", "Retreats (0)"]] as const;

  const PlanCard = (
    <div className="flex flex-col gap-4 rounded-[22px] bg-white p-6" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <span className="flex flex-col"><span className="text-[19px]">{plan.name}</span><span className="text-[14px] text-muted">Started {fmtDate(plan.started)}</span></span>
        <span className="rounded-full px-3 py-1 text-[13px] text-white" style={{ background: palette("#A87A0C").solid }}>In progress</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full" style={{ width: `${(plan.paid / plan.total) * 100}%`, background: C.solid }} /></div>
      <div className="flex justify-between text-[15px]"><span>{format(plan.paid * k)} paid</span><span className="text-muted">{format((plan.total - plan.paid) * k)} left of {format(plan.total * k)}</span></div>
      <Link to="/pay/sample-plan" className="btn btn-deep self-start">Make a payment</Link>
    </div>
  );
  const Empty = ({ text, to, cta }: { text: string; to: string; cta: string }) => (
    <div className="flex flex-col items-start gap-4 rounded-[22px] bg-white p-8" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
      <p className="m-0 text-[18px]">{text}</p><Link to={to} className="btn btn-line">{cta}</Link>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <SampleBanner />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-col"><span className="text-[26px]">Welcome back</span><span className="text-muted">{SAMPLE_EMAIL}</span></span>
        <Link to="/account" className="btn btn-ghost"><Icon name="back" size={16} /> Sign out of sample</Link>
      </div>
      <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-white p-1" role="tablist" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)} className="min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-4 text-[15px] transition-colors" style={tab === id ? { background: "#193325", color: "#FBF9F6" } : undefined}>{label}</button>
        ))}
      </div>
      {tab === "overview" && (
        <div className="fade flex flex-col gap-8">
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((s) => (
              <button key={s.label} type="button" onClick={() => setTab(s.to)} className="tile flex items-center gap-4 rounded-[22px] p-4 text-left sm:min-h-[130px] sm:flex-col sm:items-start sm:justify-between sm:gap-3 sm:p-5" style={{ background: s.c.tint }}>
                <span className="tile-img grid h-10 w-10 flex-none place-items-center rounded-full text-white" style={{ background: s.c.solid }}><Icon name={s.icon} size={18} /></span>
                <span className="flex flex-col"><span className="font-mono text-[22px] sm:text-[24px]">{s.value}</span><span className="text-[15px] text-moss">{s.label}</span></span>
              </button>
            ))}
          </div>
          <section className="flex flex-col gap-3"><h2 className="m-0 text-[22px] font-normal">Payments to finish</h2>{PlanCard}</section>
          <section className="flex flex-col gap-3"><h2 className="m-0 text-[22px] font-normal">Orders on the way</h2>{inProgress.map((o) => <OrderRow key={o.number} o={o} open={open === o.number} onToggle={() => setOpen(open === o.number ? null : o.number)} />)}</section>
        </div>
      )}
      {tab === "orders" && <div className="fade flex flex-col gap-3">{orders.map((o) => <OrderRow key={o.number} o={o} open={open === o.number} onToggle={() => setOpen(open === o.number ? null : o.number)} />)}<Link to="/account/orders" className="inline-flex min-h-[44px] items-center gap-2 self-start font-medium" style={{ color: C.ink }}>Full order history <Icon name="arrow" size={16} /></Link></div>}
      {tab === "plans" && <div className="fade">{PlanCard}</div>}
      {tab === "retreats" && <div className="fade"><Empty text="No upcoming retreats booked." to="/retreats" cta="Explore retreats" /></div>}
      <p className="m-0 text-[13px] text-muted">Sample totals use real shop prices; order {orders[0] && <span className="font-mono">{orders[0].number}</span>} totals {orders[0] && format(orderSubtotal(orders[0]) * k)} before shipping.</p>
    </div>
  );
}

export default function Account() {
  const [params, setParams] = useSearchParams();
  const sample = params.get("view") === "sample";
  useTitle("Your account");
  return (
    <>
      <section className="wash" style={{ background: C.tint }}>
        <div className="wrap flex flex-col gap-4 pb-10 pt-10 sm:pt-14">
          <span className="chip pop self-start" style={{ color: C.ink, borderColor: C.ink }}><Icon name="user" size={14} />Account</span>
          <h1 className="h-xl pop m-0">Your account.</h1>
          <p className="lede pop m-0 max-w-[600px] text-[#2c4a3a]">{sample ? "Your orders, payment plans and retreat bookings, in one place." : "Look up your orders and track shipments, or sign in to see everything in one place."}</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1040px] px-5 py-12 sm:px-8">
        {sample ? <Portal /> : (
          <div className="grid gap-6 md:grid-cols-[1fr_1.15fr]">
            <Reveal className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-[28px] p-6 text-white sm:p-8" style={{ background: C.solid }}>
                <span className="text-[26px] leading-tight">See everything in one place</span>
                <p className="m-0 text-white">Sign in with the email you used with us to view all your orders, payment plans and retreat bookings.</p>
                <Link to="/login" state={{ from: "/account" }} className="btn mt-2 self-start bg-white text-deep">Sign in or create account</Link>
                <button type="button" onClick={() => setParams({ view: "sample" })} className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start text-white underline underline-offset-4">Preview a sample signed-in account <Icon name="arrow" size={16} /></button>
              </div>
            </Reveal>
            <GuestLookup />
          </div>
        )}
      </div>
    </>
  );
}
