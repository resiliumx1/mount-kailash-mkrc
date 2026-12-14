import { Link, useSearchParams } from "react-router-dom";
import { useTitle } from "@/lib/hooks";
import { SAMPLE_EMAIL, useSampleAccount } from "@/lib/sample";
import { OrderRow, ViewSwitch } from "@/pages/Account";
import { Botanical } from "@/components/Botanical";
import { Icon, Stamp } from "@/components/ui";

export default function AccountOrders() {
  useTitle("My Orders | Mount Kailash", true);
  const [params] = useSearchParams();
  const sample = params.get("view") === "sample";
  const { orders } = useSampleAccount();
  return (
    <section className="wrap max-w-[1000px] pb-24 pt-8">
      <Link to={sample ? "/account?view=sample" : "/account"} className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> Back to account</Link>
      <div className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-6">
        <div><h1 className="h-display text-[clamp(52px,7vw,100px)]">My orders</h1>{sample && <p className="mt-3 font-mono text-[13px] text-ink-soft">Signed in as {SAMPLE_EMAIL}</p>}</div>
        {sample && <Stamp now rotate={-6}>Sample</Stamp>}
      </div>
      <ViewSwitch sample={sample} base="/account/orders" />
      {sample ? (
        <>
          <ul className="border-t border-ink">{orders.map((o) => <OrderRow key={o.number} o={o} />)}</ul>
          <div className="mt-8 flex items-center justify-between font-mono text-[13px] text-ink-soft">
            <button type="button" disabled className="btn-line">Previous</button><span>Page 1 of 1</span><button type="button" disabled className="btn-line">Next</button>
          </div>
        </>
      ) : (
        <div className="grid items-center gap-8 border border-ink/25 bg-card p-8 sm:grid-cols-[1fr_auto] sm:p-12">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-seal">Signed out</p>
            <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,44px)] leading-[1.1]">Sign in to see your order history.</h2>
            <p className="mt-3 max-w-[520px] text-[17px] text-ink-soft">On the live site this page sends you to sign in first, then brings you back here. Guests can look up a single order by email and order number.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/login" state={{ from: "/account/orders" }} className="btn-ink">Sign in</Link>
              <Link to="/account" className="btn-line">Look up an order</Link>
            </div>
          </div>
          <Botanical kind="seed" seed={14} className="mx-auto h-48 w-32 text-moss" sway />
        </div>
      )}
    </section>
  );
}
