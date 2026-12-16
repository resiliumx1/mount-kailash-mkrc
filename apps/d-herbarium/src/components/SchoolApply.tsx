import { useState, type FormEvent } from "react";
import { PLANS, admissions, money } from "@/lib/school";
import { Icon, PreviewDone } from "./ui";

/**
 * Application for the Level 1 programme. Applying comes before any payment:
 * admissions reviews the application and only then sends enrolment and payment details.
 * Preview: nothing is submitted anywhere.
 */
export function SchoolApply({ dark = false }: { dark?: boolean }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", country: "", background: "", why: "", plan: "", ack: false });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const errs = {
    name: f.name.trim().length < 2 ? "Please enter your name." : "",
    email: /^\S+@\S+\.\S+$/.test(f.email) ? "" : "Enter a valid email address.",
    country: f.country.trim() ? "" : "Please tell us where you live.",
    why: f.why.trim().length < 20 ? "A few sentences, please (at least 20 characters)." : "",
    ack: f.ack ? "" : "Please confirm you have read this.",
  };
  const bad = Object.values(errs).some(Boolean);
  const submit = (e: FormEvent) => { e.preventDefault(); setTried(true); if (!bad) setDone(true); };
  const show = (k: keyof typeof errs) => tried && errs[k];

  if (done) return (
    <PreviewDone title="Application ready for admissions" onReset={() => { setDone(false); setTried(false); }}
      cta={<a href={admissions} target="_blank" rel="noreferrer" className="btn-ink"><Icon.whatsapp className="h-5 w-5" />Message admissions</a>}>
      <p>On the live site this application goes to the school's admissions team, who reply to {f.email || "you"} about the next intake. No payment is taken until your application is accepted. Nothing was sent from this preview.</p>
    </PreviewDone>
  );

  const label = dark ? "text-paper/90" : "";
  return (
    <form onSubmit={submit} noValidate className={`grid gap-5 rounded-tag border p-6 sm:grid-cols-2 sm:p-8 ${dark ? "border-paper/40 bg-canopy-deep" : "border-ink bg-card"}`}>
      <p className={`text-[16px] leading-[1.6] sm:col-span-2 ${dark ? "text-paper/90" : "text-ink-soft"}`}>
        <strong className={dark ? "text-paper" : "text-ink"}>Step 1 is an application, not a payment.</strong> Admissions reads every application and replies with the next intake, class size and fees. You pay only after you are accepted.
      </p>
      <label className={`field sm:col-span-2 ${label}`}><span className={label}>Full name *</span><input className="input" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!show("name")} />{show("name") && <em className="err not-italic">{errs.name}</em>}</label>
      <label className="field"><span className={label}>Email *</span><input type="email" className="input" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!show("email")} />{show("email") && <em className="err not-italic">{errs.email}</em>}</label>
      <label className="field"><span className={label}>Phone or WhatsApp</span><input type="tel" className="input" autoComplete="tel" placeholder="Include your country code" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
      <label className="field"><span className={label}>Country *</span><input className="input" autoComplete="country-name" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} aria-invalid={!!show("country")} />{show("country") && <em className="err not-italic">{errs.country}</em>}</label>
      <label className="field"><span className={label}>Your background</span>
        <select className="input" value={f.background} onChange={(e) => setF({ ...f, background: e.target.value })}>
          <option value="">Choose one</option><option>New to herbal medicine</option><option>Some study or practice</option><option>Health professional</option><option>Other</option>
        </select>
      </label>
      <label className="field sm:col-span-2"><span className={label}>Why do you want to study? *</span><textarea rows={4} className="input" value={f.why} onChange={(e) => setF({ ...f, why: e.target.value })} aria-invalid={!!show("why")} />{show("why") && <em className="err not-italic">{errs.why}</em>}</label>
      <label className="field sm:col-span-2"><span className={label}>Payment plan you are considering (optional, nothing is charged)</span>
        <select className="input" value={f.plan} onChange={(e) => setF({ ...f, plan: e.target.value })}>
          <option value="">Not sure yet</option>
          {PLANS.map((p) => <option key={p.id} value={p.id}>{p.name} · {money(p.per)}{p.count > 1 ? ` × ${p.count}` : ""}</option>)}
        </select>
      </label>
      <label className={`flex cursor-pointer items-start gap-3 text-[15px] leading-[1.55] sm:col-span-2 ${dark ? "text-paper" : ""}`}>
        <input type="checkbox" checked={f.ack} onChange={(e) => setF({ ...f, ack: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#1F3A2B]" aria-invalid={!!show("ack")} />
        I understand admission is by application and that intake dates, class size and fees are confirmed by admissions before I pay anything.
      </label>
      {show("ack") && <p className="err sm:col-span-2">{errs.ack}</p>}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button className={dark ? "btn-sulfur" : "btn-ink"}>Send application <span className="font-mono text-[12px]">(preview)</span></button>
        <a href={admissions} target="_blank" rel="noreferrer" className={dark ? "btn-line-light" : "btn-line"}><Icon.whatsapp className="h-5 w-5" />Ask admissions first</a>
      </div>
    </form>
  );
}
