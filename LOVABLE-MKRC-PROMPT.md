# Lovable Prompt: Mount Kailash Rejuvenation Centre — Two-Page Site

**Copy everything below the line into Lovable as your project prompt. You can paste the whole document or break it into "Project setup" first, then add "Page 1: The Answer" and "Page 2: Webinars" as follow-up prompts.**

---

## PROJECT OVERVIEW

Build a **two-page marketing site** for **Mount Kailash Rejuvenation Centre (MKRC)** — a holistic wellness centre in Saint Lucia. The site has:

1. **Page 1: "The Answer"** — A premium product landing page for their best-selling immune system enhancer tincture, endorsed by reggae artist Chronixx.
2. **Page 2: Webinars** — A webinars hub for free wellness education with Honorable Priest Kailash.

**Tech:** Use React (or your default stack). Client-side routing so we have two routes: `/` (or `/the-answer`) and `/webinars`. Single-page-app feel with smooth scroll where needed. No backend required; all copy and links are static. Use CSS (or Tailwind) with CSS custom properties for theming.

**Brand:** Premium Caribbean wellness. Tagline: "Nature's Answers For Optimum Health And Wellbeing." Avoid generic AI aesthetics (no purple gradients, no Inter/Roboto). The look should feel like a high-end apothecary in the mountains of Saint Lucia — warm, grounded, editorial.

---

## DESIGN SYSTEM (MANDATORY)

Implement a **dark/light theme** with CSS custom properties. Default theme is **dark**. Toggle stores preference in `localStorage` (e.g. key `mkrc-theme`) and applies a class or data attribute on `<html>` (e.g. `data-theme="dark"` or `data-theme="light"`). All colors must use variables so the toggle only swaps the variable set.

### Typography
- **Display/headlines:** `DM Serif Display` (Google Font) — serif, editorial.
- **Body:** `Plus Jakarta Sans` (Google Font) — clean, warm sans-serif.
- **Labels / buttons / nav:** `Space Grotesk` (Google Font) — uppercase, letter-spacing for badges and CTAs.

Load from Google Fonts:
```
DM Serif Display (normal + italic), Plus Jakarta Sans (300–700, normal + italic), Space Grotesk (400–700)
```

### Color Variables (use these exact names so theme toggle works)

**Dark theme (default):**
- `--bg-primary`: #0D0D0D  
- `--bg-secondary`: #141410  
- `--bg-surface`: #1A1A16  
- `--bg-elevated`: #242420  
- `--bg-card`: #1E1E1A  
- `--accent-gold`: #C9A84C  
- `--accent-gold-bright`: #D4AF37  
- `--accent-gold-dim`: #A68A3E  
- `--accent-green`: #3A7D53  
- `--accent-green-deep`: #2D5A3D  
- `--text-primary`: #F5F0E8  
- `--text-secondary`: #A09888  
- `--text-tertiary`: #706858  
- `--text-inverse`: #0D0D0D (for buttons on gold)  
- `--border-subtle`: rgba(201,168,76,0.12)  
- `--border-medium`: rgba(201,168,76,0.25)  
- `--glow-gold`: rgba(201,168,76,0.15)  
- `--glow-green`: rgba(58,125,83,0.12)  
- `--shadow-card`: 0 8px 32px rgba(0,0,0,0.4)

**Light theme:**
- `--bg-primary`: #FAF7F2  
- `--bg-secondary`: #F5F0E8  
- `--bg-surface`: #FFFFFF  
- `--bg-elevated`: #FBF9F5  
- `--bg-card`: #FFFFFF  
- `--accent-gold`: #B8942F  
- `--accent-gold-bright`: #C9A84C  
- `--accent-green`: #2D5A3D  
- `--accent-green-deep`: #1E3D2A  
- `--text-primary`: #1A1512  
- `--text-secondary`: #5C5347  
- `--text-tertiary`: #8A7F72  
- `--text-inverse`: #F5F0E8  
- `--border-subtle`: rgba(26,21,18,0.08)  
- `--border-medium`: rgba(26,21,18,0.15)  
- `--glow-gold`: rgba(201,168,76,0.08)  
- `--glow-green`: rgba(45,90,61,0.06)  
- `--shadow-card`: 0 4px 24px rgba(0,0,0,0.06)

### Spacing & layout
- Max content width: **1200px**, centered, horizontal padding **24px**.
- Section padding: **80px–140px** vertical (reduce on mobile to ~60–80px).
- Border radius: small 6px, medium 12px, large 20px.
- Transitions: use `cubic-bezier(0.16, 1, 0.3, 1)` or `cubic-bezier(0.4, 0, 0.2, 1)` for smooth feel (e.g. 0.3–0.4s).

### Buttons
- **Primary:** background `--accent-gold`, color `--text-inverse`, padding 16px 40px, uppercase, Space Grotesk, font-weight 600, letter-spacing. On hover: slight scale up and gold glow shadow.
- **Secondary:** transparent background, border `--border-medium`, same padding; on hover border and text become `--accent-gold`.
- **Green (Webinars CTA):** background `--accent-green`, white text; hover darker green and lift.

### Section labels
- Small uppercase label above section titles: Space Grotesk, ~0.7rem, color `--accent-gold`, letter-spacing 0.25em. Optional: short horizontal line (e.g. 24px) before the text.

---

## GLOBAL LAYOUT (BOTH PAGES)

### Header / navigation
- **Fixed** to top, full width. Initially transparent (or same as `--bg-primary`); on scroll (e.g. after 60px) add solid background and thin bottom border for “scrolled” state.
- Content: max-width 1200px, padding 0 24px, flex space-between.
- **Left:** Logo/link “Mount Kailash” → external `https://mountkailashslu.com/` (or home route). Style: Space Grotesk, 0.75rem, uppercase, letter-spacing 0.2em.
- **Right:** Links (Shop, The Answer or Webinars depending on page, Programs, Retreats) + **theme toggle**.
  - Nav links: Space Grotesk, 0.8rem, uppercase, `--text-secondary`; hover `--accent-gold`.  
  - Internal links: `/the-answer` and `/webinars` (or whatever routes you use).  
  - External: Shop → `https://mountkailashslu.com/shop/`, Programs → `https://mountkailashslu.com/hsek-application/`, Retreats → `https://mountkailashslu.com/`.
- **Theme toggle:** Circular button (≈40px), shows moon (☽) in dark mode and sun (☀) in light mode; toggles `data-theme` and saves to localStorage.
- **Mobile (< 768px):** Hide nav links; show hamburger (three lines). Tapping opens full-screen overlay menu with same links + close button. Tapping a link or close closes the menu.

### Footer (same on both pages)
- Background `--bg-secondary`, top border `--border-subtle`, padding 60px 0 40px.
- Four columns (on mobile stack to one):
  1. **Brand:** “Mount Kailash Rejuvenation Centre” (DM Serif or similar), short line: “Nature's Answers For Optimum Health And Wellbeing. Serving the Caribbean and the world for over 20 years from Saint Lucia.”
  2. **Shop:** The Answer (link to The Answer page), All Products (external shop), My Account, Cart (external as needed).
  3. **Learn:** Webinars (internal), Herbal Physician Course (external hsek-application), MKRC School (external schools.mountkailashslu.com), Consultations (external).
  4. **Connect:** Instagram, YouTube, Email (blessedlove@mountkailashslu.com), Address: “Marc Bexon, LC04 301, Saint Lucia”.
- Bottom row: copyright “© 2026 Mount Kailash Rejuvenation Centre” and social icons (Instagram, YouTube, Email).
- All links: `--text-secondary`, hover `--accent-gold`. External links: `target="_blank" rel="noopener"`.
- URLs: Instagram `https://www.instagram.com/mountkailashslu/`, YouTube `https://youtube.com/@KAILASHLEONCE`, Email `mailto:blessedlove@mountkailashslu.com`.

---

## INTERACTIONS

1. **Theme toggle:** Switch between dark/light; persist in localStorage; smooth transition (e.g. 0.4s) on background and text colors.
2. **Scroll reveal:** Sections (or key blocks) fade in and slide up (e.g. translateY 32px → 0) when they enter the viewport. Use IntersectionObserver; optional stagger (0.1–0.2s delay) for children. Add a class like `visible` when in view. Respect `prefers-reduced-motion: reduce` (disable or simplify animations).
3. **Smooth scroll:** In-page anchor links (e.g. #ingredients, #featured) should smooth-scroll.
4. **Number counters (optional but nice):** On The Answer page (Chronixx stats) and Webinars page (hero stats), animate numbers from 0 to target when the block enters viewport (e.g. 1.5s ease-out).
5. **Webinars page only:** Category filter for “Past Sessions” — buttons: All Topics, Women's Health, Men's Health, Nutrition, Herbal Medicine, Detox, Mental Wellness. Clicking filters the webinar cards by `data-category` (show/hide or filter list). “All” shows all.

---

## PAGE 1: THE ANSWER (ROUTE: /the-answer OR /)

**Purpose:** Premium product page for “The Answer” immune system enhancer tincture, endorsed by Chronixx. Feel cinematic and editorial, not a basic product grid.

### 1. Hero
- Full-viewport min-height (e.g. 100vh). Background: use image  
  `https://mountkailashslu.com/wp-content/uploads/2022/06/landingbg.jpg`  
  as a low-opacity background (e.g. 0.12 dark / 0.06 light). Overlay subtle radial gradients (green and gold tints) and optional very subtle noise texture for depth.
- Content in a two-column grid (on mobile: single column, image above text).
- **Left column:**
  - Small badge: “Nature's Booster Shot” (gold, pill shape).
  - H1: “*The Answer.*” (italic on “The Answer”, DM Serif, large, e.g. clamp 3rem–5.5rem).
  - Subtitle (italic, DM Serif): “21 days in oak. Centuries of Caribbean wisdom. One powerful dose.”
  - Line: “Endorsed by **Chronixx**. Trusted by thousands across the Caribbean.”
  - Two buttons: **“Get The Answer”** (primary) → `https://mountkailashslu.com/?add-to-cart=90`; **“What's Inside”** (secondary) → smooth scroll to #ingredients.
  - Small certification pills: Vegan, Non-GMO, Chemical-Free, Made in Saint Lucia (muted text, bordered pills).
- **Right column:** Product image centered, with a soft gold glow behind it and optional very subtle floating animation (translateY).  
  Image: `https://mountkailashslu.com/wp-content/uploads/2022/03/MKRC-Label-Mock-Up_The-Answer-scaled-2048x2048.jpg`  
  Alt: “The Answer — MKRC immune system enhancer tincture bottle”.

### 2. Chronixx endorsement section
- Background `--bg-secondary`. Two columns.
- **Left:** Large decorative text “Chronixx” (DM Serif, huge, low opacity or stroke) as background art. Then a card or frame for a **placeholder image** (Chronixx photo — can be a gray box with “Chronixx Photo” or similar text for now).
- **Right:**
  - Section label: “The Endorsement”.
  - Blockquote: “The Answer is part of my daily ritual. Nature provides everything we need — this is proof of that.”
  - Attribution: “Chronixx” (gold), under it: “Jamaican reggae icon. Grammy-nominated artist. Advocate for natural living.”
  - Short paragraph: “Jamar McNaughton — known to the world as Chronixx — is a leading voice in the Reggae Revival movement. With over 3.4 million monthly Spotify listeners, performances at Glastonbury and The Tonight Show, and lyrics that champion resilience and natural living, his partnership with MKRC is as authentic as the herbs in the bottle.”
  - Three stats (animate on scroll if you do counters): “3.4” + “Million Monthly Listeners”, “#1” + “Billboard Reggae Albums”, “2” + “x” + “Tonight Show Appearances”.

### 3. Ingredients (id="ingredients")
- Section label: “What's Inside”. Title: “Three Herbs. Centuries of Proof.” Subtitle: “Every drop of The Answer carries the concentrated power of Caribbean medicinal herbs — selected for their proven ability to strengthen your body's natural defenses.”
- **Three cards** (grid 3 cols, 2 on tablet, 1 on mobile). Each card: icon (or emoji 🌿/🍃/🌱), herb name, Latin name in italics, short alias, description, and small property tags.
  - **Fey Duvan (Anamu)** — *Petiveria alliacea* — “The Caribbean's Secret Weapon”. Description: “Used for centuries across the Caribbean and South America to fortify the immune system. Research from Memorial Sloan Kettering confirms its antimicrobial, antiviral, and immunomodulatory properties. Rich in dibenzyl trisulphide — a rare organic sulphur compound that supports your body's natural defenses.” Tags: Antimicrobial, Antiviral, Immunomodulatory, Anti-Inflammatory.
  - **Vervain** — *Verbena officinalis* — “The Purifier”. Description: “A cornerstone of Caribbean herbal tradition, Vervain has been trusted for generations as a powerful cleanser and immune ally. Its antibacterial and antimicrobial properties work in concert with the other ingredients to create a comprehensive shield for your system.” Tags: Antibacterial, Antimicrobial, Cleansing, Traditional Use.
  - **Soursop Leaves** — *Annona muricata* — “The Activator”. Description: “Revered across the Caribbean and Latin America, Soursop leaves activate your immune system at the cellular level through MAP kinase pathways. This isn't folk wisdom alone — modern science is catching up to what Caribbean healers have known for centuries.” Tags: Immune Activation, Cellular Health, Antioxidant, MAP Kinase.
- Cards: border `--border-subtle`, hover lift and gold top border or glow; optional scroll reveal.

### 4. The craft / process
- Section label: “The Craft”. Title: “From Root to Remedy.” Subtitle: “Every batch of The Answer is hand-selected, carefully steeped, and aged in oak barrels for 21 days. No shortcuts. No chemicals. Just nature, patience, and precision.”
- **Five steps** in a horizontal timeline (on mobile stack vertically):  
  1) **Selection** — Hand-selected roots, leaves, and bark sourced from Saint Lucia's rich botanical landscape.  
  2) **Cleaning** — Each herb is meticulously cleaned and prepared by hand.  
  3) **Steeping** — Steeped in organic barley alcohol to extract the full spectrum of medicinal compounds.  
  4) **21 Days in Oak** — Placed in oak barrels for 21 days to mature.  
  5) **The Answer** — Delivered as a liquid tincture for rapid, easy absorption.  
- Each step: icon (e.g. 🌿 💧 🫙 🪵 ✨), **step label** (e.g. “Step 01”, “Step 02”, … “Step 05”), title, short description. Optional: progress line that fills on scroll.

### 5. Benefits
- Section label: “Why The Answer”. Title: “Your Body's Daily Shield.”
- **Six benefit cards** in a 3×2 grid (responsive 2 then 1). Each: **icon** (use these), **title**, **short description**.
  - 🛡️ **Immune Fortification** — Daily support that strengthens your body's natural defenses against communicable diseases, including seasonal flu.
  - 🔥 **Anti-Inflammatory** — Herbs with powerful anti-inflammatory, antibacterial, and antimicrobial properties working in synergy.
  - 🧬 **Cellular Health** — Contains compounds traditionally shown to support natural cell death (apoptosis) of mutated cells and promote healthy cellular function.
  - ♀️ **Women's Wellness** — A key component of the Super Female Package — traditionally used to support menstrual health and minimize fibroid symptoms.
  - 💧 **Rapid Absorption** — Liquid tincture format delivers herbal compounds directly into your system.
  - ☀️ **Daily Prevention** — You don't need to be sick to use The Answer. Take it daily as a preventative measure.
- Below the grid: **certification strip** — each item = small icon + text: 🌱 Vegan, 🧪 Non-GMO, ✋ Hand-Selected, 🚫 Chemical-Free, 🏝️ Made in Saint Lucia, ⭐ Premium Quality.

### 6. How to use
- Section label: “How To Use”. Title: “One Dose. Total Protection.”
- Short paragraph: “Taking The Answer is as simple as it gets. No complicated protocols. No meal timing. Just a daily ritual that takes seconds and works for hours.”
- **Three steps:** 1) Measure your dose. 2) Choose your method — straight or diluted in water. 3) Make it daily — consistency is key.
- Right (or below on mobile): product image `https://mountkailashslu.com/wp-content/uploads/2022/03/MKRC_Answer.png` (alt: “The Answer tincture bottle by MKRC”).

### 7. Final CTA / purchase (id="purchase")
- Centered block. Section label: “Make It Yours”. Title: “Your Body Already Knows How to Heal. Give it The Answer.” Subtitle: “Join thousands who've made this Caribbean-crafted tincture their daily ritual.”
- Product image (same bottle as hero), then: **“Add to Cart”** → `https://mountkailashslu.com/?add-to-cart=90`, **“Explore All Products”** → `https://mountkailashslu.com/shop/`.
- Social proof line: “★★★★★” (gold) + “Trusted by thousands across the Caribbean and beyond.”

---

## PAGE 2: WEBINARS (ROUTE: /webinars)

**Purpose:** Webinars hub — upcoming live webinar + past replays, host bio, email signup, and links to courses/retreats.

### 1. Hero
- Centered content. Badge: “Free Wellness Education”.  
  H1: “Your Healing Journey Starts With *Knowledge.*” (italic on “Knowledge”).  
  Subtitle: “Free expert-led webinars on herbal medicine, nutrition, and holistic wellness — with Honorable Priest Kailash and the MKRC wellness team.”  
  Buttons: “Browse Upcoming Webinars” (smooth scroll to #featured), “Watch Past Sessions” (smooth scroll to #archive).  
  **Stats row** (animate numbers on scroll): “20” + “Years of Expertise”, “100%” + “Always Free”, “1,000+” + “Attendees Worldwide”.

### 2. Featured upcoming webinar (id="featured")
- Section label: “Next Live Session”. Two columns.
- **Left:** Image `https://mountkailashslu.com/wp-content/uploads/2025/09/reproductive-wellness-1.jpg` (alt: “Reproductive Wellness Webinar with Honorable Priest Kailash”). Overlay badges: “Upcoming Live” (red dot + text) and “Free” (green pill).
- **Right:**
  - Meta: Date TBA, ~90 min, Via Zoom.
  - Title: “Reproductive Wellness: Nature's Approach to Fertility, Hormonal Balance & Vitality”.
  - Description: “Your reproductive health is the foundation of your overall wellbeing. In this free live session, Honorable Priest Kailash reveals the herbal protocols and lifestyle shifts that have helped hundreds of men and women across the Caribbean restore hormonal balance, boost fertility naturally, and reclaim their vitality.”
  - Bullet list (checkmarks): The root causes of hormonal imbalance and how nature addresses them; Caribbean herbs that support fertility, menstrual health, and reproductive function; Daily rituals to nurture your reproductive system naturally; Live Q&A with Honorable Priest Kailash.
  - Buttons: **“Register Free on Zoom”** (green) → `https://us06web.zoom.us/j/83340011876?pwd=vMrImiKGYGWbGbaioYt6RTEw2sbo0A.1` (open in new tab); “Get Reminded” → smooth scroll to #signup.

### 3. Webinar archive (id="archive")
- Section label: “On Demand”. Title: “Past Sessions & Replays”. Subtitle: “Missed a live session? Catch up on any of our previous webinars at your own pace.”
- **Filter buttons:** All Topics, Women's Health, Men's Health, Nutrition, Herbal Medicine, Detox, Mental Wellness. (Filter the cards by category; each card has a `data-category` matching one of: detox, mental, men, herbal, nutrition, women.)
- **Cards grid** (3 cols → 2 → 1). Each card:
  - Image area: placeholder (e.g. icon + “Replay Available” text) or optional image; tag “Replay”.
  - Category label (gold, small caps).
  - Title.
  - Short description.
  - Footer: duration (e.g. “~75 min”) + “Watch Replay” button (secondary, link # for now).
- **Card data (copy exactly):**
  1. Category: detox. Title: “Detox & Parasite Cleansing: The Foundation of Health”. Desc: “Discover why cleansing your system of parasites and toxins is the essential first step to any healing protocol.” Duration: ~75 min. Icon/suggestion: 🧹
  2. Category: mental. Title: “Herbal Medicine for Stress, Anxiety & Sleep”. Desc: “Natural approaches to calming the nervous system, improving sleep quality, and building long-term mental resilience.” ~60 min. 🧠
  3. Category: men. Title: “Men's Vitality: Prostate Health & Natural Performance”. Desc: “The herbs and protocols Caribbean men have relied on for generations to maintain prostate health and vitality.” ~70 min. 💪
  4. Category: herbal. Title: “Understanding Inflammation: The Root of All Disease”. Desc: “How chronic inflammation silently destroys your health — and the Caribbean herbal protocols that address it at the source.” ~80 min. 🔥
  5. Category: nutrition. Title: “Building Blood: Iron, Energy & Caribbean Superfoods”. Desc: “Natural strategies to combat fatigue and anemia using iron-rich Caribbean superfoods and traditional blood-building herbs.” ~65 min. 🩸
  6. Category: women. Title: “Fibroids, PCOS & Endometriosis: A Natural Protocol”. Desc: “How Caribbean herbal medicine approaches the most common reproductive conditions affecting women today.” ~85 min. 🌸

### 4. Why attend
- Section label: “Why Attend”. Title: “Wellness Education, Without the Price Tag.”
- **Four cards** in a row (4 → 2 → 1 responsive):  
  **Expert-Led** — Over 20 years of herbal medicine expertise distilled into accessible, practical sessions.  
  **100% Free** — No cost. No hidden upsell. Pure education.  
  **Interactive** — Every live session includes open Q&A.  
  **Actionable** — Leave every session with practical steps and herbal protocols you can implement today.  
  Use icons (e.g. 🎓 🆓 💬 ✅) and short text.

### 5. About the host (id="host")
- Section label: “Your Host”. Two columns.
- **Left:** Placeholder for host photo (e.g. “Host Photo” / “Replace with Priest Kailash image”).
- **Right:** Name “Honorable Priest Kailash”. Subtitle “Founder, Mount Kailash Rejuvenation Centre”. Bio: “For over two decades, Honorable Priest Kailash has dedicated his life to the study and practice of herbal medicine. From the mountains of Saint Lucia, he has guided thousands on their journey to natural health through MKRC's products, retreats, courses, and consultations. His webinars bring that same depth of knowledge directly to your screen — wherever you are in the world. No jargon. No gatekeeping. Just the wisdom of nature, shared freely.” Small credential pills: “Based in Saint Lucia”, “20+ Years Practice”, “Thousands Guided”, “Herbal Medicine Master”.

### 6. Email signup (id="signup")
- Section label: “Stay Connected”. Title: “Never Miss a Webinar”. Description: “Get notified when new webinars are announced. Plus, receive exclusive herbal wellness tips delivered to your inbox.”
- Form: **Name** (text), **Email** (email), **Subscribe** (submit). On submit you can show a simple “Subscribed!” message (no real backend required). Privacy line: “We respect your inbox. Unsubscribe anytime. No spam, ever.”

### 7. Final CTA
- Section label: “Continue Your Journey”. Title: “No Upcoming Webinar? Keep Exploring.” Description: “Your path to natural health doesn't stop here. Dive deeper with our courses, retreats, and one-on-one consultations.”
- **Four link cards** (2×2 grid). Each card: **icon**, **title**, **short line**; hover border gold and slight lift.  
  1) 📚 **Herbal Physician Course** — “10-month certification program” → `https://mountkailashslu.com/hsek-application/`  
  2) 🏔️ **Group Retreats** — “Immersive healing in Saint Lucia” → `https://mountkailashslu.com/`  
  3) 🧘 **Personalised Retreats** — “Tailored wellness experiences” → `https://mountkailashslu.com/`  
  4) 📞 **Consultations** — “1-on-1 with Priest Kailash” → `https://mountkailashslu.com/`

---

## ASSETS & LINKS SUMMARY

### Pictures (image URLs — use these exact URLs and alt text)
| Where | URL | Alt text |
|-------|-----|----------|
| The Answer hero + purchase | `https://mountkailashslu.com/wp-content/uploads/2022/03/MKRC-Label-Mock-Up_The-Answer-scaled-2048x2048.jpg` | “The Answer — MKRC immune system enhancer tincture bottle” |
| The Answer how-to section | `https://mountkailashslu.com/wp-content/uploads/2022/03/MKRC_Answer.png` | “The Answer tincture bottle by MKRC” |
| The Answer hero background | `https://mountkailashslu.com/wp-content/uploads/2022/06/landingbg.jpg` | (decorative; use empty or “Saint Lucia nature”) |
| Webinars featured webinar | `https://mountkailashslu.com/wp-content/uploads/2025/09/reproductive-wellness-1.jpg` | “Reproductive Wellness Webinar with Honorable Priest Kailash” |
| Chronixx section | (no URL — use placeholder box with text “Chronixx Photo”) | — |
| Webinars host section | (no URL — use placeholder “Host Photo” / “Replace with Priest Kailash image”) | — |
| Webinar archive cards | (no URLs — use placeholder per card: icon + “Replay Available”) | — |

### Labels and badges (copy exactly)
- **Hero badge (The Answer):** “Nature's Booster Shot”
- **Hero certification pills:** Vegan · Non-GMO · Chemical-Free · Made in Saint Lucia
- **Section labels (The Answer):** “The Endorsement” · “What's Inside” · “The Craft” · “Why The Answer” · “How To Use” · “Make It Yours”
- **Section labels (Webinars):** “Free Wellness Education” (hero badge) · “Next Live Session” · “On Demand” · “Why Attend” · “Your Host” · “Stay Connected” · “Continue Your Journey”
- **Benefits certification strip:** Vegan, Non-GMO, Hand-Selected, Chemical-Free, Made in Saint Lucia, Premium Quality (with icons 🌱 🧪 ✋ 🚫 🏝️ ⭐)
- **Featured webinar badges:** “Upcoming Live” (with red dot) · “Free” (green pill)
- **Archive card tag:** “Replay”
- **Process step labels:** “Step 01” … “Step 05”
- **Footer column titles:** Shop · Learn · Connect
- **Filter buttons (Webinars):** All Topics, Women's Health, Men's Health, Nutrition, Herbal Medicine, Detox, Mental Wellness

**Key external URLs:**
- Home: `https://mountkailashslu.com/`
- Shop: `https://mountkailashslu.com/shop/`
- Add to cart (The Answer): `https://mountkailashslu.com/?add-to-cart=90`
- Programs: `https://mountkailashslu.com/hsek-application/`
- Schools: `https://schools.mountkailashslu.com/`
- Zoom webinar: `https://us06web.zoom.us/j/83340011876?pwd=vMrImiKGYGWbGbaioYt6RTEw2sbo0A.1`
- Instagram: `https://www.instagram.com/mountkailashslu/`
- YouTube: `https://youtube.com/@KAILASHLEONCE`
- Email: `blessedlove@mountkailashslu.com`

**Internal routes:**  
- The Answer page (e.g. `/` or `/the-answer`).  
- Webinars page: `/webinars`.  
Nav and footer should use your router’s Link or equivalent so in-app navigation works; external links use `<a target="_blank" rel="noopener">` where appropriate.

---

## SEO & META (RECOMMENDED)

**The Answer page:**  
- Title: “The Answer — Nature's Immune Booster Shot | Endorsed by Chronixx | MKRC”  
- Description: “The Answer is MKRC's best-selling immune system enhancer — a handcrafted herbal tincture endorsed by reggae icon Chronixx. Made in Saint Lucia with Anamu, Vervain & Soursop Leaves. Oak-aged 21 days.”

**Webinars page:**  
- Title: “Free Wellness Webinars | Mount Kailash Rejuvenation Centre”  
- Description: “Join free live webinars on herbal medicine, natural health & holistic wellness with Honorable Priest Kailash. Expert-led sessions on immunity, fertility, detox & more.”

Use semantic HTML (header, nav, main, section, article, footer) and one H1 per page. Optional: add Product JSON-LD for The Answer and Event JSON-LD for the featured webinar.

---

## ACCESSIBILITY & RESPONSIVENESS

- All interactive elements focusable; visible focus states (e.g. outline or ring in `--accent-gold`).
- Theme toggle and hamburger have aria-labels (e.g. “Toggle light/dark mode”, “Open menu”, “Close menu”).
- Images have descriptive alt text.
- Respect `prefers-reduced-motion`: disable or simplify scroll animations and floating effects.
- Breakpoints: desktop 1200px+, tablet ~768–1199px, mobile &lt;768px. Nav becomes hamburger at 768px; grids and sections stack as described (e.g. hero single column, ingredients 3→2→1, footer 4→2→1). Touch targets at least 44px where possible.

---

End of Lovable prompt. Use this to generate the two-page MKRC site; then refine in Lovable with smaller prompts if you need tweaks to copy, layout, or interactions.
