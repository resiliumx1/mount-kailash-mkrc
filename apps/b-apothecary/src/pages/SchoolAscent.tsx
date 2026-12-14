import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { liveAssets, media, sm } from "@shared/lib/site";
import { SECTION } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Jump, Reveal } from "../components/bits";
import { Faq } from "../components/Page";
import { ADMISSIONS, COHORT, CREDENTIAL, ENROL_URL, FACULTY, FAQ, GRADUATION, LIST_PRICE, PLANS, REQUIREMENTS, SCHOOL_NAME, STAGES, money } from "../lib/school";

const C = SECTION.school;
const STAGE_IMG = [sm(media.healerRootCalabash), liveAssets.bushMedicineBasket, liveAssets.herbProcessing, sm(media.gardenTourAlt), liveAssets.pillarSchool];
const STAGE_ALT = ["A healer holding a root in a calabash", "A basket of bush medicine", "Herbs being processed by hand", "A garden tour at Mount Kailash", "Students at the Mount Kailash school in Saint Lucia"];

function Stage({ i, onActive }: { i: number; onActive: (i: number) => void }) {
  const s = STAGES[i];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && onActive(i)), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el); return () => io.disconnect();
  }, [i, onActive]);
  const summit = i === STAGES.length - 1;
  return (
    <div ref={ref} id={`camp-${i + 1}`} className="flex min-h-[86vh] scroll-mt-24 items-center py-10">
      <div className="grid w-full gap-8 rounded-[36px] p-6 sm:p-10 xl:grid-cols-[1.1fr_1fr] xl:items-center" style={{ background: s.c.tint }}>
        <Reveal className="flex flex-col gap-5">
          <span className="flex flex-wrap items-center gap-3">
            <span className="rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-wider text-white" style={{ background: s.c.solid }}>{s.k}</span>
            <span className="chip !min-h-0 !py-1 text-[13px]" style={{ borderColor: s.c.ink, color: s.c.ink }}><Icon name={s.mode === "Online" ? "globe" : "pin"} size={14} />{s.mode}</span>
          </span>
          <h3 className="display m-0 text-[clamp(44px,6vw,84px)] leading-[0.95] tracking-[-0.02em]">{s.t}</h3>
          <p className="m-0 max-w-[520px] text-[22px] italic leading-snug" style={{ color: s.c.ink }}>“{s.line}”</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {s.subjects.map((x, j) => (
              <li key={x} className="flex items-center gap-3 rounded-[16px] bg-white/75 px-4 py-3 text-[17px]">
                <span className="font-mono text-[12px]" style={{ color: s.c.ink }}>{i + 1}.{j + 1}</span>{x}
              </li>
            ))}
          </ul>
          {summit && <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn self-start bg-deep text-cream">Begin the climb <Icon name="external" size={16} /></a>}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] xl:aspect-[4/5]" style={{ background: s.c.base + "33" }}>
            <img src={STAGE_IMG[i]} alt={STAGE_ALT[i]} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute left-4 top-4 grid h-16 w-16 place-items-center rounded-full font-mono text-[22px] text-white" style={{ background: s.c.solid }}>{summit ? <Icon name="mountain" size={26} /> : String(i + 1).padStart(2, "0")}</span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function SchoolAscent() {
  useTitle("Herbal Physician School · The ascent");
  const reduce = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const climb = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress: heroP } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imgY = useTransform(heroP, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(heroP, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const { scrollYProgress } = useScroll({ target: climb, offset: ["start center", "end center"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const fillH = useTransform(fill, [0, 1], ["0%", "100%"]);
  const cur = STAGES[active];

  return (
    <>
      {/* Hero: the mountain */}
      <section ref={hero} className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-deep text-cream">
        <motion.img style={{ y: imgY }} src={liveAssets.heroFarm} alt="" className="absolute inset-0 -z-10 h-[115%] w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0c1a12] via-[#0c1a12]/55 to-[#0c1a12]/10" />
        <motion.div style={{ y: textY }} className="wrap flex flex-col gap-6 pb-16 pt-32 sm:pb-24">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-cream/80">
            <Link to="/school" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">School</Link><span aria-hidden>/</span><span>The ascent</span>
          </nav>
          <span className="chip pop self-start border-cream/50 text-cream"><span className="inline-block h-2 w-2 rounded-full" style={{ background: C.base }} />{CREDENTIAL}</span>
          <h1 className="display pop m-0 max-w-[1000px] text-[clamp(52px,9vw,140px)] leading-[0.9] tracking-[-0.03em] text-cream">Four camps.<br />One summit.</h1>
          <p className="lede pop m-0 max-w-[600px] text-cream/85">Become a herbal physician the way the plants grow: from the roots up. Online study from wherever you are, then the climb ends on the mountain in Saint Lucia.</p>
          <div className="pop flex flex-wrap gap-3">
            <Jump to="camp-1" className="btn bg-cream text-deep">Start the ascent <Icon name="arrow" size={18} /></Jump>
            <a href={ADMISSIONS} target="_blank" rel="noreferrer" className="btn border border-cream/50 text-cream">Speak to admissions</a>
          </div>
        </motion.div>
      </section>

      {/* Founder quote */}
      <section className="wrap py-20 sm:py-28">
        <Reveal className="mx-auto flex max-w-[980px] flex-col items-center gap-6 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full text-white" style={{ background: C.solid }}><Icon name="leaf" /></span>
          <p className="display m-0 text-[clamp(30px,4vw,56px)] leading-[1.05] tracking-[-0.015em]">“All disease is dis-ease. When the body is at ease, health flows naturally through the power of plants.”</p>
          <span className="font-mono text-[13px] uppercase tracking-wider text-muted">Rt. Hon. Priest Kailash K. Leonce, founder</span>
        </Reveal>
      </section>

      {/* The climb */}
      <section className="relative">
        {/* Mobile progress strip */}
        <div className="sticky top-[72px] z-30 border-y border-line bg-paper/95 backdrop-blur lg:hidden">
          <div className="wrap flex items-center gap-3 py-3">
            <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: cur.c.solid }} />
            <span className="flex-1 truncate text-[15px]"><span className="font-mono text-[12px] uppercase tracking-wider" style={{ color: cur.c.ink }}>{cur.k}</span> · {cur.t}</span>
            <span className="flex gap-1" aria-hidden>{STAGES.map((s, i) => <span key={i} className="h-1.5 w-5 rounded-full transition-colors" style={{ background: i <= active ? s.c.solid : "#e6e0d8" }} />)}</span>
          </div>
        </div>
        <div className="wrap grid gap-10 lg:grid-cols-[240px_1fr]">
          {/* Altitude rail */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-6 py-10">
              <span className="eyebrow" style={{ color: C.ink }}>The route</span>
              <div className="relative pl-8">
                <span className="absolute bottom-2 left-[9px] top-2 w-[3px] rounded-full bg-line" />
                <motion.span className="absolute left-[9px] top-2 w-[3px] rounded-full" style={{ height: fillH, background: cur.c.solid }} />
                <ol className="m-0 flex list-none flex-col-reverse gap-7 p-0">
                  {STAGES.map((s, i) => {
                    const on = i === active, done = i < active;
                    return (
                      <li key={s.k} className="relative">
                        <span className="absolute -left-8 top-1 grid h-[21px] w-[21px] place-items-center rounded-full border-[3px] bg-paper transition-colors" style={{ borderColor: on || done ? s.c.solid : "#d9d2c8", background: done ? s.c.solid : "#FBF9F6" }} />
                        <Jump to={`camp-${i + 1}`} className="flex min-h-[44px] flex-col text-left">
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: on ? s.c.ink : "#536b5d" }}>{s.k}</span>
                          <span className={`text-[17px] leading-tight transition-opacity ${on ? "" : "opacity-60"}`}>{s.t}</span>
                        </Jump>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <span className="text-[14px] text-muted">The route reads from the bottom up.</span>
            </div>
          </aside>
          <div ref={climb}>
            {STAGES.map((_, i) => <Stage key={i} i={i} onActive={setActive} />)}
          </div>
        </div>
      </section>

      {/* Pack your bag */}
      <section className="wrap py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal className="flex flex-col gap-4">
            <span className="eyebrow" style={{ color: C.ink }}>Before you set off</span>
            <h2 className="h-lg m-0">Pack your bag.</h2>
            <p className="lede m-0">No prior herbal or medical experience is needed. The course asks for these.</p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {REQUIREMENTS.map((r, i) => (
              <Reveal key={r.t} delay={(i % 2) * 0.05}>
                <div className="tile flex min-h-[130px] flex-col justify-between gap-3 rounded-[22px] p-6" style={{ background: STAGES[i].c.tint }}>
                  <span className="tile-img grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: STAGES[i].c.solid }}><Icon name={i < 2 ? "book" : i === 2 ? "flask" : "sun"} size={18} /></span>
                  <span className="flex flex-col"><span className="text-[21px] leading-tight">{r.t}</span><span className="text-[15px] text-moss">{r.s}</span></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="bg-deep py-20 text-cream">
        <div className="wrap">
          <Reveal className="mb-10 flex flex-col gap-4">
            <span className="eyebrow text-[#f0b38a]">Your guides on the mountain</span>
            <h2 className="h-lg m-0 text-cream">Led by the founders of the school.</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {FACULTY.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.06}>
                <figure className="m-0 flex h-full flex-col overflow-hidden rounded-[30px] bg-white/5">
                  <img src={f.img} alt={f.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="flex flex-col gap-3 p-6">
                    <span className="text-[26px] leading-tight">{f.name}</span>
                    <span className="font-mono text-[12px] uppercase tracking-wider text-[#f0b38a]">{f.role}</span>
                    <p className="m-0 text-cream/85">{i === 0 ? <>“{f.quote}”</> : f.quote}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The view from the top */}
      <section className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[32px]">
            <img src={liveAssets.schoolFacultyCeremony} alt="A Mount Kailash school ceremony" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>The view from the top</span>
          <h2 className="h-lg m-0">{CREDENTIAL}</h2>
          <p className="lede m-0">Issued by the {SCHOOL_NAME}. To reach it you will:</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {GRADUATION.map((g, i) => (
              <li key={g} className="flex items-start gap-3 text-[17px]"><span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] text-white" style={{ background: STAGES[i].c.solid }}>{i + 1}</span>{g}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Tuition, compact */}
      <section className="px-3 sm:px-5">
        <div className="wrap rounded-[36px] py-16" style={{ background: C.tint }}>
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3">
              <span className="eyebrow" style={{ color: C.ink }}>The cost of the climb</span>
              <h2 className="h-lg m-0">{money(LIST_PRICE)}, or less in full.</h2>
            </div>
            <p className="m-0 max-w-[420px] text-moss">Part 1 online {money(3900)} · Part 2 in person {money(4400)}, with accommodation and meals. No credit check, no interest.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}>
                <div className="flex h-full flex-col gap-2 rounded-[22px] bg-white p-6">
                  <span className="flex items-center justify-between"><span className="text-[18px]">{p.name}</span><span className="h-3 w-3 rounded-full" style={{ background: STAGES[i + 1].c.solid }} /></span>
                  <span className="font-mono text-[28px]">{money(p.per)}{p.count > 1 && <span className="text-[15px] text-muted"> × {p.count}</span>}</span>
                  <span className="text-[14px] text-muted">{p.note}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: C.solid }}>Apply now <Icon name="external" size={16} /></a>
            <Link to="/school/herbal-physician" className="btn btn-line">Read the full prospectus</Link>
            <span className="font-mono text-[12px] uppercase tracking-wider text-muted">{COHORT}</span>
          </div>
        </div>
      </section>

      <Faq items={FAQ.slice(0, 5)} c={C} title="Questions from the trail" />
    </>
  );
}
