import { useState } from "react";
import { site } from "@shared/lib/site";
import { Checkbox, Field, PreviewDone, PreviewRibbon, isEmail } from "./ui";
import { IWhatsApp } from "./icons";

/** One set of school facts, shared by both school variants (review K1). */
export const SCHOOL_FACTS = {
  award: "Level 1 Herbal Physician Certification (HSEK)",
  format: "Part 1 live online · Part 2 in person at Mount Kailash, Saint Lucia",
  length: "Programme length confirmed on enquiry",
  intake: "Next intake and class size confirmed on enquiry",
};

/**
 * Application before any payment (review K2): every "Apply" on the school pages lands here.
 * In the preview nothing is sent; on the live site admissions reply with dates, fees and next steps.
 */
export function ApplyForm({ tone = "dark" }: { tone?: "dark" | "ember" }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", country: "", background: "", why: "", agree: false });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const e = {
    name: f.name.trim().length > 1 ? "" : "Please enter your full name.",
    email: isEmail(f.email) ? "" : "Enter a valid email address.",
    country: f.country.trim() ? "" : "Where are you based?",
    why: f.why.trim().length > 9 ? "" : "Tell admissions a little about why you want to join.",
    agree: f.agree ? "" : "Please confirm.",
  };
  if (done) return (
    <PreviewDone title="Your application would now go to admissions" onReset={() => { setDone(false); setTried(false); }} resetLabel="Back to the form">
      On the live site admissions reply to {f.email} with the next intake, class size, fees and payment plans. Nothing is paid at this stage, and nothing was sent from this preview.
    </PreviewDone>
  );
  return (
    <form noValidate onSubmit={(x) => { x.preventDefault(); setTried(true); if (Object.values(e).every((v) => !v)) setDone(true); }}
      className={`grid gap-5 rounded-[28px] p-6 sm:grid-cols-2 sm:p-8 ${tone === "ember" ? "bg-night" : "bg-moss"}`}>
      <Field label="Full name *" error={tried && e.name}><input className="field" autoComplete="name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} aria-invalid={!!(tried && e.name)} /></Field>
      <Field label="Email *" error={tried && e.email}><input className="field" type="email" autoComplete="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!(tried && e.email)} /></Field>
      <Field label="Phone or WhatsApp" hint="Include your country code"><input className="field" type="tel" autoComplete="tel" value={f.phone} onChange={(x) => setF({ ...f, phone: x.target.value })} /></Field>
      <Field label="Country *" error={tried && e.country}><input className="field" autoComplete="country-name" value={f.country} onChange={(x) => setF({ ...f, country: x.target.value })} aria-invalid={!!(tried && e.country)} /></Field>
      <Field label="Your background" hint="Optional. No prior experience is needed." className="sm:col-span-2"><input className="field" value={f.background} onChange={(x) => setF({ ...f, background: x.target.value })} /></Field>
      <Field label="Why do you want to train as a herbal physician? *" error={tried && e.why} className="sm:col-span-2"><textarea rows={4} className="field" value={f.why} onChange={(x) => setF({ ...f, why: x.target.value })} aria-invalid={!!(tried && e.why)} /></Field>
      <div className="sm:col-span-2"><Checkbox checked={f.agree} onChange={(v) => setF({ ...f, agree: v })}>I understand this is an application, not a payment. Admissions will confirm dates, fees and the payment plan before anything is paid.</Checkbox>{tried && e.agree && <span className="text-[14px] text-[#f0a08a]">{e.agree}</span>}</div>
      <div className="flex flex-col gap-4 sm:col-span-2">
        <PreviewRibbon>Preview: this form shows its finished state but sends nothing.</PreviewRibbon>
        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn-ember min-h-[54px] rounded-full px-8 text-[17px] font-medium">Send my application</button>
          <a href={site.whatsappLink("Hello, I'm interested in the Herbal Physician Course Level 1. Could I speak with admissions?")} target="_blank" rel="noreferrer" className="link-u inline-flex min-h-[44px] items-center gap-2 text-[16px]"><IWhatsApp size={18} /> Or speak to admissions</a>
        </div>
      </div>
    </form>
  );
}
