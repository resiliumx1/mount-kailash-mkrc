import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWebinars } from "@shared/lib/data";
import { liveAssets, site } from "@shared/lib/site";
import type { Webinar } from "@shared/lib/types";
import { SECTION, palette, type Palette } from "../lib/colour";
import { useTitle, fmtDate } from "../lib/ui";
import { PageHero, VideoModal, SectionHead } from "../components/Page";
import { Icon } from "../components/Icon";
import { Jump, PreviewSent, Reveal, scrollBehavior } from "../components/bits";

const C = SECTION.webinars;

/** Each library shelf gets its own label colour. Descriptions from the current site. */
const CATS: { key: string; label: string; c: Palette; blurb: string }[] = [
  { key: "women", label: "Women's health", c: palette("#B83A6F"), blurb: "Fertility, hormonal balance, fibroids, PCOS and reproductive wellness." },
  { key: "men", label: "Men's health", c: palette("#A87A0C"), blurb: "Prostate health, testosterone and men's vitality protocols." },
  { key: "nutrition", label: "Nutrition", c: palette("#2F7D3A"), blurb: "Blood-building, alkaline diets, fasting and Caribbean superfoods." },
  { key: "herbal", label: "Herbal medicine", c: palette("#6C8A1E"), blurb: "Wellness medicine, tinctures, cupping and plant-based healing." },
  { key: "detox", label: "Detox", c: palette("#C0392B"), blurb: "Parasite cleansing, colon health and full-body detox protocols." },
  { key: "general", label: "General", c: palette("#0F7F93"), blurb: "General wellness topics and live Q&A sessions." },
];
const catOf = (k: string | null) => CATS.find((c) => c.key === k) ?? CATS[CATS.length - 1];

const tidy = (t: string) =>
  t.replace(/^copy of\s+/i, "").replace(/^.*zoom meeting\s*$/i, "Live session with Priest Kailash").replace(/^Priest Kailash Student Testi.*$/i, "Student testimony").replace(/\bHononorable\b/gi, "Honourable").replace(/^Rt Honou?rable/i, "Rt. Hon.").replace(/\s+/g, " ").trim() || "Webinar replay";
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

function VideoCard({ v, onPlay, i }: { v: Webinar; onPlay: (v: Webinar) => void; i: number }) {
  const cat = catOf(v.category);
  return (
    <Reveal delay={(i % 3) * 0.05} className="h-full">
      <button type="button" onClick={() => onPlay(v)} className="lift group flex h-full w-full flex-col overflow-hidden rounded-[24px] bg-white text-left" style={{ boxShadow: "0 1px 0 #e6e0d8" }}>
        <span className="relative block aspect-video overflow-hidden" style={{ background: cat.c.tint }}>
          <img src={thumb(v.youtube_video_id)} alt="" loading="lazy" decoding="async" className="zoom absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-110" style={{ background: cat.c.solid }}><Icon name="play" size={22} /></span>
          </span>
        </span>
        <span className="flex flex-1 flex-col gap-3 p-5">
          <span className="flex items-center justify-between gap-2">
            <span className="chip !min-h-0 !py-1 text-[13px]" style={{ background: cat.c.tint, color: cat.c.ink, borderColor: "transparent" }}>{cat.label}</span>
            {v.published_at && <span className="font-mono text-[12px] uppercase tracking-wider text-muted">{fmtDate(v.published_at, { month: "short", year: "numeric" })}</span>}
          </span>
          <span className="line-clamp-2 text-[19px] leading-snug tracking-[-0.005em]">{tidy(v.title)}</span>
          {v.description && <span className="line-clamp-2 text-[15px] text-muted">{v.description}</span>}
          <span className="mt-auto flex items-center gap-2 pt-1 text-[15px] font-medium" style={{ color: cat.c.ink }}>Watch the recording <Icon name="play" size={14} /></span>
        </span>
      </button>
    </Reveal>
  );
}

function Notify() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  if (sent) return <PreviewSent title="You're on the list" tint={C.tint} ink={C.ink} onReset={() => { setSent(false); setEmail(""); }}>On the live site this would add {email} to session notifications. Nothing was stored in this preview.</PreviewSent>;
  return (
    <form noValidate className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Enter a valid email address."); return; } setErr(null); setSent(true); }}>
      <label className="sr-only" htmlFor="wb-email">Email address</label>
      <div className="flex-1">
        <input id="wb-email" type="email" autoComplete="email" className="input w-full" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? "wb-err" : undefined} />
        {err && <p id="wb-err" className="err mt-2">{err}</p>}
      </div>
      <button type="submit" className="btn text-white" style={{ background: C.solid }}>Notify me</button>
    </form>
  );
}

export default function Webinars() {
  useTitle("Free herbal medicine webinars");
  const all = useWebinars();
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(12);
  const [play, setPlay] = useState<Webinar | null>(null);

  const counts = useMemo(() => Object.fromEntries(CATS.map((c) => [c.key, all.filter((v) => (v.category ?? "general") === c.key).length])), [all]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all
      .filter((v) => cat === "all" || (v.category ?? "general") === cat)
      .filter((v) => !s || `${v.title} ${v.description ?? ""} ${v.category ?? ""}`.toLowerCase().includes(s))
      .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
  }, [all, cat, q]);
  const active = cat === "all" ? null : catOf(cat);

  return (
    <>
      <PageHero
        c={C}
        kicker="Free video library"
        title={<>Your healing journey starts with <em className="font-normal" style={{ color: C.ink }}>knowledge.</em></>}
        lede={<>Recorded talks by Rt. Hon. Priest Kailash K. Leonce and the Mount Kailash team on herbal practice from the mountains of Saint Lucia. Every replay plays from YouTube, free, any time.</>}
        imgNode={
          <button type="button" onClick={() => document.getElementById("library")?.scrollIntoView({ behavior: scrollBehavior() })} className="lift group relative block aspect-[5/4] w-full overflow-hidden rounded-[32px] text-left" style={{ background: C.base + "33" }} aria-label="Browse the replay library">
            <img src={liveAssets.webinarFeatured} alt="The Mount Kailash symposium tent and stage" className="zoom absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[20px] bg-paper/95 p-4 backdrop-blur">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-white" style={{ background: C.solid }}><Icon name="play" size={20} /></span>
              <span className="flex flex-col">
                <span className="eyebrow" style={{ color: C.ink }}>The replay library</span>
                <span className="text-[17px] leading-snug">Browse every recorded session by topic</span>
              </span>
            </span>
          </button>
        }
      >
        <Jump to="library" className="btn text-white" style={{ background: C.solid }}>Browse the replays <Icon name="arrow" size={18} /></Jump>
        <a className="btn btn-line" href={site.youtube} target="_blank" rel="noreferrer">YouTube channel <Icon name="external" size={16} /></a>
      </PageHero>

      {/* Shelves: colour-coded categories */}
      <section className="wrap py-16 sm:py-20">
        <SectionHead kicker="Shelves" title="Pick a shelf" lede={`${all.length} replays, sorted by topic. Each shelf wears its own colour.`} c={C} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATS.map((c, i) => (
            <Reveal key={c.key} delay={(i % 3) * 0.05}>
              <button type="button" onClick={() => { setCat(c.key); setShown(12); document.getElementById("library")?.scrollIntoView({ behavior: scrollBehavior() }); }}
                className="tile flex h-full min-h-[150px] w-full flex-col gap-2 rounded-[24px] p-6 text-left" style={{ background: c.c.tint }}>
                <span className="flex items-center justify-between">
                  <span className="text-[24px] leading-tight tracking-[-0.01em]">{c.label}</span>
                  <span className="tile-img rounded-full px-3 py-1 font-mono text-[13px] text-white" style={{ background: c.c.solid }}>{counts[c.key] ?? 0}</span>
                </span>
                <span className="text-[16px] text-moss">{c.blurb}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Library */}
      <section id="library" className="scroll-mt-24 border-t border-line bg-cream/60">
        <div className="wrap py-16 sm:py-20">
          <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3">
              <span className="eyebrow" style={{ color: (active?.c ?? C).ink }}>Past sessions and replays</span>
              <h2 className="h-lg m-0">{active ? active.label : "Every replay"}</h2>
              {active && <p className="lede m-0">{active.blurb}</p>}
            </div>
            <div className="relative w-full lg:max-w-[380px]">
              <label htmlFor="wb-q" className="sr-only">Search the replays</label>
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" size={18} /></span>
              <input id="wb-q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(12); }} placeholder="Search: fertility, detox, blood pressure…" className="input w-full !pl-11" />
            </div>
          </div>
          <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5" role="group" aria-label="Filter by topic">
            {[{ key: "all", label: "All", c: C }, ...CATS].map((c) => {
              const on = cat === c.key;
              return (
                <button key={c.key} type="button" aria-pressed={on} onClick={() => { setCat(c.key); setShown(12); }}
                  className="chip shrink-0 whitespace-nowrap transition-colors" style={on ? { background: c.c.solid, color: "#fff", borderColor: c.c.solid } : { borderColor: "#e6e0d8" }}>
                  {c.key !== "all" && <span className="inline-block h-2 w-2 rounded-full" style={{ background: on ? "#fff" : c.c.base }} />}
                  {c.label}{c.key !== "all" && <span>{counts[c.key]}</span>}
                </button>
              );
            })}
          </div>

          {list.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-[28px] bg-white px-6 py-16 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full" style={{ background: C.tint, color: C.ink }}><Icon name="search" /></span>
              <p className="m-0 text-[22px]">{q ? <>No results for “{q}”</> : "No webinars on this shelf yet."}</p>
              <p className="m-0 text-muted">Try a different topic, or browse another shelf.</p>
              <button type="button" className="btn btn-line mt-2" onClick={() => { setQ(""); setCat("all"); }}>Show every replay</button>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.slice(0, shown).map((v, i) => <VideoCard key={v.id} v={v} i={i} onPlay={setPlay} />)}
              </div>
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="m-0 font-mono text-[13px] uppercase tracking-wider text-muted">Showing {Math.min(shown, list.length)} of {list.length}</p>
                {shown < list.length && <button type="button" className="btn btn-line" onClick={() => setShown((n) => n + 12)}>Load 12 more</button>}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why free */}
      <section className="wrap py-20">
        <SectionHead kicker="Why it's free" title="Healing knowledge belongs to everyone." lede="Priest Kailash made these sessions free so that no one has to pay to learn how to care for their own body." c={C} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Rooted in tradition", b: "Caribbean herbal practice, explained plainly.", c: palette("#6C8A1E"), i: "leaf" },
            { t: "Taught by the founder", b: "Sessions led by Priest Kailash and the Mount Kailash team.", c: palette("#6A4BA8"), i: "book" },
            { t: "Always free", b: "No subscription and no paywall.", c: palette("#E2B52C", 0.24), i: "check" },
            { t: "Watch anywhere", b: "Replays on any device, at your own pace.", c: palette("#0F7F93"), i: "globe" },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 0.05}>
              <div className="tile flex h-full flex-col gap-3 rounded-[24px] p-6" style={{ background: x.c.tint }}>
                <span className="tile-img grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: x.c.solid }}><Icon name={x.i} size={20} /></span>
                <span className="mt-4 text-[22px] leading-tight">{x.t}</span>
                <span className="text-moss">{x.b}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Host */}
      <section className="wrap grid gap-10 pb-20 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ background: C.tint }}>
            <img src={liveAssets.priestKailashHost} alt="Rt. Hon. Priest Kailash K. Leonce, founder of Mount Kailash Rejuvenation Centre" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>Your host</span>
          <h2 className="h-lg m-0">{site.founder}</h2>
          <p className="lede m-0">Founder of Mount Kailash Rejuvenation Centre. He practises herbal medicine in the mountains of Saint Lucia and started these webinars so that the teaching would never sit behind a paywall.</p>
          <div className="flex flex-wrap gap-2">
            {["Herbal medicine", "Nutrition", "Holistic wellness"].map((t) => <span key={t} className="chip" style={{ borderColor: C.ink, color: C.ink }}>{t}</span>)}
          </div>
          <Link to="/the-answer" className="lift flex items-center justify-between gap-4 rounded-[22px] p-5" style={{ background: SECTION.answer.tint }}>
            <span className="flex flex-col">
              <span className="eyebrow" style={{ color: SECTION.answer.ink }}>His signature formula</span>
              <span className="text-[20px]">Discover The Answer</span>
            </span>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-deep text-cream"><Icon name="arrow" size={18} /></span>
          </Link>
        </Reveal>
      </section>

      {/* Consultation band */}
      <section className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="wrap rounded-[32px] py-14 sm:py-16" style={{ background: SECTION.consult.solid }}>
          <div className="grid gap-8 text-white lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="flex flex-col gap-4">
              <span className="eyebrow text-white">Go deeper, one to one</span>
              <h2 className="h-lg m-0 text-white">Book a private consultation with Priest Kailash.</h2>
              <p className="lede m-0 text-white">The webinars are the teaching. A consultation is your own guidance, built around your history. Book online by video, or ask the team about an in-person visit in Saint Lucia.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/consultations" className="btn bg-white text-deep">Book a consultation <Icon name="arrow" size={18} /></Link>
              <a href={site.whatsappLink("Hello, I watched a webinar and I'd like to ask about a consultation.")} target="_blank" rel="noreferrer" className="btn border border-white/60 text-white">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* Notify */}
      <section className="wrap grid gap-8 py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4">
          <span className="eyebrow" style={{ color: C.ink }}>New sessions</span>
          <h2 className="h-lg m-0">Hear about the next live session first.</h2>
          <p className="lede m-0">One email when a new session is announced. No spam, unsubscribe any time.</p>
        </div>
        <Notify />
      </section>

      {play && <VideoModal src={`https://www.youtube.com/embed/${play.youtube_video_id}?autoplay=1&rel=0`} title={tidy(play.title)} onClose={() => setPlay(null)} external={`https://www.youtube.com/watch?v=${play.youtube_video_id}`} />}
    </>
  );
}
