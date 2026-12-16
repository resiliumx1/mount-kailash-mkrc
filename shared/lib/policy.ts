/**
 * One source of truth for the commerce and service facts that the December 2026 review
 * found inconsistent on the old site. Every direction reads these instead of its own copy.
 */
import type { Product } from "./types";
import { site } from "./site";

// ---------- Price and discount ----------
/**
 * The only discount a page may show: computed from the real prices.
 * The old site showed "28% off" and "50% off" for a $34.50 to $25 change (actually 27.5%).
 * promotion_badge and promotion_text from the database are ignored on purpose.
 */
export function discount(p: Pick<Product, "price_usd" | "original_price_usd">): { pct: string; saveUsd: number } | null {
  const was = Number(p.original_price_usd ?? 0), now = Number(p.price_usd ?? 0);
  if (!was || !now || was <= now) return null;
  const pct = ((was - now) / was) * 100;
  const shown = Math.round(pct * 10) / 10;
  return { pct: `${Number.isInteger(shown) ? shown : shown.toFixed(1)}%`, saveUsd: Math.round((was - now) * 100) / 100 };
}

// ---------- Size and stock ----------
export function sizeOf(p: Product): string | null {
  const s = (p as { size_info?: string | null }).size_info;
  return s && s.trim() ? s.trim() : null;
}

/** Stock line shown next to price and the buy button. */
export function stockOf(p: Product): { label: string; canBuy: boolean; tone: "ok" | "low" | "out" } {
  const x = p as { stock_status?: string | null; track_inventory?: boolean | null; stock_quantity?: number | null; low_stock_threshold?: number | null; is_digital?: boolean | null };
  if (x.is_digital) return { label: "Digital download, instant access", canBuy: true, tone: "ok" };
  if (x.stock_status === "out_of_stock" || (x.track_inventory && (x.stock_quantity ?? 0) <= 0))
    return { label: "Out of stock", canBuy: false, tone: "out" };
  if (x.track_inventory && x.stock_quantity != null && x.stock_quantity <= (x.low_stock_threshold ?? 5))
    return { label: `Only ${x.stock_quantity} left`, canBuy: true, tone: "low" };
  return { label: "In stock, ships from Saint Lucia", canBuy: true, tone: "ok" };
}

// ---------- Shop filters (every footer and menu link uses these) ----------
/** Shop URL for a filter. Shop pages read ?category= / ?type= / ?condition= / ?sort= / ?view=. */
export const shopLinks = {
  all: "/shop",
  tinctures: "/shop?type=tincture",
  capsules: "/shop?category=capsules-powders",
  teas: "/shop?category=traditional-teas",
  rawHerbs: "/shop?category=raw-herbs",
  bundles: "/shop?category=curated-bundles",
  books: "/shop?category=books",
  soaps: "/shop?category=soaps",
  bestSellers: "/shop?view=best-sellers",
  byCondition: "/shop?view=conditions",
};
/** Best sellers are the products the business marks best_seller, else featured. */
export const isBestSeller = (p: Product) => (p as { badge?: string | null }).badge === "best_seller";

// ---------- Delivery, shipping, returns ----------
/**
 * Matches what the live checkout actually charges today (the shipping_rules setting is off,
 * so the database rate tables are not used): pickup free, local delivery 30 XCD, international USD 30 flat.
 */
export const delivery = {
  defaultNote: "Free pickup is for collecting in person in Saint Lucia only. If you live overseas, choose International shipping (US$30) so the full cost shows before you pay.",
  options: [
    { id: "pickup", label: "Pickup in Saint Lucia", price: "Free", usd: 0, detail: site.places.pickup },
    { id: "local", label: "Delivery within Saint Lucia", price: "EC$30 (about US$11.11)", usd: 11.11, detail: "Island-wide courier, 1 to 2 business days" },
    { id: "international", label: "International shipping", price: "US$30 flat", usd: 30, detail: "Tracked, 5 to 15 business days depending on country; customs fees may apply" },
  ],
};

export const returnsPolicy = {
  short: "Opened herbal products can't be returned unless they arrive damaged or faulty. Tell us within 7 days at " + site.serviceEmail + " and we'll replace or refund.",
  points: [
    "Unopened products: contact us within 7 days of delivery to arrange a return.",
    "Opened consumables are non-refundable unless defective or damaged on arrival.",
    "Damaged or faulty: send a photo to " + site.serviceEmail + " within 7 days for a replacement or refund.",
    "Shipping times are estimates; customs, weather and carrier delays can change them.",
  ],
};

// ---------- Consultations ----------
export const consultFormats = [
  {
    id: "online",
    title: "Online, by video",
    body: "Every bookable consultation is a private video call with Priest Kailash (30 to 45 minutes). Pick a time on the calendar; your confirmation carries the video link and a private link to reschedule or cancel.",
    cta: "Book an online consultation",
  },
  {
    id: "in-person",
    title: "In person, in Saint Lucia",
    body: "Face-to-face consultations happen during a retreat stay (daily on the Solo Deep Detox). For a one-off in-person visit, message the team on WhatsApp to arrange a date.",
    cta: "Ask about an in-person visit",
  },
];
export const consultTerms = [
  "Book at least 24 hours ahead; times show in your own timezone and in Saint Lucia time.",
  "Reschedule or cancel from the private link in your confirmation email.",
  "Returning client? Sign in and your details and past sessions are already filled in.",
  "Five-session packages: book your first session, then each follow-up from your account; we track how many remain.",
  "Final cancellation and refund terms are shown before you pay (to be confirmed by Mount Kailash).",
];

// ---------- Retreats ----------
export const retreatTerms = {
  venue: site.places.retreatVenue,
  office: site.places.registered,
  deposit: "A 50% deposit secures your place; the balance is due before arrival.",
  cancellation: "Fully refundable up to 30 days before a group retreat, or 14 days before a solo stay. Later cancellations follow the terms shown at booking.",
  arrival: "Airport transfers from Hewanorra International (UVF) are included. We send arrival instructions after booking.",
  tailoring: "Before you arrive we hold an assessment call. Your meals, herbal protocol, daily consultations and pace are set around your health goals, and you leave with a formulation supply made for you.",
  /** Rooms we still need real photographs of before launch. */
  photosNeeded: ["Bedrooms", "Bathrooms", "Dining", "Shared spaces"],
};
