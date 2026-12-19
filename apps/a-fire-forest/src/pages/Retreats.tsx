import { useState } from "react";
import { Link } from "react-router-dom";
import { useRetreatDates, useRetreatGallery, useRetreatTypes, useRetreatVideos, useSoloTiers } from "@shared/lib/data";
import { media, site, sm } from "@shared/lib/site";
import { retreatTerms } from "@shared/lib/policy";
import { Btn, Eyebrow, Faq, FireBackdrop, PreviewDone, Reveal, Ticks, Words, fmtDate, isEmail, Field, useTitle } from "../lib/ui";
import { retreatFaqs } from "../lib/content";
import { discount, nightly, soloPrice, streamableId } from "../lib/retreat";
import { IArrow, ICalendar, IPin, IPlay, IShield, ISpark, ITruck, IWhatsApp } from "../lib/icons";

const JOURNEY = [
  ["Learn", "Wellness medicine workshops", "Harvest herbs from organically mineral rich soil and learn traditional preparation methods passed down through generations."],
  ["Heal", "Personal wellness sessions", "One-on-one time with Priest Kailash to develop your personalized wellness approach."],
  ["Nourish", "Plant-based cuisine", "Farm-to-table Caribbean meals made with ingredients grown in our organically mineral rich soil gardens."],
  ["Explore", "Tropical rainforest", "Guided walks through lush trails, Sulphur Springs visits, and breathtaking Piton views."],
  ["Rest", "Traditional accommodations", "Comfortable lodging nestled in nature — sleep to the sounds of the rainforest."],
  ["Integrate", "Take-home practices", "Leave with protocols, formulations, and practices to continue your transformation at home."],
];

function QuickConsult() {
  const [f, setF] = useState({ name: "", email: "", note: "" });
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  if (sent) return <PreviewDone title="Next: choose a time" onReset={() => setSent(false)}>On the live site this carries your details into the consultation calendar. <Link to="/consultations" className="link-u text-cream">Open the booking calendar</Link></PreviewDone>;
  const e = { name: f.name.trim() ? "" : "Please enter your name.", email: isEmail(f.email) ? "" : "Enter a valid email address." };
  return (
    <form noValidate onSubmit={(x) => { x.preventDefault(); setTried(true); if (!e.name && !e.email) setSent(true); }} className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2"><span className="rounded-full bg-ember px-5 py-2.5 text-[16px] text-coal">Online</span><span className="rounded-full border border-line2 px-5 py-2.5 text-[16px] text-ash">30–45 minutes, one to one</span></div>
      <Field label="Your name" error={tried && e.name}><input className="field" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} aria-invalid={!!(tried && e.name)} /></Field>
      <Field label="Email" error={tried && e.email}><input className="field" type="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!(tried && e.email)} /></Field>
      <Field label="What would you like help with?"><textarea rows={4} className="field" value={f.note} onChange={(x) => setF({ ...f, note: x.target.value })} /></Field>
      <button type="submit" className="btn-cream min-h-[54px] rounded-full text-[17px] font-medium">Pick a time</button>
    </form>
  );
}

export default function Retreats() {
  useTitle("7-Day Wellness Retreats in Saint Lucia | Mount Kailash", "Immersive 7-day wellness retreats in the hills of Saint Lucia: herbal feasts, bush-medicine protocols and consultations.");
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const gallery = useRetreatGallery().filter((g) => (g as { category?: string }).category !== "other");
  const videos = useRetreatVideos();
  const group = types.find((t) => t.slug === "group-immersion");
  const solo = types.find((t) => t.slug === "solo-detox");
  const groupDates = dates.filter((d) => d.retreat_type_id === group?.id);
  const [pick, setPick] = useState<"group" | "solo">("group");
  const [nights, setNights] = useState(7);
  const [dateId, setDateId] = useState<string | null>(null);
  const sp = soloPrice(nights, tiers);
  const sel = pick === "group" ? group : solo;
  const chosenDate = groupDates.find((d) => d.id === dateId) ?? groupDates[0];

  return (
    <>
      <section className="relative flex min-h-[max(620px,92svh)] flex-col overflow-hidden lg:min-h-[760px]">
        <FireBackdrop src={media.gardenTourWide} alt="Priest Kailash leading a group outside the wooden cabins" heat={false} variant={2} eager
          overlay="linear-gradient(180deg, rgba(13,18,14,0.6) 0%, rgba(13,18,14,0.1) 30%, rgba(13,18,14,.72) 62%, #0d120e 100%), linear-gradient(90deg, rgba(13,18,14,.55), transparent 70%)" />
        <div className="px-site relative mt-auto max-w-[980px] pb-16 pt-40">
          <Words text="Come and stay on the mountain." className="m-0 mb-6 text-[clamp(54px,8vw,128px)] font-light leading-[0.92] tracking-[-0.035em]" />
          <p className="fade m-0 max-w-[580px] text-[20px] leading-normal text-soft" style={{ animationDelay: "1.2s" }}>For those running on empty. Seven days in the cabins at our rainforest retreat venue in Soufrière, fed from the kitchen and guided by Priest Kailash.</p>
        </div>
      </section>

      {/* choose */}
      <section className="wrap pb-24 pt-16">
        <h2 className="m-0 mb-6 text-[22px] font-normal text-ash">Choose your stay</h2>
        <div className="mb-10 grid gap-4 md:grid-cols-2" role="radiogroup" aria-label="Retreat type">
          {([["group", group, "7", "days", "With the group", "Join a curated group of wellness seekers for guided healing, learning, and connection. Fixed dates with full programming."],
            ["solo", solo, "3–14", "nights", "Just you", "Custom dates and personalized attention in a private rainforest cabin. Ideal for couples, friends, or solo travellers."]] as const).map(([k, t, n, u, kicker, blurb]) => (
            <button key={k} type="button" role="radio" aria-checked={pick === k} onClick={() => setPick(k)}
              className={`flex flex-col items-start gap-2 rounded-[24px] border-2 p-7 text-left transition-colors duration-300 ${pick === k ? "border-ember bg-char" : "border-transparent bg-moss hover:bg-hover"}`}>
              <span className="text-[15px] text-ember">{kicker}</span>
              <span className="flex items-baseline gap-3"><span className="text-[clamp(64px,7vw,96px)] font-light leading-none">{n}</span><span className="text-[20px]">{u}</span></span>
              <span className="text-[24px] font-light">{t?.name}</span>
              <span className="text-[16px] leading-relaxed text-body">{blurb}</span>
            </button>
          ))}
        </div>

        {sel && (
          <div key={pick} className="fade grid gap-10 rounded-[28px] bg-moss p-[clamp(24px,4vw,48px)] lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-5">
              <h3 className="m-0 text-[clamp(32px,3.4vw,44px)] font-light leading-tight">{sel.name}</h3>
              <p className="m-0 text-[18px] leading-relaxed text-body2">{sel.description}</p>
              <p className="m-0 text-[15px] uppercase tracking-[0.14em] text-stone">Included</p>
              <Ticks items={sel.includes ?? []} className="sm:columns-2 sm:block [&>li]:mb-2.5 [&>li]:break-inside-avoid" />
            </div>
            <div className="flex flex-col justify-end gap-5 rounded-[22px] bg-night p-6 sm:p-8">
              {pick === "group" ? (
                <>
                  <div><span className="text-[15px] text-ash">Price per person</span><p className="m-0 text-[48px] font-light leading-tight">US${(chosenDate?.price_override_usd ?? group?.base_price_usd ?? 0).toLocaleString()}</p><span className="text-[15px] text-ash">7 days · up to {group?.max_capacity} guests per group</span></div>
                  {groupDates.length ? (
                    <div className="flex flex-col gap-2"><span className="text-[15px] text-ash">Start dates</span>
                      <div className="flex flex-wrap gap-2">{groupDates.slice(0, 6).map((d) => { const left = (d.spots_total ?? 0) - (d.spots_booked ?? 0); return (
                        <button key={d.id} type="button" onClick={() => setDateId(d.id)} aria-pressed={chosenDate?.id === d.id} disabled={left <= 0} className={`min-h-[48px] rounded-2xl border px-4 py-2 text-left text-[15px] ${chosenDate?.id === d.id ? "border-ember bg-char" : "border-line2"}`}>
                          {fmtDate(d.start_date, { month: "short", day: "numeric" })} – {fmtDate(d.end_date, { month: "short", day: "numeric" })}<span className="block text-[13px] text-stone">{left <= 0 ? "Full" : `${left} places left`}{d.promo_label ? ` · ${d.promo_label}` : ""}</span>
                        </button>); })}</div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-line2 p-5"><p className="m-0 text-[20px] font-light">Group dates coming soon</p><p className="m-0 mt-1 text-[15px] text-ash">We're finalizing our upcoming group retreat schedule. Reach out to be first to know.</p></div>
                  )}
                  {groupDates.length ? <Btn to={`/retreats/book/group-immersion?date=${chosenDate?.id}`} size="lg">Request the 7-day stay</Btn>
                    : <Btn href={site.whatsappLink("Hello, I'd like to be notified when group retreat dates are available.")} ext size="lg" className="w-full !px-5"><IWhatsApp size={20} /> Notify me on WhatsApp</Btn>}
                </>
              ) : (
                <>
                  <label className="flex flex-col gap-3"><span className="flex items-baseline justify-between text-[15px] text-ash">Length of stay<span className="text-[28px] font-light text-cream">{nights} nights</span></span>
                    <input type="range" className="range" min={solo?.min_nights ?? 3} max={solo?.max_nights ?? 14} value={nights} onChange={(e) => setNights(+e.target.value)} />
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-center text-[13px]">{tiers.map((t) => { const on = nights >= t.min_nights && nights <= (t.max_nights ?? 99); return <div key={t.id} className={`rounded-xl border px-2 py-2.5 ${on ? "border-ember text-cream" : "border-line text-stone"}`}>{t.min_nights}–{t.max_nights} nights<br /><span className="text-[16px]">US${nightly(t)}</span>{discount(t) ? <span className="block text-ember">{discount(t)}% off</span> : <span className="block">&nbsp;</span>}</div>; })}</div>
                  <div><span className="text-[15px] text-ash">Total for one guest</span><p className="m-0 text-[48px] font-light leading-tight">{sp ? `US$${sp.total.toLocaleString()}` : "—"}</p><span className="text-[15px] text-stone">{sp ? `US$${sp.rate} a night × ${nights}` : ""}</span></div>
                  {solo?.max_capacity ? <p className="m-0 -mt-2 text-[15px] text-ash">Private cabin · up to {solo.max_capacity} guests</p> : null}
                  <Btn to={`/retreats/book/solo-detox?nights=${nights}`} size="lg">Request {nights} nights</Btn>
                </>
              )}
              <p className="m-0 text-center text-[14px] text-ash">{retreatTerms.deposit}</p>
            </div>
          </div>
        )}
      </section>

      {/* where, rooms and terms (review R1 / R2) */}
      <section className="wrap pb-24" aria-labelledby="stay-h">
        <h2 id="stay-h" className="m-0 mb-8 text-[clamp(40px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">Where you stay</h2>
        <div className="mb-10 grid gap-4 md:grid-cols-2">
          <div className="flex gap-4 rounded-[24px] bg-moss p-6 sm:p-7">
            <IPin size={22} className="mt-1 shrink-0 text-ember" />
            <div><p className="m-0 text-[15px] uppercase tracking-[0.12em] text-ash">Retreat venue</p><p className="m-0 mt-1 text-[22px] font-light leading-snug">{retreatTerms.venue}</p><p className="m-0 mt-2 text-[16px] leading-relaxed text-body">Every group and solo retreat is held here.</p></div>
          </div>
          <div className="flex gap-4 rounded-[24px] bg-moss p-6 sm:p-7">
            <IPin size={22} className="mt-1 shrink-0 text-stone" />
            <div><p className="m-0 text-[15px] uppercase tracking-[0.12em] text-ash">Office and registered address</p><p className="m-0 mt-1 text-[22px] font-light leading-snug">{retreatTerms.office}</p><p className="m-0 mt-2 text-[16px] leading-relaxed text-body">A different place from the retreat venue. Stays do not take place here.</p></div>
          </div>
        </div>
        <div className="grid gap-3.5 md:grid-cols-[1.2fr_1fr]">
          <figure className="ph m-0 overflow-hidden rounded-[24px]">
            <img src={sm(media.gardenTourAlt)} alt="The wooden cabins at the retreat, with a teaching outside" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="bg-moss px-5 py-3 text-[15px] text-body">The cabins, from outside</figcaption>
          </figure>
          <div className="flex flex-col justify-center gap-4 rounded-[24px] border border-dashed border-line2 p-7 sm:p-9" role="note">
            <p className="m-0 text-[15px] uppercase tracking-[0.12em] text-ash">Rooms and spaces</p>
            <p className="m-0 text-[clamp(24px,2.4vw,30px)] font-light leading-snug">Photos of {retreatTerms.photosNeeded.map((x) => x.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")} coming soon.</p>
            <p className="m-0 text-[16px] leading-relaxed text-body">We only show real photographs of the venue. Until these are taken, ask us on WhatsApp and we will send current pictures.</p>
            <a href={site.whatsappLink("Hello, could you send me photos of the retreat rooms, bathrooms, dining and shared spaces?")} target="_blank" rel="noreferrer" className="link-u inline-flex min-h-[44px] w-fit items-center gap-2 text-[16px]"><IWhatsApp size={18} /> Ask for photos</a>
          </div>
        </div>
        <dl className="m-0 mt-10 grid gap-x-10 border-t border-line md:grid-cols-2">
          {([
            [ITruck, "Arrival", retreatTerms.arrival],
            [ICalendar, "Dates", groupDates.length ? `Group retreats run on fixed dates (see above). Solo stays are booked for the dates you choose.` : "Group dates coming soon. Solo stays are booked for the dates you choose."],
            [IShield, "Deposit", retreatTerms.deposit],
            [IShield, "Cancellation", retreatTerms.cancellation],
            [ISpark, "Made around you", retreatTerms.tailoring],
          ] as const).map(([I, t, d]) => (
            <div key={t} className="flex gap-4 border-b border-line py-6">
              <I size={20} className="mt-1 shrink-0 text-ember" />
              <div><dt className="text-[20px] font-light">{t}</dt><dd className="m-0 mt-1 text-[17px] leading-relaxed text-body">{d}</dd></div>
            </div>
          ))}
        </dl>
      </section>

      {/* photo strip */}
      <section className="wrap grid grid-cols-2 gap-3.5 pb-24 lg:grid-cols-4">
        {[[media.chefFoldingPatties, "The kitchen with the rainforest outside"], [media.gardenTourAlt, "A teaching outside the cabins"], [media.quinoaDalCallaloo, "Quinoa, callaloo and dal"], [media.skilletWoodfire, "Cooking over the wood fire"]].map(([s, a], i) => (
          <Reveal key={s} delay={i as 0 | 1 | 2 | 3} className="ph rounded-[20px]"><img src={sm(s)} alt={a} loading="lazy" decoding="async" className="block aspect-[3/4] w-full object-cover" /></Reveal>
        ))}
      </section>

      {/* journey rows */}
      <section className="wrap pb-24">
        <h2 className="m-0 mb-8 text-[clamp(40px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">Every day on the mountain</h2>
        <div className="border-t border-line">
          {JOURNEY.map(([k, t, d]) => (
            <div key={k} className="row grid gap-2 border-b border-line py-7 md:grid-cols-[140px_1.1fr_1fr] md:items-baseline md:gap-8">
              <span className="text-[16px] text-ember">{k}</span>
              <span className="t text-[clamp(28px,3vw,44px)] font-light leading-tight">{t}</span>
              <span className="text-[17px] leading-relaxed text-ash">{d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* host */}
      <section className="bg-moss2 py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[420px_1fr]">
          <Reveal className="ph mx-auto w-full max-w-[420px] rounded-[220px_220px_24px_24px]"><img src={sm(media.healerRootCalabash)} alt="A healer scraping a root into a calabash bowl" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" /></Reveal>
          <div className="flex flex-col gap-5">
            <Eyebrow>Meet your host</Eyebrow>
            <h2 className="m-0 text-[clamp(38px,4.4vw,64px)] font-light leading-none">Rt Hon Priest Kailash K Leonce</h2>
            <blockquote className="m-0 text-[clamp(22px,2.3vw,30px)] font-light leading-snug">“Nature has everything we need to heal. My role is simply to guide you back to that connection.”</blockquote>
            <p className="m-0 text-[18px] leading-relaxed text-body2">For over two decades, Priest Kailash has welcomed people from around the world into the rainforests of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature. Whether guiding a group through a morning herb harvest or sitting with you one-on-one, his warmth and knowledge make every guest feel at home in the healing process.</p>
          </div>
        </div>
      </section>

      {/* life at the retreat */}
      {(gallery.length > 0 || videos.length > 0) && (
        <section className="wrap py-24">
          <h2 className="m-0 mb-2 text-[clamp(36px,4vw,56px)] font-light leading-none">Life at the retreat</h2>
          <p className="m-0 mb-8 text-[18px] text-ash">Glimpses of connection, healing, food, and nature in Saint Lucia.</p>
          <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4">
            {videos.map((v) => { const id = streamableId(v.video_url); return (
              <a key={v.id} href={v.video_url} target="_blank" rel="noreferrer" className="ph group relative row-span-2 overflow-hidden rounded-[20px] bg-moss no-underline">
                {id && <img src={`https://cdn-cf-east.streamable.com/image/${id}.jpg`} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
                <span className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-transparent" />
                <span className="absolute bottom-5 left-5 right-5 flex items-center gap-3"><span className="pulse grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ember text-coal"><IPlay size={18} /></span><span className="text-[20px] font-light">{(v.title ?? "Retreat film").trim()}</span></span>
              </a>); })}
            {gallery.slice(0, 7).map((g, i) => (
              <div key={g.id} className={`ph overflow-hidden rounded-[20px] bg-moss ${i === 0 ? "col-span-2" : ""}`}><img src={g.image_url} alt={String((g as { title?: string }).title ?? "Retreat")} loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
            ))}
          </div>
        </section>
      )}

      <div className="wrap pb-24"><Faq items={retreatFaqs} title="Everything you need to know" /></div>

      {/* consultation */}
      <section id="book" className="bg-moss2 px-site py-24">
        <div className="mx-auto grid max-w-[1248px] gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <img src={sm(media.healerRootCalabash)} alt="" className="h-[140px] w-[140px] rounded-full object-cover object-top" />
            <h2 className="m-0 text-[clamp(40px,4.5vw,64px)] font-light leading-none">Or start with a consultation</h2>
            <p className="m-0 text-[19px] leading-relaxed text-body2">Talk it through with Priest Kailash first: 30 to 45 minutes, one to one, by video, from US$300. In-person consultations happen during a retreat stay.</p>
            <Link to="/consultations" className="group inline-flex min-h-[44px] items-center gap-2 text-[17px] no-underline hover:text-ember">Times, fees and formats <IArrow size={18} className="transition-transform group-hover:translate-x-1" /></Link>
          </div>
          <QuickConsult />
        </div>
      </section>
    </>
  );
}
