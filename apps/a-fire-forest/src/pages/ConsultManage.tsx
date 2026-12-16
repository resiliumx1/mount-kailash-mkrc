import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "@shared/lib/site";
import { Btn, Eyebrow, PreviewDone, PreviewRibbon, useTitle } from "../lib/ui";
import { SlotPicker, fmtSlot, scheduleSlots, userTz } from "../lib/slots";
import { ICalendar, IClock, IVideo, IWhatsApp } from "../lib/icons";

/** Manage a booking from the link in the confirmation email. Previews show a labelled sample booking. */
export default function ConsultManage() {
  useTitle("Manage your consultation | Mount Kailash");
  const { token } = useParams();
  const tz = userTz();
  const [booked] = useState<Date>(() => scheduleSlots()[2] ?? new Date());
  const [mode, setMode] = useState<"view" | "reschedule" | "cancel" | "done-r" | "done-c">("view");
  const [slot, setSlot] = useState<Date | null>(null);
  const [reason, setReason] = useState("");

  const rows: [string, string][] = [
    ["Session", "MKRC Consultation"],
    ["With", "Rt. Hon. Priest Kailash K. Leonce"],
    ["Your time", fmtSlot(booked, tz)],
    ["Saint Lucia time", fmtSlot(booked, "America/St_Lucia")],
    ["Format", "Online, private video link"],
    ["Reference", "MK-SAMPLE"],
  ];

  return (
    <div className="wrap max-w-[1000px] pb-24 pt-8 lg:pt-14">
      <Eyebrow>Your consultation</Eyebrow>
      <h1 className="m-0 mt-3 text-[clamp(44px,6vw,84px)] font-light leading-[0.95] tracking-[-0.03em]">Manage your booking</h1>
      <div className="mt-6"><PreviewRibbon>Sample booking{token && token !== "sample" ? ` (link ${token.slice(0, 8)}…)` : ""}. On the live site this page opens from the private link in your confirmation email and shows your real booking.</PreviewRibbon></div>

      <section className="mt-10 rounded-[28px] bg-moss p-7 sm:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-leaf/30 px-3 py-1 text-[14px] text-soft"><span className="h-2 w-2 rounded-full bg-[#7fc39d]" />Confirmed</span>
          <span className="text-[15px] text-stone">Sample</span>
        </div>
        <dl className="m-0 flex flex-col border-t border-line2">
          {rows.map(([a, b]) => (
            <div key={a} className="grid gap-1 border-b border-line2 py-4 text-[17px] sm:grid-cols-[180px_1fr] sm:gap-4"><dt className="text-ash">{a}</dt><dd className="m-0">{b}</dd></div>
          ))}
        </dl>
        <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[15px] text-ash">
          <li className="flex items-center gap-2"><IVideo size={18} className="text-ember" />Joining link arrives by email before your session</li>
          <li className="flex items-center gap-2"><IClock size={18} className="text-ember" />Reschedule or cancel from this page</li>
        </ul>
        {mode === "view" && (
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn onClick={() => setMode("reschedule")}><ICalendar size={18} /> Choose another time</Btn>
            <Btn v="ghost" onClick={() => setMode("cancel")}>Cancel this session</Btn>
          </div>
        )}
      </section>

      {/* five-session package tracking (review C2); sample numbers in the preview */}
      <section aria-labelledby="pkg-h" className="mt-8 rounded-[28px] bg-moss2 p-7 sm:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="pkg-h" className="m-0 text-[clamp(26px,2.6vw,34px)] font-light">Your five-session package</h2>
          <span className="text-[15px] text-ash">Sample</span>
        </div>
        <p className="m-0 mt-3 text-[18px] text-body"><strong className="font-normal text-cream">3 of 5 sessions remaining.</strong> 2 used, including this booking.</p>
        <ol className="m-0 mt-5 flex list-none gap-2 p-0" aria-label="Package sessions">
          {[1, 2, 3, 4, 5].map((n) => <li key={n} className={`grid h-11 flex-1 place-items-center rounded-full text-[15px] ${n <= 2 ? "bg-ember text-coal" : "border border-line2 text-ash"}`}><span className="sr-only">Session </span>{n}<span className="sr-only">{n <= 2 ? ", used" : ", remaining"}</span></li>)}
        </ol>
        <p className="m-0 mt-5 text-[16px] leading-relaxed text-body">Book each follow-up from your account or from the consultation page, choosing “Follow-on session” and using the email on your package. Each booking can be moved or cancelled from its own link.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Btn to="/consultations" v="ghost">Book a follow-on session</Btn><Btn to="/login" v="text">Sign in to see all sessions</Btn></div>
      </section>

      {mode === "reschedule" && (
        <section className="fade mt-8 rounded-[28px] bg-moss2 p-7 sm:p-10">
          <h2 className="m-0 mb-2 text-[clamp(30px,3vw,42px)] font-light">Pick a new time</h2>
          <p className="m-0 mb-6 text-[17px] text-ash">Tuesdays and Thursdays, afternoons in Saint Lucia. Times show in your timezone.</p>
          <SlotPicker value={slot} onChange={setSlot} />
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn onClick={() => setMode("done-r")} disabled={!slot}>Move my session</Btn>
            <Btn v="ghost" onClick={() => { setMode("view"); setSlot(null); }}>Keep my current time</Btn>
          </div>
        </section>
      )}

      {mode === "cancel" && (
        <section role="dialog" aria-labelledby="cx" className="fade mt-8 rounded-[28px] border border-[#f0a08a]/40 bg-night p-7 sm:p-10">
          <h2 id="cx" className="m-0 mb-2 text-[clamp(30px,3vw,42px)] font-light">Cancel this session?</h2>
          <p className="m-0 mb-6 max-w-2xl text-[17px] leading-relaxed text-body">Your time will be released for someone else. If you paid, our team will be in touch about your refund or a credit toward another session.</p>
          <label className="flex max-w-2xl flex-col gap-2 text-[15px] text-body">A short reason (optional)<textarea rows={3} className="field" value={reason} onChange={(e) => setReason(e.target.value)} /></label>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => setMode("done-c")} className="min-h-[50px] rounded-full bg-[#b5533c] px-6 text-[17px] font-medium text-cream hover:bg-[#c8634a]">Yes, cancel it</button>
            <Btn v="ghost" onClick={() => setMode("view")}>Keep my booking</Btn>
          </div>
        </section>
      )}

      {mode === "done-r" && slot && (
        <div className="mt-8"><PreviewDone title="Your session would move" onReset={() => { setMode("view"); setSlot(null); }} resetLabel="Back to the booking">
          New time: <strong className="font-normal text-cream">{fmtSlot(slot, tz)}</strong>. On the live site you'd get an updated email and calendar invite. Nothing has changed from this preview.
        </PreviewDone></div>
      )}
      {mode === "done-c" && (
        <div className="mt-8"><PreviewDone title="Your session would be cancelled" onReset={() => setMode("view")} resetLabel="Back to the booking">
          On the live site the time is released and you get an email to confirm. Nothing has been cancelled from this preview.
        </PreviewDone></div>
      )}

      <div className="mt-12 flex flex-wrap items-center gap-4 text-[16px] text-ash">
        Something else? <a href={site.whatsappLink("Hello, I have a question about my consultation booking.")} target="_blank" rel="noreferrer" className="link-u inline-flex min-h-[44px] items-center gap-2"><IWhatsApp size={18} /> Message us on WhatsApp</a>
        <Link to="/consultations" className="link-u inline-flex min-h-[44px] items-center">Book another session</Link>
      </div>
    </div>
  );
}
