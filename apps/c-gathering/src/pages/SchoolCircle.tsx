import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { liveAssets, media, sm } from "@shared/lib/site";
import { Accordion, I, PulseDot, Reveal, SectionHead, Words } from "../components/ui";
import { CHAPTERS, CREATE, FACULTY, GRAD, GRAD_POSTS, LEADS, MOUNTAIN, PART1, SCHOOL, SCHOOL_FAQ, SCHOOL_VIDEOS, WEEK, admissionsLink } from "../lib/school";
import { SCHOOL_ENROL, usd, useTitle } from "../lib/util";

export default function SchoolCircle() {
  useTitle("Herbal Physician Certification | Mount Kailash School");
  return (
    <div className="overflow-x-clip">
      <Hero />
      <Prologue />
      <Week />
      <Chapters />
      <Mountain />
      <People />
      <Voices />
      <Make />
      <Graduation />
      <Join />
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  return (
    <section ref={ref} className="relative min-h-[88vh] overflow-hidden">
      <motion.img style={{ y }} src={liveAssets.pillarSchool} alt="Students gathered with the faculty at Mount Kailash" loading="eager" className="absolute inset-0 h-[115%] w-full bg-green-soft object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-green via-green/55 to-green/20" />
      <div className="wrap relative flex min-h-[88vh] flex-col justify-end gap-6 pb-14 pt-24">
        <span className="eyebrow">Herbal Physician Certification · Level 1 · HSEK</span>
        <h1 className="m-0 font-serif text-[clamp(64px,11vw,190px)] font-normal leading-[0.88] tracking-[-0.01em]"><Words text="A year with the circle." italicFrom={3} /></h1>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="lede m-0 max-w-[560px]">Online with the cohort every week, then up the mountain in Saint Lucia to practise with your hands. This is the story of how the Level 1 course runs, told the way students live it.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-[14px]"><PulseDot /> Next cohort: dates on enquiry</span>
            <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn btn-gold">Apply to the circle {I.ext({ size: 15 })}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Prologue() {
  return (
    <section className="bg-cream text-green">
      <div className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[280px_1fr]">
        <span className="eyebrow !text-green-leaf">How do you become a clinical herbal physician?</span>
        <div className="flex flex-col gap-8">
          <p className="m-0 font-serif text-[clamp(28px,2.8vw,42px)] leading-[1.18]">
            By completing a cohort-based certification led by Rt. Hon. Priest Kailash K. Leonce. Part one is online theory; part two is an <i>immersive, in-person practical</i> in Saint Lucia. It blends traditional medicine, esoteric herbs and astrology with modern science.
          </p>
          <blockquote className="m-0 border-l-2 border-green-leaf pl-6">
            <p className="m-0 font-serif text-[clamp(26px,2.4vw,34px)] italic leading-tight">“{SCHOOL.quote}”</p>
            <footer className="mt-2 text-[15px] text-ink-mute">Rt. Hon. Priest Kailash K. Leonce</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Week() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap">
        <span className="eyebrow">Part one · the rhythm of a week</span>
        <SectionHead className="mt-4" title={<>Wednesdays together, <i className="text-gold">Sundays on your feet.</i></>} aside={<span className="max-w-sm text-[15px] text-mist">About 10 to 15 hours a week. Every session is recorded, so a missed Wednesday is caught up, not lost.</span>} />
        <ol className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4 lg:grid-cols-7">
          {WEEK.map((w, i) => (
            <Reveal as="li" key={w.d} delay={i * 0.05} className={`flex min-h-[180px] flex-col justify-between rounded-2xl p-5 ${w.live ? "bg-gold text-green" : "border border-cream/15"}`}>
              <span className="flex items-center justify-between">
                <span className="font-serif text-[40px] leading-none">{w.d}</span>
                {w.live && <span className="dot" style={{ background: "#193325" }} aria-hidden />}
              </span>
              <span>
                <span className="block font-serif text-[22px] leading-tight">{w.t}</span>
                <span className={`text-[14px] ${w.live ? "text-green/80" : "text-mist"}`}>{w.b}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Chapters() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-green-deep py-20 sm:py-28">
      <div className="wrap">
        <span className="eyebrow">Part one · twenty modules, four chapters</span>
        <SectionHead className="mt-4" title={<>What the circle <i className="text-gold">studies together.</i></>} />
        <div className="flex flex-col">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.n} className="grid gap-6 border-t border-cream/15 py-10 lg:grid-cols-[160px_1fr_1fr] lg:gap-10">
              <span className="font-serif text-[clamp(64px,7vw,110px)] italic leading-[0.8] text-gold">{c.n}</span>
              <div className="flex flex-col gap-4">
                <h3 className="m-0 font-serif text-[clamp(34px,3.4vw,54px)] font-normal leading-[1]">{c.t} <i className="text-gold">{c.it}</i></h3>
                <p className="m-0 max-w-md text-[17px] leading-relaxed text-mist">{c.line}</p>
                <button type="button" className="link-u w-fit text-[15px]" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{open === i ? "Hide the lessons" : "See the lessons"}</button>
              </div>
              <ul className="m-0 flex list-none flex-wrap content-start gap-2 p-0">
                {c.mods.map((m) => <li key={m} className="rounded-full border border-cream/20 px-4 py-2 text-[15px]">{PART1[m].t}</li>)}
              </ul>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="overflow-hidden lg:col-span-3" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                      {c.mods.map((m) => (
                        <div key={m} className="rounded-2xl bg-green p-5">
                          <p className="m-0 text-[13px] uppercase tracking-[0.16em] text-gold">Module {m + 1}</p>
                          <p className="m-0 mt-1 font-serif text-[22px] leading-tight">{PART1[m].t}</p>
                          <ul className="m-0 mt-3 list-none space-y-1 p-0 text-[14px] text-mist">{PART1[m].l.map(([t, k]) => <li key={t} className="flex justify-between gap-3"><span>{t}</span><span className="opacity-60">{k}</span></li>)}</ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
          <div className="border-t border-cream/15 pt-8 text-[16px] text-mist">Part one closes with the written comprehensive examination. <Link to="/school/variant-b" className="link-u text-cream">The full module list is in the prospectus.</Link></div>
        </div>
      </div>
    </section>
  );
}

function Mountain() {
  const shots = [media.gardenTourWide, media.healerRootCalabash, media.handsChoppingChives, media.coconutMilkWoodfire, media.gardenTourAlt, media.skilletWoodfire, media.kitchenChefsPatties];
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <span className="eyebrow">Part two · the mountain</span>
          <Reveal><h2 className="h-sec mt-4">Then the circle <i className="text-gold">comes to Saint Lucia.</i></h2></Reveal>
        </div>
        <p className="lede m-0 max-w-lg">A full-time practical at Mount Kailash in Marc. Accommodation is included. You take vitals, examine clients, make remedies by hand and walk the forest with Priest Kailash.</p>
      </div>
      <div className="wrap mt-12"><div className="strip" tabIndex={0} aria-label="Moments from the in-person practical">
        {MOUNTAIN.map((m, i) => (
          <figure key={m.t} className="m-0">
            <img src={sm(shots[i % shots.length])} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-photo bg-green-soft object-cover" />
            <figcaption className="mt-4 flex flex-col gap-1">
              <span className="text-[14px] text-gold">{String(i + 1).padStart(2, "0")} · on the mountain</span>
              <span className="font-serif text-[28px] leading-[1.05]">{m.t}</span>
              <span className="text-[15px] text-mist">{m.b}</span>
            </figcaption>
          </figure>
        ))}
      </div></div>
    </section>
  );
}

function People() {
  const photos = [liveAssets.priestKailashHost, liveAssets.goddessItopia];
  return (
    <section className="bg-cream text-green">
      <div className="wrap py-20 sm:py-28">
        <span className="eyebrow !text-green-leaf">The people around the fire</span>
        <Reveal><h2 className="h-sec mt-4 mb-12">Who holds <i>the circle.</i></h2></Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          {LEADS.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.1}>
              <figure className="m-0">
                <img src={photos[i]} alt={l.name} loading="lazy" className="aspect-[4/5] w-full rounded-photo bg-mist object-cover" style={{ objectPosition: "50% 25%" }} />
                <figcaption className="mt-5 flex flex-col gap-2">
                  <span className="text-[14px] uppercase tracking-[0.16em] text-green-leaf">{l.tag}</span>
                  <span className="font-serif text-[34px] leading-[1.05]">{l.name}</span>
                  <span className="text-[16px] text-ink-mute">{l.role}</span>
                  <span className="mt-2 font-serif text-[22px] italic leading-snug">{i === 0 ? `“${l.quote}”` : l.quote}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-20">
          <h3 className="m-0 mb-6 font-serif text-[32px] font-normal">And the wider faculty</h3>
          <ul className="m-0 grid list-none gap-px overflow-hidden rounded-2xl bg-green/15 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {FACULTY.map((f) => (
              <li key={f.name} className="flex flex-col gap-1 bg-cream-card p-6">
                <span className="font-serif text-[22px] leading-tight">{f.name}</span>
                <span className="text-[15px] text-green-leaf">{f.cred}</span>
                <span className="text-[14px] text-ink-mute">{f.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Voices() {
  const [play, setPlay] = useState<string | null>(null);
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap">
        <span className="eyebrow">Testimonies</span>
        <SectionHead className="mt-4" title={<>In their <i className="text-gold">own words.</i></>} aside={<span className="max-w-sm text-[15px] text-mist">Real recordings and posts only. Ask admissions to speak with a graduate.</span>} />
        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <VideoTile v={SCHOOL_VIDEOS[0]} big onPlay={setPlay} />
          <div className="flex flex-col gap-4">
            <VideoTile v={SCHOOL_VIDEOS[1]} onPlay={setPlay} />
            <ul className="m-0 grid list-none gap-3 p-0">
              {GRAD_POSTS.map((g) => (
                <li key={g.href}>
                  <a href={g.href} target="_blank" rel="noreferrer" className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border border-cream/15 px-5 py-4 transition-colors hover:border-gold">
                    <span className="flex items-center gap-3">{I.instagram({ size: 18 })}<span className="text-[16px]">{g.t}</span></span>
                    {I.ext({ size: 15 })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {play && (
          <motion.div role="dialog" aria-modal="true" aria-label="School video" className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlay(null)}>
            <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black"><iframe title="School video" src={`https://www.youtube.com/embed/${play}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; fullscreen" allowFullScreen className="h-full w-full border-0" /></div>
            <button type="button" autoFocus className="absolute right-4 top-4 flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={() => setPlay(null)}>{I.close({ size: 18 })} Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function VideoTile({ v, big, onPlay }: { v: { id: string; t: string }; big?: boolean; onPlay: (id: string) => void }) {
  return (
    <button type="button" onClick={() => onPlay(v.id)} className="group relative block w-full overflow-hidden rounded-photo text-left">
      <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-full bg-green-soft object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
      <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
        <span className={`font-serif leading-tight text-cream ${big ? "text-[clamp(24px,2.6vw,38px)]" : "text-[22px]"}`}>{v.t}</span>
        <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-gold text-green">{I.play({ size: 18 })}</span>
      </span>
    </button>
  );
}

function Make() {
  return (
    <section className="bg-green-deep py-20 sm:py-28">
      <div className="wrap">
        <span className="eyebrow">What you leave with</span>
        <SectionHead className="mt-4" title={<>Work you'll make <i className="text-gold">along the way.</i></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {CREATE.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.08} className="flex flex-col gap-4 rounded-[28px] bg-cream p-8 text-green">
              <span className="text-[13px] uppercase tracking-[0.16em] text-green-leaf">{c.tag}</span>
              <span className="font-serif text-[34px] leading-[1]">{c.t}</span>
              <span className="text-[16px] leading-relaxed text-ink-soft">{c.b}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Graduation() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <figure className="m-0">
            <img src={liveAssets.schoolFacultyCeremony} alt="Faculty at a Mount Kailash school ceremony" loading="lazy" className="aspect-[5/4] w-full rounded-photo bg-green-soft object-cover" />
            <figcaption className="mt-3 text-[14px] text-mist">Ceremony at the end of the practical.</figcaption>
          </figure>
        </Reveal>
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The last day</span>
          <Reveal><h2 className="h-sec m-0">The circle <i className="text-gold">closes, and opens.</i></h2></Reveal>
          <p className="lede m-0">You leave with the {SCHOOL.credential} from the {SCHOOL.issuer}. To get there:</p>
          <ul className="m-0 list-none space-y-3 p-0">
            {GRAD.map((g) => <li key={g} className="flex gap-3 text-[17px]"><span className="mt-1 text-gold">{I.check({ size: 18 })}</span>{g}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="bg-gold text-green">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-6">
          <span className="eyebrow !text-green">Applications</span>
          <h2 className="m-0 font-serif text-[clamp(52px,7vw,120px)] font-normal leading-[0.9]">Take your seat <i>in the circle.</i></h2>
          <p className="m-0 max-w-lg text-[18px]">Admission is by application. The school reviews each one to keep the cohort balanced. Next cohort: dates on enquiry.</p>
          <div className="flex flex-wrap gap-3">
            <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn btn-green">Apply now {I.ext({ size: 15 })}</a>
            <a href={admissionsLink()} target="_blank" rel="noreferrer" className="btn btn-ghost-dark">{I.whatsapp({ size: 16 })} Speak to admissions</a>
          </div>
        </div>
        <div className="rounded-[28px] bg-cream p-8">
          <p className="m-0 text-[14px] uppercase tracking-[0.16em] text-green-leaf">Tuition</p>
          <p className="m-0 mt-2 font-serif text-[56px] leading-none">{usd(7400)}</p>
          <p className="m-0 mt-2 text-[15px] text-ink-mute">Paid in full, saving {usd(900)} on the {usd(SCHOOL.listPrice)} programme ({usd(SCHOOL.part1)} online + {usd(SCHOOL.part2)} in person, accommodation included).</p>
          <p className="m-0 mt-4 text-[15px]">Or in 2, 3 or 4 payments, from {usd(2075)}.</p>
          <Link to="/school/variant-b" className="link-u mt-6 inline-block text-[15px]">Read the full prospectus and plans</Link>
          <div className="mt-6"><Accordion tone="light" items={SCHOOL_FAQ.slice(1, 4)} /></div>
        </div>
      </div>
    </section>
  );
}
