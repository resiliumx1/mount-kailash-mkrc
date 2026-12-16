import { useState } from "react";
import { adminNav } from "@shared/admin/model";
import { useAdmin, type StaffMember } from "../store";
import { Btn, Card, Chip, Confirm, DataTable, Dialog, Input, Notice, PageHead, Section, Select, Toolbar, fmtDate, useDialog, useParam, type Col } from "../ui";

const ROLES = ["Owner", "Sales", "Fulfilment", "Bookings", "Finance", "Consultation editor"] as const;
const GROUPS = adminNav.map((g) => g.group);
/** What each role can see, by admin section group. "edit" can change, "view" read-only. */
const MATRIX: Record<(typeof ROLES)[number], Partial<Record<string, "edit" | "view">>> = {
  Owner: Object.fromEntries(GROUPS.map((g) => [g, "edit"])),
  Sales: { Dashboard: "view", Commerce: "edit", Customers: "edit", Finance: "view", Website: "view" },
  Fulfilment: { Dashboard: "view", Commerce: "edit", Customers: "view" },
  Bookings: { Dashboard: "view", "Bookings & Education": "edit", Customers: "view" },
  Finance: { Dashboard: "view", Finance: "edit", Commerce: "view", Customers: "view" },
  "Consultation editor": { "Bookings & Education": "edit" },
};
const roleKey = (r: string) => (r === "Sales manager" ? "Sales" : r) as (typeof ROLES)[number];

export default function Staff() {
  const { s, patch, insert, done } = useAdmin();
  const invite = useDialog();
  const off = useDialog<StaffMember>();
  const cols: Col<StaffMember>[] = [
    { key: "n", label: "Name", sort: (m) => m.name, cell: (m) => <span><span className="font-medium">{m.name}</span><span className="block font-mono text-[11.5px] text-ink-mute">{m.email}</span></span> },
    { key: "r", label: "Role", sort: (m) => m.role, cell: (m) => <span className="text-[13.5px]">{m.role}</span> },
    { key: "a", label: "Areas", cell: (m) => <span className="text-[13.5px] text-ink-soft">{m.areas}</span> },
    { key: "2fa", label: "2-step sign-in", sort: (m) => (m.twoFactor ? 0 : 1), cell: (m) => (
      <span className="flex items-center gap-2">{m.twoFactor ? <Chip tone="good">On</Chip> : <Chip tone="bad">Off</Chip>}
        {m.twoFactor ? <Btn small kind="ghost" onClick={() => off.open(m)}>Turn off</Btn> : <Btn small onClick={() => { patch("staff", (x) => x.email === m.email, () => ({ twoFactor: true })); done(`Required two-step sign-in for ${m.name} (staff)`); }}>Require</Btn>}</span>
    ) },
    { key: "l", label: "Last active", sort: (m) => m.lastActive, cell: (m) => m.invited ? <Chip tone="warn">Invite sent</Chip> : <span className="font-mono text-[12.5px]">{fmtDate(m.lastActive, true)}</span> },
  ];
  return (
    <>
      <PageHead code="No. 20" group="Administration" title="Staff and roles" intro="Every person signs in with their own account and 2-step code. Roles decide which sections they see; consultation notes stay limited to the consultation editor and the owner."
        actions={<Btn kind="primary" onClick={() => invite.open(true)}>Invite staff</Btn>} />
      {s.staff.some((m) => !m.twoFactor) && <div className="mb-4"><Notice tone="warn">{s.staff.filter((m) => !m.twoFactor).length} staff accounts do not use 2-step sign-in yet.</Notice></div>}
      <DataTable caption="Staff accounts" rows={s.staff} cols={cols} rowKey={(m) => m.email} />
      <Section title="What each role can see" id="h-roles" className="mt-8">
        <Card>
          <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Roles and permissions (scrolls sideways)">
            <table className="w-full min-w-[820px] text-[14px]">
              <caption className="sr-only">Roles and the sections they can see</caption>
              <thead><tr className="border-b border-ink/25 bg-paper"><th scope="col" className="px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft">Role</th>{GROUPS.map((g) => <th key={g} scope="col" className="px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft">{g}</th>)}</tr></thead>
              <tbody>{ROLES.map((r) => (
                <tr key={r} className="border-b border-ink/10">
                  <th scope="row" className="px-3 py-2.5 text-left font-medium">{r}</th>
                  {GROUPS.map((g) => { const v = MATRIX[r][g]; return <td key={g} className="px-3 py-2.5">{v === "edit" ? <Chip tone="good">Can edit</Chip> : v === "view" ? <Chip tone="info">View only</Chip> : <span className="text-ink-mute" aria-label="No access">–</span>}</td>; })}
                </tr>
              ))}</tbody>
            </table>
          </div>
        </Card>
      </Section>
      {invite.value && <Invite onClose={invite.close} onSend={(m) => { insert("staff", m); done(`Invited ${m.name} as ${m.role} (staff)`); }} />}
      {off.value && <Confirm title="Turn off 2-step sign-in?" record={`${off.value.name} · ${off.value.role}`} action="Turn off" needReason="Why (saved to the activity log)" onClose={off.close}
        onConfirm={(r) => { patch("staff", (x) => x.email === off.value!.email, () => ({ twoFactor: false })); done(`Turned off two-step sign-in for ${off.value!.name}: ${r}`); }}>
        Their account will be protected by password only until they set it up again.
      </Confirm>}
    </>
  );
}

function Invite({ onClose, onSend }: { onClose: () => void; onSend: (m: StaffMember) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<string>("Fulfilment");
  const ok = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email);
  const areas = Object.keys(MATRIX[roleKey(role)]).join(", ");
  return (
    <Dialog title="Invite a staff member" onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => { onSend({ name: name.trim(), email, role, areas, twoFactor: true, lastActive: new Date().toISOString(), invited: true }); onClose(); }}>Send invite</Btn></>}>
      <div className="flex flex-col gap-4">
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Work email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)} options={[...ROLES]} />
        <p className="text-[13.5px] text-ink-soft">Can see: {areas}. 2-step sign-in is required from the first login. The invite link lasts 48 hours.</p>
      </div>
    </Dialog>
  );
}

export function Activity() {
  const { s } = useAdmin();
  const [who, setWho] = useParam("person", "any");
  const [area, setArea] = useParam("area", "any");
  const people = Array.from(new Set(s.audit.map((a) => a.who)));
  const areas = Array.from(new Set(s.audit.map((a) => a.area))).sort();
  const rows = s.audit.filter((a) => (who === "any" || a.who === who) && (area === "any" || a.area === area));
  return (
    <>
      <PageHead code="No. 21" group="Administration" title="Activity log" intro="Who changed what, newest first. Changes you make in this preview are added here too." />
      <Toolbar>
        <Select label="Person" value={who} onChange={(e) => setWho(e.target.value)} options={[["any", "Everyone"], ...people.map((p) => [p, p] as [string, string])]} className="w-[240px]" />
        <Select label="Area" value={area} onChange={(e) => setArea(e.target.value)} options={[["any", "All areas"], ...areas.map((p) => [p, p] as [string, string])]} className="w-[180px]" />
      </Toolbar>
      <Card>
        <ol className="divide-y divide-ink/10">
          {rows.map((a, i) => (
            <li key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_220px_1fr_auto] sm:items-center sm:gap-4">
              <span className="font-mono text-[12.5px] text-ink-soft">{fmtDate(a.at, true)}</span>
              <span className="text-[14px] font-medium">{a.who}</span>
              <span className="text-[14.5px]">{a.what}</span>
              <Chip tone="neutral">{a.area}</Chip>
            </li>
          ))}
          {rows.length === 0 && <li className="px-4 py-10 text-center text-ink-soft">No activity matches.</li>}
        </ol>
      </Card>
    </>
  );
}
