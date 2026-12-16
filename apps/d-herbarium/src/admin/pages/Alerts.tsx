import { useState } from "react";
import { customerById, usd } from "@shared/admin/sample";
import type { PaymentAlert } from "@shared/admin/sample";
import { useAdmin, ME } from "../store";
import { Btn, Card, Chip, Dialog, Dl, Notice, PageHead, Select, TextArea, ViewTabs, fmtDate, useDialog, useParam, RowLink } from "../ui";

const STAFF = ["Sample staff A", "Sample staff B", "Sample staff C", "Goddess Itopia (sample login)"];

export default function Alerts() {
  const { s } = useAdmin();
  const [status] = useParam("status", "unresolved");
  const open = useDialog<string>();
  const rows = s.alerts.filter((a) => status === "all" || (status === "unresolved" ? a.status !== "resolved" : a.status === status));
  const alert = s.alerts.find((a) => a.id === open.value);
  return (
    <>
      <PageHead code="No. 08" group="Finance" title="Payment alerts" intro="Payments that failed, or money taken without an order. Each alert has an owner, can be retried safely, and is closed with a note so the count goes down." />
      <ViewTabs name="status" fallback="unresolved" label="Alert status" items={[
        { v: "unresolved", label: "Needs action", count: s.alerts.filter((a) => a.status !== "resolved").length },
        { v: "open", label: "Open", count: s.alerts.filter((a) => a.status === "open").length },
        { v: "retrying", label: "Retrying", count: s.alerts.filter((a) => a.status === "retrying").length },
        { v: "resolved", label: "Resolved", count: s.alerts.filter((a) => a.status === "resolved").length },
        { v: "all", label: "All", count: s.alerts.length },
      ]} />
      <Card>
        <ul className="divide-y divide-ink/10">
          {rows.map((a) => {
            const c = customerById(a.customerId);
            return (
              <li key={a.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                <span className="w-[110px] shrink-0 font-mono text-[12.5px] text-ink-soft">{fmtDate(a.at)}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2"><span className="font-medium">{a.kind}</span><Chip status={a.status === "retrying" ? "retry" : a.status}>{a.status}</Chip></span>
                  <span className="block text-[13.5px] text-ink-soft">{a.detail} · <RowLink to={`/admin/customers/${c.id}`}>{c.name}</RowLink></span>
                </span>
                <span className="font-mono text-[14px]">{a.amountUsd !== null ? usd(a.amountUsd) : "–"}</span>
                <span className="w-[150px] text-[13px]">{a.owner ?? <Chip tone="warn">No owner</Chip>}</span>
                <Btn small onClick={() => open.open(a.id)}>Open</Btn>
              </li>
            );
          })}
          {rows.length === 0 && <li className="px-4 py-10 text-center text-ink-soft">No alerts here.</li>}
        </ul>
      </Card>
      {alert && <AlertDialog a={alert} onClose={open.close} />}
    </>
  );
}

function AlertDialog({ a, onClose }: { a: PaymentAlert; onClose: () => void }) {
  const { patch, done } = useAdmin();
  const [note, setNote] = useState("");
  const [resolving, setResolving] = useState(false);
  const c = customerById(a.customerId);
  const add = (p: Partial<PaymentAlert>, text: string) => {
    patch("alerts", (x) => x.id === a.id, (x) => ({ ...p, history: [...x.history, { at: new Date().toISOString(), text, by: ME }] }));
    done(`${text} (payment alert)`);
  };
  return (
    <Dialog side title={a.kind} onClose={onClose}>
      <Dl items={[["Raised", fmtDate(a.at, true)], ["Amount", a.amountUsd !== null ? usd(a.amountUsd) : "–"], ["Customer", c.name], ["Status", <Chip key="s" status={a.status === "retrying" ? "retry" : a.status}>{a.status}</Chip>]]} />
      <p className="mt-4 text-[14.5px]">{a.detail}</p>
      {a.status !== "resolved" && (
        <div className="mt-5 flex flex-col gap-4 border-t border-ink/15 pt-4">
          <Select label="Owner" value={a.owner ?? ""} onChange={(e) => add({ owner: e.target.value || null }, `Assigned to ${e.target.value || "nobody"}`)} options={[["", "No owner"], ...STAFF.map((x) => [x, x] as [string, string])]} />
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => add({ status: "retrying" }, "Retry queued after checking the gateway")} disabled={a.status === "retrying"}>Retry safely</Btn>
            <Btn kind="primary" onClick={() => setResolving(true)}>Mark resolved…</Btn>
          </div>
          <Notice>Retry safely checks the gateway first, so a customer is never charged twice.</Notice>
          {resolving && (
            <form onSubmit={(e) => { e.preventDefault(); if (note.trim().length >= 3) { add({ status: "resolved" }, `Marked resolved: ${note.trim()}`); setResolving(false); } }} className="flex flex-col gap-2">
              <TextArea label="What was done (required)" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Order created by hand, customer emailed" />
              <Btn type="submit" kind="primary" disabled={note.trim().length < 3} className="self-start">Resolve with this note</Btn>
            </form>
          )}
        </div>
      )}
      <h3 className="mb-2 mt-6 font-display text-[19px]">History</h3>
      <ol className="relative flex flex-col gap-3 border-l border-ink/25 pl-5">
        {a.history.slice().reverse().map((h, i) => <li key={i} className="relative"><span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-ink bg-card" aria-hidden /><p className="text-[14.5px]">{h.text}</p><p className="font-mono text-[11.5px] text-ink-mute">{fmtDate(h.at, true)} · {h.by}</p></li>)}
      </ol>
    </Dialog>
  );
}
