import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { customerById, usd, xcd } from "@shared/admin/sample";
import { paymentLabel } from "@shared/admin/model";
import { site, media } from "@shared/lib/site";
import { useAdmin } from "../store";
import { btn, fmtDate } from "../ui";

/** Printable invoice or packing slip. Plain black on white when printed. */
export default function PrintDoc({ kind }: { kind: "invoice" | "slip" }) {
  const { number } = useParams();
  const { s } = useAdmin();
  const o = s.orders.find((x) => x.number === number);
  const title = kind === "invoice" ? "Invoice" : "Packing slip";
  useEffect(() => { document.title = `${title} ${number} · Mount Kailash`; }, [title, number]);
  if (!o) return <main className="p-10"><h1 className="font-display text-[28px]">Order {number} not found</h1><Link to="/admin/orders" className="underline">Back to orders</Link></main>;
  const c = customerById(o.customerId);
  return (
    <div className="min-h-screen bg-ash py-6 print:bg-white print:py-0">
      <style>{`@media print { @page { margin: 14mm; } body::before { display: none !important; } .no-print { display: none !important; } body { background: #fff !important; } }`}</style>
      <div className="no-print mx-auto mb-4 flex max-w-[800px] flex-wrap items-center justify-between gap-2 px-4">
        <Link to={`/admin/orders/${o.number}`} className="text-[14px] underline underline-offset-4">Back to order {o.number}</Link>
        <button type="button" onClick={() => window.print()} className={btn("primary")}>Print {title.toLowerCase()}</button>
      </div>
      <main className="mx-auto max-w-[800px] border border-ink/30 bg-white p-8 text-[14px] text-black print:max-w-none print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-black pb-4">
          <div className="flex items-center gap-3">
            <img src={media.logoGreen} alt="" width={48} height={48} className="h-12 w-12" />
            <div><p className="font-display text-[22px] leading-none">{site.name}</p><p className="mt-1 text-[12.5px]">{site.address}<br />{site.serviceEmail} · {site.phones[1].display}</p></div>
          </div>
          <div className="text-right">
            <h1 className="font-display text-[30px] leading-none">{title}</h1>
            <p className="mt-2 font-mono text-[13px]">{o.number}<br />{fmtDate(o.createdAt)}</p>
          </div>
        </header>
        <section className="grid gap-6 py-5 sm:grid-cols-2">
          <div><p className="font-mono text-[11px] uppercase tracking-[.08em]">{kind === "invoice" ? "Bill to" : "Ship to"}</p><p className="mt-1">{c.name}<br />{c.city}, {c.country}<br />{c.email}<br />{c.phone}</p></div>
          <div><p className="font-mono text-[11px] uppercase tracking-[.08em]">Delivery</p><p className="mt-1">{o.delivery === "pickup" ? "Collect in person, Saint Lucia" : o.delivery === "local" ? "Local delivery, Saint Lucia" : "International shipping"}{o.courier && <><br />{o.courier} {o.tracking}</>}</p>
            {kind === "invoice" && <p className="mt-2">Payment: {o.paymentMethod} · {paymentLabel[o.payment]}</p>}</div>
        </section>
        <table className="w-full border-collapse">
          <caption className="sr-only">Items</caption>
          <thead><tr className="border-b border-black text-left font-mono text-[11px] uppercase tracking-[.08em]">
            {kind === "slip" && <th scope="col" className="w-10 py-2">Packed</th>}
            <th scope="col" className="py-2">Item</th><th scope="col" className="py-2 text-right">Qty</th>
            {kind === "invoice" && <><th scope="col" className="py-2 text-right">Unit</th><th scope="col" className="py-2 text-right">Amount</th></>}
          </tr></thead>
          <tbody>
            {o.items.map((it, i) => (
              <tr key={i} className="border-b border-black/20">
                {kind === "slip" && <td className="py-2"><span className="inline-block h-4 w-4 border border-black" aria-label="tick box" /></td>}
                <td className="py-2">{it.name}</td><td className="py-2 text-right font-mono">{it.qty}</td>
                {kind === "invoice" && <><td className="py-2 text-right font-mono">{usd(it.unitUsd)}</td><td className="py-2 text-right font-mono">{usd(it.unitUsd * it.qty)}</td></>}
              </tr>
            ))}
          </tbody>
        </table>
        {kind === "invoice" ? (
          <dl className="ml-auto mt-4 w-full max-w-[300px] font-mono text-[13px]">
            {([["Subtotal", o.subtotalUsd], ["Shipping", o.shippingUsd], ...(o.discountUsd ? [["Discount", -o.discountUsd]] : []), ["Total", o.totalUsd], ...(o.refundedUsd ? [["Refunded", -o.refundedUsd]] : [])] as [string, number][]).map(([k, v]) => (
              <div key={k} className={`flex justify-between py-1 ${k === "Total" ? "border-t border-black font-semibold" : ""}`}><dt>{k}</dt><dd>{usd(v)}</dd></div>
            ))}
            <div className="flex justify-between py-1 text-[12px]"><dt>Total in EC$</dt><dd>{xcd(o.totalUsd)}</dd></div>
          </dl>
        ) : (
          <p className="mt-6 text-[13px]">Packed by: ____________________ &nbsp; Date: ____________ &nbsp; Items checked: ____ of {o.items.reduce((n, i) => n + i.qty, 0)}</p>
        )}
        <footer className="mt-10 border-t border-black/30 pt-3 text-[11.5px] leading-[1.5]">
          Thank you for your order. Questions: {site.serviceEmail}. {kind === "invoice" && "Prices in US dollars; EC$ at 2.70."} Sample document from the admin preview.
        </footer>
      </main>
    </div>
  );
}
