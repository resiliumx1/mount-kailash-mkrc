import type { SoloTier } from "@shared/lib/types";

export const nightly = (t: SoloTier) => Number((t as { nightly_rate_usd?: number }).nightly_rate_usd ?? t.price_per_night_usd ?? 0);
export const discount = (t: SoloTier) => Number((t as { discount_percent?: number }).discount_percent ?? 0);

/** Tier nightly rate × nights. Past the highest tier, its rate applies. 1–2 nights have no price. */
export function soloPrice(nights: number, tiers: SoloTier[]) {
  if (nights < 3 || !tiers.length) return null;
  const sorted = [...tiers].sort((a, b) => a.min_nights - b.min_nights);
  const t = sorted.find((x) => nights >= x.min_nights && nights <= (x.max_nights ?? 999)) ?? sorted[sorted.length - 1];
  return { rate: nightly(t), total: nightly(t) * nights, discount: discount(t) };
}
export const streamableId = (url: string) => url.match(/streamable\.com\/(?:e\/)?([a-z0-9]+)/i)?.[1];
