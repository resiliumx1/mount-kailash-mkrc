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

/** Images that live on the current site's build (hotlinked; hashes valid as of 2026-12-14). */
export const liveAssets = {
  priestKailashHost: "https://mountkailashslu.com/assets/priest-kailash-host-CrD5Lj45.webp",
  apothecaryDisplay: "https://mountkailashslu.com/assets/apothecary-display-BP98iMrK.webp",
  bottleLineupWholesale: "https://mountkailashslu.com/assets/bottle-lineup-wholesale-BaCuxchl.webp",
  bushMedicineBasket: "https://mountkailashslu.com/assets/bush-medicine-basket-DfZy_L_2.webp",
  goddessItopia: "https://mountkailashslu.com/assets/goddess-itopia-Bt_qLXnE.webp",
  herbProcessing: "https://mountkailashslu.com/assets/herb-processing-AUQcVego.webp",
  heroFarm: "https://mountkailashslu.com/assets/hero-farm-CxfrHMXL.webp",
  miamiWarehouse: "https://mountkailashslu.com/assets/miami-warehouse-DqUh9CpK.webp",
  answerTincture: "https://mountkailashslu.com/assets/mkrc-answer-tincture-BjooY0Ho.webp",
  webinarFeatured: "https://mountkailashslu.com/assets/mkrc-webinar-featured-JRQD-Tfv.webp",
  oceanBotanicals: "https://mountkailashslu.com/assets/ocean-botanicals-DezLyfOM.webp",
  pillarApothecary: "https://mountkailashslu.com/assets/pillar-apothecary-Dzn0mD93.webp",
  pillarRetreat: "https://mountkailashslu.com/assets/pillar-retreat-CDjTOHHz.webp",
  pillarSchool: "https://mountkailashslu.com/assets/pillar-school-McS65SXw.webp",
  pillarWholesale: "https://mountkailashslu.com/assets/pillar-wholesale-DcHSSh8p.webp",
  retreatHeroYoga: "https://mountkailashslu.com/assets/retreat-hero-yoga-D0WBld5C.webp",
  schoolFacultyCeremony: "https://mountkailashslu.com/assets/school-faculty-ceremony-x3XsmksA.webp",
  seamossHarvest: "https://mountkailashslu.com/assets/seamoss-harvest-D8RSvesM.webp",
  shopHeroApothecary: "https://mountkailashslu.com/assets/shop-hero-apothecary-D3SmFiKm.webp",
  answerChronixxBottle: "https://mountkailashslu.com/assets/the-answer-chronixx-bottle-Dld_7Ksd.webp",
  answerChronixxStudio: "https://mountkailashslu.com/assets/the-answer-chronixx-studio-CSbe52Eg.webp",
  wholesaleWarehouseHero: "https://mountkailashslu.com/assets/wholesale-warehouse-hero-wHURW7Jy.webp",
  heroVideo: "https://mountkailashslu.com/videos/hero-background.mp4",
};
