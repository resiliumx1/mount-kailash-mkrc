import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useRetreatDates, useRetreatGallery, useRetreatTypes, useRetreatVideos, useSoloTiers } from "@shared/lib/data";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { retreatTerms } from "@shared/lib/policy";
import { Dot, Reveal } from "../components/bits";
import { Jump } from "../components/bits";
import { ColourTiles, Faq, PageHero, SectionHead, VideoModal } from "../components/Page";
import { Icon, WhatsAppIcon } from "../components/Icon";
import { SECTION, palette } from "../lib/colour";
import { fmtDate, useTitle } from "../lib/ui";
import { soloPrice, tierDiscount, tierRate, usd } from "../lib/retreat";

const C = SECTION.retreats;
const GROUP = palette("#0F7F93");
const SOLO = palette("#E08A2E", 0.22);

export const RETREAT_FAQ = [
  { q: "What is included in a Mount Kailash retreat in Saint Lucia?", a: "Each retreat lists exactly what is included on this page (lodging, plant-based meals, airport transfers from Hewanorra, herbal workshops, consultations and a take-home formulation supply, depending on the retreat). " + retreatTerms.arrival },
  { q: "Where is the retreat held?", a: `The retreats are held at our rainforest venue in ${retreatTerms.venue.replace(/ \(.*\)$/, "")}. Our registered centre and office is a different place: ${retreatTerms.office}. Arrival instructions are sent after booking.` },
  { q: "How long is the retreat and what does a typical day look like?", a: "The group immersion runs seven nights; private stays run three to fourteen nights. A typical day opens with a herbal tonic and movement, continues with a teaching session, a plant walk or steam, plant-based meals, and closes with rest." },
  { q: "Do I need any experience with herbal or wellness medicine to attend?", a: "No experience is required. " + retreatTerms.tailoring },
  { q: "Can you accommodate dietary restrictions and allergies?", a: "All meals are plant-based, and most allergies and sensitivities can be accommodated when declared at booking." },
  { q: "What is the deposit and cancellation policy?", a: `${retreatTerms.deposit} ${retreatTerms.cancellation}` },
];

const streamId = (u: string) => u.match(/streamable\.com\/(?:e\/)?([a-z0-9]+)/i)?.[1];
const ytId = (u: string) => u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1];

export default function Retreats() {
  useTitle("7-Day Wellness Retreats in Saint Lucia");
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const gallery = useRetreatGallery();
  const videos = useRetreatVideos();
  const group = types.find((t) => t.slug === "group-immersion");
  const solo = types.find((t) => t.slug === "solo-detox");
  const groupDates = dates.filter((d) => d.retreat_types?.type === "group" || d.retreat_type_id === group?.id);
  const [video, setVideo] = useState<{ src: string; title: string } | null>(null);
  const [tab, setTab] = useState("all");
  const cats = Array.from(new Set(gallery.map((g) => String(g.category ?? "")).filter((c) => c && c !== "other")));
  const shownGallery = gallery.filter((g) => g.category !== "other" && (tab === "all" || g.category === tab)).slice(0, 8);
  const catLabel: Record<string, string> = { experience: "The moments", healing: "Healing", food: "The food" };
  const shownFood = gallery.find((g) => g.category === "food");

  return (
    <>
      <PageHero c={C} kicker="Sacred immersions · Saint Lucia" title={<>Restore. Reset. Reconnect.</>}
        lede={<>For those running on empty: rest, plant-based food and one-to-one herbal guidance in the rainforest of Soufrière, Saint Lucia.</>}
        img={media.gardenTourWide} imgAlt="Priest Kailash leading a garden tour with guests outside the wooden cabins">
        <Jump to="calendar" className="btn-deep"><Icon name="calendar" size={18} />Check availability</Jump>
        <a href={site.whatsappLink("Hello, I'd like to inquire about a private retreat at Mount Kailash.")} target="_blank" rel="noreferrer" className="btn-line"><WhatsAppIcon size={18} />Design a private retreat</a>
      </PageHero>

      <div className="border-b border-line bg-paper py-5">
        <div className="wrap flex flex-wrap gap-x-8 gap-y-2 text-[16px] text-moss">
          {["Venue: Soufrière, Saint Lucia", "Guided by Priest Kailash", "Airport transfers included", group?.max_capacity ? `Groups of up to ${group.max_capacity}` : "Small groups"].map((x, i) => <span key={x} className="inline-flex items-center gap-2"><Dot color={["#0F7F93", "#E08A2E", "#2F7D3A", "#6A4BA8"][i]} size={9} />{x}</span>)}
        </div>
      </div>

      {/* direct answer */}
      <section className="wrap py-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <p className="eyebrow m-0 pt-3" style={{ color: C.ink }}>What is a Mount Kailash healing retreat?</p>
          <p className="m-0 text-[clamp(20px,2.6vw,36px)] leading-[1.35] tracking-[-0.01em]">A seven-night wellness stay at our rainforest venue in Soufrière, in the volcanic south-west of Saint Lucia. Guests follow a guided traditional wellness medicine protocol with daily herbal feasts, steams, plant walks and a one-to-one consultation with Rt. Hon. Priest Kailash K. Leonce, paced for first-timers and seasoned wellness travellers alike.</p>
        </Reveal>
      </section>

      {/* two paths, two colours */}
      <section className="wrap pb-20" aria-labelledby="paths">
        <SectionHead kicker="Choose your path" title={<span id="paths">Group or private: each has its own colour</span>} lede="Whether you seek community connection or private renewal, there's a retreat designed for you." c={C} />
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            { c: GROUP, kicker: "Group experience", title: group?.name ?? "The 7-day immersion", text: "Join a curated group of wellness seekers for guided healing, learning, and connection. Fixed dates with full programming.", price: group?.base_price_usd ? `${usd(group.base_price_usd)} per person` : "", sub: `${group?.min_nights ?? 7} nights · up to ${group?.max_capacity ?? 10} guests`, includes: group?.includes ?? [], cta: <Jump to="calendar" className="btn text-white" style={{ background: GROUP.solid }}>See group dates<Icon name="arrow" size={18} /></Jump>, img: sm(media.symposiumTentStage) },
            { c: SOLO, kicker: "Private experience", title: solo?.name ?? "Your personal sanctuary", text: "Custom dates and personalised attention. Ideal for couples, friends, or solo travellers seeking privacy and flexibility.", price: solo?.base_price_usd ? `From ${usd(Math.min(...tiers.map(tierRate), solo.base_price_usd))} per night` : "", sub: `${solo?.min_nights ?? 3} to ${solo?.max_nights ?? 14} nights · longer stays cost less per night`, includes: solo?.includes ?? [], cta: <Link to={`/retreats/book/${solo?.slug ?? "solo-detox"}?nights=7`} className="btn text-white" style={{ background: SOLO.solid }}>Plan a private stay<Icon name="arrow" size={18} /></Link>, img: sm(media.coconutMilkWoodfire) },
          ].map((p, i) => (
            <Reveal key={p.kicker} delay={i * 0.08}>
              <article className="lift flex h-full flex-col overflow-hidden rounded-[30px]" style={{ background: p.c.tint }}>
                <div className="zoom aspect-[16/8] overflow-hidden"><img src={p.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
                <div className="flex flex-col gap-4 p-7 sm:p-9">
                  <span className="chip" style={{ color: p.c.ink, borderColor: p.c.ink }}>{p.kicker}</span>
                  <h3 className="m-0 text-[clamp(30px,3vw,42px)] font-normal leading-[1.02] tracking-[-0.02em]">{p.title}</h3>
                  <p className="m-0 text-[17px] leading-relaxed text-moss">{p.text}</p>
                  <div className="flex flex-col"><span className="text-[26px] leading-tight sm:text-[30px]">{p.price}</span><span className="text-[15px] text-muted">{p.sub}</span></div>
                  <ul className="m-0 grid list-none gap-x-6 gap-y-2 p-0 sm:grid-cols-2">
                    {p.includes.map((x) => <li key={x} className="flex gap-2 text-[16px]"><Icon name="check" size={18} className="mt-0.5 flex-none" stroke={2.2} />{x}</li>)}
                  </ul>
                  <div className="pt-2">{p.cta}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* where you stay + essentials */}
      <section className="wrap pb-20" aria-labelledby="stay-h">
        <SectionHead kicker="Where you stay" title={<span id="stay-h">The venue, the rooms and the facts</span>} c={C}
          lede={<>Retreats are held at our rainforest venue in <b className="font-medium">{retreatTerms.venue.replace(/ \(.*\)$/, "")}</b>. Our registered centre and office is in {retreatTerms.office.replace(/ \(.*\)$/, "")}. They are two different places.</>} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { src: shownFood?.image_url ?? sm(media.kitchenChefsPatties), alt: "A retreat meal", label: "Dining" },
            { src: sm(media.gardenTourAlt), alt: "Guests gathered outside the cabins", label: "Shared spaces" },
          ].map((x) => (
            <figure key={x.label} className="relative m-0 aspect-[4/5] overflow-hidden rounded-[22px]" style={{ background: C.tint }}>
              <img src={x.src} alt={x.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[14px] font-medium">{x.label}</figcaption>
            </figure>
          ))}
          <div className="col-span-2 flex flex-col justify-center gap-3 rounded-[22px] p-6" style={{ background: C.tint }}>
            <span className="eyebrow" style={{ color: C.ink }}>Photos coming soon</span>
            <p className="m-0 text-[20px] leading-snug">Photos of bedrooms, bathrooms, dining and shared spaces coming soon.</p>
            <p className="m-0 text-[15px] text-moss">Group guests share traditional accommodation; private guests have a rainforest cabin. Ask us on WhatsApp for current photos.</p>
          </div>
        </div>

        <dl className="m-0 mt-10 grid gap-px overflow-hidden rounded-[26px] bg-line sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["Venue", retreatTerms.venue],
            ["Office", retreatTerms.office],
            ["Group dates", groupDates.length ? groupDates.slice(0, 3).map((d) => `${fmtDate(d.start_date, { day: "numeric", month: "short" })} to ${fmtDate(d.end_date, { day: "numeric", month: "short", year: "numeric" })}`).join(" · ") : "Group dates coming soon. Private stays run on dates you choose."],
            ["Capacity", `Group immersion: up to ${group?.max_capacity ?? "—"} guests. Private stay: up to ${solo?.max_capacity ?? "—"} guests.`],
            ["Arrival", retreatTerms.arrival],
            ["Deposit", retreatTerms.deposit],
            ["Cancellation", retreatTerms.cancellation],
            ["Tailored to you", retreatTerms.tailoring],
            ["Included", Array.from(new Set([...(group?.includes ?? []), ...(solo?.includes ?? [])])).slice(0, 8).join(" · ") || "Listed with each retreat above."],
          ] as [string, string][]).map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1.5 bg-white p-5">
              <dt className="eyebrow" style={{ color: C.ink }}>{k}</dt>
              <dd className="m-0 text-[16px] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* journey tiles */}
      <section className="bg-white py-20">
        <div className="wrap">
          <SectionHead kicker="Your transformation journey" title="Every day nourishes body, mind and spirit" c={C} />
          <ColourTiles items={[
            { c: palette("#2F7D3A"), kicker: "Learn", icon: "leaf", title: "Wellness medicine workshops", body: "Harvest herbs and learn traditional preparation methods passed down through generations." },
            { c: palette("#6A4BA8"), kicker: "Heal", icon: "user", title: "Personal wellness sessions", body: "One-on-one time with Priest Kailash to develop your personalised wellness approach." },
            { c: palette("#E08A2E", 0.22), kicker: "Nourish", icon: "sun", title: "Plant-based cuisine", body: "Ital Caribbean meals cooked over a wood fire." },
            { c: palette("#0F7F93"), kicker: "Explore", icon: "mountain", title: "Tropical rainforest", body: "Guided walks through lush trails, Sulphur Springs visits, and breathtaking Piton views." },
            { c: palette("#B83A6F"), kicker: "Rest", icon: "clock", title: "Traditional accommodation", body: "Comfortable lodging nestled in nature. Sleep to the sounds of the rainforest." },
            { c: palette("#A87A0C", 0.22), kicker: "Integrate", icon: "bag", title: "Take-home practices", body: "Leave with protocols, formulations, and practices to continue your transformation at home." },
          ]} />
        </div>
      </section>

      {/* host */}
      <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ background: C.tint }}>
            <img src={liveAssets.priestKailashHost} alt="Rt Hon Priest Kailash K Leonce" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <span className="absolute -bottom-5 right-5 rounded-full px-5 py-3 text-[15px] text-white shadow-lg" style={{ background: C.solid }}>Meet your host</span>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>Traditional wisdom keeper</span>
          <h2 className="h-lg m-0">Rt. Hon. Priest Kailash K. Leonce</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Priest Kailash welcomes people from around the world into the rainforest of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature.</p>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Whether guiding a group through a morning herb harvest or sitting with you one-on-one, his warmth and knowledge make every guest feel at home in the healing process.</p>
        </Reveal>
      </section>

      {/* food strip */}
      <section className="bg-deep py-20 text-cream">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-4">
            <span className="eyebrow text-[#9fd8e3]">The kitchen</span>
            <h2 className="h-lg m-0">Two herbal feasts a day, cooked over wood fire</h2>
          </div>
          <p className="m-0 max-w-[420px] text-[17px] leading-relaxed text-[#d7e2da]">All meals are plant-based (ital), cooked in the open-air kitchen.</p>
        </div>
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-5 sm:px-8 lg:px-12">
          {[
            [media.coconutMilkWoodfire, "Coconut milk poured into a skillet over a wood fire"],
            [media.chefFoldingPatties, "The chef folding patties in the open-air kitchen"],
            [media.skilletWoodfire, "Tomatoes and herbs stirred over the fire"],
            [media.quinoaDalCallaloo, "Turmeric quinoa, dal and callaloo"],
            [media.trayOfPatties, "A tray of golden baked patties"],
            [media.splitPeaPot, "A pot of yellow split peas with bay leaves"],
          ].map(([src, alt], i) => (
            <figure key={src} className="zoom relative m-0 aspect-[3/4] w-[72vw] max-w-[340px] flex-none snap-start overflow-hidden rounded-[24px]" style={{ marginTop: i % 2 ? 40 : 0 }}>
              <img src={sm(src)} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </figure>
          ))}
        </div>
      </section>

      {/* gallery */}
      {gallery.length > 0 && (
        <section className="wrap py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHead kicker="Life at the retreat" title="Glimpses of connection, healing, food and nature" c={C} className="!mb-0" />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery filter">
              {["all", ...cats].map((t) => (
                <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t} className="min-h-[44px] rounded-full border-[1.5px] px-4 text-[15px] transition-colors"
                  style={{ borderColor: C.solid, background: tab === t ? C.solid : "#fff", color: tab === t ? "#fff" : C.ink }}>{t === "all" ? "All" : catLabel[t] ?? t}</button>
              ))}
            </div>
          </div>
          <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
            {shownGallery.map((g, i) => (
              <figure key={g.id} className={`zoom pop relative m-0 overflow-hidden rounded-[22px] ${i === 0 || i === 3 ? "row-span-2" : ""}`} style={{ background: C.tint, animationDelay: `${i * 40}ms` }}>
                <img src={g.image_url} alt={String(g.title ?? "Retreat moment")} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* videos */}
      {videos.length > 0 && (
        <section className="wrap pb-20">
          <div className="grid gap-4 md:grid-cols-2">
            {videos.map((v) => {
              const s = streamId(v.video_url), y = ytId(v.video_url);
              const thumb = s ? `https://cdn-cf-east.streamable.com/image/${s}.jpg` : y ? `https://i.ytimg.com/vi/${y}/hqdefault.jpg` : null;
              const src = s ? `https://streamable.com/e/${s}?autoplay=1` : y ? `https://www.youtube.com/embed/${y}?autoplay=1` : v.video_url;
              return (
                <button key={v.id} type="button" onClick={() => setVideo({ src, title: String(v.title ?? "Retreat video").trim() })} className="zoom group relative aspect-video overflow-hidden rounded-[26px] text-left" style={{ background: C.solid }}>
                  {thumb && <img src={thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />}
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute left-6 top-6 grid h-16 w-16 place-items-center rounded-full bg-cream text-deep transition-transform group-hover:scale-110"><Icon name="play" size={24} /></span>
                  <span className="absolute bottom-6 left-6 text-[24px] text-white">{String(v.title ?? "").trim()}</span>
                </button>
              );
            })}
          </div>
          <a href="https://www.tiktok.com/@tishwonders" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[16px] text-moss underline">See a solo retreat through a guest’s eyes: @tishwonders on TikTok<Icon name="external" size={16} /></a>
        </section>
      )}
      {video && <VideoModal src={video.src} title={video.title} onClose={() => setVideo(null)} />}

      <Calendar groupDates={groupDates} groupSlug={group?.slug ?? "group-immersion"} soloSlug={solo?.slug ?? "solo-detox"} groupPrice={group?.base_price_usd ?? 3000} tiers={tiers} />

      <Faq items={RETREAT_FAQ} c={C} title="Everything you need to know" />
    </>
  );
}

/* ---------- availability calendar ---------- */
function Calendar({ groupDates, groupSlug, soloSlug, groupPrice, tiers }: { groupDates: ReturnType<typeof useRetreatDates>; groupSlug: string; soloSlug: string; groupPrice: number; tiers: ReturnType<typeof useSoloTiers> }) {
  const [mode, setMode] = useState<"solo" | "group">("solo");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const P = mode === "solo" ? SOLO : GROUP;

  const days = useMemo(() => {
    const first = new Date(month); const pad = first.getDay();
    const n = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(pad).fill(null), ...Array.from({ length: n }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))] as (Date | null)[];
  }, [month]);
  const nights = start && end ? Math.round((+end - +start) / 86400000) : 0;
  const price = soloPrice(nights, tiers);
  const pick = (d: Date) => {
    if (!start || (start && end) || d <= start) { setStart(d); setEnd(null); return; }
    setEnd(d);
  };
  const inRange = (d: Date) => start && end && d >= start && d <= end;
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  return (
    <section id="calendar" className="wash scroll-mt-24 py-20" style={{ background: P.tint }}>
      <div className="wrap">
        <SectionHead kicker="Check availability" title="Pick your dates, see your price" lede={`Select your dates to see the price. ${retreatTerms.deposit}`} c={P} />
        <div role="group" aria-label="Retreat type" className="mb-8 inline-flex rounded-full bg-white p-1.5">
          {(["solo", "group"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setStart(null); setEnd(null); }}
              className="min-h-[44px] rounded-full px-5 text-[16px] transition-colors" style={{ background: mode === m ? (m === "solo" ? SOLO.solid : GROUP.solid) : "transparent", color: mode === m ? "#fff" : "#193325" }}>
              {m === "solo" ? "Private retreat" : "Group immersion"}
            </button>
          ))}
        </div>

        {mode === "group" && groupDates.length === 0 ? (
          <div className="fade grid gap-6 rounded-[28px] bg-white p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="flex flex-col gap-3">
              <p className="m-0 text-[clamp(28px,3vw,40px)] leading-tight">Group dates coming soon</p>
              <p className="m-0 text-[18px] leading-relaxed text-moss">We’re finalising our upcoming group retreat schedule. Reach out to be first to know, or plan a private stay on dates that suit you.</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href={site.whatsappLink("Hello, I'd like to be notified when group retreat dates are available.")} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: GROUP.solid }}><WhatsAppIcon size={18} />Get notified on WhatsApp</a>
              <button type="button" onClick={() => setMode("solo")} className="btn-line">Plan a private stay instead</button>
            </div>
          </div>
        ) : mode === "group" ? (
          <ul className="fade m-0 grid list-none gap-3 p-0 md:grid-cols-2">
            {groupDates.map((d) => {
              const left = (d.spots_total ?? 0) - (d.spots_booked ?? 0);
              return (
                <li key={d.id} className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-white p-6">
                  <span className="flex flex-col gap-1"><span className="text-[22px]">{fmtDate(d.start_date, { day: "numeric", month: "short" })} to {fmtDate(d.end_date)}</span><span className="text-[15px] text-muted">{usd(d.price_override_usd ?? groupPrice)} per person · {left > 0 ? `${left} spots left` : "Full"}</span></span>
                  <Link to={`/retreats/book/${groupSlug}?date=${d.id}`} className="btn text-white" style={{ background: GROUP.solid }}>Book these dates</Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="fade grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[28px] bg-white p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={month <= new Date(today.getFullYear(), today.getMonth(), 1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand disabled:opacity-30" aria-label="Previous month"><Icon name="back" /></button>
                <span className="text-[20px]" aria-live="polite">{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</span>
                <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand" aria-label="Next month"><Icon name="arrow" /></button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-[13px] text-muted">{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <span key={d} className="py-1">{d}</span>)}</div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((d, i) => {
                  if (!d) return <span key={i} />;
                  const past = d <= today;
                  const sel = (start && +d === +start) || (end && +d === +end);
                  const mid = inRange(d) && !sel;
                  return (
                    <button key={i} type="button" disabled={past} onClick={() => pick(d)} aria-pressed={!!sel} aria-label={d.toDateString()}
                      className="aspect-square min-h-[40px] rounded-[12px] text-[15px] tabular-nums transition-colors disabled:text-deep/25"
                      style={{ background: sel ? P.solid : mid ? P.tint : past ? "transparent" : "#F7F4EF", color: sel ? "#fff" : undefined }}>{d.getDate()}</button>
                  );
                })}
              </div>
              <p className="m-0 mt-4 text-[14px] text-muted">Click a start date, then an end date. Private stays run {tiers[0]?.min_nights ?? 3} to 14 nights.</p>
            </div>
            <aside className="flex flex-col gap-4 rounded-[28px] bg-deep p-7 text-cream">
              <span className="text-[22px]">Your selection</span>
              <dl className="m-0 grid grid-cols-2 gap-y-2 text-[16px]">
                <dt className="text-[#c9d6ce]">Check-in</dt><dd className="m-0 text-right">{start ? fmtDate(iso(start), { day: "numeric", month: "short", year: "numeric" }) : "—"}</dd>
                <dt className="text-[#c9d6ce]">Check-out</dt><dd className="m-0 text-right">{end ? fmtDate(iso(end), { day: "numeric", month: "short", year: "numeric" }) : "—"}</dd>
                <dt className="text-[#c9d6ce]">Nights</dt><dd className="m-0 text-right">{nights || "—"}</dd>
              </dl>
              <div className="flex items-center justify-between"><span className="text-[#c9d6ce]">Guests</span>
                <span className="inline-flex items-center rounded-full bg-cream text-deep">
                  <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="grid h-10 w-10 place-items-center" aria-label="One fewer guest"><Icon name="minus" size={16} /></button>
                  <span className="min-w-[22px] text-center">{guests}</span>
                  <button type="button" onClick={() => setGuests(Math.min(3, guests + 1))} className="grid h-10 w-10 place-items-center" aria-label="One more guest"><Icon name="plus" size={16} /></button>
                </span>
              </div>
              <span className="h-px bg-cream/20" />
              {price ? (
                <>
                  <span className="text-[15px] text-[#c9d6ce]">{usd(price.nightly)} × {nights} nights × {guests} guest{guests > 1 ? "s" : ""}{price.discount ? ` · ${price.discount}% extended stay saving` : ""}</span>
                  <span className="flex justify-between text-[26px]"><span>Total</span><span>{usd(price.total * guests)}</span></span>
                  <span className="text-[15px] text-[#c9d6ce]">50% deposit due now: {usd(price.total * guests / 2)}</span>
                  <Link to={`/retreats/book/${soloSlug}?nights=${nights}&start=${start ? iso(start) : ""}&guests=${guests}`} className="btn min-h-[52px] bg-cream text-deep hover:bg-white">Book: pay in full or 50% deposit</Link>
                </>
              ) : (
                <p className="m-0 text-[16px] leading-relaxed text-[#c9d6ce]">{nights && nights < 3 ? "Private stays start at three nights." : "Choose your dates to see the price."}</p>
              )}
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[14px] text-[#c9d6ce]">
                {tiers.map((t) => <li key={t.id} className="flex justify-between"><span>{t.min_nights}–{t.max_nights} nights</span><span>{usd(tierRate(t))} / night{tierDiscount(t) ? ` (${tierDiscount(t)}% off)` : ""}</span></li>)}
              </ul>
              <a href={site.whatsappLink(start && end ? `Hello, I'm interested in booking a private retreat from ${start.toDateString()} to ${end.toDateString()} for ${guests} guest(s). Can you provide more details?` : "Hello, I'm interested in a private retreat. Can you help me find available dates?")} target="_blank" rel="noreferrer" className="btn border border-cream/30 text-cream hover:bg-cream/10"><WhatsAppIcon size={18} />Coordinate on WhatsApp</a>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
