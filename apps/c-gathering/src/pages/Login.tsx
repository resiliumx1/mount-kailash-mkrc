import { useState } from "react";
import { Link } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import { Field, I, PreviewDone, cx } from "../components/ui";
import { emailOk, useTitle } from "../lib/util";

export default function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  useTitle(mode === "in" ? "Sign In | Mount Kailash" : "Create an account | Mount Kailash");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  const errors: Record<string, string> = {};
  if (mode === "up" && !f.name.trim()) errors.name = "Enter your full name.";
  if (!emailOk(f.email)) errors.email = "Enter an email address like name@example.com.";
  if (f.password.length < 6) errors.password = "Use at least 6 characters.";
  const err = (k: string) => (tried ? errors[k] : undefined);

  return (
    <section className="wrap grid min-h-[80vh] items-center gap-12 py-12 lg:grid-cols-[1fr_480px] lg:gap-20">
      <figure className="relative m-0 hidden lg:block">
        <img decoding="async" src={sm(media.gardenTourAlt)} alt="Guests on a garden tour at Mount Kailash" loading="eager" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
        <figcaption className="absolute bottom-6 left-6 right-6 font-serif text-[clamp(34px,3.4vw,52px)] leading-[1] text-cream drop-shadow-[0_2px_18px_rgba(0,0,0,.5)]">Your orders, plans and <i className="text-gold">retreat seats</i>, in one place.</figcaption>
      </figure>

      <div className="flex flex-col gap-6">
        <Link to="/" className="link-u inline-flex w-fit items-center gap-2 text-[15px]">{I.arrowL({ size: 14 })} Back to site</Link>
        {done ? (
          <PreviewDone title={mode === "in" ? "You'd be signed in." : "Check your email."} body={<>Preview: this would submit on the live site. {mode === "in" ? <>On mountkailashslu.com you would now see your account.</> : <>A confirmation link would go to <b>{f.email}</b>.</>} Nothing was sent or stored here.</>}>
            <Link to="/account?view=sample" className="btn btn-gold">See the sample account {I.arrow({ size: 16 })}</Link>
            <button type="button" className="btn btn-ghost" onClick={() => { setDone(false); setTried(false); }}>Back</button>
          </PreviewDone>
        ) : (
          <form noValidate className="flex flex-col gap-5 rounded-[28px] border border-cream/15 p-7 sm:p-9"
            onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.keys(errors).length) setDone(true); }}>
            <div role="tablist" aria-label="Sign in or create account" className="grid grid-cols-2 rounded-full border border-cream/20 p-1">
              {(["in", "up"] as const).map((m) => (
                <button key={m} role="tab" type="button" aria-selected={mode === m} onClick={() => { setMode(m); setTried(false); }}
                  className={cx("min-h-[44px] rounded-full text-[15px] transition-colors", mode === m ? "bg-gold text-green" : "text-mist hover:text-cream")}>{m === "in" ? "Sign in" : "Create account"}</button>
              ))}
            </div>
            <div>
              <h1 className="m-0 font-serif text-[clamp(44px,4.4vw,64px)] font-normal leading-[0.95]">{mode === "in" ? <>Welcome <i className="text-gold">back.</i></> : <>Create your <i className="text-gold">account.</i></>}</h1>
              <p className="mt-3 text-[16px] text-mist">{mode === "in" ? "Sign in to view your orders and order history." : "Sign up to track your orders and save your details."}</p>
            </div>
            {mode === "up" && (
              <Field label="Full name" error={err("name")}>
                <input className="input" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err("name")} />
              </Field>
            )}
            <Field label="Email" error={err("email")}>
              <input className="input" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err("email")} placeholder="you@example.com" />
            </Field>
            <Field label="Password" error={err("password")} hint={mode === "up" ? "At least 6 characters." : undefined}>
              <span className="relative block">
                <input className="input !pr-20" type={show ? "text" : "password"} autoComplete={mode === "in" ? "current-password" : "new-password"} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} aria-invalid={!!err("password")} />
                <button type="button" className="absolute right-2 top-1/2 min-h-[40px] -translate-y-1/2 rounded-full px-3 text-[13px] text-gold" onClick={() => setShow((s) => !s)} aria-pressed={show}>{show ? "Hide" : "Show"}</button>
              </span>
            </Field>
            <button type="submit" className="btn btn-gold w-full">{mode === "in" ? "Sign in" : "Create account"}</button>
            <p className="m-0 text-center text-[14px] text-mist">Preview: nothing is sent. {mode === "in" ? "Don't have an account? " : "Already have one? "}
              <button type="button" className="link-u text-cream" onClick={() => { setMode(mode === "in" ? "up" : "in"); setTried(false); }}>{mode === "in" ? "Sign up" : "Sign in"}</button>
            </p>
          </form>
        )}
        <p className="m-0 text-[15px] text-mist">Looking up a guest order? <Link to="/account" className="link-u text-cream">Use email lookup</Link></p>
      </div>
    </section>
  );
}
