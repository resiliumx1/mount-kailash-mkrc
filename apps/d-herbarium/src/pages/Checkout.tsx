import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { splitName } from "@/lib/catalog";
import { useTitle } from "@/lib/hooks";
import { MiniPlate } from "@/components/Specimen";
import { FDA, Icon, PreviewRibbon } from "@/components/ui";

const COUNTRIES = ["Saint Lucia", "United States", "Canada", "United Kingdom", "Australia", "New Zealand", "Antigua and Barbuda", "Bahamas", "Barbados", "Belize", "Bermuda", "Cayman Islands", "Dominica", "Dominican Republic", "Grenada", "Guyana", "Haiti", "Jamaica", "Saint Kitts and Nevis", "Saint Vincent and the Grenadines", "Suriname", "Trinidad and Tobago", "Turks and Caicos Islands", "U.S. Virgin Islands"];
type Method = "" | "pickup" | "local" | "international";
const LOCAL_XCD = 30;

function Card({ n, title, children, aside }: { n: string; title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <fieldset className="border-t border-ink pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-baseline justify-between gap-4"><h2 className="flex items-baseline gap-3 font-display text-[30px] leading-none"><span className="font-mono text-[13px] text-ink-soft">{n}</span>{title}</h2>{aside}</div>
      {children}
    </fieldset>
  );
}

export default function Checkout() {
  useTitle("Checkout | Mount Kailash");
  const { lines, subtotal, format, price, setQty, remove, currency } = useStore();
  const nav = useNavigate();
  const physical = lines.some((l) => !l.product.is_digital);
  const [f, setF] = useState({ name: "", email: "", phone: "", a1: "", a2: "", city: "", state: "", zip: "", country: "Saint Lucia", notes: "", billSame: true, b1: "", bcity: "", bzip: "", bcountry: "Saint Lucia", terms: false });
  const [method, setMethod] = useState<Method>("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [tried, setTried] = useState(false);
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const up = (k: keyof typeof f, v: string | boolean) => setF((x) => ({ ...x, [k]: v }));
  const show = (k: string) => tried || touched[k];
  const blur = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }));

  const shipUsd = !physical || !method ? 0 : method === "local" ? LOCAL_XCD / USD_TO_XCD : delivery.options.find((o) => o.id === method)?.usd ?? 0;
  const ship = currency === "XCD" ? shipUsd * USD_TO_XCD : shipUsd;
  const total = subtotal + ship;
  const zipNeeded = ["United States", "Canada", "United Kingdom"].includes(f.country);
  const errs: Record<string, string> = {};
  if (!f.name.trim()) errs.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) errs.email = "Enter a valid email address — your confirmation goes here.";
  if (physical && f.phone.replace(/\D/g, "").length < 7) errs.phone = "We need a number for delivery updates.";
  if (physical && !method) errs.method = "Please choose a delivery method. Orders outside Saint Lucia need International Shipping.";
  const shipping = physical && method && method !== "pickup";
  if (shipping && !f.a1.trim()) errs.a1 = "Please enter an address.";
  if (shipping && !f.city.trim()) errs.city = "Please enter a city.";
  if (shipping && zipNeeded && !f.zip.trim()) errs.zip = "Your bank checks this — please enter the ZIP/postal code.";
  const needBill = !shipping || !f.billSame;
  if (needBill && !f.b1.trim()) errs.b1 = "Please enter the billing address.";
  if (needBill && !f.bcity.trim()) errs.bcity = "Please enter a city.";
  if (!f.terms) errs.terms = "Please agree to the Terms & Privacy Policy.";
  const hint = errs.name || errs.email || errs.phone ? "Add your contact details to continue." : errs.method || errs.a1 || errs.city || errs.zip ? "Complete your delivery address to continue." : errs.b1 || errs.bcity ? "Complete your billing address to continue." : errs.terms ? "Please agree to the Terms & Privacy Policy." : "";
  const steps = [lines.length > 0, !errs.name && !errs.email && !errs.phone, !physical || (!errs.method && !errs.a1 && !errs.city && !errs.zip), !hint];

  const submit = (e: FormEvent) => {
    e.preventDefault(); setTried(true);
    if (hint) { document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(); return; }
    try {
      sessionStorage.setItem("mk-d-last-order", JSON.stringify({
        lines: lines.map((l) => ({ id: l.product.id, slug: l.product.slug, name: l.product.name, qty: l.quantity, line: price(l.product) * l.quantity })),
        subtotal, ship, total, currency, method, name: f.name, email: f.email, city: f.city, country: method === "international" ? f.country : "Saint Lucia",
      }));
    } catch { /* */ }
    nav("/order-confirmation/PREVIEW-1234");
  };

  const input = (k: keyof typeof f, label: string, opts: { type?: string; req?: boolean; auto?: string; className?: string; ph?: string } = {}) => (
    <label className={`field ${opts.className ?? ""}`}>
      <span>{label}{opts.req ? " *" : ""}</span>
      <input type={opts.type ?? "text"} autoComplete={opts.auto} placeholder={opts.ph} className="input" value={f[k] as string} onChange={(e) => up(k, e.target.value)} onBlur={blur(k)} aria-invalid={show(k) && !!errs[k]} />
      {show(k) && errs[k] && <em className="err not-italic">{errs[k]}</em>}
    </label>
  );

  if (!lines.length) return (
    <section className="wrap grid min-h-[60vh] place-items-center py-20 text-center">
      <div className="flex flex-col items-center gap-5"><h1 className="h-display text-[clamp(44px,6vw,80px)]">Your cart is empty</h1><p className="lede">There is nothing to check out yet.</p><Link to="/shop" className="btn-ink">Continue browsing</Link></div>
    </section>
  );

  return (
    <form onSubmit={submit} noValidate className="wrap pb-28 pt-4">
      <Link to="/cart" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] underline underline-offset-4"><Icon.back className="h-4 w-4" />Back to cart</Link>
      <div className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="h-display text-[clamp(46px,6vw,92px)]">Checkout</h1>
        <ol className="flex flex-wrap gap-2 font-mono text-[12px]" aria-label="Progress">
          {([["Your order", steps[0]], ["Contact", steps[1]], ...(physical ? [["Delivery", steps[2]]] : []), ["Payment", steps[3]]] as [string, boolean][]).map(([s, done], i) => {
            return <li key={s} className={`flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 ${done ? "border-ink bg-ink text-paper" : "border-ink/40"}`}>{done ? <Icon.check className="h-3.5 w-3.5" /> : <span>{i + 1}</span>}{s}</li>;
          })}
        </ol>
      </div>
      <PreviewRibbon>Preview mode: no card details are taken and no order is placed. Submitting shows the confirmation the customer would see.</PreviewRibbon>

      <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1fr_420px] [&>*]:min-w-0">
        <aside className="order-first lg:order-last lg:sticky lg:top-[96px]" aria-label="Your order">
          <div className="relative bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)]">
            <span className="tape -top-2.5 right-8" aria-hidden />
            <p className="tag-mono text-seal">Your order</p>
            <ul className="mt-3 divide-y divide-ink/15">
              {lines.map(({ product: p, quantity }) => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  <MiniPlate p={p} size={52} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-medium">{splitName(p.name).common}</p>
                    <div className="mt-1 flex items-center gap-1 font-mono text-[12px]">
                      <button type="button" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.id, quantity - 1)} className="grid h-8 w-8 place-items-center rounded-full border border-ink/40"><Icon.minus className="h-3 w-3" /></button>
                      <span className="w-6 text-center">{quantity}</span>
                      <button type="button" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.id, quantity + 1)} className="grid h-8 w-8 place-items-center rounded-full border border-ink/40"><Icon.plus className="h-3 w-3" /></button>
                      <button type="button" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)} className="ml-1 grid h-8 w-8 place-items-center rounded-full text-seal hover:bg-seal/10"><Icon.close className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <span className="font-mono text-[14px]">{format(price(p) * quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2">
              <label className="sr-only" htmlFor="code">Discount or referral code</label>
              <input id="code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Discount or referral code" className="input !min-h-[44px] min-w-0 flex-1 font-mono uppercase" />
              <button type="button" onClick={() => setCodeMsg(code ? "Codes are checked on the live site. None applied in preview." : "")} className="btn-line !min-h-[44px] !px-4">Apply</button>
            </div>
            {codeMsg && <p className="mt-2 font-mono text-[12px] text-ink-soft">{codeMsg}</p>}
            <dl className="mt-4 font-mono text-[14px]">
              <div className="flex justify-between border-b border-dashed border-ink/40 py-2"><dt>Subtotal</dt><dd>{format(subtotal)}</dd></div>
              {physical && <div className="flex justify-between gap-3 border-b border-dashed border-ink/40 py-2"><dt>Delivery</dt><dd className="text-right">{!method ? "Choose a method" : `${delivery.options.find((o) => o.id === method)?.label}: ${ship === 0 ? "Free" : format(ship)}`}</dd></div>}
              <div className="flex items-baseline justify-between pt-3"><dt className="font-sans text-[18px] font-medium">Total</dt><dd className="text-[26px]">{format(total)}</dd></div>
            </dl>
            <p className="mt-1 text-right font-mono text-[12px] text-ink-soft">Charged in USD on the live site</p>
            <p className="mt-4 border-t border-ink/20 pt-3 text-[13px] leading-[1.55] text-ink-soft">{returnsPolicy.short} <Link to="/terms-and-conditions#returns" className="link-u">Returns policy</Link></p>
          </div>
          <FDA className="mt-4" />
        </aside>

        <div className="flex flex-col gap-12">
          <Card n="01" title="Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              {input("name", "Full name", { req: true, auto: "name", className: "sm:col-span-2" })}
              {input("email", "Email", { req: true, type: "email", auto: "email" })}
              {input("phone", physical ? "Phone" : "Phone (optional)", { req: physical, type: "tel", auto: "tel" })}
            </div>
          </Card>

          {physical && (
            <Card n="02" title="Delivery">
              <p className="mb-4 rounded-tag border-l-[3px] border-seal bg-card p-4 text-[15px] leading-[1.55]"><span className="font-medium">Choose how your order reaches you.</span> {delivery.defaultNote}</p>
              <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Delivery method" aria-required="true">
                {delivery.options.map((o) => [o.id as Method, o.label, o.detail, o.price] as const).map(([k, t, d, pr]) => (
                  <button key={k} type="button" role="radio" aria-checked={method === k} onClick={() => { setMethod(k); if (k !== "international") up("country", "Saint Lucia"); }}
                    className={`flex min-h-[112px] flex-col items-start gap-1 rounded-tag border p-4 text-left transition-colors ${method === k ? "border-ink bg-sulfur" : "border-ink/40 bg-card hover:border-ink"}`}>
                    <span className="font-mono text-[12px] text-ink-soft">{pr}</span>
                    <span className="font-display text-[22px] leading-tight">{t}</span>
                    <span className="text-[14px] leading-[1.45] text-ink-soft">{d}</span>
                  </button>
                ))}
              </div>
              {show("method") && errs.method && <p className="err mt-2">{errs.method}</p>}
              {method === "pickup" && <p className="mt-4 rounded-tag bg-card p-4 text-[15px]">Pickup means you collect the order yourself in Saint Lucia; nothing is posted to you. {delivery.options[0].detail}.</p>}
              {shipping && (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {input("a1", "Address line 1", { req: true, auto: "address-line1", className: "sm:col-span-2" })}
                  {input("a2", "Address line 2", { auto: "address-line2", className: "sm:col-span-2" })}
                  {input("city", "City", { req: true, auto: "address-level2" })}
                  {input("state", "State / parish", { auto: "address-level1" })}
                  {input("zip", "Postal / ZIP code", { req: zipNeeded, auto: "postal-code" })}
                  <label className="field"><span>Country *</span>
                    <select className="input" value={f.country} disabled={method === "local"} onChange={(e) => up("country", e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
                  </label>
                </div>
              )}
            </Card>
          )}

          <Card n={physical ? "03" : "02"} title="Card billing address">
            {shipping ? (
              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[16px]"><input type="checkbox" checked={f.billSame} onChange={(e) => up("billSame", e.target.checked)} className="h-5 w-5 accent-[#1F3A2B]" />My billing address is the same as my delivery address</label>
            ) : <p className="text-[15px] text-ink-soft">Your bank checks this address against the card before approving the payment, so it is required even though nothing is being shipped.</p>}
            {needBill && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {input("b1", "Billing address line 1", { req: true, className: "sm:col-span-2" })}
                {input("bcity", "City", { req: true })}
                {input("bzip", "Postal / ZIP code")}
                <label className="field sm:col-span-2"><span>Country *</span><select className="input" value={f.bcountry} onChange={(e) => up("bcountry", e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></label>
                <p className="font-mono text-[12px] text-ink-soft sm:col-span-2">Use the address your card statement is sent to — banks check this when approving the payment.</p>
              </div>
            )}
          </Card>

          <Card n={physical ? "04" : "03"} title="Order notes">
            <label className="field"><span>Optional</span><textarea rows={3} maxLength={1000} className="input" placeholder="Any special requests or delivery instructions…" value={f.notes} onChange={(e) => up("notes", e.target.value)} /></label>
          </Card>

          <Card n={physical ? "05" : "04"} title="Payment" aside={<span className="font-mono text-[14px]">Total {format(total)}</span>}>
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[16px]">
              <input type="checkbox" checked={f.terms} onChange={(e) => up("terms", e.target.checked)} aria-invalid={tried && !!errs.terms} className="mt-1 h-5 w-5 accent-[#1F3A2B]" />
              <span>I have read and agree to the <Link to="/terms-and-conditions" target="_blank" className="link-u">Terms &amp; Conditions</Link> and <Link to="/privacy-policy" target="_blank" className="link-u">Privacy Policy</Link>.</span>
            </label>
            <div className="relative mt-6 rounded-tag border border-dashed border-ink p-5">
              <p className="tag-mono mb-4 flex items-center gap-2"><Icon.lock className="h-4 w-4" />Card · processed by Authorize.net on the live site</p>
              <div className="grid gap-3 sm:grid-cols-4" aria-hidden>
                <span className="input flex items-center text-ink-soft sm:col-span-4">Cardholder name</span>
                <span className="input flex items-center font-mono text-ink-soft sm:col-span-2">1234 5678 9012 3456</span>
                <span className="input flex items-center font-mono text-ink-soft">MM/YY</span>
                <span className="input flex items-center font-mono text-ink-soft">CVV</span>
              </div>
              <p className="mt-3 text-[14px] text-ink-soft">Card entry is switched off in this preview. On the live site you can also pay with PayPal.</p>
            </div>
            {tried && hint && <p className="err mt-4 text-[13px]" role="alert">{hint}</p>}
            <button type="submit" className="btn-ink mt-6 w-full !min-h-[56px] text-[17px]">Place order · {format(total)} <span className="font-mono text-[12px]">(preview)</span></button>
            <p className="mt-3 text-center font-mono text-[12px] text-ink-soft">{steps.filter(Boolean).length} of {steps.length} steps complete</p>
          </Card>
        </div>
      </div>
    </form>
  );
}
