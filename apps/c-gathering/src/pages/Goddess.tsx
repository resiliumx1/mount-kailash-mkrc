import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { liveAssets, media, site } from "@shared/lib/site";
import { I, Reveal } from "../components/ui";
import { useTitle } from "../lib/util";

const NAME = "Goddess R Itopia Archer";
const TEL = "+13059429407";
const MAIL = "goddessitopia@mountkailashslu.com";
const UBUNTU = "goddessitopia@theubuntumovement.com";
const WA = "https://wa.me/13059429407";

const ROLES = [
  { k: "Community", org: "The Ubuntu Movement", role: "Founder & President", line: "“I am because we are.” The African philosophy of interconnectedness.", tone: "bg-green-soft text-cream" },
  { k: "Commerce", org: "Mount Kailash Rejuvenation Centre", role: "Managing Director", line: "Nature's answer for optimum health and well being.", tone: "bg-green-leaf text-cream" },
  { k: "Education", org: "Mount Kailash Herbal School of Esoteric Knowledge", role: "Academic Coordinator", line: "Bridging ancient wisdom with modern herbal medicine training.", tone: "bg-cream text-green" },
];

function vcard() {
  return ["BEGIN:VCARD", "VERSION:3.0", `FN:${NAME}`, "N:Archer;Goddess R Itopia;;;", "ORG:Mount Kailash Rejuvenation Centre", "TITLE:Managing Director",
    `TEL;TYPE=CELL,PREF:${TEL}`, "TEL;TYPE=WORK:+17582855195", `EMAIL;TYPE=WORK:${MAIL}`, `EMAIL;TYPE=WORK:${UBUNTU}`, "URL:https://mountkailashslu.com", "END:VCARD"].join("\r\n");
}

export default function Goddess() {
  useTitle(`${NAME} · Mount Kailash`);
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "https://mountkailashslu.com/goddess";

  const share = async () => {
    const data = { title: NAME, text: "Digital Business Card — Managing Director, Mount Kailash Rejuvenation Centre", url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2200);
    } catch { /* dismissed */ }
  };
  const save = () => {
    const blob = new Blob([vcard()], { type: "text/vcard" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "goddess-itopia-archer.vcf";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const quick = [
    { l: "Call", ic: I.phone, href: `tel:${TEL}` },
    { l: "Email", ic: I.mail, href: `mailto:${MAIL}` },
    { l: "WhatsApp", ic: I.whatsapp, href: WA, ext: true },
  ];

  return (
    <div className="overflow-x-clip">
      <section className="wrap grid gap-10 pb-20 pt-10 lg:grid-cols-[1fr_480px] lg:items-start lg:gap-16 lg:pt-14">
        {/* portrait, editorial */}
        <div className="hidden lg:block lg:sticky lg:top-[92px]">
          <button type="button" onClick={() => setZoom(true)} className="block w-full overflow-hidden rounded-photo" aria-label="View full photo">
            <img decoding="async" src={liveAssets.goddessItopia} alt={NAME} loading="eager" className="aspect-[4/5] w-full bg-green-soft object-cover" style={{ objectPosition: "50% 20%" }} />
          </button>
          <p className="mt-4 font-serif text-[clamp(40px,4vw,64px)] leading-[0.95]">“She does not simply lead initiatives — <i className="text-gold">she cultivates ecosystems.</i>”</p>
        </div>

        {/* the card */}
        <article className="mx-auto w-full max-w-[480px] overflow-hidden rounded-[32px] bg-green-deep shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)]">
          <header className="relative flex flex-col items-center gap-4 overflow-hidden px-6 pb-10 pt-12 text-center">
            <div className="pointer-events-none absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" aria-hidden />
            <button type="button" onClick={() => setZoom(true)} className="relative rounded-full bg-gold p-[3px]" aria-label="View full photo">
              <img decoding="async" src={liveAssets.goddessItopia} alt={NAME} className="h-44 w-44 rounded-full border-4 border-green-deep bg-green-soft object-cover" style={{ objectPosition: "50% 20%" }} />
            </button>
            <h1 className="relative m-0 font-serif text-[44px] font-normal leading-[1]">Goddess R <i className="text-gold">Itopia Archer</i></h1>
            <p className="relative m-0 text-[14px] uppercase tracking-[0.18em] text-mist">Sovereign Matriarch · Community Transformer · Healer</p>
          </header>

          <div className="mx-5 grid grid-cols-4 gap-2 rounded-2xl bg-cream p-2 text-green">
            {quick.map((q) => (
              <a key={q.l} href={q.href} {...(q.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-xl text-[13px] hover:bg-cream-warm">
                {q.ic({ size: 20 })}{q.l}
              </a>
            ))}
            <button type="button" onClick={share} className="flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-xl text-[13px] hover:bg-cream-warm" aria-live="polite">
              {copied ? I.check({ size: 20 }) : I.ext({ size: 20 })}{copied ? "Copied!" : "Share"}
            </button>
          </div>

          <div className="flex flex-col gap-4 px-6 py-8 text-[16px] leading-relaxed text-mist">
            <p className="m-0">Goddess R. Itopia Archer is a <b className="text-cream">Sovereign Matriarch</b>: a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building.</p>
            <p className="m-0">As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge.</p>
            <blockquote className="m-0 border-l-2 border-gold pl-4 font-serif text-[22px] italic leading-snug text-cream lg:hidden">She does not simply lead initiatives — she cultivates ecosystems.</blockquote>
          </div>

          <div className="px-5">
            <h2 className="m-0 mb-3 px-1 text-[12px] font-normal uppercase tracking-[0.18em] text-gold">Roles &amp; organisations</h2>
            <ul className="m-0 grid list-none gap-3 p-0">
              {ROLES.map((r, i) => (
                <Reveal as="li" key={r.org} delay={i * 0.06} className={`rounded-2xl p-5 ${r.tone}`}>
                  <span className="text-[12px] uppercase tracking-[0.18em]">{r.k}</span>
                  <p className="m-0 mt-1 font-serif text-[24px] leading-tight">{r.org}</p>
                  <p className="m-0 mt-1 text-[15px] font-medium">{r.role}</p>
                  <p className="m-0 mt-2 text-[14px]">{r.line}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="px-5 pt-8">
            <h2 className="m-0 mb-3 px-1 text-[12px] font-normal uppercase tracking-[0.18em] text-gold">Contact</h2>
            <ul className="m-0 list-none divide-y divide-cream/10 rounded-2xl border border-cream/15 p-0 text-[15px]">
              {[
                ["US / Main", "+1 (305) 942-9407", `tel:${TEL}`],
                ["Saint Lucia", "+1 (758) 285-5195", "tel:+17582855195"],
                ["Ubuntu Movement", UBUNTU, `mailto:${UBUNTU}`],
                ["Orders and customer service", site.serviceEmail, `mailto:${site.serviceEmail}`],
                ["Mount Kailash (direct)", MAIL, `mailto:${MAIL}`],
                ["Website", "mountkailashslu.com", "https://mountkailashslu.com"],
              ].map(([k, v, h]) => (
                <li key={k}><a href={h} className="flex min-h-[56px] items-center justify-between gap-4 px-4 hover:text-gold"><span className="text-mist">{k}</span><span className="break-all text-right">{v}</span></a></li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 px-5 pb-8 pt-8">
            <button type="button" onClick={save} className="btn btn-cream w-full">Save to contacts</button>
            <button type="button" onClick={share} className="btn btn-gold w-full">{copied ? "Link copied" : "Share card"}</button>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-ghost w-full">{I.whatsapp({ size: 16 })} WhatsApp</a>
          </div>
          <footer className="flex items-center justify-center gap-3 border-t border-cream/10 px-5 py-5 text-[13px] text-mist">
            <img decoding="async" src={media.logoCream} alt="" className="h-8 w-8" /> The Ubuntu Movement · Mount Kailash Rejuvenation Centre
          </footer>
        </article>
      </section>

      <AnimatePresence>
        {zoom && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo" className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)}>
            <img decoding="async" src={liveAssets.goddessItopia} alt={NAME} className="max-h-[86vh] max-w-full rounded-2xl object-contain" />
            <button type="button" autoFocus className="absolute right-4 top-4 flex h-11 items-center gap-2 rounded-full bg-cream px-4 text-green" onClick={() => setZoom(false)}>{I.close({ size: 18 })} Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
