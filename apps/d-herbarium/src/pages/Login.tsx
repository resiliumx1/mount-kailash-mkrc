import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Icon, PreviewDone, PreviewRibbon } from "@/components/ui";

export default function Login() {
  useTitle("Sign In | Mount Kailash", true);
  const [mode, setMode] = useState<"in" | "up">("in");
  const [f, setF] = useState({ name: "", email: "", pw: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const up = mode === "up";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (up && !f.name.trim()) x.name = "Add your full name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid email.";
    if (f.pw.length < 6) x.pw = "At least 6 characters.";
    setErr(x);
    if (!Object.keys(x).length) setDone(true);
  };
  return (
    <section className="wrap grid min-h-[70vh] items-center gap-12 pb-24 pt-8 lg:grid-cols-[1fr_520px]">
      <div className="relative hidden lg:block">
        <p className="tag-mono text-ink-soft">Visitor's register</p>
        <p className="h-display mt-5 text-[clamp(56px,6vw,96px)]">Sign the register.</p>
        <p className="lede mt-5 max-w-[460px]">Your orders, payment plans and retreat bookings, kept in one place.</p>
        <Botanical kind="vervain" seed={51} sway className="mt-6 h-[300px] w-[200px] text-moss" />
      </div>
      <div>
        <Link to="/" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> Back to site</Link>
        <div className="mt-3 border border-ink/25 bg-card p-7 shadow-[0_18px_40px_rgba(29,42,34,.1)] sm:p-10">
          {done ? (
            <PreviewDone title={up ? "Account would be created" : "You would be signed in"} onReset={() => { setDone(false); setF({ ...f, pw: "" }); }}
              cta={<Link to="/account?view=sample" className="btn-ink">See the sample account</Link>}>
              <p>{up ? "On the live site we'd send a confirmation link to your email to verify the account." : "On the live site you'd be taken to your account."} In this preview no account was created and nothing was sent.</p>
            </PreviewDone>
          ) : (
            <>
              <h1 className="font-display text-[44px] leading-none">{up ? "Create your account" : "Welcome back"}</h1>
              <p className="mt-3 text-ink-soft">{up ? "Sign up to track your orders and save your details." : "Sign in to view your orders and order history."}</p>
              <form onSubmit={submit} noValidate className="mt-7 grid gap-4">
                {up && <label className="field"><span>Full name</span><input className="input" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err.name} />{err.name && <span className="err">{err.name}</span>}</label>}
                <label className="field"><span>Email</span><input className="input" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err.email} />{err.email && <span className="err">{err.email}</span>}</label>
                <label className="field"><span>Password</span><input className="input" type="password" autoComplete={up ? "new-password" : "current-password"} value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} aria-invalid={!!err.pw} />{err.pw && <span className="err">{err.pw}</span>}</label>
                <button className="btn-ink mt-2 justify-center">{up ? "Create account" : "Sign in"}</button>
                <PreviewRibbon>Preview: no sign-in happens here.</PreviewRibbon>
              </form>
              <p className="mt-6 text-[15px]">{up ? "Already have an account? " : "Don't have an account? "}
                <button type="button" onClick={() => { setMode(up ? "in" : "up"); setErr({}); }} className="min-h-[44px] font-medium underline underline-offset-4">{up ? "Sign in" : "Sign up"}</button></p>
              <p className="mt-2 border-t border-ink/20 pt-4 text-[14px] text-ink-soft">Looking up a guest order? <Link to="/account" className="link-u">Use email lookup</Link></p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
