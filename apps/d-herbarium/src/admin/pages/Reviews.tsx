import { productById } from "@shared/admin/sample";
import type { AdminReview } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Card, Chip, Confirm, Notice, PageHead, Section, ViewTabs, fmtDate, useDialog, useParam, RowLink } from "../ui";

export default function Reviews() {
  const { s, patch, done } = useAdmin();
  const [status] = useParam("status", "pending");
  const act = useDialog<{ r: AdminReview; to: "approved" | "rejected" }>();
  const rows = s.reviews.filter((r) => status === "all" || r.status === status);
  const pname = (r: AdminReview) => productById(r.productId)?.name ?? "Unknown product";
  const published = Object.entries(s.reviews.filter((r) => r.status === "approved").reduce<Record<string, number>>((m, r) => { m[r.productId] = (m[r.productId] ?? 0) + 1; return m; }, {}))
    .map(([id, n]) => ({ id, n, p: productById(id) })).sort((a, b) => b.n - a.n);
  return (
    <>
      <PageHead code="No. 18" group="Website" title="Reviews" intro="Nothing reaches the shop until it is approved. Spam and health claims are flagged for a closer look." />
      <ViewTabs name="status" fallback="pending" label="Review status" items={(["pending", "approved", "rejected", "all"] as const).map((v) => ({ v, label: v[0].toUpperCase() + v.slice(1), count: v === "all" ? s.reviews.length : s.reviews.filter((r) => r.status === v).length }))} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <ul className="divide-y divide-ink/10">
            {rows.map((r) => (
              <li key={r.id} className={`px-4 py-3.5 ${r.flag ? "bg-seal/[.04]" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[13px] text-moss" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-ink/25">{"★".repeat(5 - r.rating)}</span></span>
                  <span className="font-medium">{r.title || "(no title)"}</span>
                  <Chip status={r.status}>{r.status}</Chip>
                  {r.flag && <Chip tone="bad">{r.flag}</Chip>}
                </div>
                <p className="mt-1 text-[14px] leading-[1.55] text-ink-soft">{r.content || "(no text)"}</p>
                <p className="mt-1 font-mono text-[11.5px] text-ink-mute">{r.author || "Anonymous"} · {fmtDate(r.at)} · <RowLink to={`/admin/products/${productById(r.productId)?.slug ?? ""}`}>{pname(r)}</RowLink></p>
                <div className="mt-2 flex flex-wrap gap-2">
                    {r.status !== "approved" && <Btn small kind="primary" onClick={() => act.open({ r, to: "approved" })}>Approve</Btn>}
                    {r.status !== "rejected" && <Btn small onClick={() => act.open({ r, to: "rejected" })}>{r.status === "approved" ? "Unpublish" : "Reject"}</Btn>}
                </div>
              </li>
            ))}
            {rows.length === 0 && <li className="px-4 py-10 text-center text-ink-soft">No reviews here.</li>}
          </ul>
        </Card>
        <Section title="Published per product" id="h-pub">
          <Notice>These counts are exactly what the shop shows under each product, because only approved reviews are published.</Notice>
          <Card className="mt-3">
            <table className="w-full text-[14px]">
              <caption className="sr-only">Approved reviews per product</caption>
              <thead><tr className="border-b border-ink/20 bg-paper text-left font-mono text-[11px] uppercase tracking-[.07em] text-ink-soft"><th scope="col" className="px-3 py-2">Product</th><th scope="col" className="px-3 py-2 text-right">On the shop</th></tr></thead>
              <tbody>{published.map((x) => <tr key={x.id} className="border-b border-ink/10"><th scope="row" className="px-3 py-2 text-left font-normal">{x.p?.name ?? "Unknown"}</th><td className="px-3 py-2 text-right font-mono">{x.n}</td></tr>)}</tbody>
            </table>
          </Card>
        </Section>
      </div>
      {act.value && (
        <Confirm danger={act.value.to === "rejected"} title={act.value.to === "approved" ? "Publish this review?" : act.value.r.status === "approved" ? "Take this review off the shop?" : "Reject this review?"}
          record={`${"★".repeat(act.value.r.rating)} “${act.value.r.title ?? "(no title)"}” by ${act.value.r.author ?? "Anonymous"} on ${pname(act.value.r)}`}
          action={act.value.to === "approved" ? "Approve and publish" : "Reject"} onClose={act.close}
          onConfirm={() => { const { r, to } = act.value!; patch("reviews", (x) => x.id === r.id, () => ({ status: to })); done(`${to === "approved" ? "Approved" : "Rejected"} review on ${pname(r)}`); }}>
          {act.value.to === "approved" ? (act.value.r.flag === "Health claim" ? "This review makes a health claim. Publish only after editing it with the customer’s consent." : "It appears on the product page straight away.") : "It stays in Rejected and can be approved later."}
        </Confirm>
      )}
    </>
  );
}
