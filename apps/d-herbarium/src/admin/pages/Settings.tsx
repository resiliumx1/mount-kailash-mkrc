import { useState } from "react";
import { useAdmin, type Settings as S } from "../store";
import { Btn, Card, Input, Notice, PageHead, Section, Toggle, TextArea } from "../ui";

const cell = "min-h-[34px] w-full min-w-0 rounded-tag border border-ink/30 bg-paper px-2 text-[13.5px] focus:border-ink focus:outline-none focus:ring-2 focus:ring-sulfur";

export default function Settings() {
  const { s, setSettings, done } = useAdmin();
  const [d, setD] = useState<S>(s.settings);
  const dirty = JSON.stringify(d) !== JSON.stringify(s.settings);
  const set = (p: Partial<S>) => setD({ ...d, ...p });
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSettings(d); done("Saved shipping and settings (website)"); }}>
      <PageHead code="No. 19" group="Website" title="Shipping and settings" intro="Contact details, WhatsApp, shipping options and delivery zones. One save button covers the whole page."
        actions={<><Btn kind="ghost" disabled={!dirty} onClick={() => setD(s.settings)}>Discard</Btn><Btn type="submit" kind="primary" disabled={!dirty}>{dirty ? "Save all changes" : "All saved"}</Btn></>} />
      <div className="grid gap-x-8 xl:grid-cols-2">
        <Section title="Contact details" id="h-contact">
          <Card className="grid gap-4 p-4 sm:grid-cols-2">
            <Input label="Customer service inbox" type="email" value={d.inbox} onChange={(e) => set({ inbox: e.target.value })} hint="A shared team inbox, not one person’s mailbox." className="sm:col-span-2" />
            <Input label="US phone" value={d.phoneUs} onChange={(e) => set({ phoneUs: e.target.value })} />
            <Input label="Saint Lucia phone 1" value={d.phoneLc1} onChange={(e) => set({ phoneLc1: e.target.value })} />
            <Input label="Saint Lucia phone 2" value={d.phoneLc2} onChange={(e) => set({ phoneLc2: e.target.value })} />
            <Input label="WhatsApp number" value={d.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} />
            <Input label="WhatsApp answered by" value={d.salesManager} onChange={(e) => set({ salesManager: e.target.value })} className="sm:col-span-2" />
            <TextArea label="Announcement bar" value={d.announcement} onChange={(e) => set({ announcement: e.target.value })} className="sm:col-span-2" hint="Leave empty to hide the bar." />
            {d.announcement && <div className="rounded-tag bg-canopy px-3 py-2 text-center text-[13.5px] text-paper sm:col-span-2" aria-label="Announcement preview">{d.announcement}</div>}
          </Card>
        </Section>
        <Section title="Shipping options at checkout" id="h-ship">
          <Card className="flex flex-col gap-4 p-4">
            <Toggle label="Pickup in Saint Lucia, free" checked={d.pickupFree} onChange={(b) => set({ pickupFree: b })} hint="We confirm the pickup point and time by WhatsApp." />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Local delivery, EC$" type="number" step="0.01" min="0" value={String(d.localXcd)} onChange={(e) => set({ localXcd: Number(e.target.value) })} hint={`Shown as EC$${d.localXcd.toFixed(2)} (US$${(d.localXcd / 2.7).toFixed(2)})`} />
              <Input label="International, US$" type="number" step="0.01" min="0" value={String(d.internationalUsd)} onChange={(e) => set({ internationalUsd: Number(e.target.value) })} hint={`Shown as US$${d.internationalUsd.toFixed(2)}, flat per order`} />
            </div>
            <Notice>These three options are what checkout uses. The zone and region tables below add detail; there is no separate switch that can silently ignore them.</Notice>
          </Card>
        </Section>
      </div>
      <Section title="Local delivery zones (Saint Lucia)" id="h-zones">
        <div className="relative overflow-x-auto rounded-tag border border-ink/25 bg-card">
          <table className="w-full min-w-[760px] text-[14px]">
            <caption className="sr-only">Local delivery zones</caption>
            <thead><tr className="border-b border-ink/25 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-3 py-2">Zone</th><th scope="col" className="px-3 py-2">Areas</th><th scope="col" className="px-3 py-2">Fee EC$</th><th scope="col" className="px-3 py-2">Delivery time</th><th scope="col" className="px-3 py-2">Active</th></tr></thead>
            <tbody>{d.zones.map((z, i) => {
              const up = (p: Partial<S["zones"][number]>) => set({ zones: d.zones.map((x, k) => (k === i ? { ...x, ...p } : x)) });
              return (
                <tr key={z.id} className="border-b border-ink/10">
                  <th scope="row" className="px-3 py-2 text-left font-medium">{z.name}</th>
                  <td className="px-3 py-2 text-[13px] text-ink-soft">{z.areas.join(", ")}</td>
                  <td className="w-[120px] px-3 py-2"><input aria-label={`Fee in EC$ for ${z.name}`} type="number" step="0.01" min="0" value={z.fee_xcd} onChange={(e) => up({ fee_xcd: Number(e.target.value), fee_usd: Math.round((Number(e.target.value) / 2.7) * 100) / 100 })} className={cell} /></td>
                  <td className="w-[220px] px-3 py-2"><input aria-label={`Delivery time for ${z.name}`} value={z.delivery_time} onChange={(e) => up({ delivery_time: e.target.value })} className={cell} /></td>
                  <td className="px-3 py-2"><input type="checkbox" aria-label={`${z.name} zone active`} checked={z.is_active} onChange={(e) => up({ is_active: e.target.checked })} className="h-4 w-4 accent-canopy" /></td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      </Section>
      <Section title="International rates by region" id="h-rates">
        <div className="relative overflow-x-auto rounded-tag border border-ink/25 bg-card">
          <table className="w-full min-w-[820px] text-[14px]">
            <caption className="sr-only">International shipping rates</caption>
            <thead><tr className="border-b border-ink/25 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-3 py-2">Region</th><th scope="col" className="px-3 py-2">Countries</th><th scope="col" className="px-3 py-2">Base US$</th><th scope="col" className="px-3 py-2">Per item US$</th><th scope="col" className="px-3 py-2">Estimate</th><th scope="col" className="px-3 py-2">Active</th></tr></thead>
            <tbody>{d.rates.map((r, i) => {
              const up = (p: Partial<S["rates"][number]>) => set({ rates: d.rates.map((x, k) => (k === i ? { ...x, ...p } : x)) });
              return (
                <tr key={r.id} className="border-b border-ink/10">
                  <th scope="row" className="px-3 py-2 text-left font-medium">{r.region}</th>
                  <td className="max-w-[240px] px-3 py-2 font-mono text-[12px] text-ink-soft">{r.countries.join(" ")}</td>
                  <td className="w-[110px] px-3 py-2"><input aria-label={`Base rate for ${r.region}`} type="number" step="0.01" min="0" value={r.base_rate_usd} onChange={(e) => up({ base_rate_usd: Number(e.target.value) })} className={cell} /></td>
                  <td className="w-[110px] px-3 py-2"><input aria-label={`Per item rate for ${r.region}`} type="number" step="0.01" min="0" value={r.per_item_rate_usd} onChange={(e) => up({ per_item_rate_usd: Number(e.target.value) })} className={cell} /></td>
                  <td className="w-[180px] px-3 py-2"><input aria-label={`Delivery estimate for ${r.region}`} value={r.estimated_days} onChange={(e) => up({ estimated_days: e.target.value })} className={cell} /></td>
                  <td className="px-3 py-2"><input type="checkbox" aria-label={`${r.region} rate active`} checked={r.is_active} onChange={(e) => up({ is_active: e.target.checked })} className="h-4 w-4 accent-canopy" /></td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      </Section>
      {dirty && (
        <div className="sticky bottom-3 z-30 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-tag border border-ink bg-sulfur-soft px-4 py-2.5 shadow-lg">
          <span className="text-[14px] font-medium">You have unsaved changes on this page.</span>
          <span className="flex gap-2"><Btn kind="ghost" onClick={() => setD(s.settings)}>Discard</Btn><Btn type="submit" kind="primary">Save all changes</Btn></span>
        </div>
      )}
    </form>
  );
}
