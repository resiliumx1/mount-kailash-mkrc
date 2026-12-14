import { Link } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { SECTION } from "../lib/colour";
import { useTitle, fmtDate } from "../lib/ui";
import { useSampleOrders, SAMPLE_EMAIL, STATUS_COL } from "../lib/sample";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/bits";
import { SampleBanner } from "./Account";

const C = SECTION.account;

export default function AccountOrders() {
  useTitle("My orders");
  const orders = useSampleOrders();
  const { price, format, currency } = useStore();
  const k = currency === "XCD" ? 2.7 : 1;
  return (
    <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-10 sm:px-8">
      <Link to="/account" className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-[15px]" style={{ color: C.ink }}><Icon name="back" size={16} /> Back to account</Link>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="h-lg m-0">My orders</h1>
          <p className="m-0 text-muted">Signed in as {SAMPLE_EMAIL}</p>
        </div>
        <Link to="/login" state={{ from: "/account/orders" }} className="btn btn-line">Sign in to see yours</Link>
      </div>
      <SampleBanner>On the live site you need to be signed in to see this page. These orders are illustrative.</SampleBanner>
      <ol className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
        {orders.map((o, i) => {
          const items = o.lines.reduce((s, l) => s + l.qty, 0);
          const total = o.lines.reduce((s, l) => s + price(l.p) * l.qty, 0) + o.shipping * k;
          return (
            <Reveal as="li" key={o.number} delay={i * 0.05}>
              <Link to={`/account/orders/${o.number}`} className="lift flex flex-wrap items-center gap-4 rounded-[22px] bg-white p-5" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
                <span className="h-12 w-2 rounded-full" style={{ background: STATUS_COL[o.status] }} />
                <span className="flex min-w-[180px] flex-1 flex-col">
                  <span className="font-mono text-[16px]">{o.number}</span>
                  <span className="text-[14px] text-muted">{fmtDate(o.date)} · {items} item{items > 1 ? "s" : ""}</span>
                </span>
                <span className="flex flex-wrap gap-2">
                  <span className="rounded-full px-3 py-1 text-[13px] text-white" style={{ background: STATUS_COL[o.status] }}>{o.status}</span>
                  <span className="rounded-full bg-cream px-3 py-1 text-[13px]">payment: {o.payment}</span>
                </span>
                <span className="font-mono text-[17px]">{format(total)}</span>
                <span className="inline-flex items-center gap-1 text-[15px] font-medium" style={{ color: C.ink }}>View details <Icon name="arrow" size={16} /></span>
              </Link>
            </Reveal>
          );
        })}
      </ol>
      <p className="mt-8 text-center font-mono text-[13px] uppercase tracking-wider text-muted">Page 1 of 1</p>
    </div>
  );
}
