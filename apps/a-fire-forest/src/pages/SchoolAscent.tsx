import { useEffect, useRef, useState } from "react";
import { media, site, sm } from "@shared/lib/site";
import { Btn, Eyebrow, Faq, FireBackdrop, Reveal, Ticks, Words, usd, useTitle, scrollBehavior } from "../lib/ui";
import { canDo, graduationReqs, schoolFaqs, tuitionPlans } from "../lib/content";
import { ApplyForm, SCHOOL_FACTS } from "../lib/apply";
import { IArrowUpRight, IGlobe, IPin, IVideo, IWhatsApp } from "../lib/icons";

const STAGES = [
  { n: "Base camp 1", t: "The Foundation", where: "Online", topics: ["History and philosophy of herbal medicine", "Research skills for practitioners", "Academic English for herbalists"], q: "Before you heal others, understand the lineage of healing.", img: media.handsChoppingChives, alt: "Hands chopping fresh herbs" },
  { n: "Base camp 2", t: "The Wisdom of Plants", where: "Online", topics: ["Ethnobotany and cultural plant medicine", "Pharmacognosy and phytochemistry", "Herb identification in the field"], q: "Learn the language of plants and they will teach you their secrets.", img: media.healerRootCalabash, alt: "A healer scraping a root into a calabash bowl" },
  { n: "Base camp 3", t: "The Science", where: "Online", topics: ["Anatomy and physiology", "Biochemistry and nutrition", "Pathophysiology and disease processes"], q: "Master the body's blueprint to heal with precision.", img: media.splitPeaPot, alt: "A pot of split peas cooking" },
  { n: "Base camp 4", t: "Clinical Practice", where: "Online", topics: ["Pharmacology and toxicology", "Treatment protocols and case studies", "Special populations and safety"], q: "Theory meets practice. Begin treating with confidence.", img: media.symposiumElderSpeaker, alt: "A teacher speaking with a microphone" },
  { n: "The summit", t: "Saint Lucia Immersion", where: "In person, Saint Lucia", topics: ["Hands-on herb harvesting and identification", "Real patient consultations", "Final certification and ceremony"], q: "This is where you become a Herbal Physician.", img: media.symposiumTentStage, alt: "Two speakers on stage under the symposium tent" },
];

/** Version A of the school: the course told as a climb, base camp by base camp. */
export default function SchoolAscent() {
  const toApply = () => document.getElementById("apply")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  useTitle("Herbal Physician Certification | Mount Kailash School", "Train as a herbal physician with Rt Hon Priest Kailash K Leonce: live online theory, then a hands-on immersion in Saint Lucia.");
  const [stage, setStage] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStage(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-20 pt-36">
        <FireBackdrop src={media.gardenTourWide} alt="" eager embers={16} position="60% 30%" overlay="linear-gradient(90deg, rgba(13,18,14,.94) 0%, rgba(13,18,14,.78) 45%, rgba(13,18,14,.3) 100%), linear-gradient(180deg, rgba(13,18,14,.55), transparent 30%, #0d120e 100%)" />
        <div className="wrap relative flex w-full flex-col gap-6">
          <Eyebrow>Herbal School of Esoteric Knowledge · Level 1</Eyebrow>
          <h1 className="sr-only">Herbal Physician Certification, Mount Kailash School of Wellness Medicine</h1>
          <Words as="p" text="The world needs healers." className="m-0 max-w-5xl text-[clamp(56px,8.5vw,140px)] font-light leading-[0.9] tracking-[-0.035em]" />
          <Words as="p" text="Are you ready to answer the call?" glowLast start={0.9} step={0.12} className="m-0 text-[clamp(26px,3vw,44px)] font-light leading-tight text-soft" />
          <p className="fade m-0 max-w-2xl text-[19px] leading-relaxed text-body" style={{ animationDelay: "1.8s" }}>A Level 1 Herbal Physician Certification, climbed in stages: four base camps of live online theory, then the summit, an in-person immersion at Mount Kailash in Saint Lucia. Admittance by application only.</p>
          <div className="fade flex flex-wrap gap-3" style={{ animationDelay: "2s" }}>
            <Btn onClick={toApply} size="lg">Apply now</Btn>
            <Btn v="ghost" size="lg" onClick={() => document.getElementById("climb")?.scrollIntoView({ behavior: scrollBehavior() })}>See the climb</Btn>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal as="h2" className="m-0 text-[clamp(34px,3.6vw,52px)] font-light leading-tight">How do you become a herbal physician?</Reveal>
        <Reveal delay={1} as="p" className="m-0 text-[clamp(20px,1.8vw,24px)] font-light leading-relaxed text-soft">By completing a cohort-based certification led by Rt. Hon. Priest Kailash K. Leonce. The course blends traditional medicine, esoteric herbs and astrology with modern science: Caribbean materia medica, formulation, case-taking and supervised clinical practice.</Reveal>
      </section>

      {/* the climb */}
      <section id="climb" className="relative scroll-mt-24">
        <div className="wrap mb-6"><h2 className="m-0 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">Your ascent.</h2><p className="m-0 mt-3 text-[18px] text-ash">Five stages, each one higher than the last.</p></div>
        <div className="wrap relative grid gap-0 lg:grid-cols-[120px_1fr]">
          {/* altitude rail */}
          <div aria-hidden="true" className="sticky top-[140px] hidden h-[60vh] self-start lg:block">
            <div className="relative h-full w-[2px] bg-line2">
              <div className="absolute bottom-0 left-0 w-full bg-ember transition-all duration-700" style={{ height: `${((stage + 1) / STAGES.length) * 100}%` }} />
              {STAGES.map((s, i) => (
                <span key={s.t} className="absolute left-0 flex -translate-x-[7px] items-center gap-3" style={{ bottom: `${((i + 1) / STAGES.length) * 100}%` }}>
                  <span className={`h-4 w-4 rounded-full border-2 transition-colors duration-500 ${i <= stage ? "border-ember bg-ember" : "border-line2 bg-night"}`} />
                  <span className={`whitespace-nowrap text-[13px] transition-colors ${i === stage ? "text-flame" : "text-stone"}`}>{i === 4 ? "Summit" : `Camp ${i + 1}`}</span>
                </span>
              ))}
            </div>
          </div>
          <ol className="m-0 list-none p-0">
            {STAGES.map((s, i) => (
              <li key={s.t} ref={(el) => { refs.current[i] = el; }} data-i={i} className="grid items-center gap-8 border-t border-line py-16 md:grid-cols-[1fr_1fr] md:gap-12">
                <div className={`flex flex-col gap-4 ${i % 2 ? "md:order-2" : ""}`}>
                  <span className="flex items-center gap-2 text-[15px] text-ember">{i === 4 ? <IPin size={16} /> : <IVideo size={16} />}{s.n} · {s.where}</span>
                  <h3 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none tracking-[-0.02em]">{s.t}</h3>
                  <Ticks items={s.topics} />
                  <p className="m-0 mt-2 border-l-2 border-ember pl-5 text-[22px] font-light italic leading-snug text-flame">"{s.q}"</p>
                </div>
                <Reveal className={`ph overflow-hidden ${i === 4 ? "glow rounded-[400px_400px_28px_28px]" : "rounded-[28px]"}`}>
                  <img src={sm(s.img)} alt={s.alt} loading="lazy" decoding="async" className={`w-full object-cover ${i === 4 ? "aspect-[4/5]" : "aspect-[4/3]"}`} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* how it runs */}
      <section className="bg-moss2 px-site py-24">
        <div className="mx-auto grid max-w-[1248px] gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-[28px] bg-night p-8 sm:p-10">
            <span className="flex items-center gap-2 text-ember"><IGlobe size={18} /> Part 1 · Base camps 1–4</span>
            <span className="text-[34px] font-light leading-tight">Online theory, live</span>
            <p className="m-0 text-[17px] leading-relaxed text-body">Live Zoom sessions every Wednesday (90 minutes) with graded presentations on Sundays. About 10–15 hours a week, and every class is recorded, so it fits around work and family.</p>
          </div>
          <div className="flex flex-col gap-4 rounded-[28px] bg-ember p-8 text-coal sm:p-10">
            <span className="flex items-center gap-2"><IPin size={18} /> Part 2 · The summit</span>
            <span className="text-[34px] font-light leading-tight">In person, in Saint Lucia</span>
            <p className="m-0 text-[17px] leading-relaxed">A full-time practical immersion at Mount Kailash: lab work, patient examination, wild herb identification, formulation and manufacturing. Accommodation and meals are included. Exact length and dates are confirmed with each cohort.</p>
          </div>
        </div>
      </section>

      {/* at the top */}
      <section className="wrap py-24">
        <h2 className="m-0 mb-10 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">From the top, you'll be able to…</h2>
        <ol className="m-0 grid list-none gap-0 border-t border-line p-0 md:grid-cols-2 md:gap-x-12">
          {canDo.map((c, i) => <li key={c} className="row flex items-baseline gap-6 border-b border-line py-6"><span className="text-[15px] text-ember">0{i + 1}</span><span className="t text-[clamp(22px,2.2vw,30px)] font-light">{c}</span></li>)}
        </ol>
      </section>

      {/* guides */}
      <section className="relative overflow-hidden px-site py-24">
        <FireBackdrop src={media.coconutMilkWoodfire} alt="" embers={12} overlay="linear-gradient(180deg, #0d120e 0%, rgba(13,18,14,.86) 25%, rgba(13,18,14,.86) 75%, #0d120e 100%)" />
        <div className="relative mx-auto max-w-[1248px]">
          <Eyebrow>Your guides on the mountain</Eyebrow>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal className="flex flex-col gap-4 rounded-[28px] bg-night/80 p-8 backdrop-blur sm:p-10">
              <span className="text-[34px] font-light leading-tight">Rt Hon Priest Kailash K Leonce</span>
              <span className="text-[16px] text-ember">Grand Master Herbal Physician and Founder</span>
              <p className="m-0 text-[22px] font-light italic leading-snug text-soft">"All disease is dis-ease. When the body is at ease, health flows naturally through the power of plants."</p>
            </Reveal>
            <Reveal delay={1} className="flex flex-col gap-4 rounded-[28px] bg-night/80 p-8 backdrop-blur sm:p-10">
              <span className="text-[34px] font-light leading-tight">Goddess Ronda Itopia Archer</span>
              <span className="text-[16px] text-ember">Co-founder and Academic Coordinator</span>
              <p className="m-0 text-[17px] leading-relaxed text-body">An instrumental force behind the school's curriculum and academic coordination, making sure every student is supported through the programme.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* tuition */}
      <section className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>Investment</Eyebrow>
            <h2 className="m-0 text-[clamp(40px,5vw,72px)] font-light leading-none tracking-[-0.02em]">Tuition</h2>
            <p className="m-0 text-[18px] leading-relaxed text-ash">Full programme {usd(8300)}: Part 1 online theory {usd(3900)} and Part 2 immersion {usd(4400)}, including accommodation and meals. Plans are interest-free.</p>
            <p className="m-0 text-[16px] text-body">{SCHOOL_FACTS.intake}. {SCHOOL_FACTS.length}.</p>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {tuitionPlans.map((p) => (
              <li key={p.key} className="flex flex-col gap-2 rounded-[24px] bg-moss p-6">
                <span className="flex items-center justify-between gap-2 text-[17px]">{p.name}{p.tag && <span className="rounded-full bg-char px-2.5 py-0.5 text-[12px] text-flame">{p.tag}</span>}</span>
                <span className="text-[34px] font-light">{usd(p.each)}{p.count > 1 && <span className="text-[16px] text-stone"> × {p.count}</span>}</span>
                <span className="text-[15px] text-ash">Total {usd(p.total)}{p.save ? ` · ${p.save}` : ""}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 rounded-[28px] bg-moss2 p-8 sm:p-10">
          <span className="text-[26px] font-light">To graduate</span>
          <Ticks className="mt-5" items={graduationReqs} />
        </div>
      </section>

      <div className="wrap pb-24"><Faq title="Before you apply" items={schoolFaqs} /></div>

      <section className="relative overflow-hidden px-site py-32">
        <FireBackdrop src={media.skilletWoodfire} alt="" embers={20} overlay="linear-gradient(180deg, #0d120e 0%, rgba(13,18,14,.72) 40%, rgba(13,18,14,.88) 100%)" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Reveal as="p" className="m-0 text-[clamp(36px,5vw,72px)] font-light italic leading-[1.02] tracking-[-0.02em]">"Come learn to heal yourself that you can heal others."</Reveal>
          <span className="text-[16px] text-ember">Rt Hon Priest Kailash K Leonce</span>
          <p className="m-0 max-w-xl text-[18px] leading-relaxed text-body">Apply first. Admissions reply with the next intake, class size and your payment plan before anything is paid.</p>
          <Btn onClick={toApply} size="lg">Begin your application</Btn>
        </div>
      </section>
      <section id="apply" aria-labelledby="apply-h" className="wrap scroll-mt-24 pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>Admission by application</Eyebrow>
            <h2 id="apply-h" className="m-0 text-[clamp(40px,5vw,72px)] font-light leading-none tracking-[-0.02em]">Begin your application</h2>
            <p className="m-0 text-[18px] leading-relaxed text-body">{SCHOOL_FACTS.award}. {SCHOOL_FACTS.intake}. No payment is taken with an application.</p>
          </div>
          <ApplyForm />
        </div>
      </section>
    </>
  );
}
