import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { media, sm } from "@shared/lib/site";
import { useConsultationServices } from "@shared/lib/data";
import { I, PreviewDone, cx } from "../components/ui";
import { consultDays, dayName, fmtFull, monShort, useTitle } from "../lib/util";
import { consultTerms } from "@shared/lib/policy";

/** Sample five-session package for the preview (review C2). */
const PKG = { total: 5, used: 2 };

const HOURS = [14, 15, 16];
const label = (h: number) => `${h - 12}:00 pm`;

export default function ConsultManage() {
  useTitle("Manage your consultation | Mount Kailash");
  const { token } = useParams();
  const services = useConsultationServices();
  const svc = services.find((s) => s.slug === "mkrc-consultation");
  const days = useMemo(() => consultDays(), []);
  const [slot, setSlot] = useState<{ day: Date; h: number }>({ day: days[1] ?? days[0], h: 15 });
  const [mode, setMode] = useState<"view" | "move" | "cancel" | "moved" | "cancelled">("view");
  const [pick, setPick] = useState<{ day: Date; h: number } | null>(null);
  const [reason, setReason] = useState("");
  const ref = (token ?? "sample").replace(/^preview-/, "").toUpperCase().slice(0, 8);

  return (
    <div className="wrap pb-24 pt-10">
      <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/50 px-3 py-1 text-[13px] uppercase tracking-[0.18em] text-gold"><span className="dot" /> Sample booking</span>
          <span className="eyebrow">Your consultation</span>
          <h1 className="h-hero m-0">{mode === "cancelled" ? <>This session was <i className="text-gold">cancelled</i></> : <>Manage your <i className="text-gold">booking</i></>}</h1>
          <p className="lede m-0 max-w-lg">You can reschedule or cancel your consultation below. This preview shows a sample booking; the live link reads your real one from the confirmation email.</p>
          <p className="m-0 text-[15px] text-mist">{svc?.name ?? "Private consultation"} · Reference MK-{ref} · Sample guest</p>
        </div>
        <img src={sm(media.healerRootCalabash)} alt="" loading="lazy" decoding="async" className="hidden aspect-[4/3] w-full rounded-photo object-cover lg:block" />
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <dl className="on-cream m-0 h-fit rounded-[28px] bg-cream p-7 text-green sm:p-9">
          {[
            ["Saint Lucia time", `${fmtFull(slot.day)}, ${label(slot.h)} (AST)`],
            ["Length", svc?.duration_display_label ?? "30–45 minutes"],
            ["Booked from", "Five-session package (sample)"],
            ["Where", mode === "cancelled" ? "Online session" : "Online, by Zoom"],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-wrap justify-between gap-3 border-b border-green/15 py-4 last:border-0"><dt className="text-ink-soft">{k}</dt><dd className="m-0 text-right font-serif text-[22px]">{v}</dd></div>
          ))}
          <div className="mt-6 border-t border-green/15 pt-6">
            <dt className="text-ink-soft">Package sessions</dt>
            <dd className="m-0 mt-2">
              <span className="font-serif text-[34px] leading-none">{PKG.total - PKG.used} of {PKG.total} remaining</span>
              <span className="mt-3 flex gap-1.5" aria-hidden="true">{Array.from({ length: PKG.total }).map((_, i) => <span key={i} className={cx("h-2.5 flex-1 rounded-full", i < PKG.used ? "bg-green" : "bg-green/20")} />)}</span>
              <span className="mt-2 block text-[14px] text-ink-soft">{PKG.used} used, including this booking. Book each follow-up from your account.</span>
              <Link to="/consultations" state={{ anchor: "book" }} className="btn-green mt-4">Book your next package session</Link>
            </dd>
          </div>
        </dl>

        <div>
          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {mode === "view" && (
                <div className="flex flex-col gap-6">
                  <div className="rounded-[24px] bg-green-deep p-7">
                    <p className="m-0 font-serif text-[28px]">Your video room</p>
                    <p className="m-0 mt-2 text-[15px] text-mist">Your join link is being prepared and will arrive by email shortly. It will also appear on this page. Open it a few minutes early.</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button type="button" className="btn-gold" onClick={() => setMode("move")}>Reschedule this session</button>
                    <button type="button" className="btn-ghost" onClick={() => setMode("cancel")}>Cancel this session</button>
                  </div>
                  <ul className="m-0 grid list-none gap-2 p-0 text-[14px] text-mist">{consultTerms.map((t) => <li key={t} className="flex gap-2"><span className="mt-0.5 text-gold">{I.check({ size: 14 })}</span>{t}</li>)}</ul>
                </div>
              )}
              {mode === "move" && (
                <div>
                  <span className="eyebrow">Choose a new time</span>
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {days.slice(0, 10).map((x) => (
                      <button key={x.toISOString()} type="button" aria-pressed={pick?.day.getTime() === x.getTime()} onClick={() => setPick({ day: x, h: pick?.h ?? 14 })}
                        className={cx("flex flex-col items-start rounded-2xl border p-3 text-left", pick?.day.getTime() === x.getTime() ? "border-gold bg-gold text-ink" : "border-cream/20 hover:border-gold")}>
                        <span className="text-[13px]">{dayName(x.getDay()).slice(0, 3)}</span><span className="font-serif text-[28px] leading-none">{x.getDate()}</span><span className="text-[13px]">{monShort(x.getMonth())}</span>
                      </button>
                    ))}
                  </div>
                  {pick && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {HOURS.map((h) => <button key={h} type="button" aria-pressed={pick.h === h} onClick={() => setPick({ ...pick, h })} className="chip">{label(h)}</button>)}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" className="btn-ghost" onClick={() => setMode("view")}>{I.arrowL({ size: 18 })} Keep my current time</button>
                    <button type="button" className="btn-gold" disabled={!pick} onClick={() => { if (pick) { setSlot(pick); setMode("moved"); } }}>Confirm new time</button>
                  </div>
                </div>
              )}
              {mode === "moved" && (
                <PreviewDone title="Your session has moved." body={<>Now {fmtFull(slot.day)}, {label(slot.h)} Saint Lucia time. On the live site a fresh calendar invitation would be on its way.</>}>
                  <button type="button" className="btn-gold" onClick={() => setMode("view")}>Done</button>
                </PreviewDone>
              )}
              {mode === "cancel" && (
                <div className="rounded-[24px] border border-cream/20 p-7">
                  <p className="m-0 font-serif text-[32px]">Cancel this consultation?</p>
                  <p className="m-0 mt-3 text-[16px] text-mist">Your time will be released for someone else. If you would rather move it, close this and choose Reschedule instead.</p>
                  <label className="field mt-5"><span>Reason (optional)</span><textarea className="input min-h-[100px]" value={reason} onChange={(e) => setReason(e.target.value)} /></label>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button type="button" className="btn-gold" onClick={() => setMode("view")}>Keep my session</button>
                    <button type="button" className="btn-ghost" onClick={() => setMode("cancelled")}>Cancel session</button>
                  </div>
                </div>
              )}
              {mode === "cancelled" && (
                <PreviewDone title="Your session is cancelled." body={<>This session was cancelled{reason ? `: ${reason}` : "."} You are welcome to book another session whenever you are ready. Preview only: nothing changed.</>}>
                  <Link to="/consultations" className="btn-gold">Book another session</Link>
                  <button type="button" className="btn-ghost" onClick={() => setMode("view")}>Restore the sample</button>
                </PreviewDone>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
