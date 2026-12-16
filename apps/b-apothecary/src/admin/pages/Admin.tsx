import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdmin, patch, type StaffX } from "../store";
import { Btn, Chip, Confirm, Dialog, EmptyRow, Field, Note, PageHeader, Panel, Select, TableWrap, Toolbar, cx, fmtDateTime, inputCls, td, th } from "../ui";
import { Icon, Logo } from "../../components/Icon";
import { GROUP_COLOUR } from "../Layout";

/* ---------- staff and roles ---------- */
const ROLES = ["Owner", "Sales", "Fulfilment", "Bookings", "Finance", "Consultation editor"] as const;
type Access = "edit" | "view" | "none";
const MATRIX: [string, Access[]][] = [
  ["Today (dashboard)", ["edit", "view", "view", "view", "view", "none"]],
  ["Orders", ["edit", "edit", "edit", "none", "view", "none"]],
  ["Products and inventory", ["edit", "edit", "edit", "none", "view", "none"]],
  ["Discount codes and carts", ["edit", "edit", "none", "none", "view", "none"]],
  ["Wholesale", ["edit", "edit", "none", "none", "view", "none"]],
  ["Payment plans and alerts", ["edit", "view", "none", "none", "edit", "none"]],
  ["Reports", ["edit", "view", "none", "none", "edit", "none"]],
  ["Calendar, retreats, school", ["edit", "view", "none", "edit", "view", "none"]],
  ["Consultations (schedule)", ["edit", "none", "none", "edit", "view", "edit"]],
  ["Consultation notes (restricted)", ["edit", "none", "none", "none", "none", "edit"]],
  ["Customers", ["edit", "edit", "view", "view", "view", "none"]],
  ["Website content and reviews", ["edit", "edit", "none", "none", "none", "none"]],
  ["Shipping and settings", ["edit", "none", "none", "none", "view", "none"]],
  ["Staff, roles, activity log", ["edit", "none", "none", "none", "none", "none"]],
];
export function StaffPage() {
  const { data, act } = useAdmin();
  const [invite, setInvite] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<string>("Fulfilment");
  const [remove, setRemove] = useState<StaffX | null>(null);
  const okEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <>
      <PageHeader title="Staff and roles" desc="Everyone who can sign in, what they can see, and whether two-step sign-in is on." actions={<Btn kind="primary" onClick={() => setInvite(true)}>Invite staff</Btn>} />
      {data.staff.some((s) => !s.twoFactor) && <div className="mb-4"><Note tone="warn" icon="lock">{data.staff.filter((s) => !s.twoFactor).length} people sign in with a password only. Ask them to turn on two-step sign-in, or require it.</Note></div>}
      <TableWrap label="Staff" minWidth={880}>
        <thead><tr>{["Name", "Role", "Areas", "Two-step sign-in", "Last active"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {data.staff.map((s) => (
            <tr key={s.id}>
              <td className={td}><span className="font-medium">{s.name}</span><span className="block text-[12px] text-muted">{s.email}</span></td>
              <td className={td}>{s.role}</td>
              <td className={td}>{s.areas}</td>
              <td className={td}>{s.invited ? <Chip tone="neutral">Invite sent</Chip> : s.twoFactor ? <Chip tone="good">On</Chip> : <span className="flex flex-wrap items-center gap-2"><Chip tone="bad">Off</Chip><Btn small onClick={() => act("staff", patch<StaffX>(s.id, { twoFactor: true }), { log: `Required two-step sign-in for ${s.name}`, area: "Administration" })}>Require it</Btn></span>}</td>
              <td className={cx(td, "whitespace-nowrap")}>{s.lastActive ? fmtDateTime(s.lastActive) : "Not yet"}</td>
              <td className={td}>{s.role !== "Owner" && <Btn small kind="quiet" className="!text-[#9b3520]" onClick={() => setRemove(s)}>Remove access</Btn>}</td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
      <Panel title="What each role can see" className="mt-8" pad={false} id="roles">
        <TableWrap label="Roles and access" minWidth={860}>
          <thead><tr><th scope="col" className={th}>Area</th>{ROLES.map((r) => <th key={r} scope="col" className={cx(th, "text-center")}>{r}</th>)}</tr></thead>
          <tbody>{MATRIX.map(([area, acc]) => (
            <tr key={area}>
              <th scope="row" className={cx(td, "text-left font-normal")}>{area}</th>
              {acc.map((a, i) => <td key={i} className={cx(td, "text-center")}>{a === "edit" ? <span className="inline-flex items-center gap-1 text-[#1f6234]"><Icon name="check" size={16} />Edit</span> : a === "view" ? <span className="text-moss">View</span> : <span className="text-[#b9b2a7]" aria-label="No access">–</span>}</td>)}
            </tr>
          ))}</tbody>
        </TableWrap>
        <p className="m-0 px-5 py-3 text-[13px] text-muted">A consultation editor lands straight on Consultations and sees only that section, instead of an empty menu.</p>
      </Panel>
      <Dialog open={invite} onClose={() => setInvite(false)} title="Invite a staff member" footer={<><Btn onClick={() => setInvite(false)}>Cancel</Btn><Btn kind="primary" disabled={!okEmail} onClick={() => {
        act("staff", (xs) => [...xs, { id: `st_${Date.now()}`, name: email.split("@")[0], email, role, areas: role === "Consultation editor" ? "Consultations" : role, twoFactor: true, lastActive: null, invited: true }], { log: `Invited ${email} as ${role}`, area: "Administration", toast: "Invite recorded in preview (no email sent)" });
        setInvite(false); setEmail("");
      }}>Send invite</Btn></>}>
        <div className="flex flex-col gap-4">
          <Field label="Email address">{(id) => <input id={id} type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} data-autofocus />}</Field>
          <Field label="Role" hint="Two-step sign-in is required for every new account.">{(id) => <select id={id} className={inputCls} value={role} onChange={(e) => setRole(e.target.value)}>{ROLES.filter((r) => r !== "Owner").map((r) => <option key={r}>{r}</option>)}</select>}</Field>
        </div>
      </Dialog>
      <Confirm open={!!remove} onClose={() => setRemove(null)} title={`Remove ${remove?.name}?`} confirmLabel="Remove access"
        onConfirm={() => remove && act("staff", (xs) => xs.filter((x) => x.id !== remove.id), { log: `Removed staff access for ${remove.name}`, area: "Administration" })}>
        <p className="m-0"><strong className="font-medium">{remove?.name}</strong> ({remove?.role}) will be signed out and can no longer open the staff portal. Their past changes stay in the activity log.</p>
      </Confirm>
    </>
  );
}

/* ---------- activity log ---------- */
export function ActivityPage() {
  const { data } = useAdmin();
  const [who, setWho] = useState("any");
  const [area, setArea] = useState("any");
  const people = [...new Set(data.audit.map((a) => a.who))];
  const areas = [...new Set(data.audit.map((a) => a.area))].sort();
  const rows = data.audit.filter((a) => (who === "any" || a.who === who) && (area === "any" || a.area === area));
  return (
    <>
      <PageHeader title="Activity log" desc="Who changed what, newest first. Your changes in this preview appear here as “You (preview)”." />
      <Toolbar>
        <Select label="Person" value={who} onChange={setWho} options={[["any", "Everyone"], ...people.map((p) => [p, p] as [string, string])]} />
        <Select label="Area" value={area} onChange={setArea} options={[["any", "All areas"], ...areas.map((a) => [a, a] as [string, string])]} />
      </Toolbar>
      <TableWrap label="Activity" minWidth={720}>
        <thead><tr>{["When", "Who", "Area", "What"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((a, i) => (
            <tr key={i}>
              <td className={cx(td, "whitespace-nowrap text-muted")}>{fmtDateTime(a.at)}</td>
              <td className={td}>{a.who}</td>
              <td className={td}><Chip tone="neutral">{a.area}</Chip></td>
              <td className={td}>{a.what}</td>
            </tr>
          ))}
          {!rows.length && <EmptyRow cols={4}>Nothing logged for this filter.</EmptyRow>}
        </tbody>
      </TableWrap>
    </>
  );
}

/* ---------- sign in ---------- */
export function LoginPage() {
  const nav = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { document.title = "Staff sign in · Mount Kailash"; }, []);
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-deep lg:flex-row">
      <div className="flex flex-col justify-between bg-deep px-6 py-8 text-cream lg:w-[42%] lg:px-12 lg:py-12">
        <Link to="/admin" className="flex items-center gap-3 no-underline"><Logo size={44} light /><span className="text-[16px] font-semibold tracking-[0.04em]">MOUNT KAILASH<span className="block text-[12px] font-normal tracking-[0.12em] text-[#c9d6ce]">STAFF PORTAL</span></span></Link>
        <div className="mt-10 hidden lg:block">
          <p className="m-0 text-[34px] font-normal leading-[1.1] tracking-[-0.01em]">Orders, bookings and remedies, in one calm place.</p>
          <ul className="m-0 mt-8 flex list-none flex-col gap-2 p-0 text-[15px]">{Object.entries(GROUP_COLOUR).slice(1).map(([g, c]) => <li key={g} className="flex items-center gap-2.5"><span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />{g}</li>)}</ul>
        </div>
        <a href={import.meta.env.BASE_URL} className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-[#c9d6ce] hover:text-white"><Icon name="back" size={16} />Back to the shop</a>
      </div>
      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-[420px]">
          <h1 className="m-0 text-[30px] font-normal tracking-[-0.01em]">{step === 1 ? "Staff sign in" : "Enter your code"}</h1>
          <p className="mb-6 mt-1 text-[15px] text-muted">{step === 1 ? "Use your work email. Two-step sign-in protects every account." : `We sent a 6-digit code to the authenticator linked to ${email}.`}</p>
          {step === 1 ? (
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || pw.length < 1) { setErr("Enter your email address and password."); return; } setErr(""); setStep(2); }} noValidate>
              <Field label="Email">{(id) => <input id={id} type="email" autoComplete="username" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err && !email} />}</Field>
              <Field label="Password">{(id) => <div className="relative"><input id={id} type={show ? "text" : "password"} autoComplete="current-password" className={cx(inputCls, "pr-20")} value={pw} onChange={(e) => setPw(e.target.value)} /><button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-[13px] text-leaf" aria-pressed={show}>{show ? "Hide" : "Show"}</button></div>}</Field>
              {err && <p role="alert" className="m-0 text-[14px] text-[#a13a22]">{err}</p>}
              <Btn kind="primary" type="submit" className="mt-1 min-h-[46px]">Continue</Btn>
              <button type="button" className="self-start text-[14px] text-leaf underline underline-offset-2" onClick={() => setErr("Password reset: in the live portal a reset link goes to your work email.")}>Forgot password?</button>
            </form>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!/^\d{6}$/.test(code)) { setErr("The code is 6 digits."); return; } nav("/admin"); }} noValidate>
              <Field label="6-digit code">{(id) => <input id={id} inputMode="numeric" autoComplete="one-time-code" maxLength={6} className={cx(inputCls, "font-mono text-[22px] tracking-[0.4em]")} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />}</Field>
              {err && <p role="alert" className="m-0 text-[14px] text-[#a13a22]">{err}</p>}
              <Btn kind="primary" type="submit" className="min-h-[46px]">Sign in</Btn>
              <button type="button" className="self-start text-[14px] text-leaf underline underline-offset-2" onClick={() => { setStep(1); setCode(""); setErr(""); }}>Use a different account</button>
            </form>
          )}
          <div className="mt-8 rounded-2xl border border-[#efdcae] bg-[#fcf3df] p-4 text-[14px] text-[#6b4700]">
            <p className="m-0">This is a preview with sample data. No real sign-in happens.</p>
            <Btn className="mt-3" onClick={() => nav("/admin")}>Enter the preview</Btn>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AdminNotFound() {
  return (<><PageHeader title="Page not found" desc="That admin page does not exist." /><Link to="/admin" className="text-leaf underline">Go to Today</Link></>);
}
