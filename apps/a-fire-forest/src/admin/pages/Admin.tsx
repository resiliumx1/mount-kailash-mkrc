import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SAMPLE_NOTICE } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { ROLES, roleMatrix } from "../data";
import { useAdmin, type StaffMember } from "../store";
import { Button, Card, Confirm, Dialog, Empty, Input, Note, Page, Select, Status, Td, Th, TableWrap, Toggle, fmtDate, fmtDateTime, useQ } from "../ui";

/* ================= Staff and roles ================= */
export function Staff() {
  const { s, set } = useAdmin();
  const [inv, setInv] = useState(false);
  const [f, setF] = useState({ name: "", email: "", role: "Fulfilment" });
  const [off, setOff] = useState<StaffMember | null>(null);
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email);
  const tf = (m: StaffMember, v: boolean) => set("staff", (xs) => xs.map((x) => (x.email === m.email ? { ...x, twoFactor: v } : x)), `${v ? "Required" : "Turned off"} two-step sign-in for ${m.name}`);
  const cell = { Full: "Full", View: "View only", None: "—" } as const;
  return (
    <Page title="Staff and roles" sub="Each person has a role that decides what they can see. Two-step sign-in is expected for everyone." actions={<Button v="primary" onClick={() => { setF({ name: "", email: "", role: "Fulfilment" }); setInv(true); }}>Invite staff</Button>}>
      <TableWrap caption="Staff accounts">
        <thead><tr><Th>Name</Th><Th>Role</Th><Th>Areas</Th><Th>Two-step sign-in</Th><Th>Last active</Th></tr></thead>
        <tbody>{s.staff.map((m) => (
          <tr key={m.email} className="hover:bg-hover">
            <Td className="min-w-[200px]">{m.name}<span className="block text-[12.5px] text-stone">{m.email}</span>{m.invited && <Status tone="warn">Invite sent</Status>}</Td>
            <Td className="whitespace-nowrap">{m.role}</Td>
            <Td className="min-w-[180px] text-ash">{m.areas}</Td>
            <Td><Toggle label={m.twoFactor ? <Status tone="good">On</Status> : <Status tone="bad">Off</Status>} checked={m.twoFactor} onChange={(v) => (v ? tf(m, true) : setOff(m))} /></Td>
            <Td className="whitespace-nowrap text-ash">{m.lastActive ? fmtDate(m.lastActive) : "Not yet"}</Td>
          </tr>
        ))}</tbody>
      </TableWrap>
      <Card title="What each role can see" pad={false}>
        <TableWrap caption="Roles and access">
          <thead><tr><Th>Area</Th>{ROLES.map((r) => <Th key={r}>{r}</Th>)}</tr></thead>
          <tbody>{roleMatrix.map((row) => (
            <tr key={row.area}>
              <th scope="row" className="whitespace-nowrap border-t border-line px-3 py-2.5 pl-4 text-left text-[14px] font-normal">{row.area}</th>
              {row.access.map((a, i) => <Td key={i} className={a === "Full" ? "text-[#a9dcc6]" : a === "View" ? "text-body" : "text-stone"}>{cell[a]}</Td>)}
            </tr>
          ))}</tbody>
        </TableWrap>
        <p className="m-0 px-4 py-3 text-[13px] text-stone sm:px-5">A consultation editor lands straight on Consultations and sees only that page. Consultation notes are visible to the Owner and consultation editors only.</p>
      </Card>
      <Dialog open={inv} onClose={() => setInv(false)} title="Invite a staff member"
        footer={<><Button onClick={() => setInv(false)}>Cancel</Button><Button v="primary" disabled={!f.name.trim() || !emailOk} onClick={() => {
          set("staff", (xs) => [...xs, { name: f.name, email: f.email, role: f.role, areas: roleMatrix.filter((r) => r.access[ROLES.indexOf(f.role as (typeof ROLES)[number])] !== "None").map((r) => r.area).slice(0, 3).join(", "), twoFactor: true, lastActive: null, invited: true }], `Invited ${f.name} as ${f.role}`, "Invite recorded in preview (no email sent)");
          setInv(false);
        }}>Send invite</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <Input label="Work email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} hint={f.email && !emailOk ? "Enter a full email address." : "The invite link lasts 48 hours."} />
          <Select label="Role" value={f.role} onChange={(v) => setF({ ...f, role: v })} options={[...ROLES]} />
          <Note>New staff must set up two-step sign-in before they can see anything.</Note>
        </div>
      </Dialog>
      <Confirm open={!!off} onClose={() => setOff(null)} title={`Turn off two-step sign-in for ${off?.name}?`} confirmLabel="Turn it off" onConfirm={() => off && tf(off, false)}>
        <p className="m-0">{off?.name} could then sign in with a password alone. Only do this while they reset a lost phone, and turn it back on afterwards.</p>
      </Confirm>
    </Page>
  );
}

/* ================= Activity log ================= */
export function Activity() {
  const { s } = useAdmin();
  const [who, setWho] = useQ("person", "all");
  const [area, setArea] = useQ("area", "all");
  const people = [...new Set(s.audit.map((a) => a.who))];
  const areas = [...new Set(s.audit.map((a) => a.area))].sort();
  const rows = s.audit.filter((a) => (who === "all" || a.who === who) && (area === "all" || a.area === area));
  return (
    <Page title="Activity log" sub="Who changed what, newest first. Your changes in this preview are added at the top.">
      <div className="flex flex-wrap items-end gap-3">
        <Select label="Person" className="w-[240px]" value={who} onChange={setWho} options={[["all", "Everyone"], ...people]} />
        <Select label="Area" className="w-[180px]" value={area} onChange={setArea} options={[["all", "All areas"], ...areas]} />
      </div>
      <TableWrap caption="Activity log" empty={rows.length === 0 && <Empty>No activity matches.</Empty>}>
        <thead><tr><Th>When</Th><Th>Who</Th><Th>Area</Th><Th>What</Th></tr></thead>
        <tbody>{rows.map((a, i) => (
          <tr key={i} className="hover:bg-hover">
            <Td className="whitespace-nowrap text-ash">{fmtDateTime(a.at)}</Td>
            <Td className="whitespace-nowrap">{a.who}</Td>
            <Td><Status tone="neutral">{a.area}</Status></Td>
            <Td className="min-w-[260px]">{a.what}</Td>
          </tr>
        ))}</tbody>
      </TableWrap>
    </Page>
  );
}

/* ================= Sign in ================= */
export function Login() {
  const nav = useNavigate();
  const { toast } = useAdmin();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [code, setCode] = useState("");
  useEffect(() => { document.title = "Staff sign in · Mount Kailash"; }, []);
  return (
    <div className="grid min-h-screen place-items-center bg-night px-4 py-10 text-cream">
      <main className="w-full max-w-[420px]">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <img src={media.logoCream} alt="" width={56} height={56} />
          <h1 className="m-0 text-[30px] font-light">Staff sign in</h1>
          <p className="m-0 text-[14px] text-ash">Mount Kailash Rejuvenation Centre</p>
        </div>
        <div className="rounded-2xl border border-line bg-moss p-5 sm:p-6">
          {step === 1 ? (
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
              <Input label="Work email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Password" type="password" autoComplete="current-password" required value={pw} onChange={(e) => setPw(e.target.value)} />
              <Button v="primary" type="submit">Continue</Button>
              <button type="button" className="link-u w-fit text-[14px] text-ash" onClick={() => toast("Password reset is off in the preview", "On the live admin a reset link goes to your work email.")}>Forgot your password?</button>
            </form>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); nav("/admin"); }}>
              <p className="m-0 text-[14px] text-body">Step 2 of 2. Enter the 6-digit code from your authenticator app.</p>
              <Input label="Sign-in code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
              <Button v="primary" type="submit">Sign in</Button>
              <button type="button" className="link-u w-fit text-[14px] text-ash" onClick={() => setStep(1)}>Back</button>
            </form>
          )}
        </div>
        <div className="mt-5 flex flex-col items-center gap-3 text-center">
          <p className="m-0 text-[13px] leading-relaxed text-ash">{SAMPLE_NOTICE} No real sign-in happens here.</p>
          <Button to="/admin">Enter the preview</Button>
          <Link to="/" className="text-[14px] text-ash no-underline hover:text-flame">Back to the website</Link>
        </div>
      </main>
    </div>
  );
}
