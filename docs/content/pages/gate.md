# /gate: Gate entrance intro animation

**Purpose:** A cinematic splash intro. Two gate halves, each carrying a gold botanical wreath, open over a forest background to reveal the brand lockup. When the animation finishes, the page redirects to `/`. The page has no content of its own beyond this.

- **Source:**
  - src/pages/GateEntrancePage.tsx
  - src/components/gate-entrance/GateEntrance.tsx (the active component, using GSAP)
  - src/styles/gate-entrance.css
- **Unused or alternative art** in the same folder: GateArt, GateBotanicalArt, GateWreathSVG, WreathSVG, StarSealFallback.
- **SEO:** none. The page has no SEOHead, so it falls back to the index.html defaults.
- **Header:** the global StoreHeader renders, because this route is not excluded.

## Behaviour
- **Returning visitors and crawlers skip the animation.**
  - localStorage key `mkrc-gate-seen` holds a timestamp. If that timestamp is less than 7 days old, the intro is skipped.
  - A user agent matching googlebot, bingbot, lighthouse, pagespeed, headlesschrome or prerender also skips it.
  - When skipped, the page completes immediately and redirects to `/`.
- **Animation timeline (GSAP):**
  1. At 0.8s, the left gate moves to x -100% and the right gate to x +100% (1.4s, power3.inOut). At the same moment the central seal fades and scales to 0.7.
  2. At 2.3s, the hero text rises in (0.9s).
  3. At 4.4s, the whole overlay fades out (0.8s).
  4. Then `localStorage mkrc-gate-seen = now`, and `onGateComplete` fires.
- **On complete:**
  - Fires the window events `gate-complete` and `gate-progress` (detail 1).
  - Shows a black (#0a0a0a) loader with the pulsing favicon.
  - Calls `navigate('/', {replace:true})` after 300ms.
- **"Skip intro" button:** appears after 1s for every visitor. It kills the timeline, then runs a 0.4s fade before completing.
- **Visual elements:**
  - 15 floating gold particles.
  - Seal: 160×160 at #c9a96e, made with a CSS mask of `/star-seal-for-lovable.png`. The image can be overridden with page-image key "GateEntrance". It carries a gold drop-shadow.
  - The wreath SVG (520 viewBox) has 10 botanical sprigs at 36° intervals, two dashed rings, and stroke #c9a96e.

## Verbatim copy
- Eyebrow: "Welcome to"
- Title: "Mount Kailash"
- Sub: "Rejuvenation Centre"
- Divider with a diamond
- Tagline: "Nature's answer for optimum health and well being." / "Ancient botanical wisdom, Caribbean roots, whole-body renewal."
- Button: "Skip intro" (aria-label "Skip intro")

## Assets
- public/star-seal-for-lovable.png (mask)
- public/favicon.ico (loader)
