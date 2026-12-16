import { useState } from "react";
import { liveAssets, site } from "@shared/lib/site";
import { Btn, Checkbox, Eyebrow, Faq, Field, FireBackdrop, PreviewDone, PreviewRibbon, Reveal, Ticks, Words, isEmail, useTitle, scrollBehavior } from "../lib/ui";
import { wholesaleFaqs } from "../lib/content";
import { IArrow, IClock, IShield, ITruck, IWhatsApp } from "../lib/icons";

const WA = site.whatsappLink("Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?");
const PROBLEMS = [
  { p: "Not knowing the source", s: "Single-origin Saint Lucian herbs, prepared by the Mount Kailash team. Ask for a sample before you commit.", img: liveAssets.bushMedicineBasket, I: IShield },
  { p: "Chasing paperwork", s: "Ask for compliance documents in the enquiry form and the team tells you what is available for your products.", img: liveAssets.bottleLineupWholesale, I: IClock },
  { p: "Unclear shipping costs", s: "Freight is quoted per shipment, by destination and volume, before you order.", img: liveAssets.miamiWarehouse, I: ITruck },
];
const CATS = [
  { t: "Ocean botanicals", img: liveAssets.oceanBotanicals, items: ["Golden seamoss and bladderwrack", "Full spectrum sea capsules", "Handcrafted seamoss soaps"] },
  { t: "Traditional wellness medicine", img: liveAssets.bushMedicineBasket, items: ["Soursop leaves, whole and powder", "Guinea hen weed (Anamu)", "Gully root, blue vervaine, cassia"] },
  { t: "Clinical formulations", img: liveAssets.bottleLineupWholesale, items: ["The Answer", "Prosperity, for men's vitality", "Feminine balance, gut balance, nerve tonic"] },
  { t: "Single herbs and teas", img: liveAssets.herbProcessing, items: ["Vervine and bitter melon", "Red raspberry leaf, patchouli", "Wellness tea blends"] },
];
const STEPS = [
  ["Tell us your needs", "A short conversation to understand your products and volume."],
  ["Receive a custom quote", "Pricing and availability built around your volume."],
  ["Approve a sample", "Request a sample and evaluate it before you commit."],
  ["Delivery", "Shipped from Saint Lucia, with freight quoted for your order."],
];
const TYPES = ["Wellness clinic / practitioner", "Herbal apothecary / store", "Retail boutique / brick and mortar", "E-commerce / online retail", "White label / private brand", "Distributor / reseller", "Other"];
const VOLUMES = ["Sample / trial order", "Under 50 units / month", "50–200 units / month", "200–1,000 units / month", "1,000+ units / month", "Not sure yet"];
/** What the enquiry is about. Links on this page open the form with one of these already chosen (review L5 / L7). */
const REQUESTS = ["Wholesale quote", "Wholesale catalogue", "Bulk pricing", "Compliance documents", "Sample request", "Shipping information", "Private label / custom formulation"];
const INTERESTS = ["The Answer", "Kingly tea bundle", "Anamu (Foy Duran)", "Blue vervaine", "Soursop leaves", "Full catalogue", "White label / custom formulation"];

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals | Mount Kailash", "Single-origin Saint Lucia botanicals, tinctures and sea moss for clinics, practitioners and retailers.");
  const [f, setF] = useState({ req: REQUESTS[0], name: "", email: "", type: "", volume: "", note: "", ok: false });
  const [picked, setPicked] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const e = { name: f.name.trim().length > 1 ? "" : "Enter your business or practice name.", email: isEmail(f.email) ? "" : "Enter a valid email address.", type: f.type ? "" : "Choose your business type.", note: f.note.trim().length > 4 ? "" : "Tell us a little about what you need." };
  const toForm = (req?: string) => {
    if (req) setF((x) => ({ ...x, req }));
    if (req) setDone(false);
    document.getElementById("quote")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
  };

  return (
    <>
      <section className="relative flex min-h-[88svh] items-end overflow-hidden pb-20 pt-36">
        <FireBackdrop src={liveAssets.wholesaleWarehouseHero} alt="" eager heat={false} overlay="linear-gradient(180deg, rgba(13,18,14,.75) 0%, rgba(13,18,14,.55) 40%, #0d120e 100%)" />
        <div className="wrap relative flex w-full flex-col gap-6">
          <Eyebrow>Wholesale · Caribbean botanicals</Eyebrow>
          <h1 className="sr-only">Wholesale Caribbean botanicals and wellness medicine supplier</h1>
          <Words as="p" text="Eliminate batch variability." glowLast className="m-0 max-w-5xl text-[clamp(52px,7.5vw,120px)] font-light leading-[0.92] tracking-[-0.03em]" />
          <p className="fade m-0 max-w-2xl text-[20px] leading-relaxed text-cream" style={{ animationDelay: "1s" }}>Single-origin Saint Lucian botanicals for clinics, practitioners and retailers, quoted for your volume.</p>
          <div className="fade flex flex-wrap gap-3" style={{ animationDelay: "1.2s" }}>
            <Btn onClick={() => toForm("Wholesale quote")} size="lg">Request a quote</Btn>
            <Btn href={WA} ext v="ghost" size="lg"><IWhatsApp size={20} /> Speak with our sourcing team</Btn>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[16px] text-cream">
            {([["Request the wholesale catalogue", "Wholesale catalogue"], ["Compliance docs", "Compliance documents"], ["Sample request", "Sample request"], ["Shipping info", "Shipping information"]] as const).map(([l, r]) => (
              <button key={l} type="button" onClick={() => toForm(r)} className="link-u inline-flex min-h-[44px] items-center gap-1.5">{l} <IArrow size={16} /></button>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal as="h2" className="m-0 text-[clamp(34px,3.6vw,52px)] font-light leading-tight">What does Mount Kailash wholesale offer?</Reveal>
        <Reveal delay={1} as="p" className="m-0 text-[clamp(20px,1.8vw,24px)] font-light leading-relaxed text-soft">Single-origin Caribbean botanicals from Saint Lucia: herbal tinctures, syrups, capsules, teas and selected raw herbs, for clinics, practitioners and wellness retailers. Pricing scales with volume, and each quote is written for your own product mix.</Reveal>
      </section>

      <section className="wrap pb-24">
        <h2 className="m-0 mb-10 text-[clamp(36px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">Your sourcing problems, <span className="text-flame">solved.</span></h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PROBLEMS.map(({ p, s, img, I }, i) => (
            <Reveal key={p} delay={(i + 1) as 1 | 2 | 3} className="card ph flex flex-col overflow-hidden rounded-[28px] bg-moss">
              <div className="overflow-hidden"><img src={img} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" style={{ background: "#1d2a1f" }} /></div>
              <div className="flex flex-col gap-3 p-7">
                <span className="text-[14px] uppercase tracking-[0.12em] text-stone">The problem</span>
                <span className="text-[26px] font-light leading-tight">{p}</span>
                <span className="mt-2 flex items-center gap-2 text-[14px] uppercase tracking-[0.12em] text-ember"><I size={16} /> Our answer</span>
                <span className="text-[17px] leading-relaxed text-body">{s}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-moss2 px-site py-24">
        <div className="mx-auto max-w-[1248px]">
          <Eyebrow>Product categories</Eyebrow>
          <h2 className="m-0 mb-10 mt-3 text-[clamp(36px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">Sourced at origin.</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATS.map((c, i) => (
              <Reveal key={c.t} delay={(i % 4) as 0 | 1 | 2 | 3} className="card ph flex flex-col overflow-hidden rounded-[24px] bg-night">
                <div className="overflow-hidden"><img src={c.img} alt="" loading="lazy" decoding="async" className="aspect-square w-full object-cover" style={{ background: "#161d17" }} /></div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="text-[24px] font-light leading-tight">{c.t}</span>
                  <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[16px] text-ash">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <button type="button" onClick={() => toForm("Wholesale quote")} className="link-u mt-auto w-fit min-h-[44px] pt-2 text-[16px]">Request a quote</button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="m-0 mb-10 mt-3 text-[clamp(36px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">From first call to first delivery.</h2>
        <ol className="m-0 list-none border-t border-line p-0">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="row grid gap-2 border-b border-line py-7 sm:grid-cols-[120px_1fr_1.3fr] sm:items-baseline sm:gap-8">
              <span className="text-[15px] text-ember">Step {i + 1}</span>
              <span className="t text-[clamp(24px,2.4vw,34px)] font-light">{t}</span>
              <span className="text-[17px] leading-relaxed text-ash">{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal className="ph overflow-hidden rounded-[28px]"><img src={liveAssets.bottleLineupWholesale} alt="Mount Kailash tincture lineup" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" style={{ background: "#161d17" }} /></Reveal>
        <div className="flex flex-col gap-5">
          <Eyebrow>Private label and custom blends</Eyebrow>
          <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none tracking-[-0.02em]">Your formulations, our kitchen.</h2>
          <p className="m-0 text-[18px] leading-relaxed text-body">Work with our Saint Lucian team and Rt. Hon. Priest Kailash K. Leonce to bring your own blend to market under your brand.</p>
          <Ticks items={["Bespoke blends developed with Priest Kailash", "White-label packaging under your brand", "Minimums and pricing quoted for your volume"]} />
          <div><Btn onClick={() => toForm("Private label / custom formulation")}>Discuss custom manufacturing</Btn></div>
        </div>
      </section>

      {/* lead form */}
      <section id="quote" className="scroll-mt-24 bg-moss px-site py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-5">
            <Eyebrow>Partner with Mount Kailash</Eyebrow>
            <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none tracking-[-0.02em]">Request a quote.</h2>
            <p className="m-0 text-[18px] leading-relaxed text-body">Wholesale and white-label access to Caribbean botanical formulations, for clinics, apothecaries and conscious retailers.</p>
            <div className="mt-4 flex flex-col gap-3 rounded-[24px] bg-night p-6">
              <span className="text-[20px] font-light">You can ask for</span>
              <Ticks items={["The wholesale catalogue and bulk pricing", "Compliance documents for your products", "A sample, or shipping information for your country"]} />
            </div>
          </div>
          {done ? (
            <PreviewDone title="Thank you. Your enquiry is ready." onReset={() => { setDone(false); setTried(false); }} resetLabel="Send another enquiry">
              Request: <strong className="font-normal text-cream">{f.req}</strong>. On the live site this saves your enquiry and opens WhatsApp with your details filled in, so our team can reply. Nothing has been sent from this preview.
            </PreviewDone>
          ) : (
            <form noValidate onSubmit={(x) => { x.preventDefault(); setTried(true); if (Object.values(e).every((v) => !v)) setDone(true); }} className="grid gap-5 rounded-[28px] bg-night p-7 sm:grid-cols-2 sm:p-9">
              <Field label="What do you need? *" className="sm:col-span-2"><select className="field" value={f.req} onChange={(x) => setF({ ...f, req: x.target.value })}>{REQUESTS.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Business or practice name *" error={tried && e.name}><input className="field" placeholder="Your business name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} aria-invalid={!!(tried && e.name)} /></Field>
              <Field label="Email *" error={tried && e.email} hint="Preferably your business domain"><input className="field" type="email" placeholder="you@company.com" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!(tried && e.email)} /></Field>
              <Field label="Business type *" error={tried && e.type}><select className="field" value={f.type} onChange={(x) => setF({ ...f, type: x.target.value })}><option value="">Select your business type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Estimated monthly volume"><select className="field" value={f.volume} onChange={(x) => setF({ ...f, volume: x.target.value })}><option value="">Select a volume range</option>{VOLUMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <fieldset className="m-0 border-0 p-0 sm:col-span-2">
                <legend className="mb-3 text-[15px] text-body">Products of interest</legend>
                <div className="flex flex-wrap gap-2">{INTERESTS.map((t) => { const on = picked.includes(t); return <button key={t} type="button" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== t) : [...picked, t])} className={`min-h-[44px] rounded-full border px-4 text-[15px] ${on ? "border-ember bg-ember text-coal" : "border-line2 hover:border-ember"}`}>{t}</button>; })}</div>
              </fieldset>
              <Field label="A short note *" error={tried && e.note} className="sm:col-span-2"><textarea rows={4} className="field" placeholder="Your goals, timeline or any custom requirements" value={f.note} onChange={(x) => setF({ ...f, note: x.target.value })} /></Field>
              <div className="sm:col-span-2"><Checkbox checked={f.ok} onChange={(v) => setF({ ...f, ok: v })}>Email me when the wholesale catalogue changes (optional)</Checkbox></div>
              <div className="flex flex-col gap-4 sm:col-span-2">
                <PreviewRibbon>Preview: this form shows its finished state but sends nothing.</PreviewRibbon>
                <button type="submit" className="btn-ember min-h-[56px] rounded-full px-8 text-[17px] font-medium">Send enquiry</button>
              </div>
            </form>
          )}
        </div>
      </section>

      <div className="wrap py-24"><Faq title="Wholesale questions" items={wholesaleFaqs} /></div>
      <p className="wrap m-0 pb-16 text-[14px] text-ash">For manufacturing and formulation use. Not for retail consumer resale without proper labelling. Custom pricing subject to availability.</p>
    </>
  );
}
