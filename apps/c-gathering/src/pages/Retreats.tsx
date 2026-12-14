import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { useRetreatGallery, useRetreatTypes, useRetreatVideos, useSoloTiers } from "@shared/lib/data";
import { Accordion, Caption, I, PulseDot, Reveal, SectionHead, cx } from "../components/ui";
import { To } from "../components/Shell";
import { soloPrice, useUpcomingRetreats } from "../lib/rhythm";
import { d, fmtDay, fmtDayShort, fmtRange, iso, monthName, nightsBetween, usd, useTitle } from "../lib/util";

export const RETREAT_FAQS = [
  { q: "What is included in a Mount Kailash Rejuvenation Centre retreat in Saint Lucia?", a: "Every retreat includes lodging, all plant-based herbal feasts, airport transfers, daily workshops, herbal materials and a personal wellness consultation with Rt. Hon. Priest Kailash K. Leonce. Guided excursions into the volcanic highlands around Soufrière are also part of the week." },
  { q: "Where is the retreat centre located in Saint Lucia?", a: "Mount Kailash Rejuvenation Centre is in Saint Lucia, with retreat grounds in the mountains of Marc on the outskirts of Castries and programming in the Soufrière volcanic highlands. It is roughly a 90-minute drive from Hewanorra International Airport (UVF)." },
  { q: "How long is the retreat and what does a typical day look like?", a: "The core immersion runs seven days. A typical day opens with a herbal tonic and movement, continues with a teaching session, a plant walk or steam, two herbal feasts, and closes with rest and reflection." },
  { q: "Do I need any experience with herbal or wellness medicine to attend?", a: "No experience is required — the protocols are paced for first-timers as well as seasoned wellness travellers. Every guest receives a one-to-one consultation so the week is adjusted to their own condition." },
  { q: "Can you accommodate dietary restrictions and allergies?", a: "Yes. All feasts are fully plant-based and prepared from produce grown in mineral rich soil gardens, and most allergies and sensitivities can be accommodated when declared at booking." },
  { q: "What is the cancellation and refund policy for a retreat booking?", a: "Group retreats are fully refundable 30 or more days before arrival and 50% refundable 15–29 days before; private retreats are fully refundable 14 or more days before. Any cancellation can instead be taken as full credit toward a future date." },
];

export default function Retreats() {
  useTitle("7-Day Wellness Retreats in Saint Lucia | Mount Kailash");
  const types = useRetreatTypes();
  const group = types.find((t) => t.slug === "group-immersion");
  const solo = types.find((t) => t.slug === "solo-detox");
  const upcoming = useUpcomingRetreats();
  const nextGroup = upcoming.find((x) => x.retreat_types?.slug === "group-immersion");

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative">
        <div className="wrap grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pb-24 lg:pt-14">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Retreats in Saint Lucia</span>
            <h1 className="h-hero m-0"><span className="sr-only">Wellness retreats in Saint Lucia. </span>Restore. Reset. <i className="text-gold">Reconnect.</i></h1>
            <p className="lede m-0 max-w-[500px]">For those running on empty. Seven days of cellular restoration to repair your nervous system and reclaim your vital force.</p>
            <div className="flex flex-wrap gap-3">
              <To to="/retreats" anchor="calendar" className="btn-gold">{I.calendar({ size: 18 })} Find your dates</To>
              <a href={site.whatsappLink("Hello, I'd like to inquire about a private retreat at Mount Kailash.")} target="_blank" rel="noreferrer" className="btn-ghost">Design a private retreat</a>
            </div>
            <p className="m-0 flex items-center gap-3 text-[15px] text-mist">
              {nextGroup ? <><PulseDot /> Next group: {fmtRange(nextGroup.start_date, nextGroup.end_date)}</> : <><PulseDot off /> Group dates for the new season on enquiry · solo stays year-round</>}
            </p>
          </div>
          <figure className="relative m-0">
            <div className="h-[420px] overflow-hidden rounded-photo sm:h-[640px]">
              <img src={media.gardenTourWide} alt="Priest Kailash leading a garden tour outside the wooden cabins" className="kb h-full w-full object-cover" style={{ objectPosition: "45% 50%" }} loading="eager" />
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 text-[14px] text-mist-dim"><span>The garden tour, outside the cabins at Marc</span><span className="hidden sm:inline">7-day protocols · master herbalist guided · all-inclusive</span></figcaption>
          </figure>
        </div>
      </section>

      {/* Direct answer */}
      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-28">
          <span className="eyebrow !text-green-leaf">What is a Mount Kailash healing retreat?</span>
          <Reveal>
            <p className="m-0 font-serif text-[clamp(28px,3.2vw,50px)] leading-[1.12]">
              A seven-day immersive wellness stay in the hills of Saint Lucia. Guests follow a guided traditional wellness medicine protocol with daily herbal feasts, steams, plant walks and a one-to-one consultation with <i>Rt. Hon. Priest Kailash K. Leonce</i>, paced for first-timers and seasoned wellness travellers alike.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Paths */}
      <section className="wrap py-24">
        <SectionHead title={<>Choose your <i className="text-gold">path</i></>} aside={<p className="m-0 max-w-sm text-[16px] text-mist">Whether you seek community connection or private renewal, there's a retreat designed for you.</p>} />
        <div className="grid gap-6 lg:grid-cols-2">
          <PathCard
            img={sm(media.gardenTourAlt)} alt="The group gathered outside the cabin with Priest Kailash" eyebrow="Group experience" title="The 7-day immersion"
            text="Join a curated group of wellness seekers for guided healing, learning, and connection. Fixed dates with full programming."
            list={group?.includes?.length ? group.includes : ["Daily wellness medicine workshops", "Traditional plant-based meals", "Tropical rainforest excursions", "Personal wellness consultation", "Integration practices", "Airport transfers"]}
            price={group?.base_price_usd ? `${usd(group.base_price_usd)}` : "US$3,000"} per="per person · 7 nights"
            badge={nextGroup ? `Next: ${fmtDay(d(nextGroup.start_date))}` : "New season dates on enquiry"} live={!!nextGroup}
            cta={<To to="/retreats" anchor="calendar" className="btn-gold">See group dates</To>}
          />
          <PathCard
            tone="cream" img={sm(media.healerRootCalabash)} alt="Priest Kailash preparing a root in a calabash" eyebrow="Private experience" title="Your personal sanctuary"
            text="Custom dates and personalised attention. Ideal for couples, friends, or solo travellers seeking privacy and flexibility."
            list={solo?.includes?.length ? solo.includes : ["Flexible scheduling", "One-on-one sessions with Priest Kailash", "Custom wellness protocols", "Private accommodation", "All meals included", "Dedicated guide"]}
            price={`From ${usd(solo?.base_price_usd ?? 500)}`} per={`per night · ${solo?.min_nights ?? 3} to ${solo?.max_nights ?? 14} nights`}
            badge="Year-round" live
            cta={<To to="/retreats" anchor="calendar" className="btn-green">Choose your nights</To>}
          />
        </div>
      </section>

      {/* A week */}
      <section className="bg-green-deep py-24">
        <div className="wrap">
          <SectionHead title={<>Your <i className="text-gold">transformation</i> journey</>} aside={<span className="text-[15px] text-mist-dim">Scroll sideways</span>} />
          <div className="strip" tabIndex={0} aria-label="What happens on retreat">
            {[
              [media.handsChoppingChives, "Hands chopping fresh herbs", "Learn", "Wellness medicine workshops", "Harvest herbs from mineral rich soil and learn traditional preparation methods passed down through generations."],
              [media.healerRootCalabash, "Priest Kailash with a calabash", "Heal", "Personal wellness sessions", "One-on-one time with Priest Kailash to develop your personalised wellness approach."],
              [media.quinoaDalCallaloo, "Quinoa, dal and callaloo", "Nourish", "Plant-based cuisine", "Farm-to-table Caribbean meals made with ingredients grown in our mineral rich soil gardens."],
              [media.gardenTourAlt, "The group on a walk", "Explore", "Tropical rainforest", "Guided walks through lush trails, Sulphur Springs visits, and Piton views."],
              [media.coconutMilkWoodfire, "Coconut milk poured over a wood fire", "Rest", "Traditional accommodations", "Comfortable lodging nestled in nature. Sleep to the sounds of the rainforest."],
              [media.trayOfPatties, "A tray of patties", "Integrate", "Take-home practices", "Leave with protocols, formulations, and practices to continue your transformation at home."],
            ].map(([src, alt, when, title, body]) => (
              <figure key={title} className="m-0 flex flex-col gap-3">
                <img src={sm(src)} alt={alt} loading="lazy" className="aspect-[3/4] w-full rounded-photo object-cover" />
                <Caption when={when} title={title} />
                <p className="m-0 text-[15px] leading-relaxed text-mist">{body}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Host */}
      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <figure className="relative m-0">
            <img src={liveAssets.priestKailashHost} alt="Rt Hon Priest Kailash K Leonce welcoming guests" loading="lazy" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
            <img src={sm(media.healerRootCalabash)} alt="" aria-hidden="true" loading="lazy" className="absolute -bottom-8 -right-4 hidden w-40 rounded-photo border-4 border-green object-cover sm:block lg:-right-10" style={{ aspectRatio: "3/4" }} />
          </figure>
        </Reveal>
        <div className="flex flex-col gap-6">
          <span className="eyebrow">Meet your host</span>
          <h2 className="h-sec m-0">Rt. Hon. Priest Kailash <i className="text-gold">K. Leonce</i></h2>
          <p className="m-0 text-[18px] leading-relaxed text-mist">For over two decades, Priest Kailash has welcomed people from around the world into the rainforests of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature, creating experiences that restore, educate, and inspire.</p>
          <p className="m-0 text-[18px] leading-relaxed text-mist">Whether guiding a group through a morning herb harvest or sitting with you one-on-one, his warmth and knowledge make every guest feel at home in the healing process.</p>
          <blockquote className="m-0 border-l-2 border-gold pl-6 font-serif text-[clamp(26px,2.4vw,36px)] italic leading-[1.15]">“Nature has everything we need to heal. My role is simply to guide you back to that connection.”</blockquote>
        </div>
      </section>

      <Gallery />
      <Videos />
      <Calendar />

      {/* Symposium archive band */}
      <section className="relative overflow-hidden">
        <img src={sm(media.symposiumTentStage)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-green via-green/90 to-green/40" />
        <div className="wrap relative flex flex-wrap items-end justify-between gap-8 py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">From the archive</span>
            <p className="m-0 mt-4 font-serif text-[clamp(32px,3.6vw,56px)] leading-[1.02]">On 11 October 2026 the whole community gathered under one tent: <i className="text-gold">Caribbean Wellness Saint Lucia.</i></p>
          </div>
          <To to="/" anchor="symposium" className="btn-ghost">See the symposium recap</To>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-sec m-0">Everything you <i className="text-gold">need to know</i></h2>
          <Accordion items={RETREAT_FAQS} />
        </div>
      </section>
    </div>
  );
}

function PathCard({ img, alt, eyebrow, title, text, list, price, per, badge, live, cta, tone = "green" }: { img: string; alt: string; eyebrow: string; title: string; text: string; list: string[]; price: string; per: string; badge: string; live?: boolean; cta: React.ReactNode; tone?: "green" | "cream" }) {
  return (
    <Reveal className={cx("flex flex-col overflow-hidden rounded-[28px]", tone === "cream" ? "on-cream bg-cream text-green" : "bg-green-deep")}>
      <div className="relative">
        <img src={img} alt={alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
        <span className={cx("absolute left-5 top-5 flex items-center gap-2 rounded-full px-4 py-2 text-[14px]", tone === "cream" ? "bg-cream text-green" : "bg-green text-cream")}>{live ? <PulseDot /> : <PulseDot off />}{badge}</span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-7 sm:p-9">
        <span className={cx("eyebrow", tone === "cream" && "!text-green-leaf")}>{eyebrow}</span>
        <h3 className="m-0 font-serif text-[clamp(36px,3.4vw,52px)] font-normal leading-none">{title}</h3>
        <p className={cx("m-0 text-[17px] leading-relaxed", tone === "cream" ? "text-ink-soft" : "text-mist")}>{text}</p>
        <ul className="m-0 grid list-none gap-2 p-0 text-[15px] sm:grid-cols-2">
          {list.map((x) => <li key={x} className="flex items-start gap-2"><span className={cx("mt-0.5", tone === "cream" ? "text-green-leaf" : "text-gold")}>{I.check({ size: 16 })}</span>{x}</li>)}
        </ul>
        <div className={cx("mt-auto flex flex-wrap items-end justify-between gap-4 border-t pt-6", tone === "cream" ? "border-green/15" : "border-cream/15")}>
          <div><span className="block font-serif text-[40px] leading-none">{price}</span><span className={cx("text-[14px]", tone === "cream" ? "text-ink-soft" : "text-mist")}>{per}</span></div>
          {cta}
        </div>
      </div>
    </Reveal>
  );
}

const TABS: [string, string][] = [["all", "All"], ["experience", "The moments"], ["healing", "Healing"], ["food", "The food"]];
function Gallery() {
  const all = useRetreatGallery().filter((g) => (g as { category?: string }).category !== "other");
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = (tab === "all" ? all : all.filter((g) => (g as { category?: string }).category === tab)).slice(0, 8);
  const fallback = [
    { id: "f1", image_url: media.gardenTourWide, caption: "The garden tour" },
    { id: "f2", image_url: media.skilletWoodfire, caption: "The fire" },
    { id: "f3", image_url: media.plantPlateBox, caption: "Lunch" },
    { id: "f4", image_url: media.kitchenChefsPatties, caption: "The kitchen" },
  ];
  const list = all.length ? items : fallback;
  return (
    <section id="gallery" className="scroll-mt-24 bg-green-deep py-24">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div><h2 className="h-sec m-0">Life at the <i className="text-gold">retreat</i></h2><p className="m-0 mt-3 text-[17px] text-mist">Glimpses of connection, healing, food, and nature in St. Lucia.</p></div>
          {all.length > 0 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter gallery">
              {TABS.filter(([k]) => k === "all" || all.some((g) => (g as { category?: string }).category === k)).map(([k, l]) => <button key={k} type="button" className="chip" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}
            </div>
          )}
        </div>
        <div className="grid grid-flow-row-dense auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[240px] md:grid-cols-4">
          {list.map((g, i) => (
            <button key={g.id} type="button" onClick={() => setOpen(i)} className={cx("zoom group relative overflow-hidden rounded-photo bg-green-soft", (i === 0 || i === 3) && "row-span-2")} aria-label={`Open photo: ${(g as { title?: string }).title ?? g.caption ?? "retreat"}`}>
              <img src={g.image_url} alt={(g as { title?: string }).title ?? g.caption ?? "Retreat life"} loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute bottom-3 left-3 rounded-full bg-green/80 px-3 py-1 text-[13px] opacity-0 transition-opacity group-hover:opacity-100">{(g as { title?: string }).title ?? g.caption}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo" className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <img src={list[open].image_url} alt={(list[open] as { title?: string }).title ?? "Retreat"} className="max-h-[86vh] max-w-full rounded-2xl object-contain" />
            <div className="absolute right-4 top-4 flex gap-2">
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-cream text-green" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((o) => ((o ?? 0) - 1 + list.length) % list.length); }}>{I.arrowL({ size: 18 })}</button>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-cream text-green" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((o) => ((o ?? 0) + 1) % list.length); }}>{I.arrow({ size: 18 })}</button>
              <button type="button" className="flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={() => setOpen(null)}>{I.close({ size: 18 })} Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function streamId(url: string) { const m = url.match(/streamable\.com\/(?:e\/)?([a-z0-9]+)/i); return m?.[1]; }
function Videos() {
  const videos = useRetreatVideos();
  const [play, setPlay] = useState<string | null>(null);
  if (!videos.length) return null;
  return (
    <section className="on-cream bg-cream py-24 text-green">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-sec m-0">Watch the <i>gathering</i></h2>
          <p className="m-0 max-w-sm text-[17px] text-ink-soft">Ceremonies, fire talks and family moments from our retreats.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {videos.map((v, i) => {
            const id = streamId(v.video_url);
            return (
              <button key={v.id} type="button" onClick={() => (id ? setPlay(id) : window.open(v.video_url, "_blank"))} className="group relative overflow-hidden rounded-[24px] text-left text-cream">
                <img src={sm(i % 2 ? media.symposiumNightSpeaker : media.gardenTourAlt)} alt="" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute bottom-0 left-0 flex items-center gap-4 p-6">
                  <span className="pulse grid h-14 w-14 place-items-center rounded-full bg-gold text-ink">{I.play({ size: 20 })}</span>
                  <span className="font-serif text-[30px] leading-tight">{(v.title ?? "Retreat film").trim()}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <AnimatePresence>
        {play && (
          <motion.div role="dialog" aria-modal="true" aria-label="Video" className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlay(null)}>
            <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black"><iframe title="Retreat video" src={`https://streamable.com/e/${play}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen className="h-full w-full border-0" /></div>
            <button type="button" className="absolute right-4 top-4 flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={() => setPlay(null)}>{I.close({ size: 18 })} Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- availability ---------- */
function Calendar() {
  const tiers = useSoloTiers();
  const upcoming = useUpcomingRetreats();
  const groups = upcoming.filter((x) => x.retreat_types?.type === "group");
  const [mode, setMode] = useState<"solo" | "group">("solo");
  const today = new Date();
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [guests, setGuests] = useState(1);
  const [pick, setPick] = useState<string | null>(null);

  const n = start && end ? nightsBetween(start, end) : 0;
  const price = n ? soloPrice(n, tiers) : null;
  const tomorrow = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1));

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const lead = first.getDay();
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))] as (Date | null)[];
  }, [month]);

  const click = (x: Date) => {
    const k = iso(x);
    if (k < tomorrow) return;
    if (!start || (start && end)) { setStart(k); setEnd(null); return; }
    if (k <= start) { setStart(k); return; }
    if (nightsBetween(start, k) > 14) { setEnd(iso(new Date(d(start).getTime() + 14 * 86400000))); return; }
    setEnd(k);
  };
  const g = groups.find((x) => x.id === pick);
  const gPrice = g ? (g.price_override_usd ?? g.retreat_types?.base_price_usd ?? 3000) : 0;

  return (
    <section id="calendar" className="wrap scroll-mt-24 py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow">The calendar</span>
          <h2 className="h-sec m-0 mt-3">Check <i className="text-gold">availability</i></h2>
          <p className="m-0 mt-3 max-w-lg text-[17px] text-mist">Select your dates and see the price. A 50% deposit secures your place.</p>
        </div>
        <div className="flex rounded-full border border-cream/25 p-1" role="group" aria-label="Retreat type">
          {(["solo", "group"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={cx("min-h-[44px] rounded-full px-5 text-[15px]", mode === m ? "bg-gold text-ink" : "text-cream hover:text-gold")}>{m === "solo" ? "Solo retreat" : "Group immersion"}</button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        {mode === "solo" ? (
          <div className="rounded-[28px] border border-cream/15 p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <button type="button" aria-label="Previous month" disabled={month <= new Date(today.getFullYear(), today.getMonth(), 1)} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:text-gold disabled:opacity-30">{I.arrowL({ size: 18 })}</button>
              <span className="font-serif text-[30px]">{monthName(month.getMonth())} {month.getFullYear()}</span>
              <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:text-gold">{I.arrow({ size: 18 })}</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[13px] text-mist" aria-hidden="true">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x) => <span key={x} className="py-2">{x}</span>)}</div>
            <div className="grid grid-cols-7 gap-1" role="grid" aria-label="Choose check-in and check-out">
              {days.map((x, i) => {
                if (!x) return <span key={i} />;
                const k = iso(x);
                const past = k < tomorrow;
                const edge = k === start || k === end;
                const inside = start && end && k > start && k < end;
                return (
                  <button key={k} type="button" disabled={past} onClick={() => click(x)} aria-pressed={!!edge} aria-label={x.toDateString()}
                    className={cx("aspect-square min-h-[40px] rounded-xl text-[15px] transition-colors", past ? "text-cream/25" : edge ? "bg-gold text-ink" : inside ? "bg-gold/25 text-cream" : "hover:bg-cream/10")}>
                    {x.getDate()}
                  </button>
                );
              })}
            </div>
            <ul className="m-0 mt-6 grid list-none gap-2 p-0 text-[14px] text-mist sm:grid-cols-3">
              {tiers.slice().sort((a, b) => a.min_nights - b.min_nights).map((t) => {
                const r = soloPrice(t.min_nights, tiers);
                return <li key={t.id} className="rounded-2xl bg-green-deep px-4 py-3"><span className="block font-serif text-[22px] text-cream">{t.min_nights}–{t.max_nights} nights</span>{r ? `${usd(r.rate)} a night` : ""}{r?.discount ? ` · ${r.discount}% off` : ""}</li>;
              })}
            </ul>
          </div>
        ) : (
          <div className="rounded-[28px] border border-cream/15 p-5 sm:p-8">
            {groups.length ? (
              <ol className="m-0 list-none p-0">
                {groups.map((x) => {
                  const left = (x.spots_total ?? 10) - (x.spots_booked ?? 0);
                  return (
                    <li key={x.id} className="border-b border-cream/15 last:border-0">
                      <button type="button" onClick={() => setPick(x.id)} aria-pressed={pick === x.id} disabled={left <= 0}
                        className={cx("flex w-full items-center gap-5 rounded-2xl px-3 py-4 text-left transition-colors", pick === x.id ? "bg-gold/15" : "hover:bg-cream/5")}>
                        <span className="w-20 flex-none text-center"><span className="block font-serif text-[48px] leading-none">{d(x.start_date).getDate()}</span><span className="text-[13px] text-gold">{monthName(d(x.start_date).getMonth()).slice(0, 3)}</span></span>
                        <span className="flex-1"><span className="block font-serif text-[24px]">{x.retreat_types?.name}</span><span className="text-[14px] text-mist">{fmtRange(x.start_date, x.end_date)}{x.promo_label ? ` · ${x.promo_label}` : ""}</span></span>
                        <span className="flex items-center gap-2 text-[14px]">{left > 0 ? <PulseDot /> : <PulseDot off />}{left > 0 ? `${left} places` : "Full"}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <div className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
                <img src={sm(media.gardenTourAlt)} alt="" className="aspect-[4/3] w-full rounded-photo object-cover" />
                <div className="flex flex-col gap-4">
                  <span className="flex items-center gap-3 text-[15px] text-mist"><PulseDot off /> No published group dates</span>
                  <h3 className="m-0 font-serif text-[36px] leading-tight">Group dates <i className="text-gold">coming soon</i></h3>
                  <p className="m-0 text-[16px] text-mist">We're finalising the next group retreat schedule. Reach out to be first to know, or book a solo stay in the meantime.</p>
                  <a href={site.whatsappLink("Hello, I'd like to be notified when group retreat dates are available.")} target="_blank" rel="noreferrer" className="btn-gold w-fit">{I.whatsapp({ size: 18 })} Get notified</a>
                </div>
              </div>
            )}
          </div>
        )}

        <aside className="on-cream rounded-[28px] bg-cream p-7 text-green sm:p-9 lg:sticky lg:top-[92px] lg:self-start">
          <h3 className="m-0 font-serif text-[34px]">Your selection</h3>
          {(mode === "solo" ? start && end && price : g) ? (
            <>
              <dl className="m-0 mt-6 grid gap-3 text-[16px]">
                <div className="flex justify-between"><dt>Check-in</dt><dd className="m-0">{fmtDayShort(d(mode === "solo" ? start! : g!.start_date))}</dd></div>
                <div className="flex justify-between"><dt>Check-out</dt><dd className="m-0">{fmtDayShort(d(mode === "solo" ? end! : g!.end_date))}</dd></div>
                <div className="flex justify-between"><dt>Duration</dt><dd className="m-0">{mode === "solo" ? n : nightsBetween(g!.start_date, g!.end_date)} nights</dd></div>
                <div className="flex items-center justify-between"><dt>Guests</dt><dd className="m-0 flex items-center gap-1">
                  <button type="button" aria-label="Fewer guests" onClick={() => setGuests((x) => Math.max(1, x - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-green/20">{I.minus({ size: 14 })}</button>
                  <span className="w-8 text-center">{guests}</span>
                  <button type="button" aria-label="More guests" onClick={() => setGuests((x) => Math.min(10, x + 1))} className="grid h-10 w-10 place-items-center rounded-full border border-green/20">{I.plus({ size: 14 })}</button>
                </dd></div>
                <div className="flex justify-between text-ink-soft"><dt>{mode === "solo" ? `${usd(price!.rate)} × ${n} nights × ${guests}` : `${usd(gPrice)} × ${guests} guest${guests > 1 ? "s" : ""}`}</dt>{mode === "solo" && price!.discount ? <dd className="m-0 rounded-full bg-green px-2 text-[13px] text-gold">{price!.discount}% extended stay</dd> : <dd />}</div>
                <div className="mt-2 flex items-end justify-between border-t border-green/15 pt-4"><dt className="font-serif text-[26px]">Total</dt><dd className="m-0 font-serif text-[36px] leading-none">{usd((mode === "solo" ? price!.total : gPrice) * guests)}</dd></div>
                <div className="flex justify-between text-ink-soft"><dt>50% deposit due now</dt><dd className="m-0">{usd(((mode === "solo" ? price!.total : gPrice) * guests) / 2)}</dd></div>
              </dl>
              <ul className="m-0 mt-5 grid list-none gap-1.5 p-0 text-[14px] text-ink-soft">
                <li className="flex gap-2"><span className="text-green-leaf">{I.check({ size: 16 })}</span>30-day pre-arrival protocol included</li>
                <li className="flex gap-2"><span className="text-green-leaf">{I.check({ size: 16 })}</span>100% refundable to {mode === "group" ? 30 : 14} days before arrival</li>
              </ul>
              <Link to={mode === "solo" ? `/retreats/book/solo-detox?nights=${n}&start=${start}&guests=${guests}` : `/retreats/book/${g!.retreat_types?.slug ?? "group-immersion"}?date=${g!.id}&guests=${guests}`} className="btn-green mt-6 w-full">Book now: pay in full or 50% deposit</Link>
            </>
          ) : (
            <div className="mt-4 flex flex-col gap-5">
              <p className="m-0 text-[17px] text-ink-soft">{mode === "solo" ? (start ? "Now choose your check-out date. Stays run 3 to 14 nights." : "Click a start date, then an end date.") : groups.length ? "Choose a group date to see the price." : "Solo stays are open year-round while group dates are set."}</p>
              {mode === "solo" && start && end && !price && <p className="m-0 text-[15px] text-[#a3362a]">Solo stays are a minimum of 3 nights.</p>}
              <a href={site.whatsappLink(`Hello, I'm interested in a ${mode} retreat. Can you help me find available dates?`)} target="_blank" rel="noreferrer" className="btn-ghost-dark w-fit">{I.whatsapp({ size: 18 })} Ask about availability</a>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
