import { Link } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import { Eyebrow, Words, useTitle } from "../lib/ui";
import { ENROL_URL } from "../lib/content";
import { IArrow, IArrowUpRight } from "../lib/icons";

const ROWS: [string, string, string][] = [
  ["Reads like", "A story: four base camps and a summit", "A prospectus: facts, modules and plans"],
  ["Best for", "Someone deciding whether this calling is theirs", "Someone comparing courses or ready to apply"],
  ["Opens with", "Full-screen photo, the call to heal", "Key facts table and section index"],
  ["Curriculum", "Grouped into five stages, three topics each", "All 23 modules, each one opens to its lessons"],
  ["Tuition", "Plan cards at a glance", "Plan picker with the running total"],
  ["Motion", "Embers, word-by-word headline, altitude rail", "Quiet: sticky section index only"],
];

/** /school: the two takes on the school page, side by side. */
export default function School() {
  useTitle("Herbal Physician School | Mount Kailash", "Two ways to present the Mount Kailash Herbal Physician School: the ascent story and the prospectus.");
  return (
    <div className="wrap pb-24 pt-8 lg:pt-14">
      <Eyebrow>Herbal Physician School</Eyebrow>
      <Words text="Two ways up the same mountain." className="m-0 mt-3 max-w-5xl text-[clamp(48px,6.5vw,104px)] font-light leading-[0.95] tracking-[-0.03em]" />
      <p className="fade m-0 mt-6 max-w-2xl text-[19px] leading-relaxed text-body" style={{ animationDelay: ".9s" }}>The same course, the same facts, told two ways. Open each one, then pick the version that should become the school page.</p>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <Link to="/school/herbal-physician" className="card ph group relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[32px] no-underline">
          <img src={sm(media.gardenTourAlt)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/10" />
          <span className="relative flex flex-col gap-3 p-8 sm:p-10">
            <span className="text-[15px] text-ember">Version A</span>
            <span className="text-[clamp(36px,4vw,56px)] font-light leading-none">The ascent</span>
            <span className="max-w-md text-[17px] leading-relaxed text-body">Immersive and emotional. The course as a climb from base camp to the Saint Lucia summit.</span>
            <span className="mt-2 inline-flex items-center gap-2 text-[17px]">Open the ascent <IArrow size={18} className="transition-transform group-hover:translate-x-1" /></span>
          </span>
        </Link>
        <Link to="/school/variant-b" className="card group flex min-h-[520px] flex-col justify-between gap-8 rounded-[32px] bg-moss p-8 no-underline sm:p-10">
          <div className="flex flex-col gap-2 border-t border-line2 pt-4 text-[15px]">
            {["Award", "Format", "Curriculum", "Faculty", "Tuition", "Graduation"].map((l, i) => <span key={l} className="flex justify-between border-b border-line2 pb-2 text-ash"><span>{l}</span><span className="text-stone">{String(i + 1).padStart(2, "0")}</span></span>)}
          </div>
          <span className="flex flex-col gap-3">
            <span className="text-[15px] text-ember">Version B</span>
            <span className="text-[clamp(36px,4vw,56px)] font-light leading-none">The prospectus</span>
            <span className="max-w-md text-[17px] leading-relaxed text-body">Clear and scannable. Every fact, module and payment plan, easy to find and compare.</span>
            <span className="mt-2 inline-flex items-center gap-2 text-[17px]">Open the prospectus <IArrow size={18} className="transition-transform group-hover:translate-x-1" /></span>
          </span>
        </Link>
      </div>

      <section className="mt-20">
        <h2 className="m-0 mb-6 text-[clamp(30px,3vw,44px)] font-light">How they differ</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead><tr className="border-b border-line2 text-[15px] text-ash"><th className="w-[22%] py-3 font-normal"><span className="sr-only">Aspect</span></th><th className="py-3 font-normal text-ember">A · The ascent</th><th className="py-3 font-normal text-ember">B · The prospectus</th></tr></thead>
            <tbody>{ROWS.map(([a, b, c]) => <tr key={a} className="border-b border-line"><th scope="row" className="py-5 pr-6 align-top text-[16px] font-normal text-ash">{a}</th><td className="py-5 pr-6 align-top text-[17px]">{b}</td><td className="py-5 align-top text-[17px]">{c}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="m-0 mt-6 text-[15px] text-stone">Both use the same facts. Where sources disagree (immersion length, cohort dates) both stay general and point to admissions.</p>
      </section>

      <div className="mt-14 flex flex-wrap items-center gap-4">
        <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn-ember inline-flex min-h-[54px] items-center gap-2 rounded-full px-8 text-[17px] font-medium no-underline">Apply now <IArrowUpRight size={18} /></a>
        <span className="text-[15px] text-stone">Applications are handled on the school's enrolment site.</span>
      </div>
    </div>
  );
}
