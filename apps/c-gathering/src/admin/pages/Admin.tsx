import { useState } from "react";
import { useAdmin, patch, type StaffMember } from "../store";
import { Btn, Chip, Confirm, Dialog, Empty, Input, Note, PageHead, Panel, Select, Table, Th, cx, fdate, td, tr, useTarget } from "../ui";

const ROLES = ["Owner", "Sales manager", "Fulfilment", "Bookings", "Finance", "Consultation editor"] as const;
const AREAS = ["Dashboard", "Orders and products", "Inventory", "Wholesale", "Payment plans and reports", "Calendar and retreats", "Consultations", "Consultation notes", "Customers", "Website", "Staff and activity log"] as const;
const MATRIX: Record<(typeof ROLES)[number], ("edit" | "view" | null)[]> = {
  Owner: ["edit", "edit", "edit", "edit", "edit", "edit", "edit", "edit", "edit", "edit", "edit"],
  "Sales manager": ["view", "edit", "view", "edit", "view", "view", null, null, "edit", "view", null],
  Fulfilment: ["view", "edit", "edit", null, null, null, null, null, "view", null, null],
  Bookings: ["view", null, null, null, null, "edit", "edit", null, "view", null, null],
  Finance: ["view", "view", "view", null, "edit", "view", null, null, "view", null, "view"],
  "Consultation editor": [null, null, null, null, null, "view", "edit", "edit", null, null, null],
};

export function Staff() {
  const { s, act } = useAdmin();
  const [invite, setInvite] = useState(false);
  const [f, setF] = useState({ name: "", email: "", role: "Fulfilment" });
  const remove = useTarget<StaffMember>();
  const ok = f.name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email);
  const off = s.staff.filter((x) => !x.twoFactor).length;
  return (
    <>
      <PageHead title="Staff and roles" lede="Who can sign in, what they can see, and whether two-step sign-in is on." actions={<Btn kind="primary" onClick={() => { setF({ name: "", email: "", role: "Fulfilment" }); setInvite(true); }}>Invite staff</Btn>} />
      {off > 0 && <div className="mb-4"><Note tone="warn">{off} account{off > 1 ? "s" : ""} without two-step sign-in. They will be asked to turn it on at their next sign-in.</Note></div>}
      <Panel pad={false} className="mb-6">
        <Table label="Staff" minWidth={880}>
          <thead><tr><Th>Name</Th><Th>Role</Th><Th>Areas</Th><Th>Two-step sign-in</Th><Th>Last active</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
          <tbody>{s.staff.map((m) => (
            <tr key={m.name} className={tr}>
              <td className={td}><span className="font-medium">{m.name}</span>{m.invited && <span className="ml-2"><Chip tone="info">Invited</Chip></span>}{m.email && <span className="block text-[12.5px] text-ink-mute">{m.email}</span>}</td>
              <td className={td}>
                <Select label={`Role for ${m.name}`} hideLabel value={ROLES.includes(m.role as never) ? m.role : m.role === "Sales manager" ? "Sales manager" : "Owner"} disabled={m.role === "Owner"}
                  onChange={(e) => act(`Changed ${m.name}'s role to ${e.target.value}`, (st) => ({ ...st, staff: patch(st.staff, (x) => x.name === m.name, (x) => ({ ...x, role: e.target.value })) }))}
                  options={[...ROLES]} className="w-[190px]" />
              </td>
              <td className={cx(td, "text-ink-soft")}>{m.areas}</td>
              <td className={td}>{m.twoFactor ? <Chip tone="good">On</Chip> : <Chip tone="bad">Off</Chip>}</td>
              <td className={cx(td, "whitespace-nowrap")}>{m.invited ? "Not yet" : fdate(m.lastActive)}</td>
              <td className={cx(td, "whitespace-nowrap text-right")}>
                {!m.twoFactor && <Btn small onClick={() => act(`Required two-step sign-in for ${m.name}`, (st) => st)}>Require two-step</Btn>}{" "}
                {m.role !== "Owner" && <Btn small kind="danger" onClick={() => remove.open(m)}>Remove</Btn>}
              </td>
            </tr>
          ))}</tbody>
        </Table>
      </Panel>
      <Panel title="What each role can see" pad={false}>
        <Table label="Roles and permissions" minWidth={900}>
          <thead><tr><Th>Area</Th>{ROLES.map((r) => <Th key={r}>{r}</Th>)}</tr></thead>
          <tbody>{AREAS.map((a, i) => (
            <tr key={a} className={tr}>
              <th scope="row" className={cx(td, "text-left font-normal")}>{a}</th>
              {ROLES.map((r) => { const v = MATRIX[r][i]; return <td key={r} className={cx(td, "text-[13.5px]")}>{v === "edit" ? <span className="font-medium text-[#24563b]">Can edit</span> : v === "view" ? <span className="text-ink-soft">View only</span> : <span className="text-ink-mute/70">No access</span>}</td>; })}
            </tr>
          ))}</tbody>
        </Table>
        <p className="border-t border-[#ebe3d6] px-4 py-3 text-[13px] text-ink-mute">A consultation editor lands straight on Consultations after signing in and sees only the areas marked above.</p>
      </Panel>
      <Dialog open={invite} onClose={() => setInvite(false)} title="Invite staff"
        footer={<><Btn onClick={() => setInvite(false)}>Cancel</Btn><Btn kind="primary" disabled={!ok} onClick={() => {
          act(`Invited ${f.name.trim()} as ${f.role}`, (st) => ({ ...st, staff: [...st.staff, { name: f.name.trim() + " (invited)", email: f.email.trim(), role: f.role, areas: AREAS.filter((_, i) => MATRIX[f.role as (typeof ROLES)[number]][i]).join(", "), twoFactor: false, lastActive: "", invited: true }] }));
          setInvite(false);
        }}>Send invitation</Btn></>}>
        <Input label="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <Input label="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <Select label="Role" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })} options={ROLES.filter((r) => r !== "Owner")} />
        <Note>The invitation link is valid for 48 hours. They set a password and turn on two-step sign-in before they can see anything. In the preview no email is sent.</Note>
      </Dialog>
      <Confirm open={remove.isOpen} onClose={remove.close} title={`Remove ${remove.t?.name ?? ""}?`} confirmLabel="Remove access"
        body={<><strong>{remove.t?.name}</strong> ({remove.t?.role}) will be signed out and can no longer sign in. Their past actions stay in the activity log.</>}
        onConfirm={() => { const m = remove.t!; act(`Removed staff access for ${m.name}`, (st) => ({ ...st, staff: st.staff.filter((x) => x.name !== m.name) })); }} />
    </>
  );
}

export function Activity() {
  const { s } = useAdmin();
  const [who, setWho] = useState("any");
  const [area, setArea] = useState("any");
  const people = [...new Set(s.audit.map((a) => a.who))];
  const areas = [...new Set(s.audit.map((a) => a.area ?? "Other"))];
  const rows = s.audit.filter((a) => (who === "any" || a.who === who) && (area === "any" || a.area === area));
  return (
    <>
      <PageHead title="Activity log" lede="Who changed what, newest first. Your own changes in this preview are added at the top." />
      <Panel pad={false}>
        <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
          <Select label="Person" value={who} onChange={(e) => setWho(e.target.value)} options={[["any", "Everyone"], ...people]} className="w-[260px]" />
          <Select label="Area" value={area} onChange={(e) => setArea(e.target.value)} options={[["any", "All areas"], ...areas]} className="w-[180px]" />
        </div>
        <Table label="Activity log" minWidth={720}>
          <thead><tr><Th>When</Th><Th>Who</Th><Th>Area</Th><Th>What</Th></tr></thead>
          <tbody>{rows.map((a, i) => (
            <tr key={i} className={tr}>
              <td className={cx(td, "whitespace-nowrap")}>{fdate(a.at, true)}</td><td className={td}>{a.who}</td><td className={td}><Chip tone="neutral">{a.area ?? "Other"}</Chip></td><td className={cx(td, "text-ink-soft")}>{a.what}</td>
            </tr>
          ))}</tbody>
        </Table>
        {rows.length === 0 && <Empty>No activity for this filter.</Empty>}
      </Panel>
    </>
  );
}
