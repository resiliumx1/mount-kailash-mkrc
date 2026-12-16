/// <reference types="vite/client" />
/** Real business facts, from the live site's settings and code (2026-12-14). */
export const site = {
  name: "Mount Kailash Rejuvenation Centre",
  short: "Mount Kailash",
  tagline: "Nature's answers for optimum health and wellbeing",
  email: "goddessitopia@mountkailashslu.com",
  infoEmail: "info@mountkailashslu.com",
  whatsapp: "+17582855195",
  whatsappLink: (msg = "Hello, I'd like a consultation on which products are right for me.") =>
    `https://wa.me/17582855195?text=${encodeURIComponent(msg)}`,
  phones: [
    { label: "US", display: "+1 (305) 942-9407", tel: "+13059429407" },
    { label: "St. Lucia", display: "+1 (758) 285-5195", tel: "+17582855195" },
    { label: "St. Lucia", display: "+1 (758) 722-3660", tel: "+17587223660" },
  ],
  address: "Marc, Castries, St. Lucia, West Indies",
  salesManager: "Honourable Goddess R Itopia Archer, Global Sales Manager",
  founder: "Rt. Hon. Priest Kailash K. Leonce",
  /** Customer-service messages go to the shared team inbox, not one person's mailbox (review 2026-12). Calls stay with the sales manager. */
  serviceEmail: "info@mountkailashslu.com",
  /** Where things are. The retreat venue and the registered centre address are different places (review 2026-12). */
  places: {
    registered: "Marc, Castries, St. Lucia (registered centre and office)",
    retreatVenue: "Soufrière, St. Lucia (rainforest retreat venue)",
    pickup: "Collected in person in Saint Lucia; we confirm the pickup point and time with you by WhatsApp",
  },
  /** Only verified official profiles. No Facebook link until the official page is confirmed. */
  instagram: "https://www.instagram.com/mountkailashslu/",
  youtube: "https://www.youtube.com/channel/UC8b3jx4WgRTQiGWfFLESN1Q",
  fdaDisclaimer:
    "These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.",
};

/** Every public route each direction must implement (admin is excluded on purpose). */
export const routes = [
  "/", "/shop", "/shop/:slug", "/cart", "/checkout", "/order-confirmation/:orderNumber", "/compare",
  "/wholesale", "/retreats", "/retreats/book/:slug", "/the-answer", "/webinars",
  "/consultations", "/consultations/manage/:token",
  "/school", "/school/herbal-physician", "/school/variant-b",
  "/learn", "/learn/:slug", "/gate", "/goddess",
  "/account", "/account/orders", "/account/orders/:orderNumber", "/login",
  "/privacy-policy", "/terms-and-conditions", "/pay/:planId", "*",
] as const;

/**
 * Formula colours. The real bottles are amber with a round star label in one colour per formula.
 * Matched by slug keyword; fall back to leaf green.
 */
const LABELS: [RegExp, string, string][] = [
  [/the-answer/, "#E8B84B", "Immune support"],
  [/colax|colon/, "#2BA6C9", "Colon cleanse"],
  [/gut-balance|dewormer|digestive/, "#C9A27A", "Digestive health"],
  [/feminine|fertility|moon-cycle|queenly|super-female/, "#D4607A", "Women's health"],
  [/pure-green/, "#4E9A4F", "Energy and iron"],
  [/pure-gold/, "#E2B52C", "Respiratory"],
  [/prosperity|prostate/, "#E08A2E", "Prostate health"],
  [/male|virili|kingly|potency/, "#1E9C93", "Male vitality"],
  [/herbal-detox|blood|detox/, "#C0392B", "Detoxification"],
  [/anamu/, "#8E44AD", "Blood regulation"],
  [/tranquility|restful|nerve/, "#7E6BB0", "Calm and sleep"],
  [/free-flow/, "#E2553F", "Circulation"],
];
export function labelFor(slug: string): { color: string; use: string | null } {
  for (const [re, color, use] of LABELS) if (re.test(slug)) return { color, use };
  return { color: "#3D715D", use: null };
}

/** Base-relative so the same build works at a domain root or a sub-path. */
const M: string = import.meta.env.BASE_URL;

/** Our own photos (from the Mount Kailash Drive shoots), served from /media. Each has a -sm variant (900px). */
export const media = {
  chefFoldingPatties: M + "media/chef-folding-patties.webp",
  chefSlicingBake: M + "media/chef-slicing-bake.webp",
  healerRootCalabash: M + "media/healer-root-calabash.webp",
  gardenTourWide: M + "media/garden-tour-cabin-wide.webp",
  gardenTourAlt: M + "media/garden-tour-cabin-alt.webp",
  coconutMilkWoodfire: M + "media/coconut-milk-woodfire.webp",
  skilletWoodfire: M + "media/skillet-woodfire.webp",
  handsChoppingChives: M + "media/hands-chopping-chives.webp",
  trayOfPatties: M + "media/tray-of-patties.webp",
  quinoaDalCallaloo: M + "media/quinoa-dal-callaloo.webp",
  plantPlateBox: M + "media/plant-plate-box.webp",
  splitPeaPot: M + "media/split-pea-pot.webp",
  kitchenChefsPatties: M + "media/kitchen-chefs-patties.webp",
  symposiumPoster: M + "media/symposium-poster.webp",
  symposiumNightSpeaker: M + "media/symposium-night-speaker.webp",
  symposiumTentStage: M + "media/symposium-tent-stage.webp",
  symposiumElderSpeaker: M + "media/symposium-elder-speaker.webp",
  logoCream: M + "media/logo-cream.svg",
  logoGreen: M + "media/logo-green.svg",
};
export const sm = (src: string) => src.replace(/\.webp$/, "-sm.webp");

/**
 * Images from the current site's build. The review (Dec 2026) asked us to stop using staged,
 * AI-looking scenes (apothecary shelves, branded warehouse, product "lifestyle" renders).
 * Only verified real photographs stay hotlinked: Priest Kailash, Goddess Itopia, the school
 * graduation, and real product bottles. Every staged key now points at one of our own
 * photographs from the Mount Kailash shoots, so no page can show a staged scene.
 */
const LIVE = "https://mountkailashslu.com/assets/";
export const liveAssets = {
  // Real photographs (kept)
  priestKailashHost: LIVE + "priest-kailash-host-CrD5Lj45.webp",
  goddessItopia: LIVE + "goddess-itopia-Bt_qLXnE.webp",
  schoolFacultyCeremony: LIVE + "school-faculty-ceremony-x3XsmksA.webp",
  answerTincture: LIVE + "mkrc-answer-tincture-BjooY0Ho.webp",
  answerChronixxBottle: LIVE + "the-answer-chronixx-bottle-Dld_7Ksd.webp",
  // Staged scenes, replaced by real photographs
  apothecaryDisplay: M + "media/healer-root-calabash.webp",
  shopHeroApothecary: M + "media/healer-root-calabash.webp",
  pillarApothecary: M + "media/healer-root-calabash.webp",
  bottleLineupWholesale: M + "media/hands-chopping-chives.webp",
  bushMedicineBasket: M + "media/hands-chopping-chives.webp",
  herbProcessing: M + "media/skillet-woodfire.webp",
  oceanBotanicals: M + "media/coconut-milk-woodfire.webp",
  seamossHarvest: M + "media/coconut-milk-woodfire.webp",
  miamiWarehouse: M + "media/garden-tour-cabin-alt.webp",
  wholesaleWarehouseHero: M + "media/garden-tour-cabin-wide.webp",
  pillarWholesale: M + "media/garden-tour-cabin-alt.webp",
  heroFarm: M + "media/garden-tour-cabin-wide.webp",
  retreatHeroYoga: M + "media/garden-tour-cabin-wide.webp",
  pillarRetreat: M + "media/garden-tour-cabin-wide.webp",
  pillarSchool: LIVE + "school-faculty-ceremony-x3XsmksA.webp",
  webinarFeatured: M + "media/symposium-tent-stage.webp",
  answerChronixxStudio: LIVE + "mkrc-answer-tincture-BjooY0Ho.webp",
  heroVideo: "",
};
