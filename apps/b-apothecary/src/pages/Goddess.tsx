import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { liveAssets, site } from "@shared/lib/site";
import { palette } from "../lib/colour";
import { Icon, Logo, WhatsAppIcon } from "../components/Icon";

const NAME = "Goddess R Itopia Archer";
const TEL = "+13059429407";
const MAIL = "goddessitopia@mountkailashslu.com";
const UBUNTU_MAIL = "goddessitopia@theubuntumovement.com";
const WA = "https://wa.me/13059429407";
const ROLES = [
  { tag: "Community", org: "The Ubuntu Movement", role: "Founder & President", line: "“I am because we are”: the African philosophy of interconnectedness.", c: palette("#E08A2E") },
  { tag: "Commerce", org: "Mount Kailash Rejuvenation Centre", role: "Managing Director", line: "Nature's answer for optimum health and well being.", c: palette("#2F7D3A") },
  { tag: "Education", org: "Mount Kailash Herbal School of Esoteric Knowledge", role: "Academic Coordinator", line: "Bridging ancient wisdom with modern herbal medicine training.", c: palette("#E2B52C", 0.26) },
];

/** Standalone digital business card (rendered outside the site shell). */
export default function Goddess() {
  const [dark, setDark] = useState(() => { try { const s = localStorage.getItem("mk-b-goddess-theme"); if (s) return s === "dark"; } catch { /* */ } return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false; });
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(false);
  useEffect(() => { document.title = `${NAME} · ${site.short}`; }, []);
  useEffect(() => { try { localStorage.setItem("mk-b-goddess-theme", dark ? "dark" : "light"); } catch { /* */ } }, [dark]);
  const url = window.location.href;
  const share = async () => {
    const data = { title: NAME, text: "Digital Business Card — Managing Director, Mount Kailash Rejuvenation Centre", url };
    try { if (navigator.share) { await navigator.share(data); return; } } catch { return; }
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* */ }
  };
  const vcard = () => {
    const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${NAME}`, `ORG:${site.name}`, "TITLE:Managing Director", `TEL;TYPE=CELL,PREF:${TEL}`, "TEL;TYPE=WORK:+17582855195", `EMAIL:${UBUNTU_MAIL}`, `EMAIL:${MAIL}`, "URL:https://mountkailashslu.com", "END:VCARD"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" })); a.download = "goddess-itopia-archer.vcf"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const bg = dark ? "#0e1712" : "#FBF9F6", card = dark ? "#16241c" : "#ffffff", ink = dark ? "#F4EFEA" : "#193325", sub = dark ? "#b9c7bd" : "#536b5d";
  const actions = [
    { l: "Call", href: `tel:${TEL}`, icon: <Icon name="phone" size={20} />, c: "#2F7D3A" },
    { l: "Email", href: `mailto:${MAIL}`, icon: <Icon name="mail" size={20} />, c: "#3567B5" },
    { l: "WhatsApp", href: WA, icon: <WhatsAppIcon size={20} />, c: "#1E9C93" },
  ];
  return (
    <main id="main" className="min-h-screen pb-16 transition-colors" style={{ background: bg, color: ink }}>
      <div className="mx-auto max-w-[480px]">
        <header className="relative overflow-hidden rounded-b-[40px] px-6 pb-20 pt-8 text-center" style={{ background: "linear-gradient(160deg,#193325,#2D5A4A 60%,#3D715D)" }}>
          <div className="absolute inset-x-0 top-0 flex h-2" aria-hidden>{["#E08A2E", "#E2B52C", "#2F7D3A", "#2BA6C9", "#D4607A", "#7E6BB0"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="Mount Kailash home" className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Logo size={28} light /></Link>
            <button type="button" onClick={() => setDark(!dark)} aria-label={dark ? "Use light theme" : "Use dark theme"} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-cream"><Icon name="sun" size={20} /></button>
          </div>
          <button type="button" onClick={() => setZoom(true)} aria-label="View full photo" className="pop mx-auto mt-4 block rounded-full p-[5px]" style={{ background: "conic-gradient(#E08A2E,#E2B52C,#2F7D3A,#2BA6C9,#D4607A,#E08A2E)" }}>
            <img src={liveAssets.goddessItopia} alt={NAME} className="h-44 w-44 rounded-full border-4 border-[#193325] object-cover" />
          </button>
          <h1 className="pop m-0 mt-5 text-[30px] font-normal leading-tight text-cream">{NAME}</h1>
          <p className="pop m-0 mt-2 text-[15px] text-cream/80">Sovereign Matriarch · Community Transformer · Healer</p>
        </header>

        <div className="relative z-10 -mt-10 px-4">
          <div className="grid grid-cols-4 gap-2 rounded-[24px] p-3 shadow-[0_20px_40px_-24px_rgba(0,0,0,.4)]" style={{ background: card }}>
            {actions.map((a) => (
              <a key={a.l} href={a.href} target={a.l === "WhatsApp" ? "_blank" : undefined} rel="noreferrer" className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-[16px] text-[13px]">
                <span className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: a.c }}>{a.icon}</span>{a.l}
              </a>
            ))}
            <button type="button" onClick={share} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-[16px] text-[13px]">
              <span className="grid h-10 w-10 place-items-center rounded-full text-white" style={{ background: "#C8571B" }}><Icon name="external" size={18} /></span>{copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>

        <section className="flex flex-col gap-4 px-6 pt-8 text-[16px] leading-relaxed">
          <p className="m-0">{NAME.replace("Goddess R ", "Goddess R. ")} is a <strong className="font-medium">Sovereign Matriarch</strong>, a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building.</p>
          <p className="m-0" style={{ color: sub }}>As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge, bridging ancient wisdom with modern strategy to guide youth, women, and families into self-mastery and collective elevation.</p>
          <blockquote className="m-0 border-l-4 pl-4 text-[19px] italic" style={{ borderColor: "#E2B52C" }}>She does not simply lead initiatives — she cultivates ecosystems.</blockquote>
        </section>

        <section className="flex flex-col gap-3 px-4 pt-8">
          <h2 className="m-0 px-2 font-mono text-[12px] font-normal uppercase tracking-[0.16em]" style={{ color: sub }}>Roles & organisations</h2>
          {ROLES.map((r) => (
            <div key={r.org} className="flex flex-col gap-1.5 rounded-[22px] p-5" style={{ background: dark ? r.c.solid + "33" : r.c.tint }}>
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: dark ? "#F4EFEA" : r.c.ink }}><span className="h-2 w-2 rounded-full" style={{ background: r.c.base }} />{r.tag}</span>
              <span className="text-[19px] leading-tight">{r.org}</span>
              <span className="text-[14px] font-medium">{r.role}</span>
              <span className="text-[14px]" style={{ color: sub }}>{r.line}</span>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-1 px-4 pt-8">
          <h2 className="m-0 px-2 pb-2 font-mono text-[12px] font-normal uppercase tracking-[0.16em]" style={{ color: sub }}>Contact</h2>
          {[
            ["US / Main", "+1 (305) 942-9407", `tel:${TEL}`],
            ["Saint Lucia", "+1 (758) 285-5195", "tel:+17582855195"],
            ["Ubuntu Movement", UBUNTU_MAIL, `mailto:${UBUNTU_MAIL}`],
            ["Mount Kailash", MAIL, `mailto:${MAIL}`],
            ["Website", "mountkailashslu.com", "https://mountkailashslu.com"],
          ].map(([k, v, h]) => (
            <a key={k} href={h} className="flex min-h-[56px] items-center justify-between gap-3 rounded-[16px] px-4" style={{ background: card }}>
              <span className="text-[13px]" style={{ color: sub }}>{k}</span><span className="truncate text-right text-[15px]">{v}</span>
            </a>
          ))}
        </section>

        <section className="flex flex-col gap-3 px-4 pt-8">
          <button type="button" onClick={vcard} className="btn w-full" style={{ background: ink, color: bg }}><Icon name="download" size={18} /> Save to contacts</button>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={share} className="btn text-white" style={{ background: "linear-gradient(90deg,#E2B52C,#E08A2E)" }}>{copied ? "Link copied" : "Share card"}</button>
            <a href={WA} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: "#1E9C93" }}><WhatsAppIcon size={18} /> WhatsApp</a>
          </div>
        </section>

        <footer className="px-6 pt-10 text-center text-[13px]" style={{ color: sub }}>
          The Ubuntu Movement · <Link to="/" className="underline">Mount Kailash Rejuvenation Centre</Link>
        </footer>
      </div>
      {zoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6" role="dialog" aria-modal="true" aria-label="Photo" onClick={() => setZoom(false)}>
          <img src={liveAssets.goddessItopia} alt={NAME} className="max-h-[85vh] max-w-full rounded-[20px]" />
          <button type="button" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-cream text-deep" aria-label="Close photo"><Icon name="close" /></button>
        </div>
      )}
    </main>
  );
}
