import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { FDA, Field, Plate, PreviewBadge } from "../components/bits";
import { Icon } from "../components/Icon";
import { Steps, QtyStepper } from "./Cart";
import { useProductMeta, useTitle } from "../lib/ui";

const COUNTRIES = ["Saint Lucia", "United States", "Canada", "United Kingdom", "Australia", "New Zealand", "Antigua and Barbuda", "Bahamas", "Barbados", "Belize", "Bermuda", "Cayman Islands", "Dominica", "Dominican Republic", "Grenada", "Guyana", "Haiti", "Jamaica", "Saint Kitts and Nevis", "Saint Vincent and the Grenadines", "Suriname", "Trinidad and Tobago", "Turks and Caicos Islands", "U.S. Virgin Islands"];
/** Delivery choices come from the shared policy (what the live checkout charges). Nothing is preselected. */
const METHODS = delivery.options;
type Method = string;
/** Local delivery is a flat EC$30; show it exactly in EC$ instead of a converted figure. */
const shipIn = (m: (typeof METHODS)[number], cur: string) => (cur === "XCD" ? (m.id === "local" ? 30 : m.usd * USD_TO_XCD) : m.usd);

const luhn = (n: string) => { let s = 0, alt = false; for (let i = n.length - 1; i >= 0; i--) { let d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } s += d; alt = !alt; } return n.length >= 13 && s % 10 === 0; };

export const LAST_ORDER_KEY = "mk-b-last-order";

export default function Checkout() {
  useTitle("Checkout");
  const store = useStore();
  const { lines, count, subtotal, format, price, setQty, remove, currency, clear } = store;
  const { pal } = useProductMeta();
  const nav = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [method, setMethod] = useState<Method>("");
  const [f, setF] = useState({ name: "", email: "", phone: "", a1: "", a2: "", city: "", region: "", zip: "", country: "Saint Lucia", notes: "" });
  const [card, setCard] = useState({ holder: "", number: "", exp: "", cvv: "", zip: "" });
  const [terms, setTerms] = useState(false);
  const [code, setCode] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const physical = lines.some((l) => !l.product.is_digital);

  if (!lines.length) {
    return (
      <div className="wrap flex min-h-[55vh] flex-col items-start justify-center gap-5 py-20">
        <h1 className="h-lg m-0">Your cart is empty</h1>
        <p className="lede m-0">Add a remedy or two, then come back to check out.</p>
        <Link to="/shop" className="btn-deep">Continue shopping</Link>
      </div>
    );
  }

  const chosen = METHODS.find((m) => m.id === method);
  const shipShown = !physical || !chosen ? 0 : shipIn(chosen, currency);
  const total = subtotal + shipShown;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const e1: Record<string, string> = {};
  if (!f.name.trim()) e1.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e1.email = "Enter a valid email address; your confirmation goes here.";
  if (physical && f.phone.replace(/\D/g, "").length < 7) e1.phone = "We need a number for delivery updates.";
  if (physical && !method) e1.method = "Please choose a delivery method. Orders outside Saint Lucia need international shipping.";
  if (physical && method && method !== "pickup") {
    if (!f.a1.trim()) e1.a1 = "Please enter an address.";
    if (!f.city.trim()) e1.city = "Please enter a city.";
    if (["United States", "Canada", "United Kingdom"].includes(f.country) && !f.zip.trim()) e1.zip = "Please enter the ZIP or postal code.";
  }
  const e2: Record<string, string> = {};
  const digits = card.number.replace(/\D/g, "");
  if (!card.holder.trim()) e2.holder = "Cardholder name is required.";
  if (!luhn(digits)) e2.number = "Enter a valid card number.";
  const m = card.exp.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m || +m[1] < 1 || +m[1] > 12) e2.exp = "Enter expiry as MM/YY.";
  else if (new Date(2000 + +m[2], +m[1]) < new Date()) e2.exp = "This card is expired.";
  if (!/^\d{3,4}$/.test(card.cvv)) e2.cvv = "Enter the 3 or 4 digit CVV.";
  if (!card.zip.trim()) e2.zip = "Zip or postal code is required.";
  if (!terms) e2.terms = "Please agree to the Terms and Privacy Policy.";
  const show = (o: Record<string, string>, k: string) => (touched ? o[k] : undefined);

  const next = () => {
    setTouched(true);
    if (Object.keys(e1).length) { document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(); return; }
    setTouched(false); setStep(2); setCard((c) => ({ ...c, holder: c.holder || f.name, zip: c.zip || f.zip })); window.scrollTo({ top: 0 });
  };
  const pay = () => {
    setTouched(true);
    if (Object.keys(e2).length) return;
    setBusy(true);
    const order = { number: "PREVIEW-1234", name: f.name, email: f.email, method, currency, shipping: shipShown, subtotal, total,
      lines: lines.map((l) => ({ id: l.productId, slug: l.product.slug, name: l.product.name, image: l.product.image_url, qty: l.quantity, each: price(l.product) })) };
    try { sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order)); } catch { /* */ }
    setTimeout(() => { clear(); nav("/order-confirmation/PREVIEW-1234"); }, 900);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 sm:px-8 lg:px-12">
      <Steps at={step} />
      <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          {step === 1 ? (
            <div className="fade flex flex-col gap-8">
              <h1 className="m-0 text-[clamp(40px,5vw,64px)] font-normal leading-[1.02] tracking-[-0.02em]">Where should it go?</h1>
              <fieldset className="grid gap-3.5 sm:grid-cols-2">
                <legend className="mb-3 text-[20px]">Contact</legend>
                <Field label="Full name" error={show(e1, "name")}><input className="input" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!show(e1, "name")} /></Field>
                <Field label="Email" error={show(e1, "email")}><input className="input" type="email" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!show(e1, "email")} /></Field>
                <Field label={physical ? "Phone" : "Phone (optional)"} error={show(e1, "phone")} className="sm:col-span-2"><input className="input" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} aria-invalid={!!show(e1, "phone")} /></Field>
              </fieldset>
              {physical && (
                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-3 text-[20px]">Delivery</legend>
                  <p className="m-0 mb-1 rounded-2xl border-l-4 border-[#C8571B] bg-cream p-4 text-[15px] leading-relaxed text-deep">{delivery.defaultNote}</p>
                  <div className="grid gap-3 md:grid-cols-3" role="radiogroup" aria-label="Delivery method">
                    {METHODS.map((mm) => (
                      <label key={mm.id} className={`flex cursor-pointer flex-col gap-2 rounded-[20px] border-2 bg-white p-5 transition-all ${method === mm.id ? "border-deep shadow-[0_12px_24px_rgba(25,51,37,.1)]" : "border-sand hover:border-deep/40"}`}>
                        <input type="radio" name="method" value={mm.id} checked={method === mm.id} onChange={() => { setMethod(mm.id); if (mm.id !== "international") setF({ ...f, country: "Saint Lucia" }); else if (f.country === "Saint Lucia") setF({ ...f, country: "United States" }); }} className="sr-only" />
                        <span className="flex items-center justify-between"><Icon name={mm.id === "pickup" ? "pin" : mm.id === "local" ? "truck" : "globe"} /><span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${method === mm.id ? "border-deep bg-deep text-white" : "border-deep/30"}`}>{method === mm.id && <Icon name="check" size={12} stroke={3} />}</span></span>
                        <span className="text-[17px] font-medium leading-snug">{mm.label}</span>
                        <span className="text-[15px] font-medium">{mm.price}</span>
                        <span className="text-[14px] leading-snug text-muted">{mm.detail}</span>
                      </label>
                    ))}
                  </div>
                  {show(e1, "method") && <span className="err">{e1.method}</span>}
                  {method === "pickup" && <p className="m-0 rounded-2xl bg-cream p-4 text-[15px] text-moss">Pickup means you collect the order yourself in Saint Lucia. Nothing will be posted to you.</p>}
                  <p className="m-0 text-[14px] text-muted">{returnsPolicy.short} <Link to="/terms-and-conditions#shipping" className="underline">Shipping</Link> · <Link to="/terms-and-conditions#returns" className="underline">Returns</Link></p>
                  {method && method !== "pickup" && (
                    <div className="fade mt-2 grid gap-3.5 sm:grid-cols-2">
                      <Field label="Address line 1" error={show(e1, "a1")} className="sm:col-span-2"><input className="input" autoComplete="address-line1" value={f.a1} onChange={set("a1")} aria-invalid={!!show(e1, "a1")} /></Field>
                      <Field label="Address line 2" className="sm:col-span-2"><input className="input" autoComplete="address-line2" value={f.a2} onChange={set("a2")} /></Field>
                      <Field label="City" error={show(e1, "city")}><input className="input" autoComplete="address-level2" value={f.city} onChange={set("city")} aria-invalid={!!show(e1, "city")} /></Field>
                      <Field label="State or parish"><input className="input" autoComplete="address-level1" value={f.region} onChange={set("region")} /></Field>
                      <Field label="Postal or ZIP code" error={show(e1, "zip")}><input className="input" autoComplete="postal-code" value={f.zip} onChange={set("zip")} aria-invalid={!!show(e1, "zip")} /></Field>
                      <Field label="Country">
                        <select className="input" value={f.country} onChange={set("country")} disabled={method === "local"}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
                      </Field>
                    </div>
                  )}
                </fieldset>
              )}
              <Field label="Order notes (optional)"><textarea className="input" rows={3} maxLength={1000} placeholder="Any special requests or delivery instructions…" value={f.notes} onChange={set("notes")} /></Field>
              <button type="button" onClick={next} className="btn-deep min-h-[54px] self-start px-8 text-[17px]">Continue to payment<Icon name="arrow" size={18} /></button>
            </div>
          ) : (
            <div className="fade flex flex-col gap-6">
              <h1 className="m-0 text-[clamp(40px,5vw,64px)] font-normal leading-[1.02] tracking-[-0.02em]">Payment</h1>
              <PreviewBadge />
              <div className="grid gap-3.5 rounded-[24px] border border-sand bg-white p-6 sm:grid-cols-2 sm:p-7">
                <span className="flex items-center justify-between text-[20px] sm:col-span-2">Card<span className="inline-flex items-center gap-1.5 text-[13px] text-muted"><Icon name="lock" size={14} />Secure card processing on the live site</span></span>
                <Field label="Cardholder name" error={show(e2, "holder")} className="sm:col-span-2"><input className="input" autoComplete="off" value={card.holder} onChange={(e) => setCard({ ...card, holder: e.target.value })} aria-invalid={!!show(e2, "holder")} /></Field>
                <Field label="Card number" error={show(e2, "number")} className="sm:col-span-2"><input className="input tabular-nums" inputMode="numeric" autoComplete="off" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d]/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ") })} aria-invalid={!!show(e2, "number")} /></Field>
                <Field label="Expiry" error={show(e2, "exp")}><input className="input" inputMode="numeric" autoComplete="off" placeholder="MM/YY" value={card.exp} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCard({ ...card, exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} aria-invalid={!!show(e2, "exp")} /></Field>
                <Field label="CVV" error={show(e2, "cvv")}><input className="input" inputMode="numeric" autoComplete="off" placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} aria-invalid={!!show(e2, "cvv")} /></Field>
                <Field label="Billing zip or postal code" error={show(e2, "zip")} className="sm:col-span-2"><input className="input" autoComplete="off" value={card.zip} onChange={(e) => setCard({ ...card, zip: e.target.value })} aria-invalid={!!show(e2, "zip")} /></Field>
              </div>
              <div className="flex items-center gap-4 text-[13px] uppercase tracking-[0.14em] text-muted"><span className="h-px flex-1 bg-line" />or pay with PayPal<span className="h-px flex-1 bg-line" /></div>
              <button type="button" disabled className="btn min-h-[52px] border border-sand bg-[#ffc439]/60 text-deep">PayPal (on the live site)</button>
              <label className="flex items-start gap-3 text-[16px] leading-snug">
                <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-6 w-6 flex-none accent-[#193325]" />
                <span>I have read and agree to the <Link to="/terms-and-conditions" target="_blank" className="underline">Terms and Conditions</Link> and <Link to="/privacy-policy" target="_blank" className="underline">Privacy Policy</Link>.</span>
              </label>
              {show(e2, "terms") && <span className="err -mt-3">{e2.terms}</span>}
              <div className="flex flex-wrap items-center gap-4">
                <button type="button" onClick={pay} disabled={busy} className="btn-deep min-h-[56px] px-8 text-[17px]">{busy ? "Processing…" : `Pay ${format(total)}`}</button>
                <button type="button" onClick={() => setStep(1)} className="btn-ghost px-0"><Icon name="back" size={18} />Back to details</button>
              </div>
              <p className="m-0 text-[14px] text-muted">Preview: no card is charged. Paying here shows the confirmation the live site would show.</p>
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-3.5 rounded-[28px] bg-deep p-6 text-cream sm:p-7 lg:sticky lg:top-[96px] lg:w-[400px]">
          <span className="text-[22px]">Your order</span>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {lines.map((l) => (
              <li key={l.productId} className="flex items-center gap-3">
                <span className="flex-none rounded-xl p-1" style={{ background: pal(l.product).tint }}><Plate src={l.product.image_url} alt="" tint="transparent" ratio="1" className="w-12" imgClass="w-full" round="rounded-lg" /></span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="truncate text-[15px]">{l.product.name}</span>
                  <span className="text-deep"><QtyStepper small qty={l.quantity} set={(n) => (n <= 0 ? remove(l.productId) : setQty(l.productId, n))} name={l.product.name} /></span>
                </span>
                <span className="tabular-nums">{format(price(l.product) * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <form className="mt-1 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (code.trim()) setCodeMsg("Codes are checked on the live site. Preview only."); }}>
            <label className="sr-only" htmlFor="code">Discount or referral code</label>
            <input id="code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Discount code" className="min-h-[46px] min-w-0 flex-1 rounded-full border border-cream/25 bg-transparent px-4 text-[15px] text-cream outline-none placeholder:text-[#b6c6bc] focus:border-cream" />
            <button className="rounded-full border border-cream/40 px-4 text-[15px] hover:bg-cream/10">Apply</button>
          </form>
          {codeMsg && <span className="text-[13px] text-[#c9d6ce]">{codeMsg}</span>}
          <span className="h-px bg-cream/20" />
          <span className="flex justify-between text-[17px]"><span>Items ({count})</span><span className="tabular-nums">{format(subtotal)}</span></span>
          {physical && <span className="flex justify-between gap-3 text-[17px] text-[#c9d6ce]"><span>Delivery{chosen ? `: ${chosen.label}` : ""}</span><span className="flex-none">{chosen ? (shipShown ? format(shipShown) : "Free") : "Choose above"}</span></span>}
          <span className="h-px bg-cream/20" />
          <span className="flex justify-between text-[24px]"><span>Total</span><span className="tabular-nums">{format(total)}</span></span>
          {step === 1 && <button type="button" onClick={next} className="btn mt-1 min-h-[54px] bg-cream text-[17px] text-deep hover:bg-white">Continue to payment</button>}
          {step === 2 && <button type="button" onClick={pay} disabled={busy} className="btn mt-1 min-h-[54px] bg-cream text-[17px] text-deep hover:bg-white">{busy ? "Processing…" : `Pay ${format(total)}`}</button>}
          <FDA className="!text-[#b6c6bc]" />
        </aside>
      </div>
    </div>
  );
}
