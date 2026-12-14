import { useState } from "react";
import { liveAssets } from "@shared/lib/site";
import { Embers, useTitle } from "../lib/ui";
import { IClose, IGlobe, IMail, IPhone, ISpark, IWhatsApp } from "../lib/icons";

const NAME = "Goddess R Itopia Archer";
const TEL_US = "+13059429407";
const TEL_LC = "+17582855195";
const MAIL_MK = "goddessitopia@mountkailashslu.com";
const MAIL_UB = "goddessitopia@theubuntumovement.com";
const WA = "https://wa.me/13059429407";

const ROLES = [
  { kind: "Community", org: "The Ubuntu Movement", role: "Founder & President", tag: "“I am because we are”: the African philosophy of interconnectedness.", bg: "linear-gradient(135deg,#5a2a12,#2a1d13)" },
  { kind: "Commerce", org: "Mount Kailash Rejuvenation Centre", role: "Managing Director", tag: "Nature's answer for optimum health and well being.", bg: "linear-gradient(135deg,#1f3a2e,#161d17)" },
  { kind: "Education", org: "Mount Kailash Herbal School of Esoteric Knowledge", role: "Academic Coordinator", tag: "Bridging ancient wisdom with modern herbal medicine training.", bg: "linear-gradient(135deg,#4a3a14,#1d1a10)" },
];

function vcard() {
  const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${NAME}`, "ORG:Mount Kailash Rejuvenation Centre", "TITLE:Managing Director", `TEL;TYPE=CELL,PREF:${TEL_US}`, `TEL;TYPE=WORK:${TEL_LC}`, `EMAIL;TYPE=WORK:${MAIL_MK}`, `EMAIL;TYPE=WORK:${MAIL_UB}`, "URL:https://mountkailashslu.com", "END:VCARD"].join("\r\n");
  const url = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "goddess-itopia-archer.vcf" });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Standalone digital business card. */
export default function Goddess() {
  useTitle(`${NAME} | Digital Business Card`, "Managing Director, Mount Kailash Rejuvenation Centre. Founder, The Ubuntu Movement.");
  const [copied, setCopied] = useState(false);
  const [photo, setPhoto] = useState(false);
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: NAME, text: "Digital Business Card: Managing Director, Mount Kailash Rejuvenation Centre", url }); } catch { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };
  const actions = [
    { l: "Call", href: `tel:${TEL_US}`, I: IPhone },
    { l: "Email", href: `mailto:${MAIL_MK}`, I: IMail },
    { l: "WhatsApp", href: WA, I: IWhatsApp, ext: true },
  ];

  return (
    <div className="mx-auto max-w-[560px] px-5 pb-20 pt-[92px] lg:pt-[112px]">
      <section className="relative overflow-hidden rounded-[32px] px-6 pb-20 pt-12 text-center" style={{ background: "radial-gradient(circle at 50% 30%, #6a3a1a 0%, #2a1d13 45%, #111711 100%)" }}>
        <Embers count={14} />
        <button type="button" onClick={() => setPhoto(true)} aria-label="View full photo" className="glow relative mx-auto block h-[192px] w-[192px] rounded-full p-[4px]" style={{ background: "linear-gradient(135deg,#E8A36B,#FFC58F,#3D715D)" }}>
          <img src={liveAssets.goddessItopia} alt={NAME} className="h-full w-full rounded-full object-cover" style={{ background: "#2a1d13" }} />
        </button>
        <h1 className="relative m-0 mt-6 text-[clamp(32px,8vw,44px)] font-light leading-tight">{NAME}</h1>
        <p className="relative m-0 mt-2 text-[16px] text-flame">Sovereign Matriarch · Community Transformer · Healer</p>
      </section>

      <div className="relative z-10 mx-4 -mt-10 grid grid-cols-4 gap-1 rounded-[24px] bg-moss p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,.8)]">
        {actions.map(({ l, href, I, ext }) => (
          <a key={l} href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-[18px] text-[14px] no-underline hover:bg-hover hover:text-ember"><I size={22} className="text-ember" />{l}</a>
        ))}
        <button type="button" onClick={share} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-[18px] text-[14px] hover:bg-hover hover:text-ember"><ISpark size={22} className="text-ember" />{copied ? "Copied!" : "Share"}</button>
      </div>

      <section className="mt-10 flex flex-col gap-4 text-[17px] leading-relaxed text-body">
        <p className="m-0">Goddess R. Itopia Archer is a <strong className="font-medium text-cream">Sovereign Matriarch</strong>, a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building.</p>
        <p className="m-0">As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge, bridging ancient wisdom with modern strategy to guide youth, women, and families into self-mastery and collective elevation.</p>
        <blockquote className="m-0 border-l-2 border-ember pl-5 text-[22px] font-light italic leading-snug text-flame">She does not simply lead initiatives. She cultivates ecosystems.</blockquote>
      </section>

      <section className="mt-12">
        <h2 className="m-0 mb-4 text-[26px] font-light">Roles and organisations</h2>
        <div className="flex flex-col gap-3">
          {ROLES.map((r) => (
            <div key={r.org} className="flex flex-col gap-1.5 rounded-[22px] p-6" style={{ background: r.bg }}>
              <span className="text-[13px] uppercase tracking-[0.14em] text-flame">{r.kind}</span>
              <span className="text-[22px] font-light leading-tight">{r.org}</span>
              <span className="text-[15px] text-ember">{r.role}</span>
              <span className="text-[15px] leading-relaxed text-soft">{r.tag}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="m-0 mb-4 text-[26px] font-light">Contact</h2>
        <ul className="m-0 list-none border-t border-line p-0">
          {[
            ["US / Main", "+1 (305) 942-9407", `tel:${TEL_US}`, IPhone],
            ["Saint Lucia", "+1 (758) 285-5195", `tel:${TEL_LC}`, IPhone],
            ["Ubuntu Movement", MAIL_UB, `mailto:${MAIL_UB}`, IMail],
            ["Mount Kailash", MAIL_MK, `mailto:${MAIL_MK}`, IMail],
            ["Website", "mountkailashslu.com", "https://mountkailashslu.com", IGlobe],
          ].map(([l, v, href, I]) => {
            const Icon = I as typeof IPhone;
            return (
              <li key={l as string} className="border-b border-line">
                <a href={href as string} className="row flex min-h-[64px] items-center gap-4 py-3 no-underline">
                  <Icon size={20} className="shrink-0 text-ember" />
                  <span className="t flex min-w-0 flex-col"><span className="text-[13px] text-stone">{l as string}</span><span className="text-[16px] [overflow-wrap:anywhere]">{v as string}</span></span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-10 grid gap-3 sm:grid-cols-3">
        <button type="button" onClick={vcard} className="btn-cream min-h-[54px] rounded-full text-[16px] font-medium">Save to contacts</button>
        <button type="button" onClick={share} className="btn-ember min-h-[54px] rounded-full text-[16px] font-medium">{copied ? "Link copied" : "Share card"}</button>
        <a href={WA} target="_blank" rel="noreferrer" className="btn-ghost inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full text-[16px] no-underline"><IWhatsApp size={18} /> WhatsApp</a>
      </div>

      <p className="m-0 mt-14 text-center text-[14px] text-stone">The Ubuntu Movement · <a href="https://mountkailashslu.com" className="link-u">Mount Kailash Rejuvenation Centre</a></p>

      {photo && (
        <div role="dialog" aria-modal="true" aria-label={NAME} className="fadein fixed inset-0 z-[90] grid place-items-center bg-night/95 p-6" onClick={() => setPhoto(false)}>
          <button type="button" onClick={() => setPhoto(false)} aria-label="Close photo" className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-line2"><IClose size={20} /></button>
          <img src={liveAssets.goddessItopia} alt={NAME} className="max-h-[85vh] max-w-full rounded-[24px] object-contain" />
        </div>
      )}
    </div>
  );
}
