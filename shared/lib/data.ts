/**
 * Data layer shared by all four design directions.
 * Every hook renders instantly from a build-time snapshot of the live database
 * (shared/data/*.json, taken 2026-12-14) and then refreshes from the live
 * Supabase project, so the previews always show today's catalogue.
 */
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import type {
  Article, Category, Condition, ConditionAssignment, ConsultationService, Product, Review,
  RetreatDate, RetreatGalleryItem, RetreatType, RetreatVideo, SoloTier, Testimonial, Webinar,
} from "./types";

import productsSnap from "../data/products.json";
import categoriesSnap from "../data/product_categories.json";
import conditionsSnap from "../data/product_conditions.json";
import assignmentsSnap from "../data/product_condition_assignments.json";
import reviewsSnap from "../data/reviews.json";
import testimonialsSnap from "../data/testimonials.json";
import retreatTypesSnap from "../data/retreat_types.json";
import retreatDatesSnap from "../data/retreat_dates.json";
import retreatGallerySnap from "../data/retreat_gallery.json";
import retreatVideosSnap from "../data/retreat_videos.json";
import soloTiersSnap from "../data/solo_pricing_tiers.json";
import servicesSnap from "../data/consultation_services.json";
import webinarsSnap from "../data/webinar_videos.json";
import articlesSnap from "../data/articles.json";
import shippingSnap from "../data/shipping_rates.json";
import zonesSnap from "../data/delivery_zones.json";

const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

/** Snapshot first, then live. Live failures are silent: the snapshot stays. */
function useLive<T>(key: string, snapshot: T, load: () => PromiseLike<{ data: T | null; error: unknown }>) {
  const [data, setData] = useState<T>((cache.get(key) as T) ?? snapshot);
  useEffect(() => {
    let alive = true;
    if (cache.has(key)) { setData(cache.get(key) as T); return; }
    let p = inflight.get(key) as Promise<T | null> | undefined;
    if (!p) {
      p = Promise.resolve(load()).then((r) => (r.error || r.data == null ? null : r.data)).catch(() => null);
      inflight.set(key, p);
    }
    p.then((d) => {
      if (d != null && (!Array.isArray(d) || d.length > 0)) cache.set(key, d);
      if (alive && d != null && (!Array.isArray(d) || d.length > 0)) setData(d);
    });
    return () => { alive = false; };
  }, [key]);
  return data;
}

const byOrder = <T extends { display_order?: number | null }>(a: T, b: T) => (a.display_order ?? 999) - (b.display_order ?? 999);
/** Unrelated promotional spam (e.g. "herbal doctor" adverts). Genuine criticism, including low ratings, is never filtered. */
const SPAM = /(hiv|herbal doctor|\+234|whats ?app|dr\.? ?\w+ ?herbal|spell|loan|crypto|bitcoin|https?:\/\/)/i;

// ---------- Shop ----------
export function useProducts(): Product[] {
  const cats = categoriesSnap as unknown as Category[];
  const snap = (productsSnap as unknown as Product[])
    .filter((p) => !p.expires_at || new Date(p.expires_at) > new Date())
    .map((p) => ({ ...p, product_categories: cats.find((c) => c.id === p.category_id) ?? null }))
    .sort(byOrder);
  return useLive("products", snap, () =>
    supabase.from("products").select("*, product_categories!category_id(*)").eq("is_active", true)
      .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
      .order("display_order", { ascending: true }) as never);
}

export function useProduct(slug: string | undefined): Product | null | undefined {
  const all = useProducts();
  if (!slug) return null;
  return all.find((p) => p.slug === slug) ?? null;
}

export function useCategories(): Category[] {
  return useLive("categories", (categoriesSnap as unknown as Category[]).slice().sort(byOrder), () =>
    supabase.from("product_categories").select("*").order("display_order") as never);
}

export function useConditions(): { conditions: Condition[]; assignments: ConditionAssignment[] } {
  const conditions = useLive("conditions", (conditionsSnap as unknown as Condition[]).slice().sort(byOrder), () =>
    supabase.from("product_conditions").select("*").order("display_order") as never);
  const assignments = useLive("assignments", assignmentsSnap as unknown as ConditionAssignment[], () =>
    supabase.from("product_condition_assignments").select("product_id,condition_id") as never);
  return { conditions, assignments };
}

export function useReviews(productId: string | undefined): Review[] {
  const snap = (reviewsSnap as unknown as Review[]).filter((r) => r.product_id === productId);
  const live = useLive<Review[]>(`reviews:${productId}`, snap, () =>
    supabase.from("reviews_public").select("*").eq("product_id", productId ?? "").order("created_at", { ascending: false }) as never);
  return live.filter((r) => !SPAM.test(`${r.title ?? ""} ${r.content ?? ""}`));
}

/**
 * Review count and average per product, from the same published-review source the product page uses,
 * so the shop card and the product page always agree (the old site showed 95 on the card and 4 on the page).
 */
export function useReviewStats(): Record<string, { count: number; avg: number }> {
  const live = useLive<Review[]>("reviews:all", reviewsSnap as unknown as Review[], () =>
    supabase.from("reviews_public").select("id,product_id,rating,title,content") as never);
  const out: Record<string, { count: number; avg: number }> = {};
  for (const r of live) {
    if (SPAM.test(`${r.title ?? ""} ${r.content ?? ""}`)) continue;
    const s = (out[r.product_id] ??= { count: 0, avg: 0 });
    s.avg = (s.avg * s.count + r.rating) / (s.count + 1); s.count += 1;
  }
  return out;
}

export function useRelatedProducts(product: Product | null | undefined, n = 4): Product[] {
  const all = useProducts();
  if (!product) return [];
  const same = all.filter((p) => p.id !== product.id && p.category_id === product.category_id);
  const rest = all.filter((p) => p.id !== product.id && p.is_featured && !same.includes(p));
  return [...same, ...rest].slice(0, n);
}

// ---------- People and stories ----------
export function useTestimonials(audience?: "b2c" | "retreat" | "b2b" | string): Testimonial[] {
  const all = useLive("testimonials", (testimonialsSnap as unknown as Testimonial[]).slice().sort(byOrder), () =>
    supabase.from("testimonials").select("*").order("display_order") as never);
  return audience ? all.filter((t) => t.audience === audience) : all;
}

// ---------- Retreats ----------
export function useRetreatTypes(): RetreatType[] {
  return useLive("retreat_types", (retreatTypesSnap as unknown as RetreatType[]).filter((r) => r.is_active), () =>
    supabase.from("retreat_types").select("*").eq("is_active", true).order("type") as never);
}
export function useRetreatDates(): RetreatDate[] {
  const today = new Date().toISOString().slice(0, 10);
  const types = retreatTypesSnap as unknown as RetreatType[];
  const snap = (retreatDatesSnap as unknown as RetreatDate[])
    .filter((d) => d.is_published && d.start_date >= today)
    .map((d) => ({ ...d, retreat_types: types.find((t) => t.id === d.retreat_type_id) ?? null }));
  return useLive("retreat_dates", snap, () =>
    supabase.from("retreat_dates").select("*, retreat_types(*)").eq("is_published", true).gte("start_date", today).order("start_date") as never);
}
export function useSoloTiers(): SoloTier[] {
  return useLive("solo_tiers", soloTiersSnap as unknown as SoloTier[], () =>
    supabase.from("solo_pricing_tiers").select("*").order("min_nights") as never);
}
export function useRetreatGallery(): RetreatGalleryItem[] {
  return useLive("retreat_gallery", (retreatGallerySnap as unknown as RetreatGalleryItem[]), () =>
    supabase.from("retreat_gallery").select("*").order("display_order") as never);
}
export function useRetreatVideos(): RetreatVideo[] {
  return useLive("retreat_videos", retreatVideosSnap as unknown as RetreatVideo[], () =>
    supabase.from("retreat_videos").select("*").order("display_order") as never);
}

// ---------- Consultations, webinars, learn ----------
export function useConsultationServices(): ConsultationService[] {
  return useLive("services", (servicesSnap as unknown as ConsultationService[]).slice().sort(byOrder), () =>
    supabase.from("consultation_services").select("*").eq("is_active", true).order("display_order") as never);
}
export function useWebinars(): Webinar[] {
  return useLive("webinars", webinarsSnap as unknown as Webinar[], () =>
    supabase.from("webinar_videos").select("*").order("published_at", { ascending: false }) as never);
}
export function useArticles(): Article[] {
  return useLive("articles", (articlesSnap as unknown as (Article & { is_published?: boolean })[]).filter((a) => a.is_published), () =>
    supabase.from("articles").select("*").eq("is_published", true).order("published_date", { ascending: false }) as never);
}

// ---------- Checkout reference data ----------
export const shippingRates = shippingSnap as unknown as { region: string; base_rate_usd: number; per_item_rate_usd: number; estimated_days: string; countries: string[] | null; is_active: boolean }[];
export const deliveryZones = zonesSnap as unknown as { name: string; areas: string[] | null; delivery_time: string; fee_usd: number; fee_xcd: number; same_day_available: boolean; is_active: boolean }[];
