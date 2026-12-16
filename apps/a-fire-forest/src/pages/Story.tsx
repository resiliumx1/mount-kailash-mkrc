import { Link } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { ArrowLink, Eyebrow, Reveal, Words, useTitle } from "../lib/ui";
import { IArrow } from "../lib/icons";

const DAY: [string, string, string, string][] = [
  ["Morning", "Herbs cut for the pot", media.handsChoppingChives, "Hands chopping chives on a board"],
  ["Mid-morning", "Teaching outside the cabins", media.gardenTourAlt, "Priest Kailash teaching guests outside the cabins"],
  ["Midday", "Cooking on the wood fire", media.coconutMilkWoodfire, "Coconut milk poured into a pot over the wood fire"],
  ["Lunch", "From the kitchen team", media.kitchenChefsPatties, "The kitchen team with a tray of patties"],
  ["Afternoon", "Plates from the garden", media.quinoaDalCallaloo, "Quinoa, dal and callaloo on a plate"],
  ["Evening", "Talks and reasoning", media.symposiumNightSpeaker, "A speaker addressing the audience at night"],
];

export default function Story() {
  useTitle("Our story | Mount Kailash Rejuvenation Centre", "Nature's answers, from one man's hillside in Saint Lucia.");
  return (
    <>
      <section className="wrap grid items-center gap-12 pb-24 pt-28 lg:grid-cols-2 lg:gap-16 lg:pt-36">
        <div className="relative h-[clamp(440px,70vw,760px)] overflow-hidden rounded-[400px_400px_28px_28px]">
          <img src={media.healerRootCalabash} alt="A healer in a robe and orange headwrap scraping a root into a calabash bowl" className="kb absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 25%" }} fetchPriority="high" />
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>Our story</Eyebrow>
          <Words text="Nature's answers, from one man's hillside." glowLast className="m-0 text-[clamp(52px,6.5vw,104px)] font-light leading-[0.95] tracking-[-0.03em]" />
          <p className="fade m-0 text-[20px] leading-relaxed text-body" style={{ animationDelay: "1.2s" }}>For over two decades, Rt. Hon. Priest Kailash K. Leonce has welcomed people from around the world into the mountains of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature.</p>
          <p className="fade m-0 text-[20px] leading-relaxed text-body" style={{ animationDelay: "1.35s" }}>Today Mount Kailash Rejuvenation Centre, in Marc on the outskirts of Castries, is an apothecary of remedies made by hand, a retreat of cabins and a wood-fire kitchen, a school for herbal physicians, and a private practice for anyone who wants to sit with him one to one.</p>
          <p className="fade m-0 text-[22px] font-light italic text-flame" style={{ animationDelay: "1.5s" }}>{site.tagline}.</p>
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4">
          <Reveal as="h2" className="m-0 text-[clamp(40px,4.5vw,68px)] font-light tracking-[-0.02em]">A day on the mountain</Reveal>
          <span className="text-[15px] text-ash">Scroll sideways</span>
        </div>
        <div className="no-scrollbar -mx-[var(--pad)] flex snap-x snap-mandatory scroll-px-[var(--pad)] gap-4 overflow-x-auto px-[var(--pad)] pb-3" tabIndex={0} aria-label="A day on the mountain, photo strip">
          {DAY.map(([t, c, src, alt]) => (
            <figure key={t} className="ph m-0 flex w-[clamp(260px,26vw,360px)] shrink-0 snap-start flex-col gap-3">
              <div className="overflow-hidden rounded-[20px]"><img src={sm(src)} alt={alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" /></div>
              <figcaption><span className="text-ember">{t}</span><br /><span className="text-[24px] font-light">{c}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-moss2 px-site py-24">
        <div className="mx-auto max-w-[1248px]">
          <Reveal as="h2" className="m-0 mb-3 text-[clamp(40px,4.5vw,68px)] font-light tracking-[-0.02em]">Caribbean Wellness Saint Lucia 2026</Reveal>
          <p className="m-0 mb-8 text-[19px] text-body">The symposium: <em className="text-flame">Love the life you live.</em> Speakers, healers and guests under the tent in Saint Lucia.</p>
          <div className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:auto-rows-[260px] sm:grid-cols-2 lg:grid-cols-3">
            <div className="ph overflow-hidden rounded-[20px] sm:row-span-2"><img src={sm(media.symposiumTentStage)} alt="Two speakers on the symposium stage under the tent" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
            <div className="ph overflow-hidden rounded-[20px]"><img src={sm(media.symposiumElderSpeaker)} alt="A speaker in an orange turban with a microphone" loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: "50% 25%" }} /></div>
            <Link to="/webinars" className="card flex flex-col justify-between rounded-[20px] bg-night p-7 no-underline">
              <span className="text-[28px] font-light leading-tight">Hear the teaching for yourself</span>
              <span className="flex items-center gap-3 text-[17px]"><span aria-hidden="true" className="pulse grid h-12 w-12 place-items-center rounded-full bg-ember text-coal"><svg width="18" height="18" viewBox="0 0 18 18"><path d="M5 3l10 6-10 6z" fill="currentColor" /></svg></span>Free webinars</span>
            </Link>
            <div className="ph overflow-hidden rounded-[20px] sm:col-span-2"><img src={sm(media.symposiumNightSpeaker)} alt="A speaker addressing the audience at the evening session" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-4 py-24 md:grid-cols-2">
        <Link to="/school" className="card flex flex-col gap-3.5 rounded-[28px] bg-moss p-9 no-underline">
          <span className="text-[36px] font-light">Herbal Physician School</span>
          <span className="text-[18px] leading-relaxed text-body">Train with Priest Kailash: live online theory, then hands-on practice in Saint Lucia. Next cohort: dates on enquiry.</span>
          <span className="mt-auto inline-flex items-center gap-2 text-ember">About the school <IArrow size={18} /></span>
        </Link>
        <Link to="/retreats" className="card flex flex-col gap-3.5 rounded-[28px] bg-ember p-9 text-coal no-underline hover:text-coal">
          <span className="text-[36px] font-light">Come and stay</span>
          <span className="text-[18px] leading-relaxed">A seven-day group immersion, or a solo detox stay of 3 to 14 nights in the cabins.</span>
          <span className="mt-auto inline-flex items-center gap-2 font-medium">See the stays <IArrow size={18} /></span>
        </Link>
      </section>
      <div className="wrap -mt-12 pb-20"><ArrowLink to="/consultations">Or book a consultation with Priest Kailash</ArrowLink></div>
    </>
  );
}
