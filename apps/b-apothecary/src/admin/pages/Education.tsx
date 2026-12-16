import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { customerById, type Student } from "@shared/admin/sample";
import type { Webinar } from "@shared/lib/types";
import { useAdmin, patch } from "../store";
import { Bar, Btn, Chip, Confirm, EmptyRow, FilterBox, Note, PageHeader, Pager, Select, Tabs, TableWrap, Toggle, Toolbar, cx, fmtDate, td, th, usd } from "../ui";
import { Icon } from "../../components/Icon";

/* ---------- school ---------- */
const PIPE: Student["status"][] = ["applied", "accepted", "enrolled", "graduated", "deferred"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export function SchoolPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const status = (PIPE.includes(sp.get("status") as Student["status"]) ? sp.get("status") : "all") as "all" | Student["status"];
  const [cert, setCert] = useState<Student | null>(null);
  const rows = data.students.filter((s) => status === "all" || s.status === status);
  const up = (s: Student, p: Partial<Student>, log: string) => act("students", patch<Student>(s.id, p), { log, area: "School" });
  return (
    <>
      <PageHeader title="School" desc="Herbal Physician programme: from application to certificate." />
      <div className="mb-5"><Note icon="book">New capability: the live database has no school tables yet. This page shows how enrolment, fees, attendance and certificates would be run, using sample students.</Note></div>
      <ol className="m-0 mb-6 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-5" aria-label="Pipeline">
        {PIPE.map((s, i) => (
          <li key={s}>
            <button type="button" onClick={() => setSp({ status: s })} aria-pressed={status === s} className={cx("w-full rounded-2xl border p-3 text-left", status === s ? "border-deep bg-white" : "border-line bg-white hover:border-deep")} style={{ boxShadow: `inset 0 3px 0 ${i < 4 ? "#C8571B" : "#c9c2b7"}` }}>
              <span className="block text-[13px] text-muted">{i < 4 ? `Step ${i + 1}` : "On hold"}</span>
              <span className="block text-[16px] font-medium">{cap(s)}</span>
              <span className="block text-[22px] [font-variant-numeric:tabular-nums]">{data.students.filter((x) => x.status === s).length}</span>
            </button>
          </li>
        ))}
      </ol>
      <Tabs label="Students" value={status} onChange={(k) => setSp(k === "all" ? {} : { status: k })} tabs={[{ key: "all" as const, label: "All", count: data.students.length }, ...PIPE.map((s) => ({ key: s, label: cap(s), count: data.students.filter((x) => x.status === s).length }))]} />
      <TableWrap label="Students" minWidth={1060}>
        <thead><tr>{["Student", "Cohort", "Stage", "Fees paid", "Balance", "Attendance", "Modules", "Certificate"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {rows.map((s) => {
            const c = customerById(s.customerId);
            return (
              <tr key={s.id}>
                <td className={td}><Link to={`/admin/customers/${c.id}`} className="text-deep no-underline hover:underline">{c.name}</Link><span className="block text-[12px] text-muted">{c.city}</span></td>
                <td className={td}>{s.cohort}</td>
                <td className={td}><Chip>{cap(s.status)}</Chip></td>
                <td className={td}>{usd(s.paidUsd)}</td>
                <td className={cx(td, "font-medium")}>{usd(s.feeUsd - s.paidUsd)}</td>
                <td className={td}>{s.attendancePct != null ? <span className="flex items-center gap-2"><Bar value={s.attendancePct} color={s.attendancePct < 75 ? "#C8571B" : "#3D715D"} label={`Attendance for ${c.name}`} />{s.attendancePct}%</span> : "–"}</td>
                <td className={td}><span className="flex items-center gap-2"><Bar value={s.modulesDone} max={s.modulesTotal} color="#C8571B" label={`Modules done by ${c.name}`} />{s.modulesDone}/{s.modulesTotal}</span></td>
                <td className={td}><Chip tone={s.certificate === "issued" ? "good" : s.certificate === "eligible" ? "info" : "neutral"}>{cap(s.certificate)}</Chip></td>
                <td className={cx(td, "whitespace-nowrap")}>
                  {s.status === "applied" && <Btn small kind="primary" onClick={() => up(s, { status: "accepted" }, `Accepted ${c.name}'s school application`)}>Accept</Btn>}
                  {s.status === "accepted" && <Btn small onClick={() => up(s, { status: "enrolled", attendancePct: 100 }, `Enrolled ${c.name} in the school`)}>Enrol</Btn>}
                  {s.certificate === "eligible" && <Btn small kind="primary" onClick={() => setCert(s)}>Issue certificate</Btn>}
                </td>
              </tr>
            );
          })}
          {!rows.length && <EmptyRow cols={9}>No students at this stage.</EmptyRow>}
        </tbody>
      </TableWrap>
      <Confirm open={!!cert} onClose={() => setCert(null)} danger={false} title={`Issue certificate to ${cert ? customerById(cert.customerId).name : ""}?`} confirmLabel="Issue certificate"
        onConfirm={() => cert && up(cert, { certificate: "issued", status: "graduated" }, `Issued Herbal Physician certificate to ${customerById(cert.customerId).name}`)}>
        <p className="m-0">{cert && `${cert.modulesDone} of ${cert.modulesTotal} modules done, attendance ${cert.attendancePct}%, balance ${usd(cert.feeUsd - cert.paidUsd)}.`} The certificate is numbered and emailed as a PDF in the live version.</p>
      </Confirm>
    </>
  );
}

/* ---------- webinars ---------- */
const CATS = ["herbal", "nutrition", "women", "men", "detox", "spiritual", "general"];
const PER = 25;
export function WebinarsPage() {
  const { data, act } = useAdmin();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("any");
  const [page, setPage] = useState(1);
  const rows = data.webinars.filter((w) => (cat === "any" || (cat === "featured" ? !!w.is_featured : (w.category ?? "general") === cat)) && (!q.trim() || w.title.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const p = Math.min(page, pages);
  const general = data.webinars.filter((w) => (w.category ?? "general") === "general").length;
  const up = (w: Webinar, x: Partial<Webinar>, log: string) => act("webinars", patch<Webinar>(w.id, x), { log, area: "Website" });
  return (
    <>
      <PageHeader title="Webinars" desc={`${data.webinars.length} replays synced from YouTube. ${general} are still filed under “general”: give each a real category so visitors can find them.`} />
      <Toolbar>
        <FilterBox label="Filter replays" value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Title" />
        <Select label="Category" value={cat} onChange={(v) => { setCat(v); setPage(1); }} options={[["any", "All categories"], ["featured", "Featured only"], ["general", `Needs a category (${general})`], ...CATS.filter((c) => c !== "general").map((c) => [c, cap(c)] as [string, string])]} />
      </Toolbar>
      <TableWrap label="Webinar replays" minWidth={860}>
        <thead><tr>{["Title", "Published", "Category", "Featured", "YouTube"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.slice((p - 1) * PER, p * PER).map((w) => (
            <tr key={w.id}>
              <td className={cx(td, "max-w-[380px]")}>{w.title}</td>
              <td className={cx(td, "whitespace-nowrap text-muted")}>{fmtDate(w.published_at)}</td>
              <td className={td}>
                <select aria-label={`Category for ${w.title}`} value={w.category ?? "general"} onChange={(e) => up(w, { category: e.target.value }, `Filed webinar “${w.title}” under ${cap(e.target.value)}`)}
                  className={cx("min-h-[36px] rounded-xl border px-2 text-[14px]", (w.category ?? "general") === "general" ? "border-[#efdcae] bg-[#fcf3df]" : "border-[#d6cfc4] bg-white")}>
                  {CATS.map((c) => <option key={c} value={c}>{c === "general" ? "General (needs a category)" : cap(c)}</option>)}
                </select>
              </td>
              <td className={td}><Toggle checked={!!w.is_featured} onChange={(v) => up(w, { is_featured: v }, `${v ? "Featured" : "Unfeatured"} webinar “${w.title}”`)} label={w.is_featured ? "Featured" : "No"} /></td>
              <td className={td}><a href={`https://www.youtube.com/watch?v=${w.youtube_video_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-leaf underline underline-offset-2">Open<Icon name="external" size={14} /><span className="sr-only"> {w.title} on YouTube</span></a></td>
            </tr>
          ))}
          {!rows.length && <EmptyRow cols={5}>No replays match.</EmptyRow>}
        </tbody>
      </TableWrap>
      <Pager page={p} pages={pages} setPage={setPage} total={rows.length} label="replays" />
    </>
  );
}
