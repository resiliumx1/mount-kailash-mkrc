import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { kpis, weeklyRevenue } from "@shared/admin/model";
import { customerById, TODAY } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { useAdmin } from "../store";
import { liveTasks } from "../derive";
import { Chip, Ico, PageHead, Panel, Stat, TZ, btn, cx, fdate, money, Input } from "../ui";

const urgencyLabel = { now: "Do now", today: "Today", "this week": "This week" } as const;

export default function Dashboard() {
  const { s } = useAdmin();
  const tasks = liveTasks(s);
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const upcoming = s.bookings.filter((b) => new Date(b.start) >= new Date(TODAY.getTime() - 86400000) && b.status !== "cancelled")
    .sort((a, b) => a.start.localeCompare(b.start)).slice(0, 7);
  const change = kpis.revenuePrev30 ? Math.round(((kpis.revenue30 - kpis.revenuePrev30) / kpis.revenuePrev30) * 100) : 0;
  const total = tasks.reduce((t, x) => t + x.count, 0);
  return (
    <>
      <PageHead title="Today" lede={<>{TODAY.toLocaleDateString("en-GB", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" })} (sample date). {tasks.length ? <>There are <strong className="font-medium text-ink">{tasks.length} kinds of work</strong> waiting ({total} items in all), most urgent first. Each line opens the list already filtered.</> : "Nothing is waiting."}</>} />

      <Panel title="Needs attention" pad={false} className="mb-6">
        <ul className="divide-y divide-[#efe8dc]">
          {tasks.map((t) => (
            <li key={t.id}>
              <Link to={t.to} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-[#f8f3ea] sm:grid-cols-[110px_auto_1fr_auto] sm:px-5">
                <span className={cx("hidden text-[12.5px] font-medium sm:block", t.urgency === "now" ? "text-[#8f2f22]" : t.urgency === "today" ? "text-[#7a5415]" : "text-ink-mute")}>{urgencyLabel[t.urgency]}</span>
                <span className="grid h-10 w-11 place-items-center rounded-full bg-green text-[15px] font-medium tabular-nums text-cream">{t.count}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium text-ink">{t.title}</span>
                  <span className="block text-[13.5px] text-ink-mute"><span className="sm:hidden">{urgencyLabel[t.urgency]} · </span>{t.area}: {t.detail.charAt(0).toLowerCase() + t.detail.slice(1)}. {t.count === 1 ? "1 item" : `${t.count} items`}.</span>
                </span>
                <span className="text-ink-mute transition-transform group-hover:translate-x-0.5 group-hover:text-green">{Ico.arrow()}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <h2 className="mb-3 text-[16px] font-medium text-green">The last 30 days</h2>
      <div className="mb-2 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Revenue (paid, net)" value={money(kpis.revenue30)} note={`${change >= 0 ? "+" : ""}${change}% on the 30 days before (${money(kpis.revenuePrev30)})`} />
        <Stat label="Paid orders" value={kpis.orders30} note="Orders that were actually paid" />
        <Stat label="Average order" value={money(kpis.avgOrder)} />
        <Stat label="Owed on payment plans" value={money(kpis.outstandingPlans)} note="Active and overdue plans" tone="warn" />
        <Stat label="Upcoming bookings" value={kpis.upcomingBookings} note="Consultations and retreats, not cancelled" />
      </div>
      <p className="mb-6 text-[13px] text-ink-mute">{kpis.note}</p>

      <div className="grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Revenue by week" actions={<Link to="/admin/reports" className={btn("plain", true)}>Open reports</Link>}>
          <figure>
            <div className="flex h-[200px] items-end gap-2 sm:gap-3" role="img" aria-label={`Paid revenue for the last 8 weeks: ${weeklyRevenue.map((w) => `${w.label} ${money(w.usd)}`).join(", ")}`}>
              {weeklyRevenue.map((w, k) => (
                <div key={w.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[11.5px] tabular-nums text-ink-mute">{Math.round(w.usd).toLocaleString("en-US")}</span>
                  <div className={cx("w-full max-w-[46px] rounded-t-md", k === weeklyRevenue.length - 1 ? "bg-gold-deep" : "bg-green-leaf/80")} style={{ height: `${Math.max(3, (w.usd / max) * 150)}px` }} />
                  <span className="whitespace-nowrap text-[11.5px] text-ink-mute">{w.label}</span>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-[13px] text-ink-mute">US$ per week ending on the date shown. Paid orders only, net of refunds; the gold bar is the current week.</figcaption>
          </figure>
        </Panel>

        <Panel title="Today and coming up" pad={false} actions={<Link to="/admin/calendar" className={btn("plain", true)}>Calendar</Link>}>
          <ul className="divide-y divide-[#efe8dc]">
            {upcoming.map((b) => (
              <li key={b.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
                <span className={cx("h-9 w-1 shrink-0 rounded-full", b.kind === "Retreat" ? "bg-gold-deep" : "bg-green-leaf")} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] leading-snug text-ink">{b.title}</p>
                  <p className="text-[13px] text-ink-mute">{b.kind} · {fdate(b.start, b.kind === "Consultation")} · {customerById(b.customerId).name}</p>
                </div>
                <Chip status={b.status} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

export function Login() {
  const nav = useNavigate();
  const [step, setStep] = useState<"password" | "code">("password");
  return (
    <div className="adm on-cream grid min-h-screen place-items-center bg-green-deep px-4 py-10">
      <div className="w-full max-w-[420px] rounded-2xl bg-[#fdfbf8] p-7 shadow-2xl sm:p-9">
        <img src={media.logoGreen} alt="" width={48} height={48} className="mb-4 h-12 w-12" />
        <h1 className="display text-[34px] leading-tight text-green">Staff sign in</h1>
        <p className="mt-1 text-[14.5px] text-ink-mute">Mount Kailash admin. {step === "password" ? "Use your staff email and password." : "Enter the 6-digit code from your authenticator app."}</p>
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); if (step === "password") setStep("code"); else nav("/admin"); }}>
          {step === "password" ? (
            <>
              <Input label="Email" type="email" autoComplete="username" placeholder="you@mountkailashslu.com" />
              <Input label="Password" type="password" autoComplete="current-password" />
              <button type="submit" className={cx(btn("primary"), "w-full")}>Continue</button>
              <p className="text-center text-[13px] text-ink-mute">Forgot your password? Ask the owner to send a reset link from Staff and roles.</p>
            </>
          ) : (
            <>
              <Input label="Sign-in code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="123456" hint="Two-step sign-in is on for every staff account." />
              <button type="submit" className={cx(btn("primary"), "w-full")}>Sign in</button>
              <button type="button" onClick={() => setStep("password")} className={cx(btn("plain", true), "w-full")}>Back</button>
            </>
          )}
        </form>
        <div className="mt-6 border-t border-[#ebe3d6] pt-5">
          <p className="mb-3 text-[13px] text-ink-mute">This is a preview: there is no real sign-in and nothing is checked.</p>
          <Link to="/admin" className={cx(btn("gold"), "w-full")}>Enter the preview</Link>
        </div>
      </div>
    </div>
  );
}
