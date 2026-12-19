import { Link } from "react-router-dom";
import { tasks, kpis, weeklyRevenue } from "@shared/admin/model";
import { customerById, TODAY, usd } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin } from "../store";
import { liveCounts, taskCount } from "../derive";
import { Card, Chip, PageHead, Section, Stat, fmtDate, fmtTime, plural } from "../ui";

const URGENCY: Record<string, { label: string; tone: "bad" | "warn" | "neutral" }> = {
  now: { label: "Do now", tone: "bad" }, today: { label: "Today", tone: "warn" }, "this week": { label: "This week", tone: "neutral" },
};
/** Counts explained in words, so nobody has to guess what a number means. */
const WORDS: Record<string, (n: number) => string> = {
  pack: (n) => `${plural(n, "paid order")} waiting to be packed`,
  alerts: (n) => `${plural(n, "payment problem")} still open or retrying`,
  pickup: (n) => `${plural(n, "order")} on the shelf for collection`,
  overdue: (n) => `${plural(n, "plan")} with an instalment past due`,
  leads: (n) => `${plural(n, "enquiry", "enquiries")} nobody has picked up`,
  stock: (n) => `${plural(n, "product")} low or not counted`,
  reviews: (n) => `${plural(n, "review")} not yet on the shop`,
  followups: (n) => `${plural(n, "client")} due a follow-up session`,
  deposits: (n) => `${plural(n, "place")} held without a deposit`,
  applications: (n) => `${plural(n, "application")} waiting for a decision`,
  carts: (n) => `${plural(n, "cart")} whose owner agreed to reminders`,
};

export default function Dashboard() {
  const { s } = useAdmin();
  const live = liveCounts(s);
  const rows = tasks.map((t) => ({ ...t, count: live[taskCount[t.id]] ?? t.count })).filter((t) => t.count > 0);
  const max = Math.max(...weeklyRevenue.map((w) => w.usd), 1);
  const change = kpis.revenuePrev30 ? Math.round(((kpis.revenue30 - kpis.revenuePrev30) / kpis.revenuePrev30) * 100) : 0;
  const upcoming = s.bookings.filter((b) => new Date(b.end) >= TODAY && b.status !== "cancelled").sort((a, b) => +new Date(a.start) - +new Date(b.start)).slice(0, 7);
  const isToday = (iso: string) => new Date(iso).toDateString() === TODAY.toDateString();
  return (
    <>
      <PageHead code="No. 00" group="Dashboard" title="Today"
        intro={<>Wednesday 16 December 2026. The list below is work to do, most urgent first; each line opens the filtered page. The numbers after it count paid orders only.</>} />

      <Section title="Needs attention" id="h-attn" aside={<span className="font-mono text-[12px] text-ink-soft">{plural(rows.length, "item")} · counts update as you work</span>}>
        <Card>
          <ol className="divide-y divide-ink/10">
            {rows.map((t) => {
              const u = URGENCY[t.urgency];
              return (
                <li key={t.id}>
                  <Link to={t.to} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-paper sm:grid-cols-[56px_120px_1fr_auto_auto]">
                    <span className="row-span-2 grid h-11 w-11 place-items-center rounded-tag border border-ink/30 bg-paper font-display text-[22px] leading-none sm:row-span-1">{t.count}</span>
                    <span className="hidden font-mono text-[11px] uppercase tracking-[.07em] text-ink-mute sm:block">{t.area}</span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug group-hover:underline group-hover:underline-offset-4">{t.title}</span>
                      <span className="block text-[13.5px] leading-snug text-ink-soft">{WORDS[t.id]?.(t.count) ?? t.detail}. {t.detail}.</span>
                    </span>
                    <span className="col-start-2 sm:col-start-auto"><Chip tone={u.tone}>{u.label}</Chip></span>
                    <Icon.arrow className="hidden h-4 w-4 text-ink-soft sm:block" />
                  </Link>
                </li>
              );
            })}
            {rows.length === 0 && <li className="px-4 py-8 text-center text-ink-soft">Nothing waiting. Every list is clear.</li>}
          </ol>
        </Card>
      </Section>

      <Section title="Last 30 days" id="h-kpi" aside={<span className="text-[13px] text-ink-soft">{kpis.note}</span>}>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Stat label="Revenue" value={usd(kpis.revenue30)} note={`${change >= 0 ? "Up" : "Down"} ${Math.abs(change)}% on the 30 days before (${usd(kpis.revenuePrev30)}).`} />
          <Stat label="Paid orders" value={kpis.orders30} note="Orders with a captured payment." />
          <Stat label="Average order" value={usd(kpis.avgOrder)} note="Revenue divided by paid orders." />
          <Stat label="Owed on plans" value={usd(kpis.outstandingPlans)} note="Balance left on active and overdue payment plans." />
          <Stat label="Upcoming bookings" value={kpis.upcomingBookings} note="Consultations and retreat places from today on." />
        </div>
      </Section>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
        <Section title="Revenue by week" id="h-chart" aside={<Link to="/admin/reports" className="text-[14px] underline underline-offset-4">Open reports</Link>}>
          <Card className="p-4">
            <figure>
              <div className="flex h-[200px] items-end gap-2 border-b border-ink/30 sm:gap-3" role="img" aria-label={`Weekly paid revenue for the last 8 weeks: ${weeklyRevenue.map((w) => `${w.label} ${usd(w.usd)}`).join(", ")}`}>
                {weeklyRevenue.map((w, i) => (
                  <div key={w.label} className="flex h-full flex-1 flex-col justify-end">
                    <span className="mb-1 text-center font-mono text-[10.5px] text-ink-soft">{Math.round(w.usd)}</span>
                    <span className={`block rounded-t-[2px] ${i === weeklyRevenue.length - 1 ? "bg-sulfur" : "bg-moss"}`} style={{ height: `${Math.max(2, (w.usd / max) * 150)}px` }} />
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex gap-2 sm:gap-3">{weeklyRevenue.map((w) => <span key={w.label} className="flex-1 text-center font-mono text-[10.5px] text-ink-mute">{w.label}</span>)}</div>
              <figcaption className="mt-3 text-[13px] text-ink-soft">US$ per week ending on the date shown. Paid orders, net of refunds. This week in yellow.</figcaption>
            </figure>
          </Card>
        </Section>

        <Section title="Today and upcoming bookings" id="h-book" aside={<Link to="/admin/calendar" className="text-[14px] underline underline-offset-4">Calendar</Link>}>
          <Card>
            <ul className="divide-y divide-ink/10">
              {upcoming.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2.5 sm:flex-nowrap">
                  <span className={`w-[64px] shrink-0 font-mono text-[11.5px] leading-tight ${isToday(b.start) ? "text-seal" : "text-ink-soft"}`}>{isToday(b.start) ? "Today" : fmtDate(b.start).replace(/ \d{4}$/, "")}<br />{b.kind === "Consultation" ? fmtTime(b.start) : "arrive"}</span>
                  <span className={`h-8 w-1 shrink-0 rounded-full ${b.kind === "Retreat" ? "bg-sulfur" : "bg-moss"}`} aria-hidden />
                  <span className="min-w-0 flex-1"><span className="block text-[14.5px] leading-snug sm:truncate">{b.title}</span><span className="block text-[12.5px] text-ink-soft sm:truncate">{customerById(b.customerId).name} · {b.kind} · {b.mode}</span></span>
                  <span className="w-full pl-[calc(64px+1.75rem)] sm:w-auto sm:pl-0"><Chip status={b.status}>{b.status.replace(/_/g, " ")}</Chip></span>
                </li>
              ))}
            </ul>
          </Card>
        </Section>
      </div>
    </>
  );
}
