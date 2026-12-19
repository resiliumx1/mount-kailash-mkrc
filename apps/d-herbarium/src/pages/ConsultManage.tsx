import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSlots, SlotPicker, fmtLC, fmtSlot } from "@/components/SlotPicker";
import { useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Icon, PreviewRibbon, Stamp } from "@/components/ui";

/** Sample package for the preview; on the live site this comes from the client's account. */
const PKG = { total: 5, used: 2 };

export default function ConsultManage() {
  useTitle("Manage your consultation | Mount Kailash");
  const { token = "" } = useParams();
  const slots = useSlots();
  const initial = useMemo(() => slots[2] ?? slots[0] ?? new Date(), [slots]);
  const [time, setTime] = useState<Date>(initial);
  const [mode, setMode] = useState<"view" | "move" | "cancel" | "cancelled">("view");
  const [pick, setPick] = useState<Date | null>(null);
  const [reason, setReason] = useState("");
  const [moved, setMoved] = useState(false);

  if (!token || token === "invalid") return (
    <section className="wrap grid min-h-[60vh] items-center gap-10 py-16 md:grid-cols-[220px_1fr]">
      <Botanical kind="seed" className="mx-auto h-[220px] text-ink/60" />
      <div><Stamp now>Link not valid</Stamp><h1 className="h-display mt-5 text-[clamp(40px,5vw,72px)]">This link is not valid</h1><p className="lede mt-3">That booking link is not valid.</p><Link to="/consultations" className="btn-ink mt-6">Book a consultation</Link></div>
    </section>
  );

  const cancelled = mode === "cancelled";
  return (
    <section className="wrap pb-24 pt-6">
      <span className="eyebrow">Your consultation</span>
      <h1 className="h-display mb-4 mt-3 text-[clamp(44px,6vw,90px)]">{cancelled ? "This session was cancelled" : "Manage your booking"}</h1>
      <PreviewRibbon>Sample booking: on the live site this page loads the booking behind your private link. Changes here are not saved.</PreviewRibbon>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-4 font-mono text-[13px] text-ink-soft">MKRC Consultation · Reference MK-SAMPLE · Sample client</p>
          <dl className="border-t border-ink font-mono text-[14px]">
            {[["Your time", fmtSlot(time)], ["Saint Lucia time", fmtLC(time)], ["Length", "30–45 minutes"], ["Paid", "US$300.00"], ["Where", cancelled ? "Online session" : "Online, private video link"]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[130px_1fr] border-b border-ink/30 py-3"><dt className="text-ink-soft">{k}</dt><dd className={cancelled && k === "Your time" ? "line-through" : ""}>{v}</dd></div>
            ))}
          </dl>
          {moved && !cancelled && <p className="mt-4 rounded-tag bg-sulfur p-4 text-[15px]" role="status">Your session has moved. Now {fmtSlot(time)}. On the live site a fresh calendar invitation is sent.</p>}
          {cancelled ? (
            <div className="mt-8"><p className="text-[17px]">This session was cancelled{reason ? `: ${reason}` : "."} You are welcome to book another session whenever you are ready.</p><Link to="/consultations" className="btn-ink mt-5">Book another session</Link></div>
          ) : mode === "view" ? (
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setMode("move")} className="btn-ink">Reschedule this session</button><button type="button" onClick={() => setMode("cancel")} className="btn-line">Cancel this session</button></div>
              <p className="font-mono text-[12px] text-ink-soft">Changes can be made up to 24 hours before your session. Final cancellation and refund terms are shown before you pay.</p>
            </div>
          ) : null}

          {/* package tracking (sample data) */}
          <div className="mt-10 rounded-tag border border-ink bg-card p-6" aria-labelledby="pkg-title">
            <p className="font-mono text-[12px] uppercase tracking-[.08em] text-ink-soft">Sample package</p>
            <h2 id="pkg-title" className="mt-1 font-display text-[26px] leading-tight">Five-session package</h2>
            <ol className="mt-4 flex gap-1.5" aria-label={`${PKG.used} of ${PKG.total} sessions used`}>
              {Array.from({ length: PKG.total }, (_, i) => <li key={i} className={`h-3 flex-1 rounded-full ${i < PKG.used ? "bg-canopy" : "border border-ink/50"}`} />)}
            </ol>
            <p className="mt-3 text-[16px]"><b className="font-medium">{PKG.total - PKG.used} sessions remaining</b> <span className="text-ink-soft">· {PKG.used} of {PKG.total} used, including this one</span></p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/consultations#book" className="btn-ink !min-h-[44px]">Book your next session</Link>
              <Link to="/account" className="btn-line !min-h-[44px]">Sessions in your account</Link>
            </div>
          </div>
        </div>
        {!cancelled && (
          <aside className="on-dark rounded-tag bg-canopy p-7 text-paper">
            <p className="tag-mono text-sulfur">Join your session</p>
            <p className="mt-2 font-display text-[28px] leading-tight">Your video room</p>
            <p className="mt-2 text-[15px] text-paper/90">Your join link arrives by email and also appears here. Open it a few minutes early; the same link works for the whole session.</p>
            <span className="mt-5 flex min-h-[48px] items-center gap-2 rounded-tag border border-paper/30 px-4 font-mono text-[13px] text-paper/90"><Icon.video className="h-5 w-5" />Link appears on the live booking</span>
          </aside>
        )}
      </div>
      {mode === "move" && (
        <div className="mt-12 rounded-tag bg-card p-5 sm:p-8">
          <p className="eyebrow mb-5">Choose a new time</p>
          <SlotPicker value={pick} onChange={setPick} />
          <div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => setMode("view")} className="btn-line"><Icon.back className="h-4 w-4" />Keep my current time</button><button type="button" disabled={!pick} onClick={() => { if (pick) { setTime(pick); setMoved(true); setMode("view"); } }} className="btn-ink disabled:opacity-40">Confirm new time</button></div>
        </div>
      )}
      {mode === "cancel" && (
        <div role="dialog" aria-modal="true" aria-labelledby="cx" className="fixed inset-0 z-[95] grid place-items-center bg-ink/60 p-4">
          <div className="flip w-full max-w-[520px] rounded-tag bg-paper p-7">
            <h2 id="cx" className="font-display text-[32px]">Cancel this consultation?</h2>
            <p className="mt-2 text-[16px] text-ink-soft">Your time will be released for someone else. If you would rather move it, close this and choose Reschedule instead.</p>
            <label className="field mt-5"><span>Reason (optional)</span><textarea rows={3} className="input" value={reason} onChange={(e) => setReason(e.target.value)} /></label>
            <div className="mt-6 flex flex-wrap gap-3"><button type="button" autoFocus onClick={() => setMode("view")} className="btn-line">Keep my session</button><button type="button" onClick={() => setMode("cancelled")} className="btn bg-seal text-paper">Cancel session</button></div>
          </div>
        </div>
      )}
    </section>
  );
}
