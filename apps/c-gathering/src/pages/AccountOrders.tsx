import { Link } from "react-router-dom";
import { I } from "../components/ui";
import { Pill, SampleBanner } from "../components/Sample";
import { SAMPLE_USER, orderTotal, useSample } from "../lib/sample";
import { fmtLong, usd, useTitle } from "../lib/util";

export default function AccountOrders() {
  useTitle("My Orders | Mount Kailash");
  const { orders } = useSample();
  return (
    <section className="wrap flex flex-col gap-6 pb-24 pt-10 lg:pt-14">
      <Link to="/account?view=sample" className="link-u inline-flex w-fit items-center gap-2 text-[15px]">{I.arrowL({ size: 14 })} Back to account</Link>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="h-hero m-0">My <i className="text-gold">orders.</i></h1>
          <p className="mt-3 text-[16px] text-mist">Signed in as {SAMPLE_USER.email}</p>
        </div>
        <Link to="/account" className="btn btn-ghost">Sign out</Link>
      </div>
      <SampleBanner>On the live site this page needs you to sign in. Signed out, it sends you to <Link to="/login" className="link-u text-cream">sign in</Link>. Below is a sample history.</SampleBanner>
      <ol className="m-0 grid list-none gap-3 p-0">
        {orders.map((o) => {
          const n = o.items.reduce((s, x) => s + x.qty, 0);
          return (
            <li key={o.number} className="flex flex-wrap items-center gap-4 rounded-2xl bg-cream-card p-5 text-green">
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-2"><span className="font-mono text-[16px]">{o.number}</span><Pill s={o.status} /><span className="rounded-full border border-green/20 px-3 py-1 text-[12px]">payment: {o.payment}</span></span>
                <span className="mt-1 block text-[14px] text-ink-mute">{fmtLong(o.date)} · {n} item{n === 1 ? "" : "s"}</span>
              </span>
              <span className="font-serif text-[26px]">{usd(orderTotal(o))}</span>
              <Link to={`/account/orders/${o.number}`} className="btn btn-green">View details {I.arrow({ size: 14 })}</Link>
            </li>
          );
        })}
      </ol>
      <div className="flex items-center justify-center gap-4 text-[14px] text-mist">
        <button type="button" className="btn btn-ghost" disabled>Previous</button><span>Page 1 of 1</span><button type="button" className="btn btn-ghost" disabled>Next</button>
      </div>
    </section>
  );
}
