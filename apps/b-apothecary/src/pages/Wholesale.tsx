import { useState } from "react";
import { liveAssets, site } from "@shared/lib/site";
import { Field, PreviewSent, Reveal } from "../components/bits";
import { Jump } from "../components/bits";
import { ColourTiles, Faq, PageHero, SectionHead } from "../components/Page";
import { Icon, WhatsAppIcon } from "../components/Icon";
import { SECTION, palette } from "../lib/colour";
import { useTitle } from "../lib/ui";

const C = SECTION.wholesale;
const PRICING_PDF = "https://mountkailashslu.com/__l5e/assets-v1/0a4588ab-bab4-40c5-9707-b650d7b0ba66/MKRC_Bulk_Pricing_Final.pdf";
const CATALOGUE_PDF = "https://mountkailashslu.com/mount-kailash-product-catalogue.pdf";
const WA = "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?";
const FAQ = [
  { q: "What does Mount Kailash Rejuvenation Centre supply at wholesale?", a: "Mount Kailash Rejuvenation Centre wholesales single-origin Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs. Supply is aimed at clinics, practitioners, dispensaries and wellness retailers." },
  { q: "Who can open a wholesale account?", a: "Licensed practitioners, clinics, spas, retailers and wellness brands can open an account. Each partnership starts with a short conversation about your patient or customer base rather than a fixed online form." },
  { q: "How fast do wholesale orders reach the United States?", a: "Most United States wholesale orders arrive in roughly three business days from the Miami fulfilment point. Caribbean and international freight is quoted per shipment." },
  { q: "Do you provide certificates of analysis and batch documentation?", a: "Yes. Every batch ships with documentation, including certificate of analysis paperwork on request, plus harvest origin and batch identifiers for your own record-keeping." },
  { q: "Is private label or white label production available?", a: "Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "How is wholesale pricing structured?", a: "Pricing is tiered and scales with case volume across the catalogue rather than published as a single public rate card. You receive a written quote for your specific mix after the first conversation." },
];
const CATS = [
  { c: palette("#2BA6C9"), title: "Ocean botanicals", img: liveAssets.oceanBotanicals, items: ["Golden seamoss and bladderwrack", "Full spectrum sea capsules", "Handcrafted seamoss soaps"] },
  { c: palette("#4E9A4F"), title: "Traditional wellness medicine", img: liveAssets.bushMedicineBasket, items: ["Soursop leaves, whole and powder", "Guinea hen weed (Anamu)", "Gully root, blue vervain, cassia"] },
  { c: palette("#E2B52C", 0.24), title: "Clinical formulations", img: liveAssets.bottleLineupWholesale, items: ["The Answer (immune protocol)", "Prosperity (men’s vitality)", "Feminine Balance, Gut Balance, Nerve Tonic"] },
  { c: palette("#D4607A"), title: "Single herbs and teas", img: liveAssets.herbProcessing, items: ["Vervine and bitter melon", "Red raspberry leaf, patchouli", "Curated wellness tea blends"] },
];
const TYPES = ["Wellness clinic or practitioner", "Herbal apothecary or store", "Retail boutique", "E-commerce or online retail", "White label or private brand", "Distributor or reseller", "Other"];
const VOLUMES = ["Sample or trial order", "Under 50 units a month", "50 to 200 units a month", "200 to 1,000 units a month", "1,000+ units a month", "Not sure yet"];
const INTEREST = ["The Answer", "Kingly Tea Bundle", "Anamu", "Blue Vervain", "Soursop Leaves", "Full catalogue", "White label or custom formulation"];

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals");
  return (
    <>
      <PageHero c={C} kicker="Professional supply" title="Eliminate batch variability."
        lede="Direct-from-farm Caribbean botanicals with full documentation and Miami warehousing. Custom solutions for your volume."
        img={liveAssets.wholesaleWarehouseHero} imgAlt="The Mount Kailash wholesale warehouse">
        <a href={site.whatsappLink(WA)} target="_blank" rel="noreferrer" className="btn-deep"><WhatsAppIcon size={18} />Speak with our sourcing team</a>
        <a href={CATALOGUE_PDF} target="_blank" rel="noreferrer" className="btn-line"><Icon name="download" size={18} />Product catalogue (PDF)</a>
        <a href={PRICING_PDF} target="_blank" rel="noreferrer" className="btn-ghost">Bulk pricing (PDF)</a>
      </PageHero>

      <section className="wrap py-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <p className="eyebrow m-0 pt-3" style={{ color: C.ink }}>What does Mount Kailash wholesale offer?</p>
          <p className="m-0 text-[clamp(22px,2.4vw,32px)] leading-[1.3] tracking-[-0.01em]">Single-origin Caribbean botanicals from Saint Lucia (herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs) for clinics, practitioners and wellness retailers. Every batch ships with documentation, tiered pricing scales with case volume, and most U.S. orders arrive in roughly three business days from our Miami fulfilment point.</p>
        </Reveal>
      </section>

      <section className="wrap pb-20">
        <SectionHead kicker="Why partner with us" title="Your sourcing challenges, solved" c={C} lede="We understand the pain of unreliable supply chains. Here’s how we’re different." />
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { c: palette("#C0392B"), p: "Inconsistent quality", s: "Single-origin St. Lucian harvesting. Meet your farmer, inspect your batch.", i: "leaf" },
            { c: palette("#E08A2E", 0.22), p: "Documentation delays", s: "COAs and import documents prepared with every shipment, customs-ready.", i: "book" },
            { c: palette("#3567B5"), p: "Unpredictable lead times", s: "Miami warehouse stock. Order today, receive this week.", i: "truck" },
          ].map((x, i) => (
            <Reveal key={x.p} delay={i * 0.06}>
              <div className="flex h-full flex-col gap-5 rounded-[28px] bg-white p-7">
                <span className="flex flex-col gap-1"><span className="eyebrow text-muted">The problem</span><s className="text-[24px] decoration-1 opacity-70">{x.p}</s></span>
                <span className="flex flex-col gap-2 rounded-[20px] p-5" style={{ background: x.c.tint }}><span className="eyebrow flex items-center gap-2" style={{ color: x.c.ink }}><Icon name={x.i} size={16} />Our solution</span><span className="text-[18px] leading-snug">{x.s}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-deep py-20 text-cream">
        <div className="wrap">
          <div className="mb-10 flex max-w-[760px] flex-col gap-4"><span className="eyebrow text-[#a9c3f0]">Product categories</span><h2 className="h-lg m-0">Caribbean botanicals, sourced at origin</h2><p className="m-0 text-[18px] text-[#c9d6ce]">Single-origin St. Lucian herbs, naturally harvested with documentation for every batch.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CATS.map((k, i) => (
              <Reveal key={k.title} delay={i * 0.05}>
                <article className="lift flex h-full flex-col overflow-hidden rounded-[26px]" style={{ background: k.c.tint, color: "#193325" }}>
                  <div className="zoom aspect-[4/3] overflow-hidden" style={{ background: k.c.base + "40" }}><img src={k.img} alt={k.title} loading="lazy" className="h-full w-full object-cover" /></div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="text-[22px] leading-tight">{k.title}</span>
                    <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px] text-moss">{k.items.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ background: k.c.solid }} />{x}</li>)}</ul>
                    <Jump to="quote-form" className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-2 font-medium no-underline" style={{ color: k.c.ink }}>Request a quote<Icon name="arrow" size={16} /></Jump>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <SectionHead kicker="How it works" title="From first call to first delivery" c={C} />
        <ColourTiles cols={4} items={[
          { c: palette("#3567B5"), kicker: "Step 1", title: "Tell us your needs", body: "A brief conversation to understand your product requirements and volume." },
          { c: palette("#0F7F93"), kicker: "Step 2", title: "Receive a custom quote", body: "Tailored pricing and availability built around your specific volume." },
          { c: palette("#6A4BA8"), kicker: "Step 3", title: "Approve samples", body: "100g samples with documentation. Evaluate before you commit." },
          { c: palette("#2F7D3A"), kicker: "Step 4", title: "Direct delivery", body: "Miami warehouse or farm-direct shipping to your door." },
        ]} />
      </section>

      <section className="wrap grid items-center gap-12 pb-20 lg:grid-cols-2">
        <Reveal><div className="aspect-[4/3] overflow-hidden rounded-[32px]" style={{ background: C.tint }}><img src={liveAssets.bottleLineupWholesale} alt="Mount Kailash tincture lineup: Pure Gold, Pure Green, Colax, Male Balance, Anamu Syrup, Herbal Detox" loading="lazy" className="h-full w-full object-cover" /></div></Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>Private label and custom manufacturing</span>
          <h2 className="h-lg m-0">Your formulations, our infrastructure</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Use our St. Lucian processing facility and decades of formulation experience to bring your vision to market, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce.</p>
          <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">{["Custom blends from 50 units", "White-label ready packaging", "Regulatory support", "MOQ flexibility for growing brands"].map((x) => <li key={x} className="flex gap-2 text-[17px]"><Icon name="check" size={18} className="mt-1 flex-none" />{x}</li>)}</ul>
          <Jump to="quote-form" className="btn-deep self-start">Discuss custom manufacturing</Jump>
        </Reveal>
      </section>

      <LeadForm />

      <section className="wrap grid gap-4 py-20 md:grid-cols-3">
        {[["Sample programme", "Evaluate quality before committing. 100g samples with documentation.", "#2F7D3A"], ["Origin guarantee", "Every batch traceable to its harvest in St. Lucia.", "#E08A2E"], ["Dedicated support", "A named contact for your account, on WhatsApp and email.", "#3567B5"]].map(([t, b, col], i) => {
          const p = palette(col, 0.2);
          return <Reveal key={t} delay={i * 0.06}><div className="flex h-full flex-col gap-3 rounded-[26px] p-7" style={{ background: p.tint }}><span className="eyebrow" style={{ color: p.ink }}>Our commitment</span><span className="text-[24px]">{t}</span><span className="text-[16px] leading-relaxed text-moss">{b}</span></div></Reveal>;
        })}
      </section>

      <Faq items={FAQ} c={C} title="Wholesale, frequently asked" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cream/10 bg-deep p-3 pr-[84px] md:hidden">
        <a href={site.whatsappLink(WA)} target="_blank" rel="noreferrer" className="btn w-full bg-cream text-deep"><WhatsAppIcon size={18} />Speak with our team</a>
      </div>
    </>
  );
}

function LeadForm() {
  const [f, setF] = useState({ company: "", email: "", type: "", volume: "", note: "" });
  const [picks, setPicks] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const e: Record<string, string> = {};
  if (!f.company.trim()) e.company = "Please enter your business name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email.";
  if (!f.type) e.type = "Please choose a business type.";
  if (f.note.trim().length < 5) e.note = "Tell us a little about your goals.";
  const err = (k: string) => (touched ? e[k] : undefined);
  const msg = `Hello Mount Kailash, wholesale inquiry\nBusiness: ${f.company}\nEmail: ${f.email}\nBusiness type: ${f.type}\nEstimated volume: ${f.volume || "Not given"}\nProducts of interest: ${picks.join(", ") || "Not given"}\nNotes: ${f.note}`;
  return (
    <section id="quote-form" className="wash scroll-mt-20 py-20" style={{ background: C.tint }}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <span className="eyebrow" style={{ color: C.ink }}>Request a quote</span>
          <h2 className="h-lg m-0">Partner with Mount Kailash</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Wholesale and white-label access to Caribbean botanical formulations. Custom supply solutions for clinics, apothecaries and conscious retailers.</p>
          <p className="m-0 text-[15px] text-muted">Our partnership team responds to inquiries within 24 business hours.</p>
        </div>
        {sent ? (
          <PreviewSent title="Your inquiry would now be saved and WhatsApp would open." tint="#fff" ink={C.ink} onReset={() => { setSent(false); setTouched(false); }}>
            On the live site the lead is saved and WhatsApp opens with your message ready to send. Nothing was saved from this preview. You can still send it yourself:
            <a href={site.whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn mt-4 text-white" style={{ background: C.solid }}><WhatsAppIcon size={18} />Open WhatsApp with this message</a>
          </PreviewSent>
        ) : (
          <form noValidate onSubmit={(ev) => { ev.preventDefault(); setTouched(true); if (!Object.keys(e).length) setSent(true); }} className="grid gap-4 rounded-[28px] bg-white p-6 sm:grid-cols-2 sm:p-8">
            <Field label="Business or practice name" error={err("company")}><input className="input" placeholder="Your business name" value={f.company} onChange={(x) => setF({ ...f, company: x.target.value })} aria-invalid={!!err("company")} /></Field>
            <Field label="Email" error={err("email")} hint="Preferably your business domain"><input className="input" type="email" placeholder="your@company.com" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!err("email")} /></Field>
            <Field label="Business type" error={err("type")}><select className="input" value={f.type} onChange={(x) => setF({ ...f, type: x.target.value })} aria-invalid={!!err("type")}><option value="">Select your business type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Estimated monthly volume"><select className="input" value={f.volume} onChange={(x) => setF({ ...f, volume: x.target.value })}><option value="">Select volume range</option>{VOLUMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-[14px] text-muted">Products of interest</legend>
              <div className="flex flex-wrap gap-2">{INTEREST.map((x) => { const on = picks.includes(x); return <button key={x} type="button" aria-pressed={on} onClick={() => setPicks(on ? picks.filter((y) => y !== x) : [...picks, x])} className="min-h-[42px] rounded-full border-[1.5px] px-4 text-[15px] transition-colors" style={on ? { background: C.solid, borderColor: C.solid, color: "#fff" } : { borderColor: "#ddd5cb" }}>{x}</button>; })}</div>
            </fieldset>
            <Field label="Short note" error={err("note")} className="sm:col-span-2"><textarea className="input" rows={4} placeholder="Briefly tell us your goals, timeline, or any custom requirements…" value={f.note} onChange={(x) => setF({ ...f, note: x.target.value })} aria-invalid={!!err("note")} /></Field>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button className="btn text-white" style={{ background: C.solid }}>Send via WhatsApp<Icon name="arrow" size={18} /></button><span className="text-[14px] text-muted">Preview: nothing is saved.</span></div>
          </form>
        )}
      </div>
    </section>
  );
}
