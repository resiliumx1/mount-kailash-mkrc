import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { FDA, Field, I, PreviewNote, ProductPlate, cx } from "../components/ui";
import { emailOk, useTitle } from "../lib/util";

const COUNTRIES = ["Saint Lucia", "United States", "Canada", "United Kingdom", "Australia", "New Zealand", "Antigua and Barbuda", "Bahamas", "Barbados", "Belize", "Bermuda", "Cayman Islands", "Dominica", "Dominican Republic", "Grenada", "Guyana", "Haiti", "Jamaica", "Saint Kitts and Nevis", "Saint Vincent and the Grenadines", "Suriname", "Trinidad and Tobago", "Turks and Caicos Islands", "U.S. Virgin Islands"];
const ZIP_REQ = ["United States", "Canada", "United Kingdom"];
type Method = "" | "pickup" | "local" | "international";

const luhn = (n: string) => {
  const s = n.replace(/\D/g, "");
  if (s.length < 13) return false;
  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    let x = +s[s.length - 1 - i];
    if (i % 2) { x *= 2; if (x > 9) x -= 9; }
    sum += x;
  }
  return sum % 10 === 0;
};

export default function Checkout() {
  useTitle("Checkout | Mount Kailash");
  const { lines, subtotal, format, price, setQty, remove, currency, clear, count } = useStore();
  const nav = useNavigate();
  const physical = lines.some((l) => !l.product.is_digital);
  const [f, setF] = useState({ name: "", email: "", phone: "", method: "" as Method, a1: "", a2: "", city: "", state: "", zip: "", country: "Saint Lucia", same: true, b1: "", bcity: "", bzip: "", bcountry: "Saint Lucia", notes: "", terms: false, card: "", exp: "", cvv: "", cname: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [tried, setTried] = useState(false);
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f, v: string | boolean) => setF((s) => ({ ...s, [k]: v, ...(k === "method" && (v === "local" || v === "pickup") ? { country: "Saint Lucia" } : {}) }));
  const blur = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }));

  const opt = delivery.options.find((o) => o.id === f.method);
  const shipUsd = !physical || !opt ? 0 : opt.usd;
  const ship = currency === "XCD" ? (f.method === "local" ? 30 : shipUsd * USD_TO_XCD) : shipUsd;
  const total = subtotal + ship;

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Please enter your name.";
    if (!emailOk(f.email)) e.email = "Enter a valid email address — your confirmation goes here.";
    if (physical && f.phone.replace(/\D/g, "").length < 7) e.phone = "We need a number for delivery updates.";
    if (physical && !f.method) e.method = "Please choose how you'd like to receive your order. Orders outside Saint Lucia need International shipping.";
    const shipping = physical && f.method && f.method !== "pickup";
    if (shipping) {
      if (!f.a1.trim()) e.a1 = "Please enter an address.";
      if (!f.city.trim()) e.city = "Please enter a city.";
      if (ZIP_REQ.includes(f.country) && !f.zip.trim()) e.zip = "Your bank checks this — please enter the ZIP/postal code.";
    }
    if (!shipping || !f.same) {
      if (!f.b1.trim()) e.b1 = "Please enter the billing address.";
      if (!f.bcity.trim()) e.bcity = "Please enter a city.";
      if (ZIP_REQ.includes(f.bcountry) && !f.bzip.trim()) e.bzip = "Your bank checks this — please enter the ZIP/postal code on the card.";
    }
    if (!f.terms) e.terms = "Please agree to the Terms & Privacy Policy.";
    if (!luhn(f.card)) e.card = "Enter a valid card number.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) e.exp = "Enter expiry as MM/YY.";
    else { const [m, y] = f.exp.split("/").map(Number); const end = new Date(2000 + y, m, 1); if (end < new Date()) e.exp = "This card is expired."; }
    if (!/^\d{3,4}$/.test(f.cvv)) e.cvv = "Enter the 3–4 digit CVV / CVC.";
    return e;
  }, [f, physical]);
  const show = (k: string) => (tried || touched[k]) && errors[k];
  const contactDone = !errors.name && !errors.email && !errors.phone;
  const deliveryDone = !physical || (!errors.method && !errors.a1 && !errors.city && !errors.zip);
  const steps = [{ k: "Your order", done: lines.length > 0 }, { k: "Contact", done: contactDone }, ...(physical ? [{ k: "Delivery", done: deliveryDone }] : []), { k: "Payment", done: false }];
  const hint = !contactDone ? "Add your contact details to continue." : !deliveryDone ? "Complete your delivery address to continue." : errors.b1 || errors.bcity || errors.bzip ? "Complete your billing address to continue." : errors.terms ? "Please agree to the Terms & Privacy Policy." : null;

  const pay = (via: "card" | "paypal") => {
    setTried(true);
    const blocking = Object.keys(errors).filter((k) => via === "card" || !["card", "exp", "cvv"].includes(k));
    if (blocking.length) { document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(); return; }
    setBusy(true);
    const snapshot = {
      number: "PREVIEW-1234", name: f.name, email: f.email, method: f.method, currency,
      lines: lines.map((l) => ({ id: l.productId, slug: l.product.slug, name: l.product.name, qty: l.quantity, each: price(l.product), image: l.product.image_url })),
      subtotal, ship, total,
    };
    try { sessionStorage.setItem("mk-c-last-order", JSON.stringify(snapshot)); } catch { /* ignore */ }
    window.setTimeout(() => { clear(); nav("/order-confirmation/PREVIEW-1234"); }, 1100);
  };

  if (!lines.length) {
    return (
      <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
        <span className="eyebrow">Checkout</span>
        <h1 className="h-hero m-0">Your cart is <i className="text-gold">empty</i></h1>
        <p className="lede m-0 max-w-xl">There is nothing to pay for yet. Add a remedy from the apothecary and checkout will pick up from here.</p>
        <Link to="/shop" className="btn-gold">Visit the apothecary</Link>
      </section>
    );
  }

  return (
    <div className="wrap pb-28 pt-8">
      <Link to="/cart" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-mist hover:text-gold">{I.arrowL({ size: 16 })} Back to cart</Link>
      <h1 className="mt-3 font-serif text-[clamp(52px,7vw,104px)] font-normal leading-[0.92]">Checkout</h1>
      <ol className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s.k} className={cx("flex min-h-[36px] flex-none items-center gap-1.5 rounded-full border px-3 text-[14px] sm:min-h-[40px] sm:gap-2 sm:px-4", s.done ? "border-gold bg-gold text-ink" : "border-cream/25 text-mist")}>
            {s.done ? I.check({ size: 14 }) : <span className="text-[12px]">{i + 1}</span>}{s.k}
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={(e) => { e.preventDefault(); pay("card"); }} className="mt-10 grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        <div className="order-2 flex flex-col gap-12 lg:order-1">
          <PreviewNote>Preview checkout: nothing is charged and no order is created. Submitting shows the confirmation flow with your cart.</PreviewNote>

          <Block n="01" title="Contact">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name *" error={show("name") || undefined} className="sm:col-span-2"><input className="input" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} onBlur={blur("name")} aria-invalid={!!show("name")} maxLength={120} /></Field>
              <Field label="Email *" error={show("email") || undefined}><input className="input" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} onBlur={blur("email")} aria-invalid={!!show("email")} /></Field>
              <Field label={physical ? "Phone *" : "Phone (optional)"} error={show("phone") || undefined}><input className="input" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} onBlur={blur("phone")} aria-invalid={!!show("phone")} /></Field>
            </div>
          </Block>

          {physical && (
            <Block n="02" title="Delivery">
              <p id="m-note" className="m-0 mb-4 rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 text-[15px] leading-relaxed text-cream">{delivery.defaultNote}</p>
              <fieldset className="grid gap-3" aria-describedby="m-note m-hint">
                <legend className="mb-1 text-[15px] text-mist">Choose one. Nothing is selected for you, and your total updates as you choose.</legend>
                {delivery.options.map((o) => (
                  <label key={o.id} className={cx("flex min-h-[64px] cursor-pointer items-start gap-4 rounded-2xl border px-5 py-4 transition-colors", f.method === o.id ? "border-gold bg-gold/10" : "border-cream/20 hover:border-cream/50")}>
                    <input type="radio" name="method" className="mt-1" value={o.id} checked={f.method === o.id} onChange={() => set("method", o.id)} aria-invalid={!!show("method")} />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="flex flex-wrap justify-between gap-x-3 text-[16px]"><span>{o.label}</span><span className="text-gold">{currency === "XCD" ? (o.id === "local" ? "EC$30.00" : o.usd ? `EC$${(o.usd * USD_TO_XCD).toFixed(2)}` : "Free") : o.price}</span></span>
                      <span className="text-[14px] text-mist">{o.detail}</span>
                    </span>
                  </label>
                ))}
                <small id="m-hint" className="err">{show("method") ? errors.method : ""}</small>
              </fieldset>
              <p className="m-0 mt-3 text-[14px] text-mist">{returnsPolicy.short} <Link to="/terms-and-conditions#shipping" target="_blank" className="link-u text-cream">Shipping</Link> · <Link to="/terms-and-conditions#returns" target="_blank" className="link-u text-cream">Returns</Link></p>
              {f.method && f.method !== "pickup" && (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Address line 1 *" error={show("a1") || undefined} className="sm:col-span-2"><input className="input" autoComplete="address-line1" value={f.a1} onChange={(e) => set("a1", e.target.value)} onBlur={blur("a1")} aria-invalid={!!show("a1")} /></Field>
                  <Field label="Address line 2" className="sm:col-span-2"><input className="input" autoComplete="address-line2" value={f.a2} onChange={(e) => set("a2", e.target.value)} /></Field>
                  <Field label="City *" error={show("city") || undefined}><input className="input" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} onBlur={blur("city")} aria-invalid={!!show("city")} /></Field>
                  <Field label="State / Parish"><input className="input" autoComplete="address-level1" value={f.state} onChange={(e) => set("state", e.target.value)} /></Field>
                  <Field label={`Postal / ZIP code${ZIP_REQ.includes(f.country) ? " *" : ""}`} error={show("zip") || undefined}><input className="input" autoComplete="postal-code" value={f.zip} onChange={(e) => set("zip", e.target.value)} onBlur={blur("zip")} aria-invalid={!!show("zip")} /></Field>
                  <Field label="Country *"><select className="input" value={f.country} disabled={f.method === "local"} onChange={(e) => set("country", e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
                </div>
              )}
            </Block>
          )}

          <Block n={physical ? "03" : "02"} title="Card billing address">
            {physical && f.method && f.method !== "pickup" ? (
              <label className="flex min-h-[44px] items-center gap-3 text-[16px]"><input type="checkbox" checked={f.same} onChange={(e) => set("same", e.target.checked)} /> My billing address is the same as my delivery address</label>
            ) : (
              <p className="m-0 text-[15px] text-mist">Your bank checks this address against the card before approving the payment, so it is required even though nothing is being shipped.</p>
            )}
            {(!physical || !f.method || f.method === "pickup" || !f.same) && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Billing address line 1 *" error={show("b1") || undefined} className="sm:col-span-2"><input className="input" value={f.b1} onChange={(e) => set("b1", e.target.value)} onBlur={blur("b1")} aria-invalid={!!show("b1")} /></Field>
                <Field label="City *" error={show("bcity") || undefined}><input className="input" value={f.bcity} onChange={(e) => set("bcity", e.target.value)} onBlur={blur("bcity")} aria-invalid={!!show("bcity")} /></Field>
                <Field label={`Postal / ZIP code${ZIP_REQ.includes(f.bcountry) ? " *" : ""}`} error={show("bzip") || undefined}><input className="input" value={f.bzip} onChange={(e) => set("bzip", e.target.value)} onBlur={blur("bzip")} aria-invalid={!!show("bzip")} /></Field>
                <Field label="Country *" className="sm:col-span-2"><select className="input" value={f.bcountry} onChange={(e) => set("bcountry", e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
                <p className="m-0 text-[14px] text-mist sm:col-span-2">Use the address your card statement is sent to — banks check this when approving the payment.</p>
              </div>
            )}
          </Block>

          <Block n={physical ? "04" : "03"} title="Order notes" optional>
            <label className="sr-only" htmlFor="notes">Order notes</label>
            <textarea id="notes" className="input min-h-[110px]" maxLength={1000} placeholder="Any special requests or delivery instructions..." value={f.notes} onChange={(e) => set("notes", e.target.value)} />
          </Block>

          <Block n={physical ? "05" : "04"} title="Payment" aside={<span className="font-serif text-[26px] text-gold">{format(total)}</span>}>
            <label className="flex min-h-[44px] items-start gap-3 text-[16px]">
              <input type="checkbox" className="mt-0.5" checked={f.terms} onChange={(e) => set("terms", e.target.checked)} aria-invalid={!!show("terms")} />
              <span>I have read and agree to the <Link to="/terms-and-conditions" target="_blank" className="underline underline-offset-2">Terms & Conditions</Link> and <Link to="/privacy-policy" target="_blank" className="underline underline-offset-2">Privacy Policy</Link>.</span>
            </label>
            <div className="mt-6 grid gap-5 rounded-[24px] bg-green-deep p-6 sm:grid-cols-2 sm:p-8">
              <Field label="Cardholder name" className="sm:col-span-2"><input className="input" autoComplete="cc-name" value={f.cname || f.name} onChange={(e) => set("cname", e.target.value)} /></Field>
              <Field label="Card number" error={show("card") || undefined} className="sm:col-span-2"><input className="input tracking-[0.08em]" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={f.card} onChange={(e) => set("card", e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim())} onBlur={blur("card")} aria-invalid={!!show("card")} /></Field>
              <Field label="Expiry" error={show("exp") || undefined}><input className="input" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={f.exp} onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 4); set("exp", v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v); }} onBlur={blur("exp")} aria-invalid={!!show("exp")} /></Field>
              <Field label="CVV" error={show("cvv") || undefined}><input className="input" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={f.cvv} onChange={(e) => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))} onBlur={blur("cvv")} aria-invalid={!!show("cvv")} /></Field>
              <button type="submit" disabled={busy} className="btn-gold sm:col-span-2">{busy ? "Processing…" : `Pay ${format(total)}`}</button>
              <p className="m-0 text-center text-[13px] text-mist sm:col-span-2">Secure card processing by Authorize.net on the live site · preview takes no payment</p>
            </div>
            <div className="my-6 flex items-center gap-4 text-[13px] uppercase tracking-[0.2em] text-mist"><span className="h-px flex-1 bg-cream/20" />or pay with PayPal<span className="h-px flex-1 bg-cream/20" /></div>
            <button type="button" onClick={() => pay("paypal")} disabled={busy} className="btn w-full bg-[#ffc439] text-[#111] hover:brightness-95"><b className="font-semibold italic">PayPal</b></button>
            {hint && <p className="m-0 mt-4 text-[14px] text-gold-pale">{hint}</p>}
            {tried && Object.keys(errors).length > 0 && <p role="alert" className="err mt-2">Please correct the highlighted fields.</p>}
          </Block>
        </div>

        {/* Summary */}
        <aside className="order-1 lg:order-2 lg:sticky lg:top-[92px] lg:self-start">
          <div className="on-cream rounded-[28px] bg-cream p-6 text-green sm:p-8">
            <h2 className="m-0 font-serif text-[32px]">Your order <span className="text-ink-mute">({count})</span></h2>
            <ul className="m-0 mt-5 flex list-none flex-col gap-4 p-0">
              {lines.map((l) => (
                <li key={l.productId} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[60px_minmax(0,1fr)_auto] sm:gap-4">
                  <ProductPlate p={l.product} shape="round" className="h-12 w-12 sm:h-[60px] sm:w-[60px]" />
                  <div className="min-w-0">
                    <p className="m-0 break-words font-serif text-[21px] leading-tight">{l.product.name}</p>
                    <div className="mt-1 flex items-center gap-1 text-[14px]">
                      <button type="button" onClick={() => setQty(l.productId, l.quantity - 1)} aria-label={`Decrease quantity of ${l.product.name}`} className="grid h-9 w-9 place-items-center rounded-full border border-green/20">{I.minus({ size: 12 })}</button>
                      <span className="w-6 text-center">{l.quantity}</span>
                      <button type="button" onClick={() => setQty(l.productId, l.quantity + 1)} aria-label={`Increase quantity of ${l.product.name}`} className="grid h-9 w-9 place-items-center rounded-full border border-green/20">{I.plus({ size: 12 })}</button>
                      <button type="button" onClick={() => remove(l.productId)} aria-label={`Remove ${l.product.name}`} className="ml-1 grid h-9 w-9 flex-none place-items-center rounded-full border border-green/20 text-green hover:bg-green hover:text-cream">{I.close({ size: 14 })}</button>
                    </div>
                  </div>
                  <span className="text-[15px]">{format(price(l.product) * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex min-w-0 gap-2">
              <label className="sr-only" htmlFor="code">Discount or referral code</label>
              <input id="code" className="input min-h-[44px] min-w-0 uppercase placeholder:normal-case" placeholder="Discount or referral code" value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setCodeMsg(""); }} />
              <button type="button" className="btn-ghost-dark min-h-[44px] px-4" onClick={() => setCodeMsg(code.trim() ? "Preview: codes are checked on the live site." : "Enter a code first.")}>Apply</button>
            </div>
            {codeMsg && <p className="m-0 mt-2 text-[13px] text-ink-soft">{codeMsg}</p>}
            <dl className="m-0 mt-6 grid gap-2.5 border-t border-green/15 pt-5 text-[16px]">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="m-0">{format(subtotal)}</dd></div>
              {physical && <div className="flex justify-between gap-4"><dt>{opt ? opt.label : "Delivery"}</dt><dd className="m-0 text-right">{!f.method ? "Choose above" : ship === 0 ? "Free" : format(ship)}</dd></div>}
              <div className="mt-2 flex items-end justify-between border-t border-green/15 pt-4"><dt className="font-serif text-[26px]">Total</dt><dd className="m-0 font-serif text-[34px] leading-none">{format(total)}</dd></div>
            </dl>
          </div>
          <FDA className="mt-5 px-2 text-mist" />
        </aside>
      </form>
      {busy && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-green-deep/90" role="status">
          <div className="flex flex-col items-center gap-4 text-center"><span className="dot" /><p className="m-0 font-serif text-[28px]">Finalizing your order…</p><p className="m-0 text-mist">Preview: no payment is taken.</p></div>
        </div>
      )}
    </div>
  );
}

function Block({ n, title, children, optional, aside }: { n: string; title: string; children: React.ReactNode; optional?: boolean; aside?: React.ReactNode }) {
  return (
    <section className="border-t border-cream/20 pt-6">
      <div className="mb-6 flex items-baseline gap-4">
        <span className="text-[14px] text-gold">{n}</span>
        <h2 className="m-0 font-serif text-[34px] leading-none">{title}{optional && <span className="ml-2 font-sans text-[15px] text-mist">optional</span>}</h2>
        {aside && <span className="ml-auto">{aside}</span>}
      </div>
      {children}
    </section>
  );
}
