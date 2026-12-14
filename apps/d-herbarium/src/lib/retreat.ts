import type { SoloTier } from "@shared/lib/types";

/** The DB column is nightly_rate_usd; the shared type names it price_per_night_usd. Read either. */
export const nightly = (t: SoloTier) => Number((t as unknown as { nightly_rate_usd?: number }).nightly_rate_usd ?? t.price_per_night_usd ?? 0);
export const discount = (t: SoloTier) => Number((t as unknown as { discount_percent?: number }).discount_percent ?? 0);

export function soloQuote(nights: number, tiers: SoloTier[]) {
  if (nights < 3 || !tiers.length) return null;
  const sorted = tiers.slice().sort((a, b) => a.min_nights - b.min_nights);
  const t = sorted.find((x) => nights >= x.min_nights && nights <= (x.max_nights ?? 999)) ?? sorted[sorted.length - 1];
  return { rate: nightly(t), total: nightly(t) * nights, pct: discount(t) };
}
