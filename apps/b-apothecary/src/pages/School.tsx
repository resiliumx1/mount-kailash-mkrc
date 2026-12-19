import { Link } from "react-router-dom";
import { liveAssets } from "@shared/lib/site";
import { SECTION } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/bits";
import { ADMISSIONS, APPLY_TO, COHORT, CREDENTIAL, FAMILY, PART1, SCHOOL_NAME, STAGES } from "../lib/school";

const C = SECTION.school;

const COMPARE: [string, string, string][] = [
  ["Reads like", "A prospectus you can scan", "A story you scroll through"],
  ["Curriculum", "All 23 modules, colour-coded by subject, with every lesson", "Five stages, from base camp to the summit"],
  ["Tuition", "Interactive plan picker with totals", "Four plan cards, at a glance"],
  ["Best for", "Readers who want every detail before they apply", "Readers deciding whether the calling is theirs"],
];

export default function School() {
  useTitle("Herbal Physician School");
  return (
    <>
      <section className="wash" style={{ background: C.tint }}>
        <div className="wrap flex flex-col gap-6 pb-12 pt-12 sm:pt-16">
          <span className="chip pop self-start" style={{ color: C.ink, borderColor: C.ink }}><span className="inline-block h-2 w-2 rounded-full" style={{ background: C.base }} />{SCHOOL_NAME}</span>
          <h1 className="h-xl pop m-0 max-w-[1000px]" style={{ animationDelay: "60ms" }}>Become a herbal physician.</h1>
          <p className="lede pop m-0 max-w-[680px] text-[#2c4a3a]" style={{ animationDelay: "120ms" }}>
            The {CREDENTIAL}: online theory, then an in-person practical at Mount Kailash in Saint Lucia, taught by Rt. Hon. Priest Kailash K. Leonce and Goddess Ronda Itopia Archer. Admission by application only.
          </p>
          <div className="pop flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
            <Link to={APPLY_TO} className="btn text-white" style={{ background: C.solid }}>Apply now <Icon name="arrow" size={16} /></Link>
            <a href={ADMISSIONS} target="_blank" rel="noreferrer" className="btn btn-line">Speak to admissions</a>
            <span className="text-[14px] text-muted">{COHORT}. Applying is free; no payment until you are accepted.</span>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <Reveal className="mb-8 flex flex-col gap-3">
          <span className="eyebrow" style={{ color: C.ink }}>Two ways to tell it</span>
          <h2 className="h-lg m-0">Pick a version of the school page.</h2>
          <p className="lede m-0 max-w-[720px]">Same course, same facts. One is a structured prospectus, the other an immersive climb. Open both and compare.</p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* A: prospectus */}
          <Reveal>
            <Link to="/school/herbal-physician" className="lift group flex h-full flex-col overflow-hidden rounded-[32px] bg-white" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <div className="relative flex flex-col gap-3 overflow-hidden p-6 sm:aspect-[16/10]" style={{ background: C.tint }} aria-hidden>
                <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: C.ink }}>Prospectus · Level 1</span>
                <span className="text-[30px] leading-none tracking-[-0.01em]">Herbal Physician programme</span>
                <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2 sm:grid-cols-4">
                  {PART1.slice(0, 8).map((m, i) => {
                    const f = FAMILY[m.fam];
                    return (
                      <span key={m.n} className={`flex min-h-[64px] flex-col justify-between gap-1 rounded-[12px] bg-white p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 ${i >= 4 ? "hidden sm:flex" : ""}`} style={{ transitionDelay: `${m.n * 15}ms` }}>
                        <span className="flex items-center gap-1.5 font-mono text-[11px]" style={{ color: f.c.ink }}><span className="h-1.5 w-1.5 rounded-full" style={{ background: f.c.base }} />{String(m.n).padStart(2, "0")}</span>
                        <span className="line-clamp-2 text-[13px] leading-[1.2] text-deep">{m.title}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-7">
                <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-deep font-mono text-[14px] text-cream">A</span><span className="text-[26px] leading-tight">The prospectus</span></span>
                <p className="m-0 text-moss">A colour-coded course catalogue: modules by subject family, the weekly rhythm, faculty, tuition table and FAQ. Everything an applicant needs, in order.</p>
                <span className="mt-auto flex items-center gap-2 pt-2 font-medium" style={{ color: C.ink }}>Open the prospectus <Icon name="arrow" size={18} /></span>
              </div>
            </Link>
          </Reveal>

          {/* B: ascent */}
          <Reveal delay={0.06}>
            <Link to="/school/variant-b" className="lift group flex h-full flex-col overflow-hidden rounded-[32px] bg-white" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <div className="relative aspect-[16/10] overflow-hidden bg-deep" aria-hidden>
                <img src={liveAssets.heroFarm} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a12] to-transparent" />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <span className="text-[30px] leading-none tracking-[-0.01em] text-cream">Four camps.<br />One summit.</span>
                  <span className="flex flex-col-reverse gap-1.5">
                    {STAGES.map((s, i) => <span key={s.k} className="h-2.5 rounded-full transition-all duration-500 group-hover:w-14" style={{ background: s.c.base, width: 18 + i * 8 }} />)}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-7">
                <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full font-mono text-[14px] text-white" style={{ background: C.solid }}>B</span><span className="text-[26px] leading-tight">The ascent</span></span>
                <p className="m-0 text-moss">An immersive scroll up the mountain: five colour-washed stages, an altitude rail that fills as you climb, the guides, and the view from the summit.</p>
                <span className="mt-auto flex items-center gap-2 pt-2 font-medium" style={{ color: C.ink }}>Start the ascent <Icon name="arrow" size={18} /></span>
              </div>
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-col gap-3 md:hidden">
          {(["A · The prospectus", "B · The ascent"] as const).map((v, vi) => (
            <dl key={v} className="m-0 overflow-hidden rounded-[24px] bg-white" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <dt className="bg-cream px-5 py-3.5 text-[17px] font-medium">{v}</dt>
              {COMPARE.map(([k, a, b]) => (
                <dd key={k} className="m-0 flex flex-col gap-0.5 border-t border-line px-5 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: C.ink }}>{k}</span>
                  <span className="text-[16px]">{vi === 0 ? a : b}</span>
                </dd>
              ))}
            </dl>
          ))}
        </Reveal>
        <Reveal className="mt-12 hidden md:block">
          <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-[24px] text-left" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
            <caption className="sr-only">How the two versions differ</caption>
            <thead>
              <tr className="bg-cream">
                <th scope="col" className="p-4 font-mono text-[12px] font-normal uppercase tracking-wider text-muted">Compare</th>
                <th scope="col" className="p-4 text-[17px] font-medium">A · The prospectus</th>
                <th scope="col" className="p-4 text-[17px] font-medium">B · The ascent</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k} className="bg-white">
                  <th scope="row" className="border-t border-line p-4 font-mono text-[12px] font-normal uppercase tracking-wider" style={{ color: C.ink }}>{k}</th>
                  <td className="border-t border-line p-4 text-[16px]">{a}</td>
                  <td className="border-t border-line p-4 text-[16px]">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>
    </>
  );
}
