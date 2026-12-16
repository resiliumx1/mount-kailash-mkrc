import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products, productById } from "@shared/admin/sample";
import { liveAssets, media } from "@shared/lib/site";
import { useAdmin, patch, type ContentPage, type Settings, type ShippingRate, type Zone } from "../store";
import {
  Btn, Check, Chip, Confirm, Dialog, Empty, FilterBox, Input, LocalTabs, Note, PageHead, Panel, QueryTabs, Select, Table, TextArea, Th,
  cx, fdate, td, tr, usd, xcd, useTarget, inputCls,
} from "../ui";

/* ================= content ================= */
const previewPath: Record<string, string> = { pg_home: "/", pg_school: "/school", pg_retreats: "/retreats", hs_hero: "/", hs_pillars: "/" };
export function Content() {
  const { s, act } = useAdmin();
  const [tab, setTab] = useState<"pages" | "sections" | "testimonials">("pages");
  const [status, setStatus] = useState("any");
  const versions = useTarget<ContentPage>();
  const sched = useTarget<ContentPage>();
  const [when, setWhen] = useState("2026-12-21");
  const rows = s.content.filter((c) => (tab === "sections" ? c.kind === "Homepage section" : c.kind !== "Homepage section") && (status === "any" || c.status === status));
  const upd = (c: ContentPage, what: string, fn: (x: ContentPage) => ContentPage) => act(what, (st) => ({ ...st, content: patch(st.content, (x) => x.id === c.id, fn) }));
  const ver = (x: ContentPage, note: string): ContentPage => ({ ...x, updated: new Date().toISOString(), versions: [{ at: new Date().toISOString(), by: "Priest Kailash (sample login)", note }, ...x.versions] });
  return (
    <>
      <PageHead title="Pages and content" lede="Drafts, scheduled and published pages and articles, with every saved version kept." />
      <LocalTabs label="Content type" value={tab} onChange={setTab} tabs={[{ value: "pages", label: "Pages and articles" }, { value: "sections", label: "Homepage sections" }, { value: "testimonials", label: "Testimonials", count: s.testimonials.length }]} />
      {tab !== "testimonials" ? (
        <Panel pad={false}>
          <div className="border-b border-[#ebe3d6] p-4"><Select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} options={[["any", "Any status"], "Draft", "Scheduled", "Published"]} className="w-[180px]" /></div>
          <Table label="Content" minWidth={820}>
            <thead><tr><Th>Title</Th><Th>Type</Th><Th>Status</Th><Th>Last change</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
            <tbody>{rows.map((c) => (
              <tr key={c.id} className={tr}>
                <td className={td}><span className="font-medium">{c.title}</span></td><td className={cx(td, "text-ink-soft")}>{c.kind}</td>
                <td className={td}><Chip tone={c.status === "Published" ? "good" : c.status === "Scheduled" ? "info" : "neutral"}>{c.status}{c.scheduledFor ? ` · ${fdate(c.scheduledFor)}` : ""}</Chip></td>
                <td className={cx(td, "whitespace-nowrap")}>{fdate(c.updated)}<span className="block text-[12.5px] text-ink-mute">{c.versions[0]?.by}</span></td>
                <td className={cx(td, "whitespace-nowrap text-right")}>
                  <Link to={previewPath[c.id] ?? (c.kind === "Article" ? "/learn" : "/")} className="mr-2 text-[14px] text-green underline underline-offset-4">Preview</Link>
                  <Btn small onClick={() => versions.open(c)}>Versions ({c.versions.length})</Btn>{" "}
                  {c.status !== "Published" ? <><Btn small onClick={() => { setWhen("2026-12-21"); sched.open(c); }}>Schedule</Btn> <Btn small kind="primary" onClick={() => upd(c, `Published “${c.title}”`, (x) => ver({ ...x, status: "Published", scheduledFor: null }, "Published"))}>Publish</Btn></>
                    : <Btn small onClick={() => upd(c, `Moved “${c.title}” back to draft`, (x) => ver({ ...x, status: "Draft" }, "Unpublished"))}>Unpublish</Btn>}
                </td>
              </tr>
            ))}</tbody>
          </Table>
          {rows.length === 0 && <Empty>Nothing with this status.</Empty>}
        </Panel>
      ) : (
        <Panel pad={false}>
          <div className="p-4"><Note>A testimonial can only be published when we have the person's permission on file.</Note></div>
          <Table label="Testimonials" minWidth={880}>
            <thead><tr><Th>Quote</Th><Th>From</Th><Th>Audience</Th><Th>Permission on file</Th><Th>On the site</Th></tr></thead>
            <tbody>{s.testimonials.map((t) => (
              <tr key={t.id} className={tr}>
                <td className={cx(td, "max-w-[380px] text-ink-soft")}><span className="line-clamp-3">“{t.quote}”</span></td>
                <td className={td}>{t.author_name}<span className="block text-[12.5px] text-ink-mute">{t.author_title}</span></td>
                <td className={td}>{t.audience === "b2b" ? "Practitioners" : t.audience === "retreat" ? "Retreat guests" : "Customers"}</td>
                <td className={td}><input type="checkbox" className="adm-check" aria-label={`Permission on file for ${t.author_name}`} checked={t.permission} onChange={(e) => act(`${e.target.checked ? "Recorded" : "Removed"} permission for ${t.author_name}'s testimonial`, (st) => ({ ...st, testimonials: patch(st.testimonials, (x) => x.id === t.id, (x) => ({ ...x, permission: e.target.checked, published: e.target.checked && x.published })) }))} /></td>
                <td className={td}>{t.permission ? <Check label={t.published ? "Published" : "Hidden"} checked={t.published} onChange={(v) => act(`${v ? "Published" : "Hid"} ${t.author_name}'s testimonial`, (st) => ({ ...st, testimonials: patch(st.testimonials, (x) => x.id === t.id, (x) => ({ ...x, published: v })) }))} /> : <Chip tone="warn">Needs permission</Chip>}</td>
              </tr>
            ))}</tbody>
          </Table>
        </Panel>
      )}
      <Dialog open={versions.isOpen} onClose={versions.close} title={`Versions of “${versions.t?.title ?? ""}”`}>
        <ol className="divide-y divide-[#efe8dc] rounded-lg border border-[#e2d9cb]">
          {versions.t?.versions.map((v, i) => (
            <li key={i} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-[14px]">
              <span>{v.note}<span className="block text-[12.5px] text-ink-mute">{fdate(v.at, true)} · {v.by}</span></span>
              {i === 0 ? <Chip tone="info">Current</Chip> : <Btn small onClick={() => { const c = versions.t!; upd(c, `Restored an earlier version of “${c.title}”`, (x) => ver(x, `Restored version from ${fdate(v.at)}`)); versions.close(); }}>Restore</Btn>}
            </li>
          ))}
        </ol>
      </Dialog>
      <Dialog open={sched.isOpen} onClose={sched.close} title="Schedule publishing"
        footer={<><Btn onClick={sched.close}>Cancel</Btn><Btn kind="primary" disabled={!when} onClick={() => { const c = sched.t!; upd(c, `Scheduled “${c.title}” for ${fdate(when)}`, (x) => ver({ ...x, status: "Scheduled", scheduledFor: when }, `Scheduled for ${fdate(when)}`)); sched.close(); }}>Schedule</Btn></>}>
        <Input label="Publish on" type="date" value={when} onChange={(e) => setWhen(e.target.value)} hint="Published at 8:00 Saint Lucia time." />
      </Dialog>
    </>
  );
}

/* ================= media ================= */
type Img = { src: string; source: "Our photographs" | "Live site" | "Product images"; used: string[] };
export function Media() {
  const { toast } = useAdmin();
  const [src, setSrc] = useState("any");
  const [q, setQ] = useState("");
  const [alts, setAlts] = useState<Record<string, string>>({});
  const [dims, setDims] = useState<Record<string, string>>({});
  const imgs = useMemo<Img[]>(() => {
    const m = new Map<string, Img>();
    const add = (s: string, source: Img["source"], use: string) => { if (!s) return; const x = m.get(s) ?? { src: s, source, used: [] }; if (!x.used.includes(use)) x.used.push(use); m.set(s, x); };
    Object.entries(media).forEach(([k, v]) => { if (!/logo/i.test(k)) add(v, "Our photographs", "Media library"); });
    Object.entries(liveAssets).forEach(([k, v]) => add(v, v.startsWith("http") ? "Live site" : "Our photographs", k.replace(/([A-Z])/g, " $1").toLowerCase()));
    products.forEach((p) => p.image_url && add(p.image_url, "Product images", p.name));
    return [...m.values()];
  }, []);
  const rows = imgs.filter((i) => (src === "any" || i.source === src) && (!q || (i.used.join(" ") + i.src).toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <PageHead title="Media library" lede={`${imgs.length} images from our own shoots, the live site and product photos, in one place.`} actions={<Btn kind="primary" onClick={() => toast("Upload is not available in the preview")}>Upload images</Btn>} />
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <FilterBox value={q} onChange={setQ} placeholder="Where used or file name" />
        <Select label="Source" value={src} onChange={(e) => setSrc(e.target.value)} options={[["any", "All sources"], "Our photographs", "Live site", "Product images"]} className="w-[200px]" />
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {rows.map((i) => {
          const file = i.src.split("/").pop() ?? "";
          return (
            <li key={i.src} className="overflow-hidden rounded-xl border border-[#e2d9cb] bg-[#fdfbf8]">
              <div className="aspect-[4/3] bg-[#ece7df]"><img src={i.src} alt={alts[i.src] ?? ""} loading="lazy" className="h-full w-full object-cover"
                onLoad={(e) => { const t = e.currentTarget; setDims((d) => ({ ...d, [i.src]: `${t.naturalWidth} × ${t.naturalHeight}` })); }}
                onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} /></div>
              <div className="space-y-1.5 p-3 text-[12.5px]">
                <p className="truncate font-medium text-ink" title={file}>{file}</p>
                <p className="text-ink-mute">{dims[i.src] ?? "Size loads with the image"} · {i.source}</p>
                <p className="line-clamp-2 text-ink-soft">Used: {i.used.join(", ")}</p>
                <label className="block"><span className="sr-only">Alt text for {file}</span>
                  <input value={alts[i.src] ?? ""} onChange={(e) => setAlts({ ...alts, [i.src]: e.target.value })} placeholder="Alt text (describe the image)" className={cx(inputCls, "min-h-[34px] text-[13px]")} /></label>
                {!alts[i.src] && <p className="text-[#7a5415]">Missing alt text</p>}
              </div>
            </li>
          );
        })}
      </ul>
      {rows.length === 0 && <Empty>No images match.</Empty>}
    </>
  );
}

/* ================= reviews ================= */
export function Reviews() {
  const { s, act } = useAdmin();
  const [sp] = useSearchParams();
  const status = sp.get("status") ?? "pending";
  const [prod, setProd] = useState("any");
  const [rating, setRating] = useState("any");
  const reject = useTarget<(typeof s.reviews)[number]>();
  const approve = useTarget<(typeof s.reviews)[number]>();
  const rows = s.reviews.filter((r) => (status === "all" || r.status === status) && (prod === "any" || r.productId === prod) && (rating === "any" || String(r.rating) === rating));
  const name = (id: string) => productById(id)?.name ?? "Unknown product";
  const perProduct = [...new Set(s.reviews.map((r) => r.productId))].map((id) => ({ id, n: s.reviews.filter((r) => r.productId === id && r.status === "approved").length, p: s.reviews.filter((r) => r.productId === id && r.status === "pending").length })).sort((a, b) => b.n - a.n);
  const setStatus = (r: (typeof s.reviews)[number], st: "approved" | "rejected") => act(`${st === "approved" ? "Approved" : "Rejected"} review “${r.title ?? "untitled"}” on ${name(r.productId)}`, (x) => ({ ...x, reviews: patch(x.reviews, (y) => y.id === r.id, (y) => ({ ...y, status: st })) }));
  return (
    <>
      <PageHead title="Reviews" lede="Approve or reject customer reviews before they appear on the shop. Flagged reviews say why." />
      <QueryTabs param="status" label="Review status" tabs={(["pending", "approved", "rejected", "all"] as const).map((x) => ({ value: x, label: x[0].toUpperCase() + x.slice(1), count: x === "all" ? s.reviews.length : s.reviews.filter((r) => r.status === x).length }))} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel pad={false}>
          <div className="flex flex-wrap items-end gap-3 border-b border-[#ebe3d6] p-4">
            <Select label="Product" value={prod} onChange={(e) => setProd(e.target.value)} options={[["any", "All products"], ...perProduct.map((x) => [x.id, name(x.id)] as [string, string])]} className="w-[240px]" />
            <Select label="Rating" value={rating} onChange={(e) => setRating(e.target.value)} options={[["any", "Any rating"], "5", "4", "3", "2", "1"]} className="w-[130px]" />
          </div>
          <ul className="divide-y divide-[#efe8dc]">
            {rows.map((r) => (
              <li key={r.id} className="p-4 sm:px-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-gold-deep" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-[#d9d1c4]">{"★".repeat(5 - r.rating)}</span></span>
                  <Chip status={r.status} />{r.flag && <Chip tone="bad">{r.flag}</Chip>}
                  <span className="text-[13px] text-ink-mute">{name(r.productId)} · {r.author ?? "Anonymous"} · {fdate(r.at)}</span>
                </div>
                {r.title && <p className="mt-2 text-[15px] font-medium">{r.title}</p>}
                {r.content && <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{r.content}</p>}
                {r.status !== "approved" && r.status !== "rejected" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Btn small kind="primary" onClick={() => (r.flag ? approve.open(r) : setStatus(r, "approved"))}>Approve</Btn>
                    <Btn small kind="danger" onClick={() => reject.open(r)}>Reject</Btn>
                  </div>
                )}
                {r.status === "rejected" && <div className="mt-3"><Btn small onClick={() => setStatus(r, "approved")}>Approve after all</Btn></div>}
              </li>
            ))}
          </ul>
          {rows.length === 0 && <Empty>No reviews here.</Empty>}
        </Panel>
        <Panel title="Published per product" pad={false}>
          <p className="px-4 pt-3 text-[13px] text-ink-mute sm:px-5">These counts are exactly what each product page on the shop shows.</p>
          <Table label="Published reviews per product" minWidth={320}>
            <thead><tr><Th>Product</Th><Th right>On shop</Th><Th right>Waiting</Th></tr></thead>
            <tbody>{perProduct.map((x) => <tr key={x.id}><td className={td}>{name(x.id)}</td><td className={cx(td, "text-right")}>{x.n}</td><td className={cx(td, "text-right")}>{x.p || "—"}</td></tr>)}</tbody>
          </Table>
        </Panel>
      </div>
      <Confirm open={reject.isOpen} onClose={reject.close} title="Reject this review?" confirmLabel="Reject review"
        body={<>Reject “{reject.t?.title ?? "untitled"}” by {reject.t?.author ?? "Anonymous"} on {reject.t && name(reject.t.productId)}? It will not appear on the shop. You can approve it later from the Rejected tab.</>}
        onConfirm={() => reject.t && setStatus(reject.t, "rejected")} />
      <Confirm open={approve.isOpen} onClose={approve.close} danger={false} title="Approve a flagged review?" confirmLabel="Approve anyway"
        body={<>This review is flagged “{approve.t?.flag}”. {approve.t?.flag === "Health claim" ? "Reviews that say a product cures a disease must be edited, with the customer's consent, before they are published." : "Check it is a genuine customer review."}</>}
        onConfirm={() => approve.t && setStatus(approve.t, "approved")} />
    </>
  );
}

/* ================= settings ================= */
export function SettingsPage() {
  const { s, act } = useAdmin();
  const [f, setF] = useState<Settings>(s.settings);
  const [rates, setRates] = useState<ShippingRate[]>(s.shipping);
  const [zones, setZones] = useState<Zone[]>(s.zones);
  const dirty = JSON.stringify([f, rates, zones]) !== JSON.stringify([s.settings, s.shipping, s.zones]);
  const save = () => act("Saved shipping and settings", (st) => ({ ...st, settings: f, shipping: rates, zones }));
  return (
    <>
      <PageHead title="Shipping and settings" lede="Contact details, delivery options and rates. One save button for the whole page." actions={<Btn kind="primary" disabled={!dirty} onClick={save}>{dirty ? "Save all changes" : "All saved"}</Btn>} />
      <div className="space-y-6">
        <Panel title="Contact details">
          <div className="grid gap-4 md:grid-cols-3">
            <Input label="Customer service inbox (shared team inbox)" type="email" value={f.inbox} onChange={(e) => setF({ ...f, inbox: e.target.value })} hint="Messages go to the team, not one person's mailbox." />
            <Input label="Sales phone" value={f.salesPhone} onChange={(e) => setF({ ...f, salesPhone: e.target.value })} />
            <Input label="WhatsApp number" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} />
            <TextArea label="Announcement bar" value={f.announcement} onChange={(e) => setF({ ...f, announcement: e.target.value })} className="md:col-span-3" />
            <div className="md:col-span-3"><p className="mb-1 text-[12.5px] text-ink-mute">Preview</p><p className="rounded-lg bg-green px-4 py-2 text-center text-[14px] text-cream">{f.announcement}</p></div>
          </div>
        </Panel>
        <Panel title="Delivery options at checkout">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-[#e2d9cb] p-4"><Check label="Pickup in Saint Lucia (free)" checked={f.pickupFree} onChange={(v) => setF({ ...f, pickupFree: v })} /><p className="mt-1 text-[13px] text-ink-mute">We confirm the pickup point and time by WhatsApp.</p></div>
            <div className="rounded-lg border border-[#e2d9cb] p-4"><Input label="Local delivery (EC$)" type="number" step="0.01" value={f.localXcd} onChange={(e) => setF({ ...f, localXcd: Number(e.target.value) })} hint={`EC$${f.localXcd.toFixed(2)} ≈ ${usd(f.localXcd / 2.7)}`} /></div>
            <div className="rounded-lg border border-[#e2d9cb] p-4"><Input label="International (US$)" type="number" step="0.01" value={f.internationalUsd} onChange={(e) => setF({ ...f, internationalUsd: Number(e.target.value) })} hint={`${usd(f.internationalUsd)} · ${xcd(f.internationalUsd)}`} /></div>
          </div>
        </Panel>
        <Panel title="Local delivery zones (Saint Lucia)" pad={false}>
          <Table label="Delivery zones" minWidth={820}>
            <thead><tr><Th>Zone</Th><Th>Areas</Th><Th right>Fee EC$</Th><Th>Delivery time</Th><Th>Same day</Th><Th>Active</Th></tr></thead>
            <tbody>{zones.map((z, i) => (
              <tr key={z.id} className={tr}>
                <td className={cx(td, "font-medium")}>{z.name}</td><td className={cx(td, "max-w-[280px] text-ink-soft")}>{z.areas.join(", ")}</td>
                <td className={cx(td, "text-right")}><label><span className="sr-only">Fee for {z.name} in EC$</span><input type="number" step="0.01" value={z.fee_xcd} onChange={(e) => setZones(zones.map((x, k) => k === i ? { ...x, fee_xcd: Number(e.target.value), fee_usd: Math.round((Number(e.target.value) / 2.7) * 100) / 100 } : x))} className={cx(inputCls, "w-[110px] text-right")} /></label></td>
                <td className={cx(td, "text-ink-soft")}>{z.delivery_time}</td><td className={td}>{z.same_day_available ? "Yes" : "No"}</td>
                <td className={td}><input type="checkbox" className="adm-check" aria-label={`${z.name} zone active`} checked={z.is_active} onChange={(e) => setZones(zones.map((x, k) => k === i ? { ...x, is_active: e.target.checked } : x))} /></td>
              </tr>
            ))}</tbody>
          </Table>
        </Panel>
        <Panel title="International rates by region" pad={false}>
          <Table label="Shipping rates" minWidth={820}>
            <thead><tr><Th>Region</Th><Th>Countries</Th><Th right>Base US$</Th><Th right>Per item US$</Th><Th>Estimated</Th><Th>Active</Th></tr></thead>
            <tbody>{rates.map((r, i) => (
              <tr key={r.id} className={tr}>
                <td className={cx(td, "font-medium")}>{r.region}</td><td className={cx(td, "max-w-[240px] text-ink-soft")}>{r.countries.join(", ")}</td>
                <td className={cx(td, "text-right")}><label><span className="sr-only">Base rate for {r.region}</span><input type="number" step="0.01" value={r.base_rate_usd} onChange={(e) => setRates(rates.map((x, k) => k === i ? { ...x, base_rate_usd: Number(e.target.value) } : x))} className={cx(inputCls, "w-[100px] text-right")} /></label></td>
                <td className={cx(td, "text-right")}><label><span className="sr-only">Per-item rate for {r.region}</span><input type="number" step="0.01" value={r.per_item_rate_usd} onChange={(e) => setRates(rates.map((x, k) => k === i ? { ...x, per_item_rate_usd: Number(e.target.value) } : x))} className={cx(inputCls, "w-[100px] text-right")} /></label></td>
                <td className={cx(td, "text-ink-soft")}>{r.estimated_days}</td>
                <td className={td}><input type="checkbox" className="adm-check" aria-label={`${r.region} rate active`} checked={r.is_active} onChange={(e) => setRates(rates.map((x, k) => k === i ? { ...x, is_active: e.target.checked } : x))} /></td>
              </tr>
            ))}</tbody>
          </Table>
          <p className="border-t border-[#ebe3d6] px-4 py-3 text-[13px] text-ink-mute">Checkout currently charges the flat international rate above ({usd(f.internationalUsd)}). Regional rates apply only if you switch to rates by region.</p>
        </Panel>
      </div>
    </>
  );
}
