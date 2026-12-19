import { useEffect, useMemo, useRef, useState } from "react";
import { useConsultationServices, useWebinars } from "@shared/lib/data";
import { liveAssets, media, site } from "@shared/lib/site";
import type { Webinar } from "@shared/lib/types";
import { ArrowLink, Btn, Chip, Eyebrow, Field, FireBackdrop, PreviewDone, Reveal, Words, isEmail, useTitle, scrollBehavior } from "../lib/ui";
import { IClock, IClose, ILeaf, IPlay, ISearch, IVideo, IYouTube } from "../lib/icons";

const CATS: { id: string; label: string; desc: string }[] = [
  { id: "women", label: "Women's health", desc: "Fertility, hormonal balance and reproductive wellness." },
  { id: "men", label: "Men's health", desc: "Prostate health and men's vitality." },
  { id: "nutrition", label: "Nutrition", desc: "Blood-building, alkaline eating, fasting and Caribbean superfoods." },
  { id: "herbal", label: "Herbal medicine", desc: "Tinctures, cupping and plant-based healing." },
  { id: "detox", label: "Detox", desc: "Cleansing, colon health and full-body detox." },
  { id: "general", label: "General", desc: "General wellness topics and live Q&A sessions." },
];
/** Tidy YouTube titles for display: the typo "Hononorable", doubled spaces, "Copy of", and "'s Zoom Meeting" recordings. */
const clean = (t: string) => t.replace(/^Copy of /i, "").replace(/Priest Kailash Student Testi.*/i, "Student testimony")
  .replace(/Hononorable/g, "Honourable").replace(/'s Zoom Meeting$/i, ": live session replay").replace(/\s{2,}/g, " ").trim();
const thumb = (w: Webinar) => w.thumbnail_url || `https://i.ytimg.com/vi/${w.youtube_video_id}/hqdefault.jpg`;
const isNew = (w: Webinar) => !!w.published_at && Date.now() - new Date(w.published_at).getTime() < 30 * 864e5;
const month = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "");

function Card({ w, onPlay, wide = false }: { w: Webinar; onPlay: (w: Webinar) => void; wide?: boolean }) {
  return (
    <button type="button" onClick={() => onPlay(w)} className={`card ph group flex flex-col gap-3 text-left ${wide ? "" : "w-[78vw] shrink-0 snap-start sm:w-[340px]"}`}>
      <span className="relative block overflow-hidden rounded-[18px] bg-moss2">
        <img src={thumb(w)} alt="" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-gradient-to-t from-night/70 to-transparent">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ember/90 text-coal transition-transform duration-300 group-hover:scale-110"><IPlay size={22} /></span>
        </span>
        {isNew(w) && <span className="absolute left-3 top-3 rounded-full bg-ember px-2.5 py-0.5 text-[12px] font-medium text-coal">New</span>}
      </span>
      <span className="line-clamp-2 text-[18px] leading-snug">{clean(w.title)}</span>
      <span className="text-[14px] text-stone">{month(w.published_at)}</span>
    </button>
  );
}

function Row({ cat, list, onPlay }: { cat: (typeof CATS)[number]; list: Webinar[]; onPlay: (w: Webinar) => void }) {
  const [all, setAll] = useState(false);
  const shown = all ? list : list.slice(0, 12);
  return (
    <section className="border-t border-line py-12">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h3 className="m-0 flex items-baseline gap-3 text-[clamp(26px,2.6vw,36px)] font-light">{cat.label}<span className="text-[15px] text-stone">{list.length} sessions</span></h3>
          <p className="m-0 mt-1 text-[16px] text-ash">{cat.desc}</p>
        </div>
        {list.length > 3 && <button type="button" onClick={() => setAll(!all)} className="link-u min-h-[44px] text-[16px]">{all ? "Show as a row" : "View all"}</button>}
      </div>
      {all
        ? <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{shown.map((w) => <Card key={w.id} w={w} onPlay={onPlay} wide />)}</div>
        : <div className="no-scrollbar -mx-[var(--pad)] flex snap-x snap-mandatory scroll-px-[var(--pad)] gap-4 overflow-x-auto px-[var(--pad)] pb-2">{shown.map((w) => <Card key={w.id} w={w} onPlay={onPlay} />)}</div>}
    </section>
  );
}

export default function Webinars() {
  useTitle("Free Herbal Medicine Webinars | Mount Kailash", "Free herbal medicine and nutrition webinars with Rt Hon Priest Kailash K Leonce and the Mount Kailash team.");
  const all = useWebinars();
  const services = useConsultationServices();
  const svc = services.find((s) => s.requires_payment && /^MKRC Consultation$/i.test(s.name)) ?? services[0];
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [playing, setPlaying] = useState<Webinar | null>(null);
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const sorted = useMemo(() => [...all].sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? "")), [all]);
  const featured = sorted.find((w) => w.is_featured) ?? sorted[0];
  const by = useMemo(() => Object.fromEntries(CATS.map((c) => [c.id, sorted.filter((w) => (w.category ?? "general") === c.id)])), [sorted]);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    return sorted.filter((w) => (cat === "all" || (w.category ?? "general") === cat) && (!t || `${w.title} ${w.description ?? ""}`.toLowerCase().includes(t)));
  }, [sorted, q, cat]);

  useEffect(() => {
    if (!playing) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [playing]);

  const filtering = q.trim() !== "" || cat !== "all";

  return (
    <>
      <section className="relative flex min-h-[86svh] items-end overflow-hidden pb-20 pt-36">
        <FireBackdrop src={media.symposiumNightSpeaker} alt="" eager embers={10} position="60% 30%" overlay="linear-gradient(90deg, rgba(13,18,14,.9) 0%, rgba(13,18,14,.65) 50%, rgba(13,18,14,.3) 100%), linear-gradient(180deg, rgba(13,18,14,.5), rgba(13,18,14,.35) 40%, #0d120e 100%)" />
        <div className="wrap relative flex w-full flex-col gap-6">
          <Eyebrow>Free wellness education</Eyebrow>
          <Words text="Your healing journey starts with knowledge." glowLast className="m-0 max-w-5xl text-[clamp(48px,7vw,112px)] font-light leading-[0.94] tracking-[-0.03em]" />
          <p className="fade m-0 max-w-2xl text-[20px] leading-relaxed text-body" style={{ animationDelay: "1.2s" }}>Rt Hon Priest Kailash K Leonce and the Mount Kailash team share their herbal wisdom through free webinars you can watch any time.</p>
          <div className="fade flex flex-wrap gap-3" style={{ animationDelay: "1.4s" }}>
            <Btn size="lg" onClick={() => document.getElementById("archive")?.scrollIntoView({ behavior: scrollBehavior() })}>Browse sessions</Btn>
            <Btn size="lg" v="ghost" href={site.youtube} ext><IYouTube size={20} /> YouTube channel</Btn>
          </div>
        </div>
      </section>

      {featured && (
        <section className="wrap grid items-center gap-10 py-24 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <button type="button" onClick={() => setPlaying(featured)} className="ph group relative block w-full overflow-hidden rounded-[28px] bg-moss2 text-left">
              <img src={thumb(featured)} alt="" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-night/30"><span className="pulse grid h-20 w-20 place-items-center rounded-full bg-ember text-coal"><IPlay size={30} /></span></span>
              <span className="sr-only">Play {clean(featured.title)}</span>
            </button>
          </Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Latest replay</Eyebrow>
            <h2 className="m-0 text-[clamp(30px,3vw,44px)] font-light leading-tight">{clean(featured.title)}</h2>
            {featured.description && <p className="m-0 line-clamp-4 text-[17px] leading-relaxed text-ash">{featured.description}</p>}
            <span className="text-[15px] text-stone">{month(featured.published_at)}</span>
            <div><Btn onClick={() => setPlaying(featured)}><IPlay size={18} /> Watch the replay</Btn></div>
          </div>
        </section>
      )}

      <section id="archive" className="wrap scroll-mt-24 pb-24">
        <h2 className="m-0 mb-3 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">Past sessions and replays</h2>
        <p className="m-0 mb-8 text-[18px] text-ash">{all.length} free sessions. Explore every topic and watch at your own pace.</p>
        <div className="sticky top-[76px] z-20 -mx-[var(--pad)] mb-4 flex flex-col gap-4 bg-night/90 px-[var(--pad)] py-4 backdrop-blur lg:top-[96px]">
          <label className="relative block max-w-xl">
            <span className="sr-only">Search sessions</span>
            <ISearch size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone" />
            <input className="field !pl-12" type="search" placeholder="Search by concern: fertility, detox, blood pressure…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="no-scrollbar -mx-[var(--pad)] flex gap-2 overflow-x-auto px-[var(--pad)]">
            <Chip active={cat === "all"} onClick={() => setCat("all")}>All</Chip>
            {CATS.filter((c) => by[c.id]?.length).map((c) => <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</Chip>)}
          </div>
        </div>

        {filtering ? (
          hits.length ? (
            <div className="grid gap-x-4 gap-y-8 pt-6 sm:grid-cols-2 lg:grid-cols-4">{hits.slice(0, 60).map((w) => <Card key={w.id} w={w} onPlay={setPlaying} wide />)}</div>
          ) : (
            <div className="flex flex-col items-start gap-3 py-16">
              <p className="m-0 text-[28px] font-light">No results for "{q}"</p>
              <p className="m-0 text-[17px] text-ash">Try a different topic, or browse the categories above.</p>
              <button type="button" className="link-u min-h-[44px]" onClick={() => { setQ(""); setCat("all"); }}>Clear search</button>
            </div>
          )
        ) : all.length === 0 ? (
          <p className="py-16 text-[22px] font-light">No webinar videos yet. Check back soon for new sessions.</p>
        ) : (
          CATS.filter((c) => by[c.id]?.length).map((c) => <Row key={c.id} cat={c} list={by[c.id]} onPlay={setPlaying} />)
        )}
        {filtering && hits.length > 60 && <p className="mt-8 text-[15px] text-stone">Showing 60 of {hits.length}. Narrow your search to see more.</p>}
      </section>

      {/* host */}
      <section className="bg-moss2 px-site py-24">
        <div className="mx-auto grid max-w-[1248px] items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="ph overflow-hidden rounded-[400px_400px_28px_28px]"><img src={liveAssets.priestKailashHost} alt="Rt Hon Priest Kailash K Leonce at the ridge in Saint Lucia" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" style={{ background: "#161d17" }} /></Reveal>
          <div className="flex flex-col gap-5">
            <Eyebrow>Your host and guide</Eyebrow>
            <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none tracking-[-0.02em]">Rt Hon Priest Kailash K Leonce</h2>
            <p className="m-0 text-[17px] text-ember">Founder, Mount Kailash Rejuvenation Centre</p>
            <p className="m-0 text-[19px] leading-relaxed text-body">For over two decades, Priest Kailash has dedicated his life to the study and practice of herbal medicine from the mountains of Saint Lucia. He created these free webinars because he believes healing knowledge belongs to everyone, not locked behind paywalls.</p>
            <ArrowLink to="/the-answer">Discover The Answer, his signature formulation</ArrowLink>
          </div>
        </div>
      </section>

      {/* consult band */}
      <section className="relative overflow-hidden px-site py-24">
        <FireBackdrop src={media.healerRootCalabash} alt="" overlay="linear-gradient(90deg, #0d120e 0%, rgba(13,18,14,.88) 55%, rgba(13,18,14,.55) 100%)" />
        <div className="relative mx-auto flex max-w-[1248px] flex-col gap-5">
          <Eyebrow>Go deeper, one to one</Eyebrow>
          <h2 className="m-0 max-w-3xl text-[clamp(36px,4.4vw,64px)] font-light leading-none tracking-[-0.02em]">Book a private session with Rt. Hon. Priest Kailash</h2>
          <p className="m-0 max-w-2xl text-[19px] leading-relaxed text-body">The webinars are the teaching. A consultation is your own protocol, built around your history and the pattern beneath your condition.</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[16px] text-ash">
            <li className="flex items-center gap-2"><IClock size={18} className="text-ember" />{svc?.duration_display_label ?? "30–45 minutes"}</li>
            <li className="flex items-center gap-2"><ILeaf size={18} className="text-ember" />US${svc?.price_usd ?? 300}</li>
            <li className="flex items-center gap-2"><IVideo size={18} className="text-ember" />Online</li>
          </ul>
          <div><Btn to="/consultations" size="lg">Reserve your session</Btn></div>
        </div>
      </section>

      {/* signup */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Be first to hear</Eyebrow>
          <h2 className="m-0 mt-3 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">New sessions, every month.</h2>
          <p className="m-0 mt-4 text-[18px] text-ash">Get an email before the next session goes live.</p>
        </div>
        {done ? (
          <PreviewDone title="You're in." onReset={() => { setDone(false); setEmail(""); setTried(false); }} resetLabel="Use a different email">On the live site we'd email you when the next session goes live. Nothing was sent from this preview.</PreviewDone>
        ) : (
          <form noValidate className="flex flex-col gap-4 self-end" onSubmit={(e) => { e.preventDefault(); setTried(true); if (isEmail(email)) setDone(true); }}>
            <Field label="Your email address" error={tried && !isEmail(email) && "Enter a valid email address."}>
              <div className="flex flex-col gap-3 sm:flex-row"><input className="field flex-1" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /><button type="submit" className="btn-ember min-h-[54px] rounded-full px-8 text-[17px] font-medium">Notify me</button></div>
            </Field>
          </form>
        )}
      </section>

      {playing && (
        <div role="dialog" aria-modal="true" aria-label={clean(playing.title)} className="fadein fixed inset-0 z-[80] grid place-items-center bg-night/90 p-4 backdrop-blur" onClick={() => setPlaying(null)}>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-start justify-between gap-4">
              <p className="m-0 text-[20px] font-light leading-snug">{clean(playing.title)}</p>
              <button ref={closeRef} type="button" onClick={() => setPlaying(null)} aria-label="Close video" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line2 hover:border-ember"><IClose size={20} /></button>
            </div>
            <div className="aspect-video overflow-hidden rounded-[20px] bg-black">
              <iframe title={clean(playing.title)} src={`https://www.youtube-nocookie.com/embed/${playing.youtube_video_id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="h-full w-full border-0" />
            </div>
            <a href={`https://www.youtube.com/watch?v=${playing.youtube_video_id}`} target="_blank" rel="noreferrer" className="link-u mt-3 inline-flex min-h-[44px] items-center gap-2 text-[15px]"><IYouTube size={18} /> Open on YouTube</a>
          </div>
        </div>
      )}
    </>
  );
}
