import { useState } from "react";
import { Link } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import { Field, PreviewDone, PreviewRibbon, isEmail, useTitle } from "../lib/ui";
import { IArrowLeft } from "../lib/icons";

export default function Login() {
  useTitle("Sign In | Mount Kailash", "Access your orders and account.");
  const [up, setUp] = useState(false);
  const [f, setF] = useState({ name: "", email: "", pw: "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const e = { name: !up || f.name.trim().length > 1 ? "" : "Enter your full name.", email: isEmail(f.email) ? "" : "Enter a valid email address.", pw: f.pw.length >= 6 ? "" : "At least 6 characters." };
  return (
    <div className="wrap grid items-stretch gap-10 pb-24 pt-8 lg:grid-cols-2 lg:pt-14">
      <div className="ph relative hidden overflow-hidden rounded-[400px_400px_28px_28px] lg:block">
        <img src={sm(media.coconutMilkWoodfire)} alt="" className="kb absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent" />
        <p className="absolute bottom-10 left-10 right-10 m-0 text-[30px] font-light leading-tight">Your orders, plans and stays, in one place.</p>
      </div>
      <div className="mx-auto flex w-full max-w-[480px] flex-col justify-center">
        <Link to="/" className="link-u inline-flex min-h-[44px] w-fit items-center gap-2 text-[16px]"><IArrowLeft size={18} /> Back to site</Link>
        <h1 className="m-0 mt-6 text-[clamp(44px,5vw,72px)] font-light leading-none tracking-[-0.02em]">{up ? "Create your account" : "Welcome back"}</h1>
        <p className="m-0 mt-3 text-[18px] text-ash">{up ? "Sign up to track your orders and save your details." : "Sign in to view your orders and order history."}</p>
        <div className="mt-6"><PreviewRibbon>Preview: sign-in is switched off. The form validates but nothing is sent.</PreviewRibbon></div>
        {done ? (
          <div className="mt-6"><PreviewDone title={up ? "Your account would be created" : "You'd be signed in"} onReset={() => { setDone(false); setTried(false); }} resetLabel="Back to the form">{up ? "On the live site we'd email you a link to confirm your address." : "On the live site you'd go straight to your account."} <Link to="/account" className="link-u">See the sample account</Link>.</PreviewDone></div>
        ) : (
          <form noValidate className="mt-6 flex flex-col gap-4" onSubmit={(x) => { x.preventDefault(); setTried(true); if (Object.values(e).every((v) => !v)) setDone(true); }}>
            {up && <Field label="Full name" error={tried && e.name}><input className="field" autoComplete="name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} /></Field>}
            <Field label="Email" error={tried && e.email}><input className="field" type="email" autoComplete="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} /></Field>
            <Field label="Password" error={tried && e.pw}><input className="field" type="password" autoComplete={up ? "new-password" : "current-password"} value={f.pw} onChange={(x) => setF({ ...f, pw: x.target.value })} /></Field>
            <button type="submit" className="btn-ember mt-2 min-h-[56px] rounded-full text-[17px] font-medium">{up ? "Create account" : "Sign in"}</button>
          </form>
        )}
        <button type="button" onClick={() => { setUp(!up); setTried(false); setDone(false); }} className="mt-6 min-h-[44px] w-fit text-left text-[16px] text-ash">{up ? "Already have an account? " : "Don't have an account? "}<span className="link-u text-cream">{up ? "Sign in" : "Sign up"}</span></button>
        <p className="m-0 mt-2 text-[15px] text-stone">Looking up a guest order? <Link to="/account" className="link-u">Use email lookup</Link></p>
      </div>
    </div>
  );
}
