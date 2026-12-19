import { Link } from "react-router-dom";
import { kpis, tasks, weeklyRevenue, type Task } from "@shared/admin/model";
import { TODAY, customerById } from "@shared/admin/sample";
import { useAdmin, type Data } from "../store";
import { Chip, PageHeader, Panel, Stat, cx, fmtDate, fmtTime, stDayKey, usd, xcd } from "../ui";
import { Icon } from "../../components/Icon";

const URGENCY: Record<Task["urgency"], { label: string; color: string }> = {
  now: { label: "Now", color: "#a13a22" }, today: { label: "Today", color: "#A87A0C" }, "this week": { label: "This week", color: "#3567B5" },
};
/** Re-count each task from the live preview state, so finishing work makes the list shorter. */
function liveCount(t: Task, d: Data): number {
  const real = d.orders.filter((o) => !o.isTest);
  switch (t.id) {
    case "pack": return real.filter((o) => o.payment === "paid" && o.stage >= 1 && o.stage < 4).length;
    case "alerts": return d.alerts.filter((a) => a.status !== "resolved").length;
    case "pickup": return real.filter((o) => o.fulfilment === "ready_for_pickup").length;
    case "overdue": return d.plans.filter((p) => !p.isTest && p.status === "overdue").length;
    case "leads": return d.leads.filter((l) => !l.owner).length;
    case "reviews": return d.reviews.filter((r) => r.status === "pending").length;
    case "applications": return d.students.filter((s) => s.status === "applied").length;
    case "deposits": return d.bookings.filter((b) => b.kind === "Retreat" && b.status === "pending_payment").length;
    default: return t.count;
  }
}

export default function Dashboard() {
  const { data } = useAdmin();
  const list = tasks.map((t) => ({ ...t, count: liveCount(t, data) })).filter((t) => t.count > 0);
  const total = list.reduce((s, t) => s + t.count, 0);
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const change = kpis.revenuePrev30 ? ((kpis.revenue30 - kpis.revenuePrev30) / kpis.revenuePrev30) * 100 : 0;
  const upcoming = data.bookings.filter((b) => new Date(b.start) >= new Date(TODAY.getTime() - 12 * 3600000) && b.status !== "cancelled")
    .sort((a, b) => +new Date(a.start) - +new Date(b.start)).slice(0, 6);
  const isToday = (iso: string) => stDayKey(iso) === stDayKey(TODAY);
  return (
    <>
      <PageHeader title="Today" desc={`${fmtDate(TODAY.toISOString(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}. What needs doing first, then the numbers.`} />

      <Panel title={`Needs attention: ${total} items in ${list.length} areas`} pad={false} id="attn">
        <p className="m-0 border-b border-line px-4 py-2.5 text-[14px] text-muted sm:px-5">Each line says what the number counts and opens the list already filtered. Most urgent first.</p>
        <ul className="m-0 list-none p-0">
          {list.map((t) => (
            <li key={t.id} className="border-b border-line last:border-0">
              <Link to={t.to} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1 px-4 py-3 no-underline hover:bg-[#fbf9f6] sm:grid-cols-[96px_auto_1fr_auto_auto] sm:px-5">
                <span className="hidden items-center gap-1.5 text-[13px] font-medium sm:inline-flex" style={{ color: URGENCY[t.urgency].color }}><span aria-hidden className="h-2 w-2 rounded-full" style={{ background: URGENCY[t.urgency].color }} />{URGENCY[t.urgency].label}</span>
                <span className="inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-xl bg-cream px-2 text-[17px] font-medium text-deep [font-variant-numeric:tabular-nums]">{t.count}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium text-deep">{t.title}</span>
                  <span className="block text-[13px] text-muted"><span className="sm:hidden" style={{ color: URGENCY[t.urgency].color }}>{URGENCY[t.urgency].label} · </span>{t.area}: {t.detail}</span>
                </span>
                <span className="hidden text-[13px] text-muted sm:block">{t.area}</span>
                <Icon name="arrow" size={18} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-deep" />
              </Link>
            </li>
          ))}
          {!list.length && <li className="px-5 py-8 text-center text-muted">Nothing waiting. Well done.</li>}
        </ul>
      </Panel>

      <h2 className="mb-3 mt-8 text-[18px] font-medium">The numbers, last 30 days</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Revenue" tone="#2F7D3A" value={usd(kpis.revenue30)} note={<>{xcd(kpis.revenue30)} · <span className={change >= 0 ? "text-[#1f6234]" : "text-[#9b3520]"}>{change >= 0 ? "+" : ""}{change.toFixed(1)}%</span> on the 30 days before</>} />
        <Stat label="Paid orders" tone="#2F7D3A" value={kpis.orders30} note={`Average order ${usd(kpis.avgOrder)}`} />
        <Stat label="Owed on payment plans" tone="#A87A0C" value={usd(kpis.outstandingPlans)} note="Active and overdue plans, balance still to pay" />
        <Stat label="Upcoming bookings" tone="#0F7F93" value={kpis.upcomingBookings} note="Consultations and retreats, not cancelled" />
      </div>
      <p className="mt-2 text-[13px] text-muted">{kpis.note}</p>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Revenue per week, last 8 weeks" id="rev">
          <figure className="m-0">
            <div className="flex h-[200px] items-end gap-2 sm:gap-3" aria-hidden>
              {weeklyRevenue.map((w, i) => (
                <div key={w.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-[11px] text-muted [font-variant-numeric:tabular-nums]">{Math.round(w.usd)}</span>
                  <div className={cx("w-full max-w-[44px] rounded-t-lg", i === weeklyRevenue.length - 1 ? "bg-deep" : "bg-[#9fc2ad]")} style={{ height: `${Math.max(3, (w.usd / max) * 160)}px` }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-2 sm:gap-3" aria-hidden>{weeklyRevenue.map((w) => <span key={w.label} className="flex-1 text-center text-[11px] text-muted">{w.label}</span>)}</div>
            <figcaption className="mt-3 text-[13px] text-muted">US$ per week ending on the date shown. Paid orders only, net of refunds.</figcaption>
            <table className="sr-only"><caption>Revenue per week</caption><thead><tr><th scope="col">Week ending</th><th scope="col">Revenue</th></tr></thead>
              <tbody>{weeklyRevenue.map((w) => <tr key={w.label}><td>{w.label}</td><td>{usd(w.usd)}</td></tr>)}</tbody></table>
          </figure>
        </Panel>
        <Panel title="Today and upcoming bookings" actions={<Link to="/admin/calendar" className="text-[14px] text-leaf underline underline-offset-2">Open calendar</Link>} pad={false} id="bk">
          <ul className="m-0 list-none p-0">
            {!upcoming.length && <li className="px-5 py-8 text-center text-muted">No bookings coming up.</li>}
            {upcoming.map((b) => (
              <li key={b.id} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0 sm:px-5">
                <span className="w-[64px] shrink-0 text-center">
                  <span className="block text-[12px] uppercase tracking-wide text-muted">{isToday(b.start) ? "Today" : fmtDate(b.start, { weekday: "short" })}</span>
                  <span className="block text-[15px] font-medium">{fmtDate(b.start, { day: "numeric", month: "short" })}</span>
                </span>
                <span aria-hidden className="h-9 w-1 shrink-0 rounded-full" style={{ background: b.kind === "Retreat" ? "#0F7F93" : "#6A4BA8" }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px]">{b.title}</span>
                  <span className="block truncate text-[13px] text-muted">{b.kind} · {customerById(b.customerId).name} · {b.kind === "Consultation" ? fmtTime(b.start) : `${b.guests} guest${b.guests > 1 ? "s" : ""}`}</span>
                  <Chip className="mt-1 sm:hidden">{b.status === "pending_payment" ? "Awaiting payment" : b.status === "confirmed" ? "Confirmed" : b.status}</Chip>
                </span>
                <Chip className="hidden sm:inline-flex">{b.status === "pending_payment" ? "Awaiting payment" : b.status === "confirmed" ? "Confirmed" : b.status}</Chip>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
