import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { useProducts } from "@shared/lib/data";
import { site } from "@shared/lib/site";
import { splitName } from "@/lib/catalog";
import { useTitle } from "@/lib/hooks";
import { MiniPlate } from "@/components/Specimen";
import { Botanical } from "@/components/Botanical";
import { Icon, Stamp } from "@/components/ui";

type Snap = { lines: { id: string; slug: string; name: string; qty: number; line: number }[]; subtotal: number; ship: number; total: number; currency: "USD" | "XCD"; method: string; name: string; email: string; city: string; country: string };

export default function OrderConfirmation() {
  const { orderNumber = "—" } = useParams();
  useTitle(`Order ${orderNumber} | Mount Kailash`);
  const products = useProducts();
  const { clear, lines } = useStore();
  const [snap] = useState<Snap | null>(() => { try { return JSON.parse(sessionStorage.getItem("mk-d-last-order") || "null"); } catch { return null; } });
  // the preview "order" empties the cart, as a real one would
  useEffect(() => { if (snap && lines.length) clear(); }, []);
  const fmt = (n: number) => `${snap?.currency === "XCD" ? "EC$" : "US$"}${n.toFixed(2)}`;
  const preview = orderNumber.startsWith("PREVIEW");
  const methodLabel = snap?.method === "pickup" ? "Pickup in Saint Lucia" : snap?.method === "local" ? "Local delivery, Saint Lucia" : snap?.method === "international" ? `International shipping to ${snap.country}` : "Digital delivery";

  return (
    <section className="wrap grid gap-14 pb-24 pt-8 lg:grid-cols-[1fr_440px]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-4"><Stamp now rotate={-5}>Received</Stamp>{preview && <Stamp now rotate={3} delay={0.6} tone="ink">Preview order</Stamp>}</div>
        <h1 className="h-display text-[clamp(48px,6.4vw,100px)]">Thank you for your order</h1>
        <p className="lede max-w-[560px]">Your payment was received and your order is now being prepared.{preview && " (In this preview nothing was charged and no order was created: this is the page a customer sees after paying.)"}</p>
        <div className="flex flex-wrap items-center gap-6 border-y border-ink py-5">
          <div><p className="tag-mono text-ink-soft">Order number</p><p className="mt-1 font-mono text-[28px]">{orderNumber}</p></div>
          {snap?.email && <p className="max-w-[320px] text-[15px] text-ink-soft">A confirmation email is on its way to <b className="font-medium text-ink">{snap.email}</b>.</p>}
          {!snap?.email && <p className="max-w-[360px] text-[15px] text-ink-soft">Keep this order number. You can look up your order anytime from your account.</p>}
        </div>
        <div className="flex flex-wrap gap-3"><Link to="/shop" className="btn-line">Continue browsing</Link><Link to="/account" className="btn-ink">View my orders</Link></div>
        <p className="text-[15px] text-ink-soft">Questions? Write to <a href={`mailto:${site.serviceEmail}`} className="link-u">{site.serviceEmail}</a> or <a href={site.whatsappLink(`Hello, a question about order ${orderNumber}.`)} target="_blank" rel="noreferrer" className="link-u">message us on WhatsApp</a>.</p>
      </div>
      <aside className="relative bg-card p-6 shadow-[0_20px_44px_rgba(29,42,34,.12)] sm:p-8">
        <span className="tape -top-2.5 left-10" aria-hidden />
        <div className="flex items-center justify-between font-mono text-[12px] text-ink-soft"><span>Packing slip</span><span>{orderNumber}</span></div>
        {snap ? (
          <>
            <ul className="mt-4 divide-y divide-dashed divide-ink/30 border-y border-ink">
              {snap.lines.map((l) => {
                const p = products.find((x) => x.id === l.id);
                return (
                  <li key={l.id} className="flex items-center gap-3 py-3">
                    {p && <MiniPlate p={p} size={48} />}
                    <span className="flex-1 text-[15px]">{splitName(l.name).common} <span className="font-mono text-[12px] text-ink-soft">× {l.qty}</span></span>
                    <span className="font-mono text-[14px]">{fmt(l.line)}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-3 font-mono text-[14px]">
              <div className="flex justify-between py-1.5"><dt>Subtotal</dt><dd>{fmt(snap.subtotal)}</dd></div>
              <div className="flex justify-between py-1.5"><dt>{methodLabel}</dt><dd>{snap.ship ? fmt(snap.ship) : "Free"}</dd></div>
              <div className="flex justify-between border-t border-ink pt-3 text-[20px]"><dt>Total</dt><dd>{fmt(snap.total)}</dd></div>
            </dl>
            {snap.lines.some((l) => l.slug === "the-new-herbal-manual-ebook") && (
              <div className="mt-5 rounded-tag bg-sulfur p-4"><p className="font-medium">Your ebook is ready to download</p><p className="mt-1 text-[14px]">On the live site a download button for The New Herbal Manual (PDF) appears here, and the link is emailed too.</p></div>
            )}
          </>
        ) : (
          <div className="mt-6 flex flex-col items-center gap-3 py-6 text-center">
            <Botanical kind="seed" className="h-[160px] text-ink/60" />
            <p className="text-[15px] text-ink-soft">The packing slip appears here after checkout.</p>
            <Link to="/shop" className="inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4">Browse the collection <Icon.arrow className="h-4 w-4" /></Link>
          </div>
        )}
      </aside>
    </section>
  );
}
