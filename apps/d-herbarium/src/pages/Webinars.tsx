import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useConsultationServices, useWebinars } from "@shared/lib/data";
import { liveAssets, site } from "@shared/lib/site";
import { fmtDate, useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { VideoModal } from "@/components/VideoModal";
import { Icon, Img, Reveal, SectionHead, Stamp, Jump } from "@/components/ui";

type Cat = "all" | "women" | "men" | "nutrition" | "herbal" | "detox" | "general";
const CATS: { key: Cat; label: string; note: string }[] = [
  { key: "all", label: "All recordings", note: "Every replay in the archive." },
  { key: "women", label: "Women's health", note: "Fertility, hormonal balance, fibroids, PCOS, and reproductive wellness." },
  { key: "men", label: "Men's health", note: "Prostate health, testosterone, and men's vitality protocols." },
  { key: "nutrition", label: "Nutrition", note: "Blood-building, alkaline diets, fasting, and Caribbean superfoods." },
  { key: "herbal", label: "Herbal medicine", note: "Wellness medicine, tinctures, cupping, and plant-based healing." },
  { key: "detox", label: "Detox", note: "Parasite cleansing, colon health, and full-body detox protocols." },
  { key: "general", label: "General", note: "General wellness topics and live Q&A sessions." },
];
const catLabel = (c: string) => CATS.find((x) => x.key === c)?.label ?? c;
const clean = (t: string | null) => {
  let s = (t ?? "").replace(/^copy of\s+/i, "").replace(/\s+/g, " ").replace(/[.\s]+$/, "").trim()
    .replace(/\bHononorable\b/gi, "Honourable");
  // Shouty all-caps titles from YouTube ("BALANCED", "BALANCE Your food…") read as sentence case on the cards.
  if (/^[A-Z]{4,}\b/.test(s)) s = s.replace(/^[A-Z]{4,}\b/, (w) => w[0] + w.slice(1).toLowerCase());
  if (/^priest kailash student testi/i.test(s)) return "Student testimony";
  return s || "Herbal medicine webinar";
};
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const FEATURED_ID = "owmath2r6SM";
const PAGE = 12;

export default function Webinars() {
  useTitle("Free Herbal Medicine Webinars | Mount Kailash");
  const vids = useWebinars();
  const services = useConsultationServices();
  const single = services.find((s) => s.slug === "mkrc-consultation");
  const [cat, setCat] = useState<Cat>("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [play, setPlay] = useState<{ id: string; title: string } | null>(null);

  const indexed = useMemo(() => vids.map((v, i) => ({ ...v, no: i + 1, t: clean(v.title) })), [vids]);
  const counts = useMemo(() => { const c: Record<string, number> = { all: indexed.length }; indexed.forEach((v) => (c[v.category ?? "general"] = (c[v.category ?? "general"] ?? 0) + 1)); return c; }, [indexed]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return indexed.filter((v) => (cat === "all" || v.category === cat) && (!s || `${v.t} ${v.description ?? ""} ${v.category}`.toLowerCase().includes(s)));
  }, [indexed, cat, q]);
  const featured = indexed.find((v) => v.youtube_video_id === FEATURED_ID) ?? indexed[0];
  const pick = (c: Cat) => { setCat(c); setShown(PAGE); };

  return (
    <>
      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-end gap-10 pb-16 pt-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="tag-mono mb-6 text-ink-soft">Sound archive · Free wellness education by MKRC</p>
            <h1 className="h-display text-[clamp(50px,7.2vw,108px)]">
              <span className="sr-only">Free Herbal Medicine Webinars with Priest Kailash — </span>
              Your healing journey starts with <em className="text-moss">knowledge.</em>
            </h1>
            <p className="lede mt-6 max-w-[600px]">Rt Hon Priest Kailash K Leonce and the MKRC team share two decades of herbal wisdom through free webinars you can watch any time.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Jump to="archive" className="btn-ink">Browse the archive <Icon.arrow className="h-4 w-4" /></Jump>
              <a href={site.youtube} target="_blank" rel="noreferrer" className="btn-line"><Icon.play className="h-4 w-4" /> Subscribe on YouTube</a>
            </div>
          </div>
          <div className="relative flex items-end justify-between gap-6 border-t border-ink pt-5 font-mono text-[13px]">
            <div><p className="text-ink-mute">Recordings on file</p><p className="mt-1 font-display text-[64px] leading-none">{indexed.length}</p></div>
            <div><p className="text-ink-mute">Drawers</p><p className="mt-1 font-display text-[64px] leading-none">{CATS.filter((c) => c.key !== "all" && counts[c.key]).length}</p></div>
            <div><p className="text-ink-mute">Cost</p><p className="mt-1 font-display text-[64px] leading-none">$0</p></div>
            <Botanical kind="fern" seed={12} sway className="pointer-events-none absolute -top-56 right-0 hidden h-52 w-32 text-moss lg:block" />
          </div>
        </div>
      </section>

      {/* featured */}
      {featured && (
        <section id="featured" className="on-dark bg-canopy text-paper">
          <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr]">
            <button type="button" onClick={() => setPlay({ id: featured.youtube_video_id, title: featured.t })} className="group relative block text-left" aria-label={`Play: ${featured.t}`}>
              <div className="relative bg-paper p-3 pb-12 text-ink shadow-[0_24px_50px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-rotate-1">
                <Img src={liveAssets.webinarFeatured} alt="A Mount Kailash teaching session under the tent" className="aspect-video w-full object-cover" />
                <span className="absolute inset-0 m-auto grid h-20 w-20 place-items-center rounded-full bg-sulfur text-ink shadow-lg transition-transform group-hover:scale-110" style={{ top: -36 }}><Icon.play className="h-8 w-8" /></span>
                <div className="absolute bottom-3 left-4 right-4 flex justify-between font-mono text-[12px] text-ink-soft"><span>Rec. {String(featured.no).padStart(3, "0")} · Women's health</span><span>{featured.published_at ? fmtDate(featured.published_at, { month: "short", year: "numeric" }) : "Replay"}</span></div>
              </div>
              <Stamp className="absolute -right-3 -top-4" rotate={7}>Featured replay</Stamp>
            </button>
            <div>
              <p className="eyebrow text-sulfur">Featured session</p>
              <h2 className="h-display mt-3 text-[clamp(32px,3.2vw,46px)]">Reproductive wellness: nature's approach to fertility, hormonal balance & vitality.</h2>
              <p className="mt-5 text-[18px] leading-[1.6] text-paper/80">Caribbean herbal protocols for hormonal balance and reproductive wellness, taught by Priest Kailash. This replay covers the female reproductive system and fibroids.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => setPlay({ id: featured.youtube_video_id, title: featured.t })} className="btn-sulfur"><Icon.play className="h-4 w-4" /> Watch the recording</button>
                <button type="button" onClick={() => { pick("women"); document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-line-light">More on women's health</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* archive */}
      <section id="archive" className="wrap scroll-mt-24 py-24">
        <SectionHead eyebrow="Past sessions & replays" title="The recordings cabinet." intro="Explore every topic and watch at your own pace. Each card is a replay from Priest Kailash's YouTube channel." />
        <div className="sticky top-[72px] z-20 -mx-4 mb-8 border-y border-ink/20 bg-ash/95 px-4 py-4 backdrop-blur sm:mx-0 sm:px-0">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative flex-1 lg:max-w-[420px]">
              <span className="sr-only">Search recordings</span>
              <Icon.search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
              <input value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search by concern: fertility, detox, prostate…" className="input pl-10" type="search" />
            </label>
            <div className="no-bar -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Filter by topic">
              {CATS.filter((c) => c.key === "all" || counts[c.key]).map((c) => (
                <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => pick(c.key)}
                  className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors ${cat === c.key ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink"}`}>
                  {c.label}<span className={`font-mono text-[11px] ${cat === c.key ? "text-sulfur" : "text-ink-mute"}`}>{counts[c.key] ?? 0}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="mb-6 font-mono text-[13px] text-ink-soft" aria-live="polite">{CATS.find((c) => c.key === cat)!.note} · {list.length} {list.length === 1 ? "recording" : "recordings"}{q && ` matching “${q}”`}</p>

        {list.length === 0 ? (
          <div className="grid place-items-center gap-4 border border-dashed border-ink/40 bg-card px-6 py-20 text-center">
            <Botanical kind="leaf" seed={3} className="h-28 w-20 text-moss" />
            <p className="font-display text-[30px]">{indexed.length ? `No recordings for “${q}”` : "No webinar videos yet"}</p>
            <p className="text-ink-soft">{indexed.length ? "Try a different topic, or browse all recordings." : "Check back soon for new sessions."}</p>
            {indexed.length > 0 && <button type="button" className="btn-line" onClick={() => { setQ(""); pick("all"); }}>Show all recordings</button>}
          </div>
        ) : (
          <>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.slice(0, shown).map((v, i) => (
                <Reveal as="li" key={v.id} delay={(i % 4) * 0.06}>
                  <button type="button" onClick={() => setPlay({ id: v.youtube_video_id, title: v.t })} className="group block w-full text-left">
                    <div className="relative bg-card p-2 pb-9 shadow-[0_10px_24px_rgba(29,42,34,.1)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-0.6deg]">
                      <div className="relative overflow-hidden">
                        <Img src={thumb(v.youtube_video_id)} alt="" className="aspect-video w-full object-cover grayscale-[35%] transition duration-500 group-hover:grayscale-0" />
                        <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100"><span className="grid h-12 w-12 place-items-center rounded-full bg-sulfur text-ink"><Icon.play className="h-5 w-5" /></span></span>
                      </div>
                      <div className="absolute bottom-2 left-3 right-3 flex justify-between font-mono text-[11px] text-ink-soft">
                        <span>Rec. {String(v.no).padStart(3, "0")}</span>
                        <span>{v.published_at ? fmtDate(v.published_at, { month: "short", year: "numeric" }) : "Undated"}</span>
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-moss">{catLabel(v.category ?? "general")}</p>
                    <h3 className="mt-1 line-clamp-2 font-display text-[22px] leading-[1.15] group-hover:underline">{v.t}</h3>
                    {v.description && <p className="mt-1 line-clamp-2 text-[15px] text-ink-soft">{v.description}</p>}
                  </button>
                </Reveal>
              ))}
            </ul>
            {shown < list.length && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="font-mono text-[13px] text-ink-soft">Showing {shown} of {list.length}</p>
                <button type="button" className="btn-line" onClick={() => setShown(shown + PAGE * 2)}>Open the next drawer</button>
              </div>
            )}
          </>
        )}
      </section>

      {/* trust */}
      <section className="border-y border-ink/20 bg-paper">
        <div className="wrap py-20">
          <h2 className="h-display max-w-[900px] text-[clamp(38px,4.6vw,68px)]">Ancient wisdom. Zero cost.</h2>
          <p className="mt-4 max-w-[640px] text-[18px] leading-[1.6] text-ink-soft">Priest Kailash believes healing knowledge belongs to everyone. These sessions are our gift to you.</p>
          <div className="mt-10 grid gap-px bg-ink/20 sm:grid-cols-2 lg:grid-cols-4">
            {[["Rooted in tradition", "20+ years of herbal medicine practice"], ["Expert-led", "Every session hosted by Priest Kailash and the MKRC team"], ["Always free", "No subscription. No paywall."], ["Watch anywhere", "Replays on any device"]].map(([t, d], i) => (
              <div key={t} className="bg-paper p-6"><p className="font-mono text-[12px] text-moss">{String(i + 1).padStart(2, "0")}</p><h3 className="mt-2 font-display text-[26px]">{t}</h3><p className="mt-1 text-ink-soft">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* host */}
      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-[460px]">
          <div className="rotate-[-2deg] bg-card p-3 pb-12 shadow-[0_20px_44px_rgba(29,42,34,.16)]">
            <Img src={liveAssets.priestKailashHost} alt="Rt Hon Priest Kailash K Leonce, herbal medicine practitioner and MKRC founder" className="aspect-[4/5] w-full object-cover" />
            <p className="absolute bottom-3 left-4 font-mono text-[12px] text-ink-soft">Host · Marc, Castries</p>
          </div>
          <span className="tape absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-[3deg]" aria-hidden />
        </div>
        <div>
          <p className="eyebrow">Your host & guide</p>
          <h2 className="h-display mt-3 text-[clamp(38px,4.4vw,64px)]">Rt Hon Priest Kailash K Leonce</h2>
          <p className="mt-2 font-mono text-[13px] text-moss">Founder, Mount Kailash Rejuvenation Centre</p>
          <p className="mt-5 max-w-[600px] text-[18px] leading-[1.65] text-ink-soft">For over two decades, Priest Kailash has dedicated his life to the study and practice of herbal medicine from the mountains of Saint Lucia. He created these free webinars because he believes healing knowledge belongs to everyone, not locked behind paywalls.</p>
          <div className="mt-6 border-l-2 border-sulfur bg-card px-5 py-4">
            <p className="text-[15px] text-ink-soft">Learn more about his signature formulation:</p>
            <Link to="/the-answer" className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-medium underline underline-offset-4">Discover The Answer, the oak-aged tincture <Icon.arrow className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* consult band */}
      <section className="on-dark bg-canopy-deep text-paper">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-sulfur">Go deeper, one to one</p>
            <h2 className="h-display mt-3 text-[clamp(34px,4vw,56px)]">Book a private hour with Rt. Hon. Priest Kailash.</h2>
            <p className="mt-4 max-w-[620px] text-[18px] leading-[1.6] text-paper/80">The webinars are the teaching. A consultation is your own protocol, built around your history and the pattern beneath your condition.</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-paper/80">
              <li className="flex items-center gap-2"><Icon.clock className="h-4 w-4 text-sulfur" /> {single?.duration_minutes ?? 45} minutes</li>
              <li className="flex items-center gap-2"><Icon.leaf className="h-4 w-4 text-sulfur" /> US${single?.price_usd ?? 300}</li>
              <li className="flex items-center gap-2"><Icon.video className="h-4 w-4 text-sulfur" /> Online video call</li>
            </ul>
          </div>
          <div className="lg:justify-self-end"><Link to="/consultations" className="btn-sulfur">Reserve your session <Icon.arrow className="h-4 w-4" /></Link></div>
        </div>
      </section>

      {/* explore */}
      <section className="wrap py-24">
        <SectionHead eyebrow="The library is always open" title="Where to next." />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { t: "Browse replays", d: "Hours of healing wisdom, organised by topic.", to: "#archive" },
            { t: "Start your journey", d: "Ready to move from education to action? Try The Answer.", to: "/the-answer" },
            { t: "Study formally", d: "The Herbal Physician School: a structured programme for people who want to practise.", to: "/school" },
          ].map((c, i) => {
            const inner = <><p className="font-mono text-[12px] text-moss">{String(i + 1).padStart(2, "0")}</p><h3 className="mt-3 font-display text-[30px] leading-none">{c.t}</h3><p className="mt-3 text-ink-soft">{c.d}</p><Icon.arrow className="mt-6 h-5 w-5" /></>;
            const cls = "lift block border border-ink/25 bg-card p-7 transition-colors hover:border-ink";
            return c.to.startsWith("#") ? <Jump key={c.t} to={c.to.slice(1)} className={cls}>{inner}</Jump> : <Link key={c.t} to={c.to} className={cls}>{inner}</Link>;
          })}
        </div>
      </section>

      {play && <VideoModal url={play.id} title={play.title} onClose={() => setPlay(null)} />}
    </>
  );
}
