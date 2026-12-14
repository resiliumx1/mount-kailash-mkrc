import { useState } from "react";
import { Link } from "react-router-dom";
import { SECTION, palette } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon, Logo } from "../components/Icon";
import { Field, PreviewSent } from "../components/bits";

const C = SECTION.account;
const DOTS = ["#E8B84B", "#2BA6C9", "#D4607A", "#4E9A4F", "#7E6BB0", "#E08A2E", "#C0392B", "#1E9C93"];

export default function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  useTitle(mode === "in" ? "Sign in" : "Create your account");
  const [v, setV] = useState({ name: "", email: "", pw: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (mode === "up" && !v.name.trim()) n.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) n.email = "Enter a valid email address.";
    if (v.pw.length < 6) n.pw = "Password must be at least 6 characters.";
    setErrs(n);
    if (Object.keys(n).length) return;
    setBusy(true); setTimeout(() => { setBusy(false); setDone(true); }, 600);
  };

  return (
    <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block" style={{ background: C.tint }} aria-hidden>
        <div className="absolute inset-0 grid grid-cols-4 place-items-center gap-6 p-16">
          {DOTS.map((c, i) => (
            <span key={c} className="bob grid aspect-square w-full max-w-[130px] place-items-center rounded-full" style={{ background: palette(c).tint, animationDelay: `${i * 0.35}s` }}>
              <span className="h-1/2 w-1/2 rounded-full" style={{ background: c }} />
            </span>
          ))}
        </div>
        <div className="absolute inset-x-16 bottom-14 flex flex-col gap-3">
          <span className="text-[34px] leading-tight">Every formula wears its own colour.</span>
          <span className="text-moss">Your orders, plans and retreats, all in one place.</span>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="flex w-full max-w-[440px] flex-col gap-6">
          <Link to="/" className="inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] text-moss"><Icon name="back" size={16} /> Back to site</Link>
          <Logo size={44} />
          <div className="flex flex-col gap-2">
            <h1 className="h-lg m-0">{mode === "in" ? "Welcome back" : "Create your account"}</h1>
            <p className="m-0 text-moss">{mode === "in" ? "Sign in to view your orders and order history." : "Sign up to track your orders and save your details."}</p>
          </div>
          {done ? (
            <PreviewSent title={mode === "in" ? "Sign-in" : "Account creation"} tint={C.tint} ink={C.ink} onReset={() => setDone(false)}>
              On the live site this would {mode === "in" ? "sign you in" : "create your account and send a confirmation email"}. Nothing was sent in this preview. <Link to="/account?view=sample" className="underline">See a sample account</Link>.
            </PreviewSent>
          ) : (
            <form noValidate onSubmit={submit} className="flex flex-col gap-4">
              {mode === "up" && <Field label="Full name" error={errs.name}><input className="input" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!errs.name} /></Field>}
              <Field label="Email" error={errs.email}><input className="input" type="email" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={!!errs.email} /></Field>
              <Field label="Password" error={errs.pw} hint={mode === "up" ? "At least 6 characters." : undefined}><input className="input" type="password" autoComplete={mode === "in" ? "current-password" : "new-password"} value={v.pw} onChange={set("pw")} aria-invalid={!!errs.pw} /></Field>
              <button type="submit" disabled={busy} className="btn btn-deep">{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</button>
            </form>
          )}
          <button type="button" onClick={() => { setMode(mode === "in" ? "up" : "in"); setErrs({}); setDone(false); }} className="min-h-[44px] self-start text-[15px]">
            {mode === "in" ? <>Don't have an account? <span className="font-medium underline underline-offset-4">Sign up</span></> : <>Already have an account? <span className="font-medium underline underline-offset-4">Sign in</span></>}
          </button>
          <p className="m-0 border-t border-line pt-4 text-[15px] text-muted">Looking up a guest order? <Link to="/account" className="underline underline-offset-4">Use email lookup</Link></p>
        </div>
      </div>
    </div>
  );
}
