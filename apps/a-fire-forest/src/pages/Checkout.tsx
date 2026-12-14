import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { Btn, Checkbox, Eyebrow, Fda, Field, Plate, PreviewRibbon, isEmail, useTitle } from "../lib/ui";
import { ICheck, ILock, IMinus, IPlus } from "../lib/icons";

const COUNTRIES = ["Saint Lucia", "United States", "Canada", "United Kingdom", "Australia", "New Zealand", "Antigua and Barbuda", "Bahamas", "Barbados", "Belize", "Bermuda", "Cayman Islands", "Dominica", "Dominican Republic", "Grenada", "Guyana", "Haiti", "Jamaica", "Saint Kitts and Nevis", "Saint Vincent and the Grenadines", "Suriname", "Trinidad and Tobago", "Turks and Caicos Islands", "U.S. Virgin Islands"];
const ZIP_REQ = ["United States", "Canada", "United Kingdom"];
type Method = "" | "pickup" | "local" | "intl";

function Card({ n, title, done, children }: { n: number; title: string; done: boolean; children: React.ReactNode }) {
  return (
    <fieldset className="m-0 rounded-[28px] border-0 bg-moss p-6 sm:p-8">
      <legend className="float-left mb-6 flex w-full items-center gap-3 text-[26px] font-light">
        <span className={`grid h-9 w-9 place-items-center rounded-full text-[15px] ${done ? "bg-ember text-coal" : "border border-line2 text-ash"}`}>{done ? <ICheck size={16} /> : n}</span>{title}
      </legend>
      <div className="clear-both grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );

}

export default function Checkout() {
  useTitle("Checkout | Mount Kailash");
  const { lines, setQty, format, price, subtotal, currency } = useStore();
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", a1: "", a2: "", city: "", state: "", zip: "", country: "Saint Lucia", notes: "", card: "", exp: "", cvv: "" });
  const [method, setMethod] = useState<Method>("");
  const [sameBilling, setSameBilling] = useState(true);
  const [b, setB] = useState({ a1: "", city: "", zip: "", country: "Saint Lucia" });
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const physical = lines.some((l) => !l.product.is_digital);
  const t = (k: string) => tried || touched[k];
  const u = (k: keyof typeof f) => ({ value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value }), onBlur: () => setTouched({ ...touched, [k]: true }) });

  const shipUsd = !physical || method === "pickup" || !method ? 0 : method === "local" ? 30 / 2.7 : 30;
  const shipping = currency === "XCD" ? (method === "local" ? 30 : shipUsd * 2.7) : shipUsd;
  const total = subtotal + shipping;
  const usdTotal = lines.reduce((s, l) => s + Number(l.product.price_usd ?? 0) * l.quantity, 0) + shipUsd;

  const e = {
    name: f.name.trim().length > 1 ? "" : "Please enter your name.",
    email: isEmail(f.email) ? "" : "Enter a valid email address — your confirmation goes here.",
    phone: !physical || f.phone.trim().length >= 6 ? "" : "We need a number for delivery updates.",
    method: !physical || method ? "" : "Please choose a delivery method. Orders outside Saint Lucia need International Shipping.",
    a1: !physical || method === "pickup" || f.a1.trim() ? "" : "Please enter an address.",
    city: !physical || method === "pickup" || f.city.trim() ? "" : "Please enter a city.",
    zip: !physical || method === "pickup" || !ZIP_REQ.includes(f.country) || f.zip.trim() ? "" : "Your bank checks this — please enter the ZIP/postal code.",
    billing: (physical && method !== "pickup" && sameBilling) || (b.a1.trim() && b.city.trim()) ? "" : "Please enter the billing address.",
    card: f.card.replace(/\s/g, "").length >= 13 ? "" : "Enter a valid card number.",
    exp: /^(0[1-9]|1[0-2])\/\d\d$/.test(f.exp) ? "" : "Enter expiry as MM/YY.",
    cvv: /^\d{3,4}$/.test(f.cvv) ? "" : "Enter the 3–4 digit CVV / CVC.",
    terms: terms ? "" : "Please agree to the Terms & Privacy Policy.",
  };
  const steps = [!e.name && !e.email && !e.phone, !physical || (!e.method && !e.a1 && !e.city && !e.zip), !e.card && !e.exp && !e.cvv && !e.terms && !e.billing];
  const ok = Object.values(e).every((x) => !x);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault(); setTried(true);
    if (!ok) { document.querySelector('[aria-invalid="true"]')?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    setBusy(true);
    try { sessionStorage.setItem("mk-a-preview-order", JSON.stringify({ lines: lines.map((l) => ({ id: l.product.id, q: l.quantity })), method, email: f.email, name: f.name, shipping })); } catch { /* */ }
    setTimeout(() => nav("/order-confirmation/PREVIEW-1234"), 900);
  };

  if (!lines.length) return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-16">
      <h1 className="m-0 text-[clamp(44px,6vw,88px)] font-light leading-none">Your cart is empty</h1>
      <p className="m-0 text-[19px] text-ash">Add a remedy or two before checking out.</p>
      <Btn to="/shop">Continue shopping</Btn>
    </section>
  );


  return (
    <section className="wrap pb-24 pt-6 lg:pt-12">
      {busy && <div className="fadein fixed inset-0 z-[95] grid place-items-center bg-night/90"><div className="flex flex-col items-center gap-4"><span className="spin h-12 w-12 rounded-full border-2 border-line2 border-t-ember" /><p className="m-0 text-[18px]">Finalizing your order…</p></div></div>}
      <Link to="/cart" className="link-u text-[15px]">← Back to cart</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="m-0 text-[clamp(48px,6vw,96px)] font-light leading-none tracking-[-0.03em]">Checkout</h1>
        <ol className="m-0 flex list-none gap-2 p-0 text-[14px]" aria-label="Progress">
          {["Contact", physical ? "Delivery" : null, "Payment"].filter(Boolean).map((s, i) => { const d = steps[physical ? i : i === 0 ? 0 : 2]; return <li key={s} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 ${d ? "bg-char text-flame" : "bg-moss text-ash"}`}>{d && <ICheck size={14} />}{s}</li>; })}
        </ol>
      </div>
      <div className="mt-6"><PreviewRibbon>Preview: no card is charged and nothing is sent. Completing the form shows the confirmation page the live site would show.</PreviewRibbon></div>

      <form noValidate onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px]">
        <aside className="order-first h-fit rounded-[28px] bg-moss2 p-6 sm:p-7 lg:order-last lg:sticky lg:top-[110px]">
          <h2 className="m-0 mb-5 text-[26px] font-light">Your order</h2>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {lines.map(({ product: p, quantity }) => (
              <li key={p.id} className="grid grid-cols-[64px_1fr_auto] items-center gap-4">
                <Plate p={p} size="thumb" />
                <div className="min-w-0"><p className="m-0 truncate text-[17px]">{p.name}</p>
                  <div className="mt-1 flex items-center gap-1 text-ash">
                    <button type="button" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.id, quantity - 1)} className="grid h-8 w-8 place-items-center rounded-full border border-line2 hover:text-ember"><IMinus size={14} /></button>
                    <span className="w-7 text-center text-[15px]">{quantity}</span>
                    <button type="button" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.id, quantity + 1)} className="grid h-8 w-8 place-items-center rounded-full border border-line2 hover:text-ember"><IPlus size={14} /></button>
                  </div>
                </div>
                <span className="text-[17px]">{format(price(p) * quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="m-0 mt-6 flex flex-col gap-2.5 border-t border-line2 pt-5 text-[16px]">
            <div className="flex justify-between"><dt className="text-ash">Subtotal</dt><dd className="m-0">{format(subtotal)}</dd></div>
            {physical && <div className="flex justify-between"><dt className="text-ash">Shipping</dt><dd className="m-0">{!method ? "Choose a method" : shipping ? format(shipping) : "Free"}</dd></div>}
            <div className="flex items-baseline justify-between pt-2"><dt className="text-[18px]">Total</dt><dd className="m-0 text-[32px] font-light">{format(total)}</dd></div>
            <p className="m-0 text-right text-[13px] text-stone">Charged in USD: US${usdTotal.toFixed(2)}</p>
          </dl>
          <Fda className="mt-5 !text-[13px]" />
        </aside>

        <div className="flex flex-col gap-6">
          <Card n={1} title="Contact" done={steps[0]}>
            <Field label="Full name *" error={t("name") && e.name} className="sm:col-span-2"><input className="field" autoComplete="name" aria-invalid={!!(t("name") && e.name)} {...u("name")} /></Field>
            <Field label="Email *" error={t("email") && e.email}><input className="field" type="email" autoComplete="email" aria-invalid={!!(t("email") && e.email)} {...u("email")} /></Field>
            <Field label={physical ? "Phone *" : "Phone (optional)"} error={t("phone") && e.phone}><input className="field" type="tel" autoComplete="tel" aria-invalid={!!(t("phone") && e.phone)} {...u("phone")} /></Field>
          </Card>

          {physical && (
            <Card n={2} title="Delivery" done={steps[1]}>
              <div className="flex flex-col gap-3 sm:col-span-2" role="radiogroup" aria-label="Delivery method">
                {([["pickup", "Pickup at Mount Kailash, Saint Lucia", "Free"], ["local", "Local delivery in Saint Lucia", "EC$30"], ["intl", "International shipping", "US$30"]] as const).map(([k, l, pr]) => (
                  <button key={k} type="button" role="radio" aria-checked={method === k} onClick={() => { setMethod(k); if (k !== "intl") setF({ ...f, country: "Saint Lucia" }); }}
                    className={`flex min-h-[60px] items-center justify-between gap-4 rounded-2xl border-2 px-5 text-left transition-colors ${method === k ? "border-ember bg-char" : "border-line2 hover:border-stone"}`}>
                    <span className="flex items-center gap-3"><span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${method === k ? "border-ember" : "border-stone"}`}>{method === k && <span className="h-2.5 w-2.5 rounded-full bg-ember" />}</span><span className="text-[17px]">{l}</span></span>
                    <span className="text-[16px] text-ash">{pr}</span>
                  </button>
                ))}
                {tried && e.method && <span className="text-[14px] text-[#f0a08a]" role="alert">{e.method}</span>}
                {method === "pickup" && <p className="m-0 text-[15px] text-ash">Pickup means you collect the order yourself in Saint Lucia. Nothing will be posted to you.</p>}
              </div>
              {method && method !== "pickup" && <>
                <Field label="Address line 1 *" error={t("a1") && e.a1} className="sm:col-span-2"><input className="field" autoComplete="address-line1" aria-invalid={!!(t("a1") && e.a1)} {...u("a1")} /></Field>
                <Field label="Address line 2" className="sm:col-span-2"><input className="field" autoComplete="address-line2" {...u("a2")} /></Field>
                <Field label="City *" error={t("city") && e.city}><input className="field" autoComplete="address-level2" aria-invalid={!!(t("city") && e.city)} {...u("city")} /></Field>
                <Field label="State / Parish"><input className="field" {...u("state")} /></Field>
                <Field label={`Postal / ZIP code${ZIP_REQ.includes(f.country) ? " *" : ""}`} error={t("zip") && e.zip}><input className="field" autoComplete="postal-code" aria-invalid={!!(t("zip") && e.zip)} {...u("zip")} /></Field>
                <Field label="Country *"><select className="field" disabled={method === "local"} {...u("country")}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
              </>}
            </Card>
          )}

          <Card n={physical ? 3 : 2} title="Payment" done={steps[2]}>
            {physical && method !== "pickup" ? <div className="sm:col-span-2"><Checkbox checked={sameBilling} onChange={setSameBilling}>My billing address is the same as my delivery address</Checkbox></div>
              : <p className="m-0 text-[15px] text-ash sm:col-span-2">Your bank checks this address against the card before approving the payment, so it is required even though nothing is being shipped.</p>}
            {(!sameBilling || !physical || method === "pickup") && <>
              <Field label="Billing address *" error={tried && e.billing} className="sm:col-span-2"><input className="field" value={b.a1} onChange={(x) => setB({ ...b, a1: x.target.value })} aria-invalid={!!(tried && e.billing)} /></Field>
              <Field label="City *"><input className="field" value={b.city} onChange={(x) => setB({ ...b, city: x.target.value })} /></Field>
              <Field label="Postal / ZIP code"><input className="field" value={b.zip} onChange={(x) => setB({ ...b, zip: x.target.value })} /></Field>
            </>}
            <Field label="Card number" error={t("card") && e.card} className="sm:col-span-2"><input className="field tracking-[0.08em]" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" aria-invalid={!!(t("card") && e.card)} {...u("card")} onChange={(x) => setF({ ...f, card: x.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim() })} /></Field>
            <Field label="Expiry" error={t("exp") && e.exp}><input className="field" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" aria-invalid={!!(t("exp") && e.exp)} {...u("exp")} onChange={(x) => { const d = x.target.value.replace(/\D/g, "").slice(0, 4); setF({ ...f, exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} /></Field>
            <Field label="CVV" error={t("cvv") && e.cvv}><input className="field" inputMode="numeric" autoComplete="cc-csc" placeholder="123" aria-invalid={!!(t("cvv") && e.cvv)} {...u("cvv")} onChange={(x) => setF({ ...f, cvv: x.target.value.replace(/\D/g, "").slice(0, 4) })} /></Field>
            <Field label="Order notes (optional)" className="sm:col-span-2"><textarea rows={3} className="field" placeholder="Any special requests or delivery instructions..." {...u("notes")} /></Field>
            <div className="sm:col-span-2"><Checkbox checked={terms} onChange={setTerms}>I have read and agree to the <Link to="/terms-and-conditions" target="_blank" className="link-u text-cream">Terms & Conditions</Link> and <Link to="/privacy-policy" target="_blank" className="link-u text-cream">Privacy Policy</Link>.</Checkbox>{tried && e.terms && <span className="mt-1 block text-[14px] text-[#f0a08a]">{e.terms}</span>}</div>
            <div className="sm:col-span-2">
              <button type="submit" className="btn-ember min-h-[58px] w-full rounded-full text-[18px] font-medium">Pay US${usdTotal.toFixed(2)}</button>
              {tried && !ok && <p className="m-0 mt-3 text-center text-[15px] text-[#f0a08a]" role="alert">Please correct the highlighted fields.</p>}
              <p className="m-0 mt-3 flex items-center justify-center gap-2 text-[14px] text-stone"><ILock size={15} /> Card processing by Authorize.net on the live site · PayPal also accepted</p>
            </div>
          </Card>
        </div>
      </form>
    </section>
  );
}
