import { customerById, usd } from "@shared/admin/sample";
import type { Student } from "@shared/admin/sample";
import { Link } from "react-router-dom";
import { useAdmin } from "../store";
import { Bar, Btn, Chip, Confirm, DataTable, Notice, PageHead, RowLink, useDialog, useParam, type Col } from "../ui";

const PIPE: Student["status"][] = ["applied", "accepted", "enrolled", "graduated", "deferred"];
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);
const NEXT: Partial<Record<Student["status"], [Student["status"], string]>> = { applied: ["accepted", "Accept application"], accepted: ["enrolled", "Enrol"], enrolled: ["graduated", "Mark graduated"] };

export default function School() {
  const { s, patch, done } = useAdmin();
  const [status] = useParam("status", "all");
  const cert = useDialog<Student>();
  const reject = useDialog<Student>();
  const rows = s.students.filter((x) => status === "all" || x.status === status);
  const name = (x: Student) => customerById(x.customerId).name;
  const cols: Col<Student>[] = [
    { key: "n", label: "Student", sort: name, cell: (x) => <RowLink to={`/admin/customers/${x.customerId}`} sub={x.cohort}>{name(x)}</RowLink> },
    { key: "st", label: "Stage", sort: (x) => PIPE.indexOf(x.status), cell: (x) => <Chip status={x.status}>{x.status}</Chip> },
    { key: "fee", label: "Fees paid", right: true, sort: (x) => x.paidUsd, cell: (x) => <span className="font-mono text-[13px]">{usd(x.paidUsd)}<span className="block text-[11px] text-ink-mute">of {usd(x.feeUsd)}</span></span> },
    { key: "bal", label: "Balance", right: true, sort: (x) => x.feeUsd - x.paidUsd, cell: (x) => <span className="font-mono">{usd(x.feeUsd - x.paidUsd)}</span> },
    { key: "att", label: "Attendance", sort: (x) => x.attendancePct ?? -1, cell: (x) => x.attendancePct === null ? <span className="text-[13px] text-ink-mute">–</span> : <Bar value={x.attendancePct} max={100} tone={x.attendancePct < 75 ? "seal" : "moss"} label={`Attendance ${x.attendancePct}%`} /> },
    { key: "mod", label: "Modules", sort: (x) => x.modulesDone, cell: (x) => <span className="font-mono text-[13px]">{x.modulesDone} / {x.modulesTotal}</span> },
    { key: "cert", label: "Certificate", sort: (x) => x.certificate, cell: (x) => x.certificate === "eligible" ? <Btn small kind="primary" onClick={() => cert.open(x)}>Issue certificate</Btn> : <Chip status={x.certificate}>{x.certificate}</Chip> },
    { key: "a", label: "Actions", srLabel: "Actions", cell: (x) => { const n = NEXT[x.status]; return <span className="flex gap-1">{n && <Btn small onClick={() => { patch("students", (y) => y.id === x.id, () => ({ status: n[0], ...(n[0] === "enrolled" ? { attendancePct: 100 } : {}) })); done(`${n[1]}: ${name(x)} (school)`); }}>{n[1]}</Btn>}{x.status === "applied" && <Btn small kind="ghost" onClick={() => reject.open(x)}>Decline</Btn>}</span>; } },
  ];
  return (
    <>
      <PageHead code="No. 13" group="Bookings & Education" title="School" intro="The Herbal Physician programme, from application to certificate." />
      <div className="mb-5"><Notice tone="warn"><strong>New capability.</strong> The live database has no school tables yet, so this page shows sample students. It shows how applications, fees, attendance and certificates would be managed.</Notice></div>
      <nav aria-label="Pipeline" className="relative mb-5 overflow-x-auto no-bar">
        <ol className="flex min-w-max items-stretch gap-1">
          <li><Link to={{ search: "" }} replace aria-current={status === "all" ? "page" : undefined} className={`flex h-full flex-col justify-center rounded-tag border px-4 py-2 ${status === "all" ? "border-ink bg-canopy text-paper" : "border-ink/25 bg-card hover:border-ink"}`}><span className="font-mono text-[11px] uppercase tracking-[.07em]">All</span><span className="font-display text-[24px] leading-none">{s.students.length}</span></Link></li>
          {PIPE.map((p, i) => (
            <li key={p} className="flex items-center gap-1">
              {i > 0 && i < 4 && <span aria-hidden className="text-ink-mute">→</span>}
              <Link to={{ search: `?status=${p}` }} replace aria-current={status === p ? "page" : undefined} className={`flex flex-col rounded-tag border px-4 py-2 ${status === p ? "border-ink bg-canopy text-paper" : "border-ink/25 bg-card hover:border-ink"}`}>
                <span className="font-mono text-[11px] uppercase tracking-[.07em]">{cap(p)}</span><span className="font-display text-[24px] leading-none">{s.students.filter((x) => x.status === p).length}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <DataTable caption="Students" rows={rows} cols={cols} rowKey={(x) => x.id} initialSort={{ key: "st", dir: 1 }} />
      {cert.value && <Confirm danger={false} title="Issue the certificate?" record={`${name(cert.value)} · ${cert.value.modulesDone}/${cert.value.modulesTotal} modules · attendance ${cert.value.attendancePct}%`} action="Issue certificate" onClose={cert.close}
        onConfirm={() => { patch("students", (y) => y.id === cert.value!.id, () => ({ certificate: "issued" as const })); done(`Issued certificate to ${name(cert.value!)} (school)`); }}>
        The student receives a numbered certificate by email. Issued certificates can be reprinted but not withdrawn here.
      </Confirm>}
      {reject.value && <Confirm title="Decline this application?" record={`${name(reject.value)} · ${reject.value.cohort}`} action="Decline" needReason="Reason (kept on file, not sent)" onClose={reject.close}
        onConfirm={(r) => { patch("students", (y) => y.id === reject.value!.id, () => ({ status: "deferred" as const })); done(`Declined school application from ${name(reject.value!)}: ${r}`); }}>
        The applicant is moved to Deferred and can reapply for a later cohort.
      </Confirm>}
    </>
  );
}
