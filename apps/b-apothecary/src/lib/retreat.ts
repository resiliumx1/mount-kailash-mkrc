import type { SoloTier } from "@shared/lib/types";

/** Snapshot rows carry `nightly_rate_usd` (the shared type names it `price_per_night_usd`); accept both. */
export const tierRate = (t: SoloTier) => Number((t as Record<string, unknown>).nightly_rate_usd ?? t.price_per_night_usd ?? 0);
export const tierDiscount = (t: SoloTier) => Number((t as Record<string, unknown>).discount_percent ?? 0);

export function soloPrice(nights: number, tiers: SoloTier[]) {
  if (nights < 3 || !tiers.length) return null;
  const sorted = [...tiers].sort((a, b) => a.min_nights - b.min_nights);
  const t = sorted.find((x) => nights >= x.min_nights && nights <= (x.max_nights ?? 999)) ?? sorted[sorted.length - 1];
  return { nightly: tierRate(t), total: tierRate(t) * nights, discount: tierDiscount(t) };
}

export const usd = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
