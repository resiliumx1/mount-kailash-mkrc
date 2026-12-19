import { Link } from "react-router-dom";
import { kpis, weeklyRevenue } from "@shared/admin/model";
import { TODAY } from "@shared/admin/sample";
import { IArrow } from "../../lib/icons";
import { custName, liveTasks, useAdmin } from "../store";
import { Card, Kpi, Page, Status, fmtDateTime, usd, xcd } from "../ui";

const urgencyTone = { Now: "bad", Today: "warn", "This week": "neutral" } as const;

export default function Dashboard() {
  const { s } = useAdmin();
  const tasks = liveTasks(s);
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const change = kpis.revenuePrev30 ? Math.round(((kpis.revenue30 - kpis.revenuePrev30) / kpis.revenuePrev30) * 100) : 0;
  const soon = s.bookings.filter((b) => new Date(b.start) >= new Date(TODAY.getTime() - 12 * 3600000) && b.status !== "cancelled")
    .sort((a, b) => +new Date(a.start) - +new Date(b.start)).slice(0, 6);
  const today = TODAY.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "America/St_Lucia" });
  return (
    <Page title="Today" sub={`${today}. What needs doing first, then how the shop is going.`}>
      <Card title="Needs attention" pad={false} actions={<span className="text-[13px] text-ash">{tasks.length} kinds of task, most urgent first</span>}>
        {tasks.length === 0 ? <p className="m-0 px-5 py-6 text-[15px] text-ash">Nothing waiting. Everything is up to date.</p> : (
          <ul className="m-0 list-none p-0">
            {tasks.map((t) => (
              <li key={t.id} className="border-t border-line first:border-t-0">
                <Link to={t.to} className="group flex items-start gap-3 px-4 py-3 no-underline hover:bg-hover sm:items-center sm:gap-4 sm:px-5">
                  <span aria-hidden="true" className="w-10 shrink-0 text-right text-[24px] font-light leading-7 tabular-nums text-flame">{t.count}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] text-cream">{t.title} <span className="text-[13px] text-stone">· {t.area}</span></span>
                    <span className="block text-[14px] leading-snug text-ash">{t.sentence}</span>
                  </span>
                  <Status tone={urgencyTone[t.urgency as keyof typeof urgencyTone]}>{t.urgency}</Status>
                  <IArrow size={16} className="hidden shrink-0 text-ash transition-transform group-hover:translate-x-1 group-hover:text-flame sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Kpi label="Revenue, last 30 days" value={usd(kpis.revenue30)} hint={<>{xcd(kpis.revenue30)} · {change >= 0 ? "up" : "down"} {Math.abs(change)}% on the 30 days before</>} />
          <Kpi label="Paid orders, last 30 days" value={kpis.orders30} hint="Orders where the payment went through" />
          <Kpi label="Average order" value={usd(kpis.avgOrder)} hint="Revenue divided by paid orders" />
          <Kpi label="Still owed on payment plans" value={usd(kpis.outstandingPlans)} hint="Active and overdue plans, not yet paid" />
          <Kpi label="Upcoming bookings" value={kpis.upcomingBookings} hint="Consultations and retreat places from today on" />
        </div>
        <p className="m-0 text-[13px] text-stone">{kpis.note}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card title="Revenue by week, last 8 weeks" actions={<Link to="/admin/reports" className="text-[14px] text-ash no-underline hover:text-flame">Reports</Link>}>
          <figure className="m-0">
            <div className="flex h-[200px] items-end gap-2 sm:gap-3" role="img" aria-label={`Weekly revenue: ${weeklyRevenue.map((w) => `week to ${w.label} ${usd(w.usd)}`).join(", ")}`}>
              {weeklyRevenue.map((w, i) => (
                <div key={w.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[11.5px] tabular-nums text-ash">{Math.round(w.usd)}</span>
                  <span className={`w-full max-w-[44px] rounded-t-md ${i === weeklyRevenue.length - 1 ? "bg-ember" : "bg-leaf"}`} style={{ height: `${Math.max(3, (w.usd / max) * 150)}px` }} />
                  <span className="truncate text-[11.5px] text-stone">{w.label}</span>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-[13px] text-stone">US dollars, paid orders only, net of refunds. Each bar is the week ending on the date shown; the latest week is highlighted.</figcaption>
          </figure>
        </Card>
        <Card title="Today and upcoming" pad={false} actions={<Link to="/admin/calendar" className="text-[14px] text-ash no-underline hover:text-flame">Calendar</Link>}>
          {soon.length === 0 && <p className="m-0 px-5 py-6 text-[14px] text-ash">Nothing booked from today on. New consultations and retreat places will appear here.</p>}
          <ul className="m-0 list-none p-0">
            {soon.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 first:border-t-0 sm:px-5">
                <span className="min-w-0">
                  <span className="block text-[14.5px] leading-snug">{b.title}</span>
                  <span className="mt-0.5 block text-[13px] text-ash"><span className="whitespace-nowrap text-body">{fmtDateTime(b.start)}</span> · {custName(s, b.customerId)} · {b.mode}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <Status tone={b.kind === "Retreat" ? "good" : "info"}>{b.kind}</Status>
                  {b.status === "pending_payment" && <Status tone="warn">Awaiting payment</Status>}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
