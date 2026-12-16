import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useConsultationServices, useWebinars } from "@shared/lib/data";
import { liveAssets } from "@shared/lib/site";
import type { Webinar } from "@shared/lib/types";
import { Field, I, Jump, PreviewDone, PulseDot, Reveal, SectionHead, Words, cx } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { To } from "../components/Shell";
import { useRhythm } from "../lib/rhythm";
import { dayName, emailOk, fmtDay, monShort, useTitle } from "../lib/util";

const CATS: { k: string; label: string; note: string }[] = [
  { k: "women", label: "Women's health", note: "Fertility, hormonal balance, fibroids and reproductive wellness." },
  { k: "men", label: "Men's health", note: "Prostate health and men's vitality." },
  { k: "nutrition", label: "Nutrition", note: "Food of 7, blood-building, alkaline eating and Caribbean foods." },
  { k: "herbal", label: "Herbal medicine", note: "Tinctures, plant medicine and the herbal school." },
  { k: "detox", label: "Detox", note: "Cleansing and full-body detox protocols." },
  { k: "general", label: "General", note: "Open forums, live Q&A and gatherings." },
];
const catLabel = (k: string | null) => CATS.find((c) => c.k === k)?.label ?? "General";

export function cleanTitle(t: string) {
  let s = (t || "").replace(/^copy of\s+/i, "").replace(/Hononorable/g, "Honorable").trim();
  if (/is live!?$/i.test(s)) s = "Live with Priest Kailash";
  if (/zoom meeting/i.test(s)) s = "Live session with Priest Kailash";
  if (/^Priest Kailash Student Testi/i.test(s)) s = "Student testimony";
  s = s.replace(/\s{2,}/g, " ").replace(/\.$/, "");
  if (s === s.toUpperCase() && s.length > 3) s = s.charAt(0) + s.slice(1).toLowerCase();
  return s || "Webinar replay";
}
const thumb = (v: Webinar) => `https://i.ytimg.com/vi/${v.youtube_video_id}/hqdefault.jpg`;
const when = (v: Webinar) => {
  if (!v.published_at) return null;
  const x = new Date(v.published_at);
  return `${monShort(x.getMonth())} ${x.getFullYear()}`;
};

export default function Webinars() {
  useTitle("Free Herbal Medicine Webinars | Mount Kailash");
  const all = useWebinars();
  const [play, setPlay] = useState<Webinar | null>(null);
  const dated = useMemo(() => all.filter((v) => v.published_at).sort((a, b) => (b.published_at! > a.published_at! ? 1 : -1)), [all]);
  const featured = useMemo(() => dated.find((v) => v.category === "women") ?? dated[0] ?? all[0], [dated, all]);

  return (
    <div className="overflow-x-clip">
      {/* hero */}
      <section className="relative">
        <div className="wrap grid items-end gap-10 pb-14 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Free wellness education · the library</span>
            <h1 className="h-hero m-0"><span className="sr-only">Free herbal medicine webinars with Priest Kailash. </span><Words text="Your healing starts with knowledge." italicFrom={4} /></h1>
            <p className="lede m-0 max-w-[540px]">Rt. Hon. Priest Kailash K. Leonce and the Mount Kailash team, teaching in the open. Every replay is free to watch, any time, on any device.</p>
            <div className="flex flex-wrap gap-3">
              <Jump to="archive" className="btn btn-gold">Browse the library {I.arrow({ size: 16 })}</Jump>
              {featured && <button type="button" className="btn btn-ghost" onClick={() => setPlay(featured)}>{I.play({ size: 16 })} Watch the featured replay</button>}
            </div>
            <p className="m-0 text-[15px] text-mist">{all.length} replays, sorted into {CATS.length} circles of study.</p>
          </div>
          <Reveal>
            <figure className="m-0">
              <button type="button" onClick={() => featured && setPlay(featured)} className="group relative block w-full overflow-hidden rounded-photo text-left" aria-label={featured ? `Play: ${cleanTitle(featured.title)}` : "Featured replay"}>
                <img decoding="async" src={liveAssets.webinarFeatured} alt="The symposium stage under the white tent" loading="eager" className="aspect-[4/3] w-full bg-green-soft object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[13px] font-medium text-green">Featured replay</span>
                <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-cream">
                  <span className="font-serif text-[clamp(24px,2.4vw,34px)] leading-[1.05]">{featured ? cleanTitle(featured.title) : "Reproductive wellness"}</span>
                  <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-cream text-green transition-transform group-hover:scale-110">{I.play({ size: 20 })}</span>
                </span>
              </button>
              <figcaption className="mt-3 text-[14px] text-mist">{featured && when(featured) ? `Streamed ${when(featured)} · ${catLabel(featured.category)}` : "From the archive"}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* direct answer */}
      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-16 sm:py-20 lg:grid-cols-[280px_1fr]">
          <span className="eyebrow !text-green-leaf">What are the Mount Kailash webinars?</span>
          <p className="m-0 font-serif text-[clamp(26px,2.6vw,38px)] leading-[1.2]">
            A free video library of talks and live sessions led by Priest Kailash: <i>Food of 7</i> nutrition, women's and men's reproductive health, herbal medicine and open Q&amp;A. Watch here or on YouTube; nothing to sign up for.
          </p>
        </div>
      </section>

      {dated.length > 0 && <Recent list={dated} onPlay={setPlay} />}
      <Library all={all} onPlay={setPlay} />
      <Host />
      <ConsultBand />
      <Signup />

      <ExploreAlso items={[
        { to: "/consultations", t: "Consultations", b: "Your own protocol, one to one, Tuesdays and Thursdays." },
        { to: "/the-answer", t: "The Answer", b: "The oak-aged tincture Priest Kailash talks about most." },
        { to: "/school", t: "The School", b: "Go from watching to practising, in a cohort." },
      ]} />

      <AnimatePresence>{play && <VideoModal v={play} onClose={() => setPlay(null)} />}</AnimatePresence>
    </div>
  );
}

function VideoModal({ v, onClose }: { v: Webinar; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={cleanTitle(v.title)} className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
          <iframe title={cleanTitle(v.title)} src={`https://www.youtube.com/embed/${v.youtube_video_id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full border-0" />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-cream">
          <div>
            <p className="m-0 text-[13px] uppercase tracking-[0.18em] text-gold">{catLabel(v.category)}{when(v) ? ` · ${when(v)}` : ""}</p>
            <p className="m-0 font-serif text-[26px] leading-tight">{cleanTitle(v.title)}</p>
          </div>
          <a className="link-u text-[15px]" href={`https://www.youtube.com/watch?v=${v.youtube_video_id}`} target="_blank" rel="noreferrer">Open on YouTube {I.ext({ size: 14 })}</a>
        </div>
      </div>
      <button type="button" autoFocus className="absolute right-4 top-4 flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={onClose}>{I.close({ size: 18 })} Close</button>
    </motion.div>
  );
}

function VideoCard({ v, onPlay, tone = "dark" }: { v: Webinar; onPlay: (v: Webinar) => void; tone?: "dark" | "light" }) {
  return (
    <button type="button" onClick={() => onPlay(v)} className="group flex w-full flex-col gap-3 text-left">
      <span className="relative block overflow-hidden rounded-photo bg-green-soft">
        <img src={thumb(v)} alt="" loading="lazy" decoding="async" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-cream/95 px-3 py-1 text-[12px] font-medium text-green">{catLabel(v.category)}</span>
        {when(v) && <span className="absolute bottom-3 right-3 text-[13px] text-cream">{when(v)}</span>}
        <span className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-gold text-green opacity-90 transition-transform group-hover:scale-110">{I.play({ size: 16 })}</span>
      </span>
      <span className={cx("font-serif text-[22px] leading-[1.15] line-clamp-2", tone === "light" && "text-green")}>{cleanTitle(v.title)}</span>
      {v.description && <span className={cx("text-[14px] leading-snug line-clamp-2", tone === "dark" ? "text-mist" : "text-ink-soft")}>{v.description}</span>}
    </button>
  );
}

function Recent({ list, onPlay }: { list: Webinar[]; onPlay: (v: Webinar) => void }) {
  return (
    <section className="bg-green-deep py-20 sm:py-24">
      <div className="wrap">
        <SectionHead title={<>Most recently <i className="text-gold">streamed.</i></>} aside={<span className="text-[15px] text-mist">Scroll sideways</span>} />
      </div>
      <div className="wrap">
        <div className="strip" tabIndex={0} aria-label="Recently streamed replays">
          {list.slice(0, 8).map((v) => <figure key={v.id} className="m-0"><VideoCard v={v} onPlay={onPlay} /></figure>)}
        </div>
      </div>
    </section>
  );
}

function Library({ all, onPlay }: { all: Webinar[]; onPlay: (v: Webinar) => void }) {
  const [params, setParams] = useSearchParams();
  const cat = params.get("topic") ?? "all";
  const q = params.get("q") ?? "";
  const [shown, setShown] = useState(12);
  const set = (k: string, v: string) => {
    const p = new URLSearchParams(params);
    if (!v || v === "all") p.delete(k); else p.set(k, v);
    setParams(p, { replace: true, preventScrollReset: true });
    setShown(12);
  };
  const counts = useMemo(() => Object.fromEntries(CATS.map((c) => [c.k, all.filter((v) => (v.category ?? "general") === c.k).length])), [all]);
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return all.filter((v) => (cat === "all" || (v.category ?? "general") === cat) && (!n || `${v.title} ${v.description ?? ""} ${v.category ?? ""}`.toLowerCase().includes(n)));
  }, [all, cat, q]);
  const note = CATS.find((c) => c.k === cat)?.note;

  return (
    <section id="archive" className="scroll-mt-[80px] py-20 sm:py-28">
      <div className="wrap">
        <SectionHead title={<>The library is <i className="text-gold">always open.</i></>} aside={<span className="text-[15px] text-mist">{list.length} of {all.length} replays</span>} />
        <div className="sticky top-[68px] z-20 -mx-5 mb-10 border-y border-cream/15 bg-green/95 px-5 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by topic">
              <button type="button" className="chip whitespace-nowrap" aria-pressed={cat === "all"} onClick={() => set("topic", "all")}>All <span>{all.length}</span></button>
              {CATS.filter((c) => counts[c.k] > 0).map((c) => (
                <button key={c.k} type="button" className="chip whitespace-nowrap" aria-pressed={cat === c.k} onClick={() => set("topic", c.k)}>{c.label} <span>{counts[c.k]}</span></button>
              ))}
            </div>
            <label className="relative block lg:w-[340px]">
              <span className="sr-only">Search the library</span>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist">{I.search({ size: 16 })}</span>
              <input className="input !pl-11" type="search" placeholder="Search: fertility, Food of 7, prostate…" value={q} onChange={(e) => set("q", e.target.value)} />
            </label>
          </div>
        </div>
        {note && <p className="-mt-4 mb-8 max-w-xl text-[16px] text-mist">{note}</p>}

        {list.length === 0 ? (
          <div className="rounded-[28px] border border-cream/15 p-10 text-center">
            <p className="m-0 font-serif text-[34px] leading-tight">{q ? <>Nothing matched <i className="text-gold">“{q}”.</i></> : "No replays in this circle yet."}</p>
            <p className="mx-auto mt-3 max-w-md text-mist">Try another word, or browse every topic.</p>
            <button type="button" className="btn btn-ghost mt-6" onClick={() => { setParams(new URLSearchParams(), { replace: true, preventScrollReset: true }); }}>Show everything</button>
          </div>
        ) : (
          <>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, shown).map((v) => <VideoCard key={v.id} v={v} onPlay={onPlay} />)}
            </div>
            {shown < list.length && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button type="button" className="btn btn-ghost" onClick={() => setShown((s) => s + 12)}>Show more replays {I.plus({ size: 16 })}</button>
                <span className="text-[14px] text-mist">Showing {Math.min(shown, list.length)} of {list.length}</span>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function Host() {
  return (
    <section className="on-cream bg-cream text-green">
      <div className="wrap grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <figure className="m-0">
            <img src={liveAssets.priestKailashHost} alt="Rt. Hon. Priest Kailash K. Leonce" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo bg-mist object-cover" />
            <figcaption className="mt-3 text-[14px] text-ink-soft">Your host, Rt. Hon. Priest Kailash K. Leonce.</figcaption>
          </figure>
        </Reveal>
        <div className="flex flex-col gap-6">
          <span className="eyebrow !text-green-leaf">Your host and guide</span>
          <Reveal><h2 className="h-sec m-0">Rt. Hon. Priest Kailash <i>K. Leonce</i></h2></Reveal>
          <p className="m-0 text-[18px] leading-relaxed text-ink-soft">Founder of Mount Kailash Rejuvenation Centre. He made these sessions free because he believes healing knowledge belongs to everyone, not behind a paywall. The talks move between food, plants and the body, and always come back to how you live.</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[14px]">{["Herbal medicine", "Nutrition", "Holistic wellness"].map((t) => <li key={t} className="rounded-full border border-green/25 px-4 py-2">{t}</li>)}</ul>
          <div className="rounded-2xl bg-green p-6 text-cream">
            <p className="m-0 text-[15px] text-mist">His signature formulation</p>
            <Link to="/the-answer" className="mt-1 inline-flex items-center gap-2 font-serif text-[26px] leading-tight hover:text-gold">The Answer, oak-aged for 21 days {I.arrow({ size: 18 })}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConsultBand() {
  const { nextConsult } = useRhythm();
  const svc = useConsultationServices().find((s) => (s as { slug?: string }).slug === "mkrc-consultation") as { price_usd?: number; duration_minutes?: number } | undefined;
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Go deeper, one to one</span>
          <Reveal><h2 className="h-sec m-0">The webinars are the teaching. <i className="text-gold">A consultation is yours.</i></h2></Reveal>
          <p className="lede m-0 max-w-xl">A private session with Priest Kailash: your history, the pattern beneath your condition, and a protocol built around you.</p>
        </div>
        <div className="rounded-[28px] border border-cream/20 p-7 sm:p-9">
          <div className="flex items-center gap-3 text-[15px] text-gold"><PulseDot /> Next sitting</div>
          <p className="m-0 mt-2 font-serif text-[44px] leading-none">{dayName(nextConsult.getDay())} {fmtDay(nextConsult)}</p>
          <p className="mt-3 text-[15px] text-mist">Tuesdays and Thursdays, 2 to 5 pm St Lucia time · {svc?.duration_minutes ?? 45} minutes · US${svc?.price_usd ?? 300} · Online (in person on request)</p>
          <To to="/consultations" anchor="book" className="btn btn-gold mt-6">Reserve your session {I.arrow({ size: 16 })}</To>
        </div>
      </div>
    </section>
  );
}

function Signup() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="bg-green-deep py-20 sm:py-24">
      <div className="wrap max-w-[900px]">
        {done ? (
          <PreviewDone title="You'd be on the list." body={<>Preview: this would submit on the live site. On mountkailashslu.com, <b>{email}</b> would hear when the next session goes live. Nothing was saved here.</>}>
            <button type="button" className="btn btn-ghost" onClick={() => { setDone(false); setEmail(""); }}>Start again</button>
          </PreviewDone>
        ) : (
          <form noValidate className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); if (!emailOk(email)) { setErr("Enter an email address like name@example.com."); return; } setErr(""); setDone(true); }}>
            <span className="eyebrow">Hear about the next session</span>
            <h2 className="h-sec m-0">New sessions, <i className="text-gold">as they happen.</i></h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <Field label="Email address" error={err} className="flex-1">
                <input className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} placeholder="you@example.com" />
              </Field>
              <button type="submit" className="btn btn-gold sm:mt-[30px]">Notify me</button>
            </div>
            <p className="m-0 text-[14px] text-mist">No spam. Unsubscribe any time. Preview: nothing is saved or sent.</p>
          </form>
        )}
      </div>
    </section>
  );
}
