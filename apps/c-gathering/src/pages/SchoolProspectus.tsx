import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "@shared/lib/site";
import { Accordion, I, cx } from "../components/ui";
import { CAN_DO, CREATE, FACULTY, GRAD, LEADS, PART1, PART2, PLANS, SCHOOL, SCHOOL_FAQ, admissionsLink } from "../lib/school";
import { SCHOOL_ENROL, usd, useTitle } from "../lib/util";

const TOC = [
  ["overview", "Overview"], ["who", "Who it's for"], ["format", "Format and time"], ["curriculum", "Curriculum"],
  ["faculty", "Faculty"], ["assessment", "Assessment"], ["tuition", "Tuition and plans"], ["apply", "How to apply"], ["faq", "Questions"],
] as const;

const lessons = (m: { l: unknown[] }[]) => m.reduce((s, x) => s + x.l.length, 0);

export default function SchoolProspectus() {
  useTitle("Herbal Physician Prospectus | Mount Kailash School");
  const [active, setActive] = useState<string>("overview");
  useEffect(() => {
    const els = TOC.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (v) setActive(v.target.id);
    }, { rootMargin: "-90px 0px -60% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="on-cream bg-cream text-green">
      {/* cover */}
      <header className="border-b border-green/15">
        <div className="wrap grid gap-10 pb-14 pt-12 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:pt-16">
          <div className="flex flex-col gap-5">
            <span className="eyebrow !text-green-leaf">Prospectus · {SCHOOL.school}</span>
            <h1 className="m-0 font-serif text-[clamp(52px,7.4vw,124px)] font-normal leading-[0.92]">Herbal Physician <i>Certification.</i></h1>
            <p className="m-0 max-w-xl text-[19px] leading-relaxed text-ink-soft">Level 1. Online theory, then an in-person practical in Saint Lucia. Everything you need to decide, in one place.</p>
            <div className="flex flex-wrap gap-3 print:hidden">
              <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn btn-green">Apply now {I.ext({ size: 15 })}</a>
              <a href={SCHOOL.brochure} target="_blank" rel="noreferrer" className="btn btn-ghost-dark">Brochure (PDF) {I.ext({ size: 15 })}</a>
              <button type="button" className="btn btn-ghost-dark" onClick={() => window.print()}>Print this page</button>
            </div>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-green/15 text-[15px]">
            {[
              ["Credential", "Level 1 Herbal Physician"],
              ["Issued by", "HSEK, Mount Kailash"],
              ["Format", "Online + in person"],
              ["Location", "Marc, Saint Lucia"],
              ["Admission", "By application"],
              ["Next cohort", SCHOOL.nextCohort],
              ["Tuition", `${usd(SCHOOL.listPrice)} list`],
              ["Pay in full", usd(7400)],
            ].map(([k, v]) => (
              <div key={k} className="bg-cream-card p-4">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-green-leaf">{k}</dt>
                <dd className="m-0 mt-1 font-serif text-[22px] leading-tight">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-[230px_1fr] lg:gap-16">
        {/* contents */}
        <nav aria-label="Prospectus contents" className="print:hidden lg:sticky lg:top-[92px] lg:self-start">
          <p className="m-0 mb-3 text-[12px] uppercase tracking-[0.16em] text-green-leaf">Contents</p>
          <ol className="no-scrollbar -mx-5 m-0 flex list-none gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
            {TOC.map(([id, label], i) => (
              <li key={id} className="flex-none">
                <button type="button" onClick={() => go(id)} aria-current={active === id ? "true" : undefined}
                  className={cx("flex min-h-[44px] w-full items-center gap-3 whitespace-nowrap rounded-full border px-4 text-left text-[15px] transition-colors lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4",
                    active === id ? "border-green bg-green text-cream lg:bg-transparent lg:text-green" : "border-green/20 text-ink-soft hover:text-green lg:border-green/10")}>
                  <span className="font-serif text-[15px] opacity-60">{String(i + 1).padStart(2, "0")}</span>{label}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col">
          <Sec id="overview" n={1} title="Overview">
            <p>Learn how to use laboratory equipment, examine patients, identify herbs in the wild, and formulate herbal products. The programme blends traditional medicine, esoteric herbs and astrology with modern scientific approaches to health and healing.</p>
            <p>It is delivered in two parts: online theory, followed by an immersive in-person practical at Mount Kailash in Saint Lucia. It is led by {site.founder}.</p>
            <h3 className="sub">By the end you will be able to</h3>
            <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
              {CAN_DO.map((c) => <li key={c} className="flex items-start gap-3 rounded-xl bg-cream-card px-4 py-3 text-[16px]"><span className="mt-0.5 text-green-leaf">{I.check({ size: 16 })}</span>{c}</li>)}
            </ul>
          </Sec>

          <Sec id="who" n={2} title="Who it's for">
            <p>No prior experience is required. The course is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone serious about plant medicine.</p>
            <p>Admission is by application only. The school reviews each application to keep the cohort balanced and globally representative.</p>
            <h3 className="sub">What to bring</h3>
            <p className="!mb-0">The New Herbal Manual (Priest Kailash) and Medical Herbalism (David Hoffmann); PPE, a lab coat and scrubs; a willing heart.</p>
          </Sec>

          <Sec id="format" n={3} title="Format and time">
            <div className="overflow-x-auto rounded-2xl border border-green/15">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead className="bg-green text-cream"><tr><th className="p-4 font-normal">&nbsp;</th><th className="p-4 font-serif text-[20px] font-normal">Part 1 · Online theory</th><th className="p-4 font-serif text-[20px] font-normal">Part 2 · In-person practical</th></tr></thead>
                <tbody>
                  {[
                    ["Where", "Online, live on Zoom", "Mount Kailash, Marc, Saint Lucia"],
                    ["Rhythm", "Live 90-minute session every Wednesday; graded presentations on Sundays", "Full-time, daily hands-on sessions"],
                    ["Weekly load", "About 10–15 hours, including self-paced study", "Full-time"],
                    ["Recorded", "Yes, every session", "—"],
                    ["Included", "Course materials, delivered digitally", "Accommodation"],
                    ["Tuition", usd(SCHOOL.part1), usd(SCHOOL.part2)],
                    ["Content", `${PART1.length} modules · ${lessons(PART1)} items`, `${PART2.length} modules · ${lessons(PART2)} items`],
                  ].map(([k, a, b]) => (
                    <tr key={k} className="border-t border-green/15 odd:bg-cream-card"><th scope="row" className="p-4 font-medium text-green-leaf">{k}</th><td className="p-4">{a}</td><td className="p-4">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-[14px] text-ink-mute">Dates and the length of the next immersion are confirmed by admissions on enquiry.</div>
          </Sec>

          <Sec id="curriculum" n={4} title="Curriculum">
            <Curriculum label="Part 1 · Online theory" mods={PART1} />
            <div className="h-8" />
            <Curriculum label="Part 2 · In-person practical" mods={PART2} />
            <h3 className="sub">What you'll create</h3>
            <div className="grid gap-3 md:grid-cols-3">
              {CREATE.map((c) => <div key={c.t} className="rounded-2xl bg-cream-card p-5"><p className="m-0 text-[12px] uppercase tracking-[0.16em] text-green-leaf">{c.tag}</p><p className="m-0 mt-1 font-serif text-[24px]">{c.t}</p><p className="m-0 mt-2 text-[15px] text-ink-soft">{c.b}</p></div>)}
            </div>
          </Sec>

          <Sec id="faculty" n={5} title="Faculty">
            <div className="grid gap-4 md:grid-cols-2">
              {LEADS.map((l) => (
                <div key={l.name} className="flex gap-4 rounded-2xl bg-green p-6 text-cream">
                  <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-gold font-serif text-[22px] text-green">{l.initials}</span>
                  <div><p className="m-0 text-[12px] uppercase tracking-[0.16em] text-gold">{l.tag}</p><p className="m-0 mt-1 font-serif text-[24px] leading-tight">{l.name}</p><p className="m-0 mt-1 text-[14px] text-mist">{l.role}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-green/15">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead><tr className="text-[12px] uppercase tracking-[0.16em] text-green-leaf"><th className="p-4 font-normal">Lecturer</th><th className="p-4 font-normal">Background</th><th className="p-4 font-normal">Note</th></tr></thead>
                <tbody>{FACULTY.map((f) => <tr key={f.name} className="border-t border-green/15"><td className="p-4 font-serif text-[19px]">{f.name}</td><td className="p-4">{f.cred}</td><td className="p-4 text-ink-mute">{f.note}</td></tr>)}</tbody>
              </table>
            </div>
          </Sec>

          <Sec id="assessment" n={6} title="Assessment and certification">
            <p>Graduates receive the <b>{SCHOOL.credential}</b> from the {SCHOOL.issuer}. Requirements:</p>
            <ol className="m-0 list-none space-y-2 p-0">
              {GRAD.map((g, i) => <li key={g} className="flex gap-4 border-b border-green/10 pb-2 text-[16px]"><span className="w-6 font-serif text-[20px] text-green-leaf">{i + 1}</span>{g}</li>)}
            </ol>
            <div className="mt-4 text-[14px] text-ink-mute">Herbal medicine regulation varies by country; check your own jurisdiction's requirements for practice.</div>
          </Sec>

          <Sec id="tuition" n={7} title="Tuition and plans"><Plans /></Sec>

          <Sec id="apply" n={8} title="How to apply">
            <ol className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
              {[
                ["Apply", "Send your application through the school's enrolment page. Admission is by application only."],
                ["Choose a plan", "Pick one of the four payment plans and complete enrolment on the school's site."],
                ["Join the portal", "Get access to the student portal, the recordings and your cohort."],
              ].map(([t, b], i) => (
                <li key={t} className="flex flex-col gap-2 rounded-2xl border border-green/15 p-6">
                  <span className="font-serif text-[44px] leading-none text-green-leaf">{i + 1}</span>
                  <span className="font-serif text-[26px]">{t}</span>
                  <span className="text-[15px] text-ink-soft">{b}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3 print:hidden">
              <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn btn-green">Start your application {I.ext({ size: 15 })}</a>
              <a href={admissionsLink()} target="_blank" rel="noreferrer" className="btn btn-ghost-dark">{I.whatsapp({ size: 16 })} Speak to admissions</a>
            </div>
            <div className="mt-4 text-[14px] text-ink-mute">Enrolment and payment happen on the school's own site. Admissions: WhatsApp +1 (305) 942-9407 · {site.infoEmail}</div>
          </Sec>

          <Sec id="faq" n={9} title="Questions" last>
            <Accordion tone="light" items={SCHOOL_FAQ} />
            <div className="mt-8 text-[16px]">Prefer the story? <Link to="/school/herbal-physician" className="link-u">Read “A year with the circle”</Link>, or <Link to="/school" className="link-u">compare both</Link>.</div>
          </Sec>
        </div>
      </div>
    </div>
  );
}

function Sec({ id, n, title, children, last }: { id: string; n: number; title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cx("scroll-mt-[92px] py-10 [&>div>p]:mb-4 [&>div>p]:text-[17px] [&>div>p]:leading-relaxed [&>div>.sub]:mb-4 [&>div>.sub]:mt-8 [&>div>.sub]:font-serif [&>div>.sub]:text-[26px] [&>div>.sub]:font-normal", !last && "border-b border-green/15")}>
      <div className="mb-6 flex items-baseline gap-4">
        <span className="font-serif text-[20px] text-green-leaf">§{String(n).padStart(2, "0")}</span>
        <h2 id={`${id}-h`} className="m-0 font-serif text-[clamp(36px,3.6vw,56px)] font-normal leading-none">{title}</h2>
      </div>
      <div className="max-w-[880px]">{children}</div>
    </section>
  );
}

function Curriculum({ label, mods }: { label: string; mods: typeof PART1 }) {
  const [all, setAll] = useState(false);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="m-0 font-serif text-[26px] font-normal">{label} <span className="text-[15px] text-ink-mute">· {mods.length} modules · {lessons(mods)} items</span></h3>
        <button type="button" className="link-u text-[15px] print:hidden" onClick={() => setAll((a) => !a)}>{all ? "Collapse all" : "Expand all"}</button>
      </div>
      <ol className="m-0 list-none border-t border-green/15 p-0">
        {mods.map((m, i) => (
          <li key={m.t} className="border-b border-green/15">
            <details open={all} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-green text-[13px] text-cream">{i + 1}</span>
                <span className="flex-1 text-[17px]">{m.t}</span>
                <span className="text-[14px] text-ink-mute">{m.l.length} {m.l.length === 1 ? "item" : "items"}</span>
                <span className="text-green-leaf transition-transform group-open:rotate-45">{I.plus({ size: 16 })}</span>
              </summary>
              <ul className="m-0 mb-4 ml-[52px] list-none space-y-1 p-0">
                {m.l.map(([t, k]) => <li key={t} className="flex justify-between gap-4 text-[15px]"><span>{t}</span><span className="rounded-full bg-cream-card px-2 text-[13px] text-green-leaf">{k}</span></li>)}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Plans() {
  const [sel, setSel] = useState("full");
  const p = PLANS.find((x) => x.id === sel)!;
  return (
    <div>
      <p className="text-[17px] leading-relaxed">The programme lists at <b>{usd(SCHOOL.listPrice)}</b>: {usd(SCHOOL.part1)} for the online part and {usd(SCHOOL.part2)} for the in-person practical, accommodation included. Four ways to pay:</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <fieldset className="m-0 grid gap-3 border-0 p-0">
          <legend className="sr-only">Payment plan</legend>
          {PLANS.map((x) => (
            <label key={x.id} className={cx("flex min-h-[72px] cursor-pointer items-center gap-4 rounded-2xl border p-5 transition-colors", sel === x.id ? "border-green bg-cream-card" : "border-green/20 hover:border-green/50")}>
              <input type="radio" name="plan" value={x.id} checked={sel === x.id} onChange={() => setSel(x.id)} />
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-2 font-serif text-[22px]">{x.t}{x.tag && <span className="rounded-full bg-gold px-2 py-0.5 font-sans text-[12px] text-green">{x.tag}</span>}</span>
                <span className="text-[14px] text-ink-mute">{x.note}</span>
              </span>
              <span className="text-right">
                <span className="block font-serif text-[26px] leading-none">{usd(x.each)}</span>
                <span className="text-[13px] text-ink-mute">{x.n > 1 ? `× ${x.n}` : "once"}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-green p-7 text-cream" aria-live="polite">
          <div>
            <p className="m-0 text-[12px] uppercase tracking-[0.16em] text-gold">{p.t}</p>
            <p className="m-0 mt-2 font-serif text-[60px] leading-none">{usd(p.total)}</p>
            <p className="m-0 mt-2 text-[15px] text-mist">Total programme cost{p.save ? `, saving ${usd(p.save)}` : ""}.</p>
            <ol className="m-0 mt-5 list-none space-y-2 p-0 text-[15px]">
              {Array.from({ length: p.n }).map((_, i) => (
                <li key={i} className="flex justify-between border-b border-cream/15 pb-2"><span>{i === 0 ? "At enrolment" : `Payment ${i + 1}`}</span><span>{usd(p.each)}</span></li>
              ))}
            </ol>
          </div>
          <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn btn-gold print:hidden">Enrol with this plan {I.ext({ size: 15 })}</a>
        </div>
      </div>
      <div className="mt-4 text-[14px] text-ink-mute">Plans are confirmed when you enrol on the school's site. Nothing is charged here.</div>
    </div>
  );
}
