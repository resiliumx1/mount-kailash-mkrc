import { useState } from "react";
import { usd, TODAY } from "@shared/admin/sample";
import type { Lead } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Card, Chip, DataTable, Dialog, Dl, Input, PageHead, Select, TextArea, ViewTabs, fmtDate, useDialog, useParam, type Col } from "../ui";

const STAGES: Lead["status"][] = ["new", "contacted", "quoted", "won", "lost"];
const OWNERS = ["Goddess Itopia (sales)", "Sample staff B", "Priest Kailash (sample login)"];
const cap = (x: string) => x[0].toUpperCase() + x.slice(1);

export default function Wholesale() {
  const { s } = useAdmin();
  const [view] = useParam("view", "all");
  const [layout, setLayout] = useParam("layout", "board");
  const open = useDialog<string>();
  const rows = s.leads.filter((l) => view === "all" || (view === "unassigned" && !l.owner && l.status !== "lost"));
  const lead = s.leads.find((l) => l.id === open.value);
  const cols: Col<Lead>[] = [
    { key: "co", label: "Company", sort: (l) => l.company, cell: (l) => <button type="button" className="text-left font-medium underline decoration-ink/30 underline-offset-[3px]" onClick={() => open.open(l.id)}>{l.company}<span className="block font-mono text-[11.5px] font-normal text-ink-mute no-underline">{l.type}</span></button> },
    { key: "contact", label: "Contact", cell: (l) => <span className="text-[13.5px]">{l.contact}<span className="block text-ink-soft">{l.email}</span></span> },
    { key: "needs", label: "Needs", cell: (l) => <span className="block max-w-[200px] whitespace-normal text-[13.5px]">{l.needs}</span> },
    { key: "st", label: "Stage", sort: (l) => STAGES.indexOf(l.status), cell: (l) => <Chip status={l.status}>{l.status}</Chip> },
    { key: "owner", label: "Owner", sort: (l) => l.owner ?? "", cell: (l) => l.owner ? <span className="text-[13.5px]">{l.owner}</span> : <Chip tone="warn">No owner</Chip> },
    { key: "next", label: "Next step", cell: (l) => <span className="block max-w-[220px] whitespace-normal text-[13.5px]">{l.nextStep ?? "–"}</span> },
    { key: "at", label: "Received", sort: (l) => l.at, cell: (l) => <span className="font-mono text-[12.5px]">{fmtDate(l.at)}</span> },
  ];
  return (
    <>
      <PageHead code="No. 06" group="Commerce" title="Wholesale" intro="Enquiries from shops, spas and practitioners. Every lead gets an owner and a next step; quotes are kept per lead."
        actions={<div role="group" aria-label="Layout" className="inline-flex rounded-tag border border-ink/40 p-0.5">
          {["board", "table"].map((x) => <button key={x} type="button" aria-pressed={layout === x} onClick={() => setLayout(x)} className={`min-h-[34px] rounded-[3px] px-3 text-[14px] ${layout === x ? "bg-canopy text-paper" : ""}`}>{cap(x)}</button>)}
        </div>} />
      <ViewTabs name="view" fallback="all" label="Lead views" items={[{ v: "all", label: "All leads", count: s.leads.length }, { v: "unassigned", label: "Without an owner", count: s.leads.filter((l) => !l.owner && l.status !== "lost").length }]} />
      {layout === "board" ? (
        <div className="relative -mx-1 overflow-x-auto px-1 pb-2">
          <ol className="grid min-w-[980px] grid-cols-5 gap-3">
            {STAGES.map((st) => {
              const xs = rows.filter((l) => l.status === st);
              return (
                <li key={st} className="flex flex-col rounded-tag border border-ink/20 bg-paper/70">
                  <h2 className="flex items-center justify-between border-b border-ink/15 px-3 py-2 font-mono text-[11.5px] uppercase tracking-[.07em]">{cap(st)}<span className="rounded-full bg-ink/10 px-1.5">{xs.length}</span></h2>
                  <ul className="flex flex-col gap-2 p-2">
                    {xs.map((l) => (
                      <li key={l.id}>
                        <button type="button" onClick={() => open.open(l.id)} className="w-full rounded-tag border border-ink/20 bg-card p-3 text-left hover:border-ink">
                          <span className="block text-[14px] font-medium leading-snug">{l.company}</span>
                          <span className="mt-0.5 block text-[12.5px] text-ink-soft">{l.needs}</span>
                          <span className="mt-2 flex flex-wrap items-center gap-1.5">{l.owner ? <span className="font-mono text-[11px] text-ink-mute">{l.owner}</span> : <Chip tone="warn">No owner</Chip>}{l.quotes.length > 0 && <Chip tone="info">{usd(l.quotes[0].amountUsd)}</Chip>}</span>
                        </button>
                      </li>
                    ))}
                    {xs.length === 0 && <li className="px-1 py-3 text-center text-[13px] text-ink-mute">None</li>}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      ) : <DataTable caption="Wholesale leads" rows={rows} cols={cols} rowKey={(l) => l.id} initialSort={{ key: "at", dir: -1 }} />}
      {lead && <LeadDialog lead={lead} onClose={open.close} />}
    </>
  );
}

function LeadDialog({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const { patch, done } = useAdmin();
  const [quote, setQuote] = useState(false);
  const [amt, setAmt] = useState("");
  const [desc, setDesc] = useState("");
  const [next, setNext] = useState(lead.nextStep ?? "");
  const up = (p: Partial<Lead>, what: string) => { patch("leads", (x) => x.id === lead.id, () => p); done(`${what} (${lead.company})`); };
  return (
    <Dialog side title={lead.company} onClose={onClose}>
      <Dl items={[["Contact", lead.contact], ["Email", lead.email], ["Type", lead.type], ["Received", fmtDate(lead.at)], ["Needs", lead.needs]]} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Select label="Owner" value={lead.owner ?? ""} onChange={(e) => up({ owner: e.target.value || null }, `Assigned wholesale lead to ${e.target.value || "nobody"}`)} options={[["", "No owner"], ...OWNERS.map((o) => [o, o] as [string, string])]} />
        <Select label="Stage" value={lead.status} onChange={(e) => up({ status: e.target.value as Lead["status"] }, `Moved wholesale lead to ${e.target.value}`)} options={STAGES.map((x) => [x, cap(x)] as [string, string])} />
      </div>
      <form className="mt-4 flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); up({ nextStep: next || null }, "Updated next step on wholesale lead"); }}>
        <Input label="Next step" value={next} onChange={(e) => setNext(e.target.value)} className="flex-1" />
        <Btn type="submit">Save</Btn>
      </form>
      <div className="mt-6 flex items-center justify-between">
        <h3 className="font-display text-[19px]">Quotes</h3>
        <Btn small kind="primary" onClick={() => setQuote(true)}>Create quote</Btn>
      </div>
      <Card className="mt-2">
        {lead.quotes.length === 0 ? <p className="p-3 text-[14px] text-ink-soft">No quotes yet.</p> : (
          <ul className="divide-y divide-ink/10">{lead.quotes.map((q) => <li key={q.ref} className="flex items-center justify-between gap-3 px-3 py-2 text-[14px]"><span className="font-mono">{q.ref}</span><span className="font-mono text-[12.5px] text-ink-soft">{fmtDate(q.at)}</span><span className="font-mono">{usd(q.amountUsd)}</span><Chip status={q.status === "accepted" ? "won" : q.status}>{q.status}</Chip></li>)}</ul>
        )}
      </Card>
      {quote && (
        <Dialog title={`Quote for ${lead.company}`} onClose={() => setQuote(false)} footer={<><Btn onClick={() => setQuote(false)}>Cancel</Btn><Btn kind="primary" disabled={!(Number(amt) > 0)} onClick={() => {
          const ref = `Q-${2700 + Math.floor(Math.random() * 99)}`;
          patch("leads", (x) => x.id === lead.id, (x) => ({ status: (x.status === "won" ? "won" : "quoted") as Lead["status"], nextStep: "Follow up on quote", quotes: [{ at: TODAY.toISOString().slice(0, 10), ref, amountUsd: Math.round(Number(amt) * 100) / 100, status: "sent" as const }, ...x.quotes] }));
          done(`Sent quote ${ref} to ${lead.company}`); setQuote(false); setAmt(""); setDesc("");
        }}>Send quote</Btn></>}>
          <div className="flex flex-col gap-4">
            <Input label="Amount US$" type="number" step="0.01" min="0" value={amt} onChange={(e) => setAmt(e.target.value)} />
            <TextArea label="What is included" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="e.g. 50 × The Answer 4oz at wholesale price, shipping to Miami" />
            <p className="text-[13px] text-ink-soft">Valid 30 days. In preview the quote is stored here only.</p>
          </div>
        </Dialog>
      )}
    </Dialog>
  );
}
