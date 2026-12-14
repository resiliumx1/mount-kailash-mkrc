import { useRetreatDates, useRetreatTypes } from "@shared/lib/data";
import type { RetreatDate } from "@shared/lib/types";
import { consultDays } from "./util";

/** The retired symposium and its livestream live in retreat_types; they are archive, never on sale. */
export const SYMPOSIUM_SLUGS = ["caribbean-wellness-2026", "caribbean-wellness-2026-livestream"];
export const isSymposium = (slug?: string | null) => !!slug && SYMPOSIUM_SLUGS.includes(slug);

/** Bookable retreat dates (published, upcoming, not the symposium, not application-only types that are inactive). */
export function useUpcomingRetreats(): RetreatDate[] {
  const dates = useRetreatDates();
  const types = useRetreatTypes();
  return dates
    .map((dt) => ({ ...dt, retreat_types: dt.retreat_types ?? types.find((t) => t.id === dt.retreat_type_id) ?? null }))
    .filter((dt) => dt.retreat_types && dt.retreat_types.is_active !== false && !isSymposium(dt.retreat_types.slug))
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
}

export function useRhythm() {
  const retreats = useUpcomingRetreats();
  const nextConsult = consultDays()[0];
  return { nextRetreat: retreats[0] ?? null, retreats, nextConsult };
}

export function soloPrice(nights: number, tiers: { min_nights: number; max_nights: number | null; [k: string]: unknown }[]) {
  if (nights < 3) return null;
  const sorted = tiers.slice().sort((a, b) => a.min_nights - b.min_nights);
  const t = sorted.find((x) => nights >= x.min_nights && (x.max_nights == null || nights <= x.max_nights)) ?? sorted[sorted.length - 1];
  if (!t) return null;
  const rate = Number((t as { nightly_rate_usd?: number; price_per_night_usd?: number }).nightly_rate_usd ?? (t as { price_per_night_usd?: number }).price_per_night_usd ?? 500);
  return { rate, total: rate * nights, discount: Number((t as { discount_percent?: number }).discount_percent ?? 0) };
}

