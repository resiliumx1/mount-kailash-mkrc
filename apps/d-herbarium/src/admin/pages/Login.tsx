import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { media } from "@shared/lib/site";
import { SAMPLE_NOTICE } from "@shared/admin/sample";
import { Btn, Input, Notice } from "../ui";

/** Branded sign-in with a 2-step code. Preview only: nothing is checked and nothing is sent. */
export default function Login() {
  const nav = useNavigate();
  const [step, setStep] = useState<"password" | "code">("password");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { document.title = "Staff sign in · Mount Kailash"; }, []);
  return (
    <div className="grid min-h-screen place-items-center bg-ash px-4 py-10">
      <main className="w-full max-w-[440px]">
        <div className="rounded-tag border border-ink bg-card">
          <div className="on-dark flex items-center gap-3 rounded-t-tag bg-canopy-deep px-6 py-5 text-paper">
            <img src={media.logoCream} alt="" width={44} height={44} className="h-11 w-11" />
            <div><p className="font-mono text-[11px] uppercase tracking-[.1em] text-sulfur">Staff herbarium</p><p className="font-display text-[22px] leading-none">Mount Kailash</p></div>
          </div>
          <div className="px-6 py-6">
            <h1 className="font-display text-[28px] leading-tight">{step === "password" ? "Sign in" : "Enter your 2-step code"}</h1>
            <p className="mt-1 text-[14.5px] text-ink-soft">{step === "password" ? "Staff accounts only. Your role decides which sections you see." : `We sent a 6-digit code to the authenticator app linked to ${email || "your account"}.`}</p>
            {step === "password" ? (
              <form className="mt-5 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!email.includes("@") || pw.length < 1) { setErr("Enter your work email and password."); return; } setErr(""); setStep("code"); }}>
                <Input label="Work email" type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
                <div className="relative">
                  <Input label="Password" type={show ? "text" : "password"} autoComplete="off" value={pw} onChange={(e) => setPw(e.target.value)} />
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-[30px] min-h-[32px] px-2 font-mono text-[11.5px] uppercase tracking-[.06em] text-ink-soft hover:text-ink" aria-pressed={show}>{show ? "Hide" : "Show"}</button>
                </div>
                {err && <p className="font-mono text-[12.5px] text-seal" role="alert">{err}</p>}
                <Btn kind="primary" type="submit" className="w-full">Continue</Btn>
                <p className="text-[13.5px] text-ink-soft">Forgot your password? The owner can reset it from Staff and roles.</p>
              </form>
            ) : (
              <form className="mt-5 flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!/^\d{6}$/.test(code)) { setErr("The code is 6 digits."); return; } nav("/admin"); }}>
                <Input label="6-digit code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
                {err && <p className="font-mono text-[12.5px] text-seal" role="alert">{err}</p>}
                <Btn kind="primary" type="submit" className="w-full">Verify and sign in</Btn>
                <Btn kind="ghost" onClick={() => { setStep("password"); setErr(""); }}>Back</Btn>
              </form>
            )}
            <div className="mt-6 border-t border-ink/15 pt-5">
              <Notice>{SAMPLE_NOTICE}</Notice>
              <Btn kind="accent" className="mt-3 w-full" onClick={() => nav("/admin")}>Enter the preview</Btn>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-[14px]"><Link to="/" className="underline underline-offset-4">Back to the public site</Link></p>
      </main>
    </div>
  );
}
