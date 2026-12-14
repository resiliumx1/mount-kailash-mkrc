import type { ReactNode } from "react";

export const STATUS: Record<string, string> = { processing: "Being prepared", shipped: "Shipped", delivered: "Delivered" };

export function SampleBanner({ children }: { children?: ReactNode }) {
  return (
    <div role="note" className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-gold/60 bg-gold/10 px-5 py-4 text-[15px]">
      <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-[12px] font-medium uppercase tracking-[0.16em] text-green"><span className="dot" style={{ background: "#193325" }} /> Sample</span>
      <span className="opacity-80">{children ?? "This is a sample signed-in view with made-up orders built from real remedies. It is not a real customer's account."}</span>
    </div>
  );
}

export function Pill({ s }: { s: string }) {
  const tone = s === "delivered" ? "bg-green-leaf text-cream" : s === "shipped" ? "bg-mist text-green" : "bg-gold text-green";
  return <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${tone}`}>{STATUS[s] ?? s}</span>;
}

