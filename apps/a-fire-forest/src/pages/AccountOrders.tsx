import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { Eyebrow, Plate, PreviewRibbon, fmtDate, usd, useTitle } from "../lib/ui";
import { orderTotal, sampleOrders } from "../lib/sample";
import { IArrowLeft, IChevronRight } from "../lib/icons";
import { SampleBadge, StatusPill } from "./Account";

export default function AccountOrders() {
  useTitle("My Orders | Mount Kailash", "View your order history.");
  const orders = sampleOrders(useProducts());
  return (
    <div className="wrap max-w-[1000px] pb-24 pt-8 lg:pt-14">
      <Link to="/account" className="link-u inline-flex min-h-[44px] items-center gap-2 text-[16px]"><IArrowLeft size={18} /> Back to account</Link>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div><Eyebrow>Order history</Eyebrow><h1 className="m-0 mt-3 text-[clamp(44px,6vw,84px)] font-light leading-[0.95] tracking-[-0.03em]">My orders</h1></div>
        <SampleBadge />
      </div>
      <div className="mt-6"><PreviewRibbon>Signed out in this preview, so this shows sample orders built from real products. On the live site you'd sign in first and see your own.</PreviewRibbon></div>
      <ul className="m-0 mt-10 list-none border-t border-line p-0">
        {orders.map((o) => {
          const n = o.lines.reduce((s, l) => s + l.qty, 0);
          return (
            <li key={o.number} className="border-b border-line">
              <Link to={`/account/orders/${o.number}`} className="row grid grid-cols-[auto_1fr_auto] items-center gap-3 py-6 no-underline sm:gap-5">
                {/* One thumbnail on a phone (polish): the stacked three squeezed the order number onto three lines. */}
                <div className="flex -space-x-5">{o.lines.slice(0, 3).map((l, i) => <Plate key={l.p.id} p={l.p} size="thumb" className={`w-14 ring-2 ring-night sm:w-16 ${i > 0 ? "hidden sm:block" : ""}`} />)}</div>
                <span className="t flex min-w-0 flex-col gap-1.5">
                  <span className="whitespace-nowrap font-mono text-[15px] sm:text-[16px]">{o.number}</span>
                  <span className="text-[15px] text-stone">{fmtDate(o.date, { month: "long", day: "numeric", year: "numeric" })} · {n} item{n > 1 ? "s" : ""}</span>
                  <span className="sm:hidden"><StatusPill s={o.status} /></span>
                </span>
                <span className="flex items-center gap-2 sm:gap-5"><span className="hidden sm:inline"><StatusPill s={o.status} /></span><span className="text-[19px]">{usd(orderTotal(o))}</span><IChevronRight size={18} className="text-ash" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
