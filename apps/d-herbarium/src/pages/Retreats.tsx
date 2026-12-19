import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useRetreatDates, useRetreatGallery, useRetreatTypes, useRetreatVideos, useSoloTiers } from "@shared/lib/data";
import { media, site, sm } from "@shared/lib/site";
import { retreatTerms } from "@shared/lib/policy";
import { fmtDate, useTitle, usd } from "@/lib/hooks";
import { nightly, soloQuote } from "@/lib/retreat";
import { Botanical, Ridge } from "@/components/Botanical";
import { MonthGrid, addDays, daysBetween, iso } from "@/components/MonthGrid";
import { VideoModal } from "@/components/VideoModal";
import { Accordion, Icon, Img, Reveal, Stamp, Jump } from "@/components/ui";

export const retreatFaqs = [
  { q: "What is included in a Mount Kailash Rejuvenation Centre retreat in Saint Lucia?", a: "The full list for each retreat is shown in its card on this page. In short: lodging at the Soufrière venue, plant-based meals, airport transfers from Hewanorra (UVF), daily sessions, herbal materials and one-to-one time with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "Where do the retreats take place?", a: `Retreats are held at our rainforest venue: ${retreatTerms.venue}. The centre's registered address and office is a different place: ${retreatTerms.office}. ${retreatTerms.arrival}` },
  { q: "How long is the retreat and what does a typical day look like?", a: "The core immersion runs seven days. A typical day opens with a herbal tonic and movement, continues with a teaching session, a plant walk or steam, two herbal feasts, and closes with rest and reflection." },
  { q: "Do I need any experience with herbal or wellness medicine to attend?", a: "No experience is required — the protocols are paced for first-timers as well as seasoned wellness travellers. Every guest receives a one-to-one consultation so the week is adjusted to their own condition." },
  { q: "Can you accommodate dietary restrictions and allergies?", a: "Yes. All feasts are fully plant-based and prepared from produce grown in mineral rich soil gardens, and most allergies and sensitivities can be accommodated when declared at booking." },
  { q: "How do the deposit and cancellation work?", a: `${retreatTerms.deposit} ${retreatTerms.cancellation}` },
  { q: "Is the retreat tailored to me?", a: retreatTerms.tailoring },
];

const DAY = [
  ["Dawn", "A herbal tonic and movement"],
  ["Morning", "A teaching session"],
  ["Midday", "First herbal feast"],
  ["Afternoon", "A plant walk or a steam"],
  ["Evening", "Second feast, then rest and reflection"],
];
const ENTRIES = [
  ["Learn", "Wellness medicine workshops", "Harvest herbs from organically mineral rich soil and learn traditional preparation methods passed down through generations.", "fern"],
  ["Heal", "Personal wellness sessions", "One-on-one time with Priest Kailash to develop your personalized wellness approach.", "vervain"],
  ["Nourish", "Plant-based cuisine", "Farm-to-table Caribbean meals made with ingredients grown in our organically mineral rich soil gardens.", "seed"],
  ["Explore", "Tropical rainforest", "Guided walks through lush trails, Sulphur Springs visits, and breathtaking Piton views.", "cassia"],
  ["Rest", "Traditional accommodations", "Comfortable lodging nestled in nature — sleep to the sounds of the rainforest.", "leaf"],
  ["Integrate", "Take-home practices", "Leave with protocols, formulations, and practices to continue your transformation at home.", "root"],
] as const;

export default function Retreats() {
  useTitle("7-Day Wellness Retreats in Saint Lucia | Mount Kailash");
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const gallery = useRetreatGallery();
  const videos = useRetreatVideos();
  const group = types.find((t) => t.slug === "group-immersion");
  const solo = types.find((t) => t.slug === "solo-detox");
  const groupDates = dates.filter((d) => d.retreat_type_id === group?.id);
  const loc = useLocation();
  const [mode, setMode] = useState<"solo" | "group">("solo");
  const [a, setA] = useState<string | null>(null);
  const [b, setB] = useState<string | null>(null);
  const [gDate, setGDate] = useState<string | null>(null);
  const [guests, setGuests] = useState(1);
  const [video, setVideo] = useState<{ url: string; title: string } | null>(null);
  useEffect(() => { if (loc.hash === "#calendar") setTimeout(() => document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" }), 400); }, [loc.hash]);

  const tomorrow = addDays(iso(new Date()), 1);
  const nights = a && b ? daysBetween(a, b) : 0;
  const q = soloQuote(nights, tiers);
  const gd = groupDates.find((d) => d.id === gDate);
  const gPrice = gd ? Number(gd.price_override_usd ?? group?.base_price_usd ?? 0) : 0;
  const minRate = useMemo(() => Math.min(...tiers.map(nightly)), [tiers]);

  const pickSolo = (d: string) => {
    if (!a || (a && b) || d <= a) { setA(d); setB(null); return; }
    if (daysBetween(a, d) > 14) { setB(addDays(a, 14)); return; }
    setB(d);
  };
  const soloState = (d: string) => d < tomorrow ? "off" as const : d === a || d === b ? "picked" as const : a && b && d > a && d < b ? "range" as const : "open" as const;
  const groupState = (d: string) => {
    const hit = groupDates.find((g) => d >= g.start_date && d <= g.end_date);
    if (!hit) return "off" as const;
    return hit.id === gDate ? "range" as const : "accent" as const;
  };
  const photos = [
    { src: media.gardenTourWide, alt: "Priest Kailash leading guests on a garden tour outside the cabin", cap: "Garden tour, the cabin" },
    { src: media.skilletWoodfire, alt: "Tomatoes and herbs stirred in a skillet over a wood fire", cap: "Wood fire kitchen" },
    { src: media.quinoaDalCallaloo, alt: "Turmeric quinoa, yellow dal and callaloo", cap: "Quinoa, dal, callaloo" },
    { src: media.kitchenChefsPatties, alt: "Cooks sharing patties in the open-air kitchen", cap: "The open-air kitchen" },
    { src: media.splitPeaPot, alt: "Pot of yellow split peas with bay leaves", cap: "Split peas, bay leaf" },
    { src: media.chefSlicingBake, alt: "The cook slicing a tray of herb bake", cap: "Herb bake, sliced" },
  ];

  return (
    <>
      {/* hero */}
      <section className="wrap grid items-end gap-10 pb-6 pt-4 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-6 pb-4">
          <span className="eyebrow">Rainforest retreat venue · Soufrière, Saint Lucia</span>
          <h1 className="h-display text-[clamp(52px,7vw,110px)]"><span className="sr-only">Wellness retreats in Saint Lucia: </span>Restore. Reset. Reconnect.</h1>
          <p className="lede max-w-[540px]">For those running on empty. Rest, plant-based food and traditional herbal practice in the rainforest at Soufrière, guided by Priest Kailash.</p>
          <div className="flex flex-wrap gap-3">
            <Jump to="calendar" className="btn-ink"><Icon.calendar className="h-5 w-5" />Reserve your dates</Jump>
            <a href={site.whatsappLink("Hello, I'd like to inquire about a private retreat at Mount Kailash.")} target="_blank" rel="noreferrer" className="btn-line">Design a private retreat</a>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-ink-soft"><li>Group: 7 nights</li><li>Solo: 3 to 14 nights</li><li>Airport transfers included</li><li>50% deposit</li></ul>
        </div>
        <div className="relative">
          <img src={media.gardenTourAlt} srcSet={`${sm(media.gardenTourAlt)} 900w, ${media.gardenTourAlt} 1100w`} sizes="(min-width:1024px) 55vw, 100vw" alt="Priest Kailash showing a group of guests the garden outside the wooden cabin" loading="eager" decoding="async" className="aspect-[3/2] w-full border-[12px] border-card object-cover shadow-[0_22px_44px_rgba(29,42,34,.18)]" />
          <Stamp now delay={0.9} className="absolute -bottom-4 left-6" rotate={-5}>Expedition log · 7 days</Stamp>
        </div>
      </section>
      <Ridge className="mt-10 h-[80px]" />

      {/* direct answer */}
      <section className="on-dark bg-canopy text-paper">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="font-display text-[clamp(32px,3.4vw,48px)] leading-[1.05]">What is a Mount Kailash healing retreat?</h2>
          <p className="text-[19px] leading-[1.65] text-paper sm:text-[21px]">A seven-day immersive wellness stay in the volcanic highlands of Soufrière, Saint Lucia. Guests follow a guided traditional wellness medicine protocol with daily herbal feasts, steams, plant walks and a one-to-one consultation with Rt. Hon. Priest Kailash K. Leonce, paced for first-timers and seasoned wellness travellers alike.</p>
        </div>
      </section>

      {/* choose your path */}
      <section className="wrap py-24" aria-labelledby="paths">
        <span className="eyebrow">Choose your path</span>
        <h2 id="paths" className="h-display mb-4 mt-3 text-[clamp(40px,4.6vw,70px)]">Two ways up the mountain</h2>
        <p className="lede mb-12 max-w-[640px]">Whether you seek community connection or private renewal, there's a retreat designed for you.</p>
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            { k: "A", t: group, eyebrow: "Group experience", title: "The 7-day immersion", text: "Join a curated group of wellness seekers for guided healing, learning, and connection. Fixed dates with full programming.", price: group?.base_price_usd ? `${usd(group.base_price_usd)} per person` : "", meta: [["Stay", "7 nights"], ["Group", `Up to ${group?.max_capacity ?? 10} guests`], ["Dates", groupDates.length ? `Next ${fmtDate(groupDates[0].start_date)}` : "New dates on enquiry"]], cta: <button type="button" onClick={() => { setMode("group"); document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-ink">See group dates</button>, tone: "bg-card" },
            { k: "B", t: solo, eyebrow: "Private experience", title: "Your personal sanctuary", text: "Custom dates and personalized attention. Ideal for couples, friends, or solo travelers seeking privacy and flexibility.", price: isFinite(minRate) ? `from ${usd(minRate)} per night` : "", meta: [["Stay", `${solo?.min_nights ?? 3} to ${solo?.max_nights ?? 14} nights`], ["Cabin", `Up to ${solo?.max_capacity ?? 3} guests`], ["Dates", "Any day you choose"]], cta: <button type="button" onClick={() => { setMode("solo"); document.getElementById("calendar")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-ink">Choose your dates</button>, tone: "bg-sulfur" },
          ].map((p, i) => (
            <Reveal key={p.k} delay={i * 0.1} className={`relative flex flex-col gap-5 rounded-tag ${p.tone} p-7 sm:p-10`}>
              <div className="flex items-start justify-between gap-4"><span className="font-mono text-[13px]">Expedition {p.k} · {p.eyebrow}</span><span className="font-mono text-[13px]">{p.t?.name}</span></div>
              <h3 className="font-display text-[clamp(36px,3.6vw,54px)] leading-none">{p.title}</h3>
              <p className="max-w-[520px] text-[17px] leading-[1.6]">{p.text}</p>
              <dl className="grid grid-cols-1 border border-ink font-mono text-[13px] sm:grid-cols-3">
                {p.meta.map(([k, v], j) => <div key={k} className={`flex justify-between gap-3 px-3 py-2 sm:block sm:py-2.5 ${j < 2 ? "border-b border-ink sm:border-b-0 sm:border-r" : ""}`}><dt className="text-ink-soft">{k}</dt><dd className="text-right font-medium sm:text-left">{v}</dd></div>)}
              </dl>
              {p.t?.includes && (
                <ul className="grid gap-x-6 gap-y-1.5 text-[15px] sm:grid-cols-2">
                  {p.t.includes.map((x) => <li key={x} className="flex gap-2"><Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-moss" />{x}</li>)}
                </ul>
              )}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/40 pt-5"><span className="font-mono text-[18px]">{p.price}</span>{p.cta}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* where you stay: venue, rooms, arrival, terms */}
      <section className="wrap pb-24" aria-labelledby="stay">
        <span className="eyebrow">Where you stay</span>
        <h2 id="stay" className="h-display mb-4 mt-3 text-[clamp(40px,4.6vw,70px)]">The venue, the rooms, the terms</h2>
        <dl className="mb-10 grid gap-px overflow-hidden rounded-tag border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Retreat venue", retreatTerms.venue],
            ["Registered office (not the venue)", retreatTerms.office],
            ["Group dates", groupDates.length ? groupDates.slice(0, 3).map((d) => `${fmtDate(d.start_date)} to ${fmtDate(d.end_date)}`).join("; ") : "Group dates coming soon"],
            ["Capacity", `Group immersion up to ${group?.max_capacity ?? "—"} guests · solo cabin up to ${solo?.max_capacity ?? "—"} guests`],
            ["Arrival", retreatTerms.arrival],
            ["Deposit", retreatTerms.deposit],
            ["Cancellation", retreatTerms.cancellation],
            ["Made for you", retreatTerms.tailoring],
          ].map(([k, v]) => <div key={k} className="bg-card p-5"><dt className="font-mono text-[12px] uppercase tracking-[.06em] text-ink-soft">{k}</dt><dd className="mt-1.5 text-[16px] leading-[1.55]">{v}</dd></div>)}
        </dl>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: media.kitchenChefsPatties, alt: "Cooks sharing patties in the open-air kitchen", cap: "Kitchen and meals: the open-air kitchen" },
            { src: media.gardenTourWide, alt: "Guests on a garden tour outside the wooden cabin", cap: "Shared spaces: the garden outside the cabin" },
          ].map((p) => (
            <figure key={p.src} className="m-0 flex flex-col gap-2">
              <img src={sm(p.src)} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="font-mono text-[12px] text-ink-soft">{p.cap}</figcaption>
            </figure>
          ))}
          <div className="grid aspect-[4/3] place-items-center border border-ink/50 bg-card p-6 text-center">
            <div>
              <p className="font-display text-[24px] leading-tight">Photos of {retreatTerms.photosNeeded.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")} coming soon</p>
              <p className="mt-2 text-[15px] text-ink-soft">Ask the team on WhatsApp and they will describe the rooms for your dates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* a day on the mountain + entries */}
      <section className="bg-paper py-24" aria-labelledby="day">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <span className="eyebrow">Your transformation journey</span>
              <h2 id="day" className="h-display mt-3 text-[clamp(40px,4.6vw,70px)]">A day on the mountain</h2>
              <p className="lede mt-4 max-w-[480px]">Every day is designed to nourish your body, expand your knowledge, and renew your spirit.</p>
            </div>
            <ol className="relative border-l-2 border-dashed border-ink/40 pl-8">
              {DAY.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 0.08} className="relative pb-7 last:pb-0">
                  <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-ink bg-sulfur" aria-hidden />
                  <p className="font-mono text-[13px] text-moss">{t}</p>
                  <p className="font-display text-[26px] leading-tight">{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="mt-20 grid gap-px overflow-hidden rounded-tag border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
            {ENTRIES.map(([k, t, d, b], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="relative flex min-h-[260px] flex-col gap-3 bg-card p-7">
                <Botanical kind={b} seed={i + 3} className="absolute bottom-3 right-3 h-[150px] text-ink/25" />
                <span className="font-mono text-[12px] text-ink-soft">Entry {String(i + 1).padStart(2, "0")} · {k}</span>
                <h3 className="font-display text-[28px] leading-tight">{t}</h3>
                <p className="relative max-w-[300px] text-[16px] leading-[1.6] text-ink-soft">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* host */}
      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="host">
        <Reveal className="relative mx-auto w-full max-w-[480px]">
          <img src={sm(media.healerRootCalabash)} alt="Rt Hon Priest Kailash K Leonce scraping a root into a calabash bowl" loading="lazy" decoding="async" className="aspect-[4/5] w-full border-[12px] border-card object-cover shadow-[0_22px_44px_rgba(29,42,34,.18)]" />
          <Stamp className="absolute -right-3 bottom-8" rotate={6}>Your host</Stamp>
        </Reveal>
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Meet your host · traditional wisdom keeper</span>
          <h2 id="host" className="h-display text-[clamp(38px,4.4vw,64px)]">Rt Hon Priest Kailash K Leonce</h2>
          <p className="lede">For over two decades, Priest Kailash has welcomed people from around the world into the rainforests of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature, creating experiences that restore, educate, and inspire.</p>
          <p className="text-[17px] leading-[1.65] text-ink-soft">Whether guiding a group through a morning herb harvest or sitting with you one-on-one, his warmth and knowledge make every guest feel at home in the healing process.</p>
        </div>
      </section>

      {/* contact sheet */}
      <section className="on-dark bg-canopy py-24 text-paper" aria-labelledby="life">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div><span className="eyebrow">Contact sheet</span><h2 id="life" className="h-display mt-3 text-[clamp(40px,4.6vw,70px)]">Life at the retreat</h2></div>
            <p className="max-w-[420px] text-[17px] text-paper/90">Glimpses of connection, healing, food, and nature in St. Lucia.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[...photos.map((p) => ({ ...p, remote: false })), ...gallery.slice(0, 7).map((g, i) => ({ src: g.image_url, alt: `Retreat photograph: ${String((g as { title?: string }).title ?? "the retreat")}`, cap: String((g as { title?: string }).title ?? "Retreat").trim().replace(/^./, (c) => c.toUpperCase()), remote: true, i }))].slice(0, 13).map((p, i) => (
              <Reveal as="figure" key={p.src} delay={(i % 4) * 0.06} className={`fn m-0 overflow-hidden bg-paper p-2 text-ink ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                <div className="overflow-hidden">{p.remote ? <Img src={p.src} alt={p.alt} className={`w-full ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`} /> : <img src={sm(p.src)} alt={p.alt} loading="lazy" decoding="async" className={`w-full object-cover ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`} />}</div>
                <figcaption className="flex justify-between px-1 pt-2 font-mono text-[11px] text-ink-soft"><span>{p.cap}</span><span>{String(i + 1).padStart(2, "0")}</span></figcaption>
              </Reveal>
            ))}
          </div>
          {videos.length > 0 && (
            <div className="mt-16">
              <h3 className="mb-6 font-display text-[34px]">From the expedition, on film</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {videos.map((v, i) => (
                  <button key={v.id} type="button" onClick={() => setVideo({ url: v.video_url, title: (v.title ?? "Retreat video").trim() })} className="group relative flex aspect-video items-end overflow-hidden rounded-tag bg-canopy-deep text-left">
                    <img src={sm(i ? media.coconutMilkWoodfire : media.gardenTourWide)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                    <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sulfur text-ink transition-transform group-hover:scale-110"><Icon.play className="h-6 w-6" /></span>
                    <span className="relative p-5"><span className="block font-mono text-[12px] text-sulfur">Reel {String(i + 1).padStart(2, "0")}</span><span className="font-display text-[26px]">{(v.title ?? "Retreat video").trim()}</span></span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* calendar */}
      <section id="calendar" className="wrap scroll-mt-[80px] py-24" aria-labelledby="cal">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><span className="eyebrow">Check availability</span><h2 id="cal" className="h-display mt-3 text-[clamp(40px,4.6vw,70px)]">Mark your dates</h2><p className="lede mt-3 max-w-[560px]">Select your dates and view real-time pricing. A 50% deposit secures your place.</p></div>
          <div role="tablist" aria-label="Retreat type" className="inline-flex rounded-tag border border-ink p-1">
            {(["solo", "group"] as const).map((m) => <button key={m} role="tab" aria-selected={mode === m} type="button" onClick={() => setMode(m)} className={`min-h-[44px] rounded-[2px] px-5 text-[15px] ${mode === m ? "bg-ink text-paper" : ""}`}>{m === "solo" ? "Solo retreat" : "Group immersion"}</button>)}
          </div>
        </div>
        <div className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-tag bg-card p-5 sm:p-7">
            {mode === "solo" ? (
              <>
                <MonthGrid key="solo" start={tomorrow} state={soloState} onPick={pickSolo} label="Choose arrival and departure" />
                <p className="mt-4 font-mono text-[12px] text-ink-soft">Click an arrival date, then a departure date. Stays run 3 to 14 nights.</p>
                <div className="mt-5 grid grid-cols-3 border border-ink font-mono text-[12px]">
                  {tiers.slice().sort((x, y) => x.min_nights - y.min_nights).map((t, i) => <div key={t.id} className={`min-w-0 px-2 py-2.5 sm:px-3 ${i < 2 ? "border-r border-ink" : ""} ${q && nightly(t) === q.rate ? "bg-sulfur" : ""}`}><span className="block text-ink-soft">{t.min_nights}–{t.max_nights} nights</span><span className="text-[14px] sm:text-[15px]">{usd(nightly(t))}</span><span className="block text-[12px] text-ink-soft sm:inline sm:text-[15px] sm:text-ink">/night</span></div>)}
                </div>
              </>
            ) : groupDates.length ? (
              <MonthGrid key="group" start={groupDates[0].start_date} state={groupState} onPick={(d) => setGDate(groupDates.find((g) => d >= g.start_date && d <= g.end_date)?.id ?? null)} label="Choose a group immersion" />
            ) : (
              <div className="grid items-center gap-8 py-6 sm:grid-cols-[180px_1fr]">
                <Botanical kind="vervain" seed={2} className="mx-auto h-[220px] text-ink/60" />
                <div>
                  <Stamp now tone="ink">Dates being set</Stamp>
                  <h3 className="mt-4 font-display text-[34px] leading-tight">Group dates coming soon</h3>
                  <p className="mt-2 text-[17px] text-ink-soft">We're finalizing our upcoming group retreat schedule. Reach out to be first to know, or choose a solo stay on any dates you like.</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={site.whatsappLink("Hello, I'd like to be notified when group retreat dates are available.")} target="_blank" rel="noreferrer" className="btn-ink"><Icon.whatsapp className="h-5 w-5" />Get notified</a>
                    <button type="button" onClick={() => setMode("solo")} className="btn-line">Plan a solo stay</button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <aside className="relative bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)] sm:p-8 lg:sticky lg:top-[96px]" aria-live="polite">
            <span className="tape -top-2.5 left-8" aria-hidden />
            <p className="tag-mono text-seal">Your selection</p>
            {(mode === "solo" ? a && b && q : gd) ? (
              <>
                <dl className="mt-4 font-mono text-[14px]">
                  {[["Expedition", mode === "solo" ? solo?.name : group?.name], ["Check-in", fmtDate(mode === "solo" ? a! : gd!.start_date)], ["Check-out", fmtDate(mode === "solo" ? b! : gd!.end_date)], ["Duration", `${mode === "solo" ? nights : 7} nights`]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-dashed border-ink/40 py-2.5"><dt className="text-ink-soft">{k}</dt><dd className="text-right">{v}</dd></div>
                  ))}
                  <div className="flex items-center justify-between border-b border-dashed border-ink/40 py-2"><dt className="text-ink-soft">Patrons</dt><dd className="flex items-center gap-2"><button type="button" aria-label="Fewer patrons" onClick={() => setGuests(Math.max(1, guests - 1))} className="grid h-9 w-9 place-items-center rounded-full border border-ink/40"><Icon.minus className="h-3.5 w-3.5" /></button><span className="w-5 text-center">{guests}</span><button type="button" aria-label="More patrons" onClick={() => setGuests(Math.min(mode === "solo" ? solo?.max_capacity ?? 3 : 10, guests + 1))} className="grid h-9 w-9 place-items-center rounded-full border border-ink/40"><Icon.plus className="h-3.5 w-3.5" /></button></dd></div>
                </dl>
                <p className="mt-3 font-mono text-[12px] text-ink-soft">{mode === "solo" ? `${usd(q!.rate)} × ${nights} nights × ${guests}` : `${usd(gPrice)} × ${guests} patron${guests > 1 ? "s" : ""}`}{mode === "solo" && q!.pct ? ` · ${q!.pct}% extended stay discount` : ""}</p>
                <div className="mt-3 flex items-baseline justify-between"><span className="text-[18px] font-medium">Total</span><span className="font-mono text-[30px]">{usd((mode === "solo" ? q!.total : gPrice) * guests)}</span></div>
                <p className="text-right font-mono text-[12px] text-ink-soft">50% deposit due now: {usd(((mode === "solo" ? q!.total : gPrice) * guests) / 2)}</p>
                <ul className="mt-4 flex flex-col gap-1.5 text-[14px]"><li className="flex gap-2"><Icon.check className="h-4 w-4 text-moss" />Pre-arrival assessment included</li><li className="flex gap-2"><Icon.check className="h-4 w-4 text-moss" />100% refundable to {mode === "solo" ? 14 : 30} days before arrival</li></ul>
                <Link to={mode === "solo" ? `/retreats/book/solo-detox?nights=${nights}&start=${a}&guests=${guests}` : `/retreats/book/group-immersion?date=${gd!.id}&guests=${guests}`} className="btn-ink mt-5 w-full">Book · pay in full or 50% deposit</Link>
                <a href={site.whatsappLink(`Hello, I'm interested in booking a ${mode} retreat from ${fmtDate(mode === "solo" ? a! : gd!.start_date)} to ${fmtDate(mode === "solo" ? b! : gd!.end_date)} for ${guests} patron(s). Can you provide more details?`)} target="_blank" rel="noreferrer" className="btn-line mt-2.5 w-full"><Icon.whatsapp className="h-5 w-5" />Coordinate via WhatsApp</a>
              </>
            ) : (
              <div className="mt-4 flex flex-col gap-4">
                <p className="font-display text-[26px] leading-tight">{mode === "solo" ? (a ? "Now choose your departure date" : "Click a start date, then an end date") : "Select a highlighted date range to view pricing"}</p>
                <p className="text-[15px] text-ink-soft">{mode === "solo" ? "Pricing appears here as soon as your stay is three nights or longer." : "Group immersions run on fixed dates for seven nights."}</p>
                <a href={site.whatsappLink(`Hello, I'm interested in a ${mode} retreat. Can you help me find available dates?`)} target="_blank" rel="noreferrer" className="btn-line"><Icon.whatsapp className="h-5 w-5" />Ask about availability</a>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* faq */}
      <section className="wrap grid gap-10 border-t border-ink pb-24 pt-16 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="faq">
        <div><span className="eyebrow">Before you travel</span><h2 id="faq" className="h-display mt-3 text-[clamp(36px,4vw,58px)]">Everything you need to know</h2></div>
        <Accordion items={retreatFaqs} />
      </section>
      {video && <VideoModal url={video.url} title={video.title} onClose={() => setVideo(null)} />}
    </>
  );
}
