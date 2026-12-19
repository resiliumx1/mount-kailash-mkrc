import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useConsultationServices } from "@shared/lib/data";
import { consultTerms } from "@shared/lib/policy";
import { Field, PreviewBadge, PreviewSent } from "../components/bits";
import { Icon } from "../components/Icon";
import { SECTION } from "../lib/colour";
import { useTitle } from "../lib/ui";

const C = SECTION.consult;

export default function ConsultManage() {
  useTitle("Manage your consultation");
  const { token } = useParams();
  const services = useConsultationServices();
  const svc = services[0];
  const [mode, setMode] = useState<"view" | "move" | "cancel" | "moved" | "cancelled">("view");
  const [reason, setReason] = useState("");
  const [pick, setPick] = useState<number | null>(null);
  // A sample upcoming Thursday at 2pm Saint Lucia time (18:00 UTC), at least a week out.
  const d = new Date(); d.setUTCDate(d.getUTCDate() + 7 + ((4 - d.getUTCDay() + 7) % 7)); d.setUTCHours(18, 0, 0, 0);
  const alt = [1, 2, 3].map((i) => new Date(d.getTime() + i * 2 * 86400000 + (i % 2) * 3600000));
  const fmt = (x: Date, z?: string) => x.toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: z });

  return (
    <div className="wash min-h-[70vh] pb-24" style={{ background: C.tint }}>
      <div className="wrap grid gap-10 pt-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>Your consultation</span>
          <h1 className="h-xl m-0 text-[clamp(44px,6vw,84px)]">{mode === "cancelled" ? "This session was cancelled" : "Manage your booking"}</h1>
          <p className="lede m-0">You can reschedule or cancel your consultation below.</p>
          <PreviewBadge className="self-start bg-white/70" />
          <p className="m-0 text-[15px] text-muted">Sample booking shown for link <span className="font-mono">{token}</span>. On the live site this page loads your real booking from the private link in your email.</p>

          {mode === "view" && (
            <div className="fade flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setMode("move")} className="btn text-white" style={{ background: C.solid }}><Icon name="calendar" size={18} />Reschedule this session</button>
                <button type="button" onClick={() => setMode("cancel")} className="btn-line">Cancel this session</button>
              </div>
              <p className="m-0 text-[15px] text-muted">Changes can be made up to 24 hours before your session. Times shown in {Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " ")}.</p>
            </div>
          )}
          {mode === "move" && (
            <div className="fade flex flex-col gap-4 rounded-[24px] bg-white p-6">
              <span className="eyebrow" style={{ color: C.ink }}>Choose a new time</span>
              <div className="grid gap-2 sm:grid-cols-3">
                {alt.map((a, i) => (
                  <button key={i} type="button" onClick={() => setPick(i)} aria-pressed={pick === i} className="min-h-[64px] rounded-[18px] border-[1.5px] px-3 text-[15px] transition-colors"
                    style={pick === i ? { background: C.solid, color: "#fff", borderColor: C.solid } : { borderColor: C.solid, color: C.ink }}>{fmt(a)}</button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setMode("view")} className="btn-ghost px-0"><Icon name="back" size={18} />Keep my current time</button><button type="button" disabled={pick === null} onClick={() => setMode("moved")} className="btn text-white" style={{ background: C.solid }}>Confirm new time</button></div>
            </div>
          )}
          {mode === "cancel" && (
            <div className="fade flex flex-col gap-4 rounded-[24px] bg-white p-6" role="dialog" aria-label="Cancel this consultation?">
              <p className="m-0 text-[24px]">Cancel this consultation?</p>
              <p className="m-0 text-[16px] text-moss">Your time will be released for someone else. If you would rather move it, close this and choose Reschedule instead.</p>
              <Field label="Reason (optional)"><textarea className="input" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} /></Field>
              <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setMode("view")} className="btn-line">Keep my session</button><button type="button" onClick={() => setMode("cancelled")} className="btn bg-[#a13a22] text-white">Cancel session</button></div>
            </div>
          )}
          {mode === "moved" && pick !== null && <PreviewSent title="Your session would now move." tint="#fff" ink={C.ink} onReset={() => { setMode("view"); setPick(null); }}>New time: {fmt(alt[pick])}. On the live site a fresh calendar invitation is emailed. Nothing has changed from this preview.</PreviewSent>}
          {mode === "cancelled" && <PreviewSent title="Your session would now be cancelled." tint="#fff" ink={C.ink} onReset={() => setMode("view")}>You are welcome to book another session whenever you are ready. Nothing has been cancelled from this preview.<div className="mt-3"><Link to="/consultations" className="btn text-white" style={{ background: C.solid }}>Book another session</Link></div></PreviewSent>}
        </div>

        <aside className="flex flex-col gap-3 self-start rounded-[26px] bg-deep p-7 text-cream">
          <span className="flex items-center justify-between text-[22px]">{svc?.name ?? "Private consultation"}<span className="rounded-full bg-cream/15 px-3 py-1 text-[12px] uppercase tracking-[0.12em]">Sample</span></span>
          {[["Reference", "MK-SAMPLE"], ["Your time", fmt(mode === "moved" && pick !== null ? alt[pick] : d)], ["Saint Lucia time", fmt(mode === "moved" && pick !== null ? alt[pick] : d, "America/St_Lucia")], ["Length", svc?.duration_display_label ?? "30–45 minutes"], ["Paid", svc ? `US$${svc.price_usd}` : "—"], ["Where", "Online, private video link"]].map(([k, v]) => (
            <span key={k} className="flex flex-col gap-0.5 border-t border-cream/15 pt-3"><span className="text-[13px] uppercase tracking-[0.12em] text-[#c9d6ce]">{k}</span><span className="text-[17px]">{v}</span></span>
          ))}
          {mode !== "cancelled" && <div className="mt-2 rounded-2xl bg-cream/10 p-4 text-[15px] leading-relaxed text-[#d7e2da]"><b className="font-medium text-cream">Your video room.</b> Your join link arrives by email and also appears here. Open it a few minutes early.</div>}
        </aside>

        <section className="flex flex-col gap-4 rounded-[26px] bg-white p-6 sm:p-7 lg:col-span-2" aria-labelledby="pkg-h">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="pkg-h" className="m-0 text-[26px] font-normal">Five-session package</h2>
            <span className="rounded-full bg-cream px-3 py-1 text-[12px] uppercase tracking-[0.12em] text-muted">Sample data</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex gap-1.5" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-4 w-10 rounded-full" style={{ background: i < 2 ? C.solid : C.tint }} />)}</span>
            <span className="text-[18px]"><b className="font-medium">3 of 5 sessions remaining</b> · 2 used</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/consultations" className="btn text-white" style={{ background: C.solid }}>Book your next session</Link>
            <Link to="/login" className="btn-line">Sign in to see all your sessions</Link>
          </div>
          <ul className="m-0 grid list-none gap-2 border-t border-line p-0 pt-4 text-[15px] leading-relaxed text-moss md:grid-cols-2">
            {consultTerms.map((t) => <li key={t} className="flex gap-2"><span className="mt-[9px] inline-block h-1.5 w-1.5 flex-none rounded-full" style={{ background: C.solid }} />{t}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
