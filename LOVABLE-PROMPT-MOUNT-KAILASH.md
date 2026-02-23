# Mount Kailash School – Lovable Build Prompt (Full Specification)

Use this document as the **single source of truth** when building the Mount Kailash School website in Lovable. Copy sections into Lovable’s prompt as needed, or paste the whole document for a full rebuild.

---

## 1. PROJECT OVERVIEW

**Site name:** Mount Kailash School (School of Esoteric Knowledge)  
**Purpose:** Convert visitors into applicants for the **Herbal Physician Certification – Level 1** program.  
**Audience:** Aspiring herbalists, wellness practitioners, career changers, and anyone seeking government-recognized herbal medicine certification.  
**Tone:** Authoritative, warm, editorial. “Sacred Modernism” – ancient wisdom meets refined, modern design. No generic tech or purple gradients.

**Structure:**
- **Page 1 (Landing):** Single long-scroll page – “The Herbal Physician Journey” – with all conversion sections.
- **Page 2 (Enrollment):** Minimal checkout-style page – course summary, payment options, complete enrollment CTA.

**Key conversion points:** Hero CTA “Start Your Application”, sticky header “Apply Now”, final CTA “BEGIN YOUR JOURNEY”, enrollment page “COMPLETE ENROLLMENT”.

---

## 2. DESIGN SYSTEM – “SACRED MODERNISM”

**Design DNA:** Kinfolk + National Geographic + Aesop. Earthy, editorial, asymmetric. No sterile tech, no bright trendy colors.

### 2.1 Color Palette – “Rainforest at Dusk”

| Role        | Name        | Hex       | Use |
|------------|-------------|-----------|-----|
| Primary    | Olive Drab   | `#3D4A2C` | Headers, key elements, hero left panel |
| Secondary  | Terracotta   | `#A0522D` | CTAs, buttons, accents |
| Accent     | Ochre/Gold   | `#C9A227` | Highlights, ratings, borders, “healers.” |
| Dark       | Espresso     | `#1A1816` | Body text (light mode), depth |
| Light      | Raw Linen    | `#F5F1E8` | Page background (light), hero text |
| Highlight  | Sage Mist    | `#B8C4B0` | Subtle botanical, secondary text |

**Dark mode:** Invert appropriately – e.g. Raw Linen becomes dark background, Espresso becomes light text. Olive Drab lightens (`#6B8A4E`), Terracotta `#C77A52`, Ochre `#E5C557`. Support full light/dark toggle with smooth transitions.

**Do NOT use:** Bright greens, purple/blue gradients, neon accents, pure white (`#FFF`) backgrounds.

### 2.2 Typography

- **Headlines:** Cormorant Garamond (Google Fonts) – Light (300), italic for subheads. Letter-spacing: -0.02em.
- **Body:** Crimson Text (Google Fonts) – readable, book-like.
- **UI / Buttons:** Space Grotesk – geometric sans, uppercase, letter-spacing 0.1em.

**Scale (desktop):**  
- Hero H1: 72px (clamp 48–72), line-height 1.0  
- Section H2: 48px (clamp 28–48)  
- Subhead: 24px italic Cormorant  
- Body: 18px, line-height 1.7  
- Caption / labels: 14px uppercase Space Grotesk, letter-spacing 0.15em  

### 2.3 Buttons & UI

- Buttons: **Sharp corners (border-radius: 0)**. No pill shapes.
- Primary: Terracotta background, white text. Hover: slight lift (translateY -2px), stronger shadow.
- CTA on dark: Raw Linen background, Espresso text.
- Micro-interactions: 300ms ease-out; hover scale ~1.02, active scale 0.98.

### 2.4 Layout Principles

- **Asymmetric layouts** where it fits (e.g. hero 45% / 55% or 50/50 on mobile).
- Intentional whitespace; not everything centered in a block.
- Cards: hover lift (translateY -4px to -8px), shadow increase.
- Smooth scroll; sections can fade-in on scroll (e.g. Intersection Observer).

---

## 3. PAGE 1 – LANDING PAGE (THE HERBAL PHYSICIAN JOURNEY)

Build one long-scroll page with these sections in order. Hero must be **full viewport height (100vh)** so the March cohort line is visible above the fold without scrolling.

### 3.1 Top Navigation Bar

- **Left:** Logo (image) + text “Mount Kailash School” linking to home.
- **Right:**  
  - Theme toggle (light/dark) – icon only (e.g. moon/sun).  
  - When logged out: “Login” and “Register” buttons.  
  - When logged in: User avatar + name, dropdown with: My Profile, My Courses, Settings, Logout.
- Style: Fixed/sticky, subtle border-bottom, background uses design system (e.g. `--bg-secondary`). No dark opaque bar; should respect light/dark theme.

### 3.2 Sticky CTA Header (appears after scroll past hero)

- Hidden initially; show after user scrolls past hero.
- Content: “Herbal Physician Certification” | “Cohort starts March 2026 • 50 spots left” | Theme toggle | “Apply Now” button (links to enrollment page).
- Compact single row; same header styling as top nav.

### 3.3 Hero Section (Immersive Hero)

**Layout:** Two columns.  
- **Desktop:** 45% left / 55% right (or 50/50).  
- **Left column:** Olive Drab background. Vertically centered content:  
  - School logo (small, e.g. max-width 120px).  
  - H1: “Become a / Certified / Herbal Physician” (line breaks as shown).  
  - Subtitle: “Government-recognized certification • Johns Hopkins Faculty • 2,500+ Global Alumni”.  
  - Primary button: “Start Your Application” → enrollment page.  
  - **March cohort line (must be visible in first viewport):** “March 2026 Cohort • Limited to 50 Students” with a small calendar icon. Style as a highlighted badge (e.g. ochre/terracotta gradient, uppercase, bold). Use tight spacing (e.g. margin-top small) so this is not pushed below fold.

- **Right column:**  
  - Full-bleed **hero image**: herbal composition (mortar and pestle, essential oil bottles, fresh herbs e.g. lavender/rosemary, dried botanicals on dark slate – flat lay). Image should be `object-fit: cover`, full height of hero.  
  - **Overlay:** Optional subtle dark gradient (e.g. bottom 50%) for text legibility where needed.  
  - **Statistics panel (centered on image):** Semi-transparent card (e.g. 85% opacity background), subtle border (1px ochre ~30% opacity). Content:  
    - “★★★★★” “4.9/5” and “from 2,500+ graduates”  
    - Grid: “40+ Countries represented” | “10 Expert faculty members” | “200+ Medicinal herbs covered”  
  - **Quote box (bottom of right column):** Large quote mark, text: “All disease is dis-ease. When the body is at ease, health flows naturally through the power of plants.” Author: “— Rt. Hon. Priest Kailash”. Small botanical decoration (e.g. leaf emoji or icon).

**Constraints:** Hero height = 100vh max; left column content and March cohort must fit without scrolling. Reduce title/subtitle/button margins if needed so the cohort badge is always visible on first paint.

### 3.4 Section 2 – Transformation Promise

- **Heading:** “Why Herbal Physicians Are in Demand”
- **Body:** One short paragraph on the $4.5T wellness industry and demand for certified practitioners who bridge ancient plant wisdom and modern clinical understanding.
- **Two columns (or stacked on mobile):**  
  - **Before (problems):**  
    - Self-taught herbalists lack recognized credentials  
    - Online courses don’t provide hands-on clinical training  
    - No connection to authentic lineage or tradition  
  - **After (solutions):**  
    - Government-recognized professional certification  
    - Real clinical experience with patients in St. Lucia  
    - Study under 25-year master practitioners  
Use clear visual distinction (e.g. ❌ vs ✅ or red/green accents).

### 3.5 Section 3 – “Featured On” / Authority Strip

- **Label:** “TRUSTED BY GOVERNMENTS AND INSTITUTIONS WORLDWIDE”
- **Marquee:** Horizontal infinite scroll (right to left). Logos + names:  
  - Government of Saint Lucia  
  - Ministry of Health, St. Lucia  
  - Johns Hopkins University  
  - Hackney Community College  
  - Ubuntu Movement  
  - University of the West Indies  
Duplicate the set for seamless loop. Logos in single color (e.g. Espresso), grayscale or muted; on hover full opacity or slight scale. Speed slow (e.g. ~30s full cycle).

### 3.6 Section 4 – Meet Your Mentors (Instructor Showcase)

- **Heading:** “Learn From Master Healers & World-Class Experts”
- **Subheading:** “Government-recognized faculty with decades of global healing experience”

**Layout:** Grid. First two instructors **featured** (larger cards, more copy). Remaining instructors in **standard** cards (smaller, one-line credential).

**Instructor order and content:**

1. **Rt. Honourable Priest Kailash Leonce** – Featured  
   - Title: Founder & Grand Master Herbal Physician  
   - Short line: Renowned global wellness thought leader with 25+ years transforming lives through holistic healing and herbal medicine across multiple countries.  
   - Badges: e.g. “Grand Master Herbalist”, “Global Wellness Leader”  
   - “View Full Biography” opens modal with full bio (see Instructor bios below).

2. **Goddess Ronda Itopia Archer** – Featured  
   - Title: Co-Founder & Managing Director  
   - Short line: Revolutionizing healthcare through natural healing; transformed Great Physician International into a global manufacturer of organic herbal products.  
   - Badges: e.g. “Ubuntu Movement Founder”, “International Executive”  
   - “View Full Biography” opens modal.

3. **Dr. Marcel Archer-Thomas** – Standard  
   - Title: Doctor of Education  
   - One line: University of the West Indies • 30+ Years Education Leadership  
   - “Full Bio” → modal.

4. **Ras Dr. Wayne A. Rose** – Standard  
   - Title: PhD African Diaspora History  
   - One line: Johns Hopkins Fellow • Morgan State Professor  
   - “Full Bio” → modal.

5. **Hon. Priest T.O.N. Isaac** – Standard  
   - Title: Certified Archaeoastronomer & Author  
   - One line: University Lecturer • Thought Leader  

6. **Dr. Bobby Price** – Standard  
   - Title: Doctor of Pharmacy (Dr Holistic)  
   - One line: Plant-Based Nutritionist • Exercise Physiologist  

7. **Ing. Verne Edward Emmanuel** – Standard  
   - Title: MEng MPM MAPESL Peng PMP  
   - One line: Chemical Engineer • Environmental Specialist  

8. **Dylan Norbert-Inglis** – Standard  
   - Title: Legal Consultant & Policy Advisor  
   - One line: UWI Law Degree • Hugh Wooding Law School  

9. **Karl M. Augustine** – Standard  
   - Title: Forest Engineer  
   - One line: 15+ Years Sustainable Land Management  

10. **Dr. Stephen King** – Standard  
    - Title: Distinguished Pathologist, OBE  
    - One line: Royal College of Physicians, USA  

**Card behavior:** Hover: slight scale, shadow. Each card has “View Full Biography” or “Full Bio” opening a **modal** with full bio (name, title, long bio HTML). Modal: overlay, centered box, close button. Standard cards can have a subtle background highlight on the one-line credential (e.g. light olive gradient + left border) for readability in dark mode.

**Instructor bios (for modals)** – use exactly this content:

- **Kailash:** Rt Honourable Priest Kailash is a renowned global wellness thought leader and lifestyle influencer. As a Grand Master Herbal Physician, farmer, chef, social media influencer, and ethical entrepreneur, his expertise spans multiple countries. For twenty-five years he has helped people heal and live in harmony with nature. Through Great Physician International he has produced herbal products with lifesaving results. His approach combines ancient wisdom with modern understanding. Expertise: Herbal Medicine, Holistic Healing, Sustainable Agriculture, Wellness Leadership, Plant-Based Nutrition.

- **Ronda:** Goddess Ronda Itopia Archer is co-founder and managing director of Great Physician International and Mount Kailash Rejuvenation Centre. She transformed Great Physician International into a global manufacturer of organic herbal products and in 2019 established the Mount Kailash Herbal School of Esoteric Knowledge. Pioneer of the Ubuntu Movement; emphasis on community wellness, cultural preservation, and democratization of herbal knowledge. Leadership: Managing Director, Educational Program Development, Ubuntu Movement Founder, International Business Strategy.

- **Archer (Dr. Marcel Archer-Thomas):** Born in Guyana, lives in Antigua. Over 30 years in education; Chairman of Advisory Board to the Minister of Education; Lecturer UWI Open Campus, Course Coordinator UWI Antigua, Principal, Literacy Specialist. Brings academic rigor and world-class program development to the curriculum. Qualifications: Doctor of Education, UWI; 30+ years educational leadership.

- **Rose (Ras Dr. Wayne A. Rose):** PhD African Diaspora History (Morgan State); specializations in African American and Early American History. Former Fellow, Johns Hopkins University Center for Social Concerns. Lecturer Morgan State; Graduate Adjunct Professor, Jackson State. Connects traditional African healing with contemporary herbal medicine. Academic: Johns Hopkins Fellow, Morgan State Lecturer, Jackson State Professor, Afro-Caribbean spirituality.

- **Isaac:** Hon. Priest T.O.N. Isaac, Antigua and Barbuda. University lecturer, thought leader, certified archaeoastronomer. Subject matter expert on media across the West Indies; esoteric wisdom, ancient astronomy, traditional healing. Bridges ancient astronomical knowledge with herbal medicine. Expertise: Archaeoastronomy, Esoteric Knowledge, Traditional Wisdom, Media, Academic Lecturing.

- **Price (Dr. Bobby Price / Dr Holistic):** Certified plant-based nutritionist, exercise physiologist, Doctor of Pharmacy. Transitioned to natural healing after plant-based lifestyle benefits; studied with herbalists, shamans, spiritual gurus globally. Leads Pharmacology course at Mount Kailash. Qualifications: Doctor of Pharmacy, Plant-Based Nutritionist, Exercise Physiologist, Clinical & Regulatory Experience.

- **Emmanuel (Ing. Verne Edward Emmanuel):** Chemical Engineer; passion for continuous improvement, clean technology. Track record in water/wastewater, quality management, environmental management, sustainability. Teaches sustainable herb cultivation, quality control in herbal manufacturing, environmental stewardship. Credentials: MEng, PMP, Chemical Engineer, Environmental Management, Clean Technology.

- **Norbert (Dylan Norbert-Inglis):** Saint Lucia. Law degree UWI Cave Hill; Legal Education Certificate, Hugh Wooding Law School (distinction); called to Saint Lucian Bar 2011. Provides guidance on herbal medicine regulations, business licensing, professional liability, international practice. Expertise: Bachelor of Law (UWI), Hugh Wooding (Distinction), Saint Lucian Bar, Healthcare Regulation, Business Law.

- **Augustine (Karl M. Augustine):** Dominican Republic, lives in Saint Lucia. Fifteen years in Sustainable Land Management and Green Economy; farmer and educator. Teaches Caribbean botanical cultivation, forest management, sustainable agriculture, sustainable harvesting, ethical wildcrafting. Expertise: Forest Engineering, 15+ years Sustainable Land Management, Caribbean Botanical Cultivation, Green Economy.

- **King (Dr. Stephen King, OBE):** Distinguished pathologist; OBE for contributions to medical science and healthcare. Fellow, Royal College of Physicians USA. Teaches pathophysiology, disease processes, herbal interventions with conventional medicine. Credentials: OBE, Fellow Royal College of Physicians USA, Distinguished Pathologist.

(You can break these into paragraphs and add bold “Areas of Expertise” etc. in the modal to match the current site.)

### 3.7 Section 5 – Curriculum Journey Map

- **Heading:** “Your Transformational Journey”
- **Subheading:** “Ten months of mastery, divided into five ascending stages”

**Visual:** Vertical timeline with 5 “base camps” + summit. Each stage has: number/icon, title, duration, 3 module bullets with small icons, a short quote, and “Explore This Stage” (or “Begin Your Journey” for the last). Connector line between stages.

**Stages:**

1. **BASE CAMP 1: The Foundation** – Months 1–2  
   Modules: History & Philosophy of Herbal Medicine; Research Skills for Practitioners; Academic English for Herbalists.  
   Quote: “Before you heal others, understand the lineage of healing.”

2. **BASE CAMP 2: The Wisdom of Plants** – Months 3–4  
   Modules: Ethnobotany & Cultural Plant Medicine; Pharmacognosy & Phytochemistry; Herb Identification in the Field.  
   Quote: “Learn the language of plants and they will teach you their secrets.”

3. **BASE CAMP 3: The Science** – Months 5–6  
   Modules: Anatomy & Physiology; Biochemistry & Nutrition; Pathophysiology & Disease Processes.  
   Quote: “Master the body’s blueprint to heal with precision.”

4. **BASE CAMP 4: Clinical Practice (Online)** – Months 7–8  
   Modules: Pharmacology & Toxicology; Treatment Protocols & Case Studies; Special Populations & Safety.  
   Quote: “Theory meets practice—begin treating with confidence.”

5. **THE SUMMIT: St. Lucia Immersion** – Months 9–10, In-Person  
   Modules: Hands-On Herb Harvesting & Identification; Real Patient Consultations; Final Certification & Ceremony.  
   Quote: “This is where you become a Herbal Physician.”  
   Button: “Begin Your Journey” → enrollment.

Below timeline: small stats row – 200+ Medicinal Herbs | 40+ Clinical Hours | 10 Months to Certification | 2,500+ Alumni Worldwide.

### 3.8 Section 6 – Experience Breakdown

Two cards side by side (stack on mobile):

- **Part 1: Online Foundation** – Months 1–6. March 1, 2026 start. Live Zoom, self-paced modules, weekly assignments, graded presentations. **Investment: $3,900 USD.**
- **Part 2: In-Person Immersion** – Months 7–10. October 1, 2026 start. Mount Kailash Rejuvenation Centre, St. Lucia. Hands-on herb ID, clinical practice, lab work. **Investment: $4,400 USD (includes accommodation & meals).**

Line below: **Total Program Value: $8,300**

### 3.9 Section 7 – Career Outcomes

- **Heading:** “Your Path Forward”
- Two columns: **During Training** (Master 200+ herbs, 10+ faculty, 40+ clinical hours, Level 1 Certification) and **After Certification** (Open practice, global network, teach, consult, research, launch product line). Use simple list with icons.

### 3.10 Section 8a – Video Testimonials (optional block)

- **Heading:** “Success Stories From Our Alumni”
- **Subheading:** “Hear directly from certified graduates now practicing worldwide”
- Grid of 3 video cards: embed placeholder or YouTube iframe, title, author name, location, class year. Below: stats – 97% Graduate Employment Rate | 40+ Countries | 2,500+ Certified Alumni.

### 3.11 Section 8b – Written Testimonials

- **Heading:** “What Our Graduates Say”
- 3 testimonial cards with quote, author, location, status (e.g. “Certified 2024 • Now: Private Practice Owner”).
- Closing line: “Join 2,500+ certified practitioners in 40+ countries”

Example quotes (keep tone):
- “This program transformed me from someone confused by conflicting online information into a confident practitioner running my own herbal clinic. The hands-on training in St. Lucia was life-changing.” — Sarah Martinez, Toronto. Certified 2024 • Now: Private Practice Owner.
- “The combination of scientific rigor and ancient wisdom is what sets Mount Kailash apart. Learning directly from Priest Kailash and studying with Johns Hopkins fellows gave me unmatched credibility.” — Marcus Johnson, London. Certified 2023 • Now: Herbal Medicine Consultant.
- “As someone from the Caribbean, training at Mount Kailash connected me to my roots while giving me international credentials. I now serve 200+ clients monthly with herbal treatments.” — Amara Patterson, Kingston. Certified 2024 • Now: Community Wellness Center Director.

### 3.12 Section 9 – FAQ

- **Heading:** “Frequently Asked Questions”
- Accordion or `<details>` items:
  1. **Is this certification recognized?** Yes, by Government of St. Lucia and international herbal medicine associations. Graduates practice worldwide.
  2. **Do I need prior experience?** No. For beginners with passion and advanced practitioners seeking credentials.
  3. **What if I can’t attend the in-person portion?** Part 2 is required but can be deferred to the following year.
  4. **Are there payment plans?** Yes. Four options from single payment ($7,400) to 4 payments ($2,075 each).
  5. **What’s the time commitment?** 90 minutes live weekly plus 3–5 hours self-study. Designed for working professionals.
  6. **Is there a refund policy?** We operate a no-refund policy due to limited cohort sizes.

### 3.13 Section 10 – Final CTA (“The World Needs Healers”)

- **Background:** Full-bleed image – hands preparing herbs (mortar and pestle, herbs, warm natural light). Overlay (gradient) so text is readable. Dark brown/black tint acceptable.
- **Content (centered):**  
  - H2: “The world needs **healers.**” (word “healers.” in Ochre/gold.)  
  - Subtitle: “Are you ready to answer the call?”  
  - Buttons: “BEGIN YOUR JOURNEY” (primary) → enrollment; “DOWNLOAD BROCHURE” (secondary, with download icon) → PDF.  
  - Meta line: “NEXT COHORT: MARCH 1, 2026 • ONLY 50 SPOTS AVAILABLE”  
  - Trust line: SECURE PAYMENT | ACCREDITED CERTIFICATION | 2,500+ ALUMNI (icons + text)
- **Footer inside this section:**  
  - Left: “Mount Kailash School” / “School of Esoteric Knowledge”  
  - Right: links – TERMS OF SERVICE | PRIVACY POLICY | CONTACT  

### 3.14 Global Elements (Landing Page)

- **Social proof notifications:** Optional. Small toast/card bottom-left: e.g. “Sarah from California just enrolled” (or similar). Show every 15–30s, then less frequently. Style subtle.
- **WhatsApp widget:** Fixed bottom-right. Icon + “Chat with us”. Link: `https://wa.me/17588675355?text=Hello!%20I'm%20interested%20in%20the%20Herbal%20Physician%20Certification%20program`. Open in new tab.
- **Login / Register modals:**  
  - Triggered from nav (and enrollment page).  
  - Login: title “Welcome Back”, email + password, “Remember me”, “Forgot password?”, “Login”. Option: “Sign in with Google” (placeholder or real if you have client ID). “Don’t have an account? Register here” → switch to Register.  
  - Register: title “Create Your Account”, Full Name, Email, Password, Confirm Password, Terms checkbox, “Create Account”. “Sign up with Google”. “Already have an account? Login here” → switch to Login.  
  - Close button; overlay click to close. Style modals with same design system; no heavy dark overlay (e.g. 40–50% opacity).

---

## 4. PAGE 2 – ENROLLMENT / PURCHASE PAGE

**Purpose:** Frictionless conversion. Minimal navigation; focus on course + payment.

### 4.1 Header

- Logo (links to home) + “MOUNT KAILASH SCHOOL”
- Right: Login / Register (or user menu if logged in), theme toggle, “🔒 Secure Checkout”, “Questions? Chat on WhatsApp” (link to same WhatsApp number).

### 4.2 Main Layout

Two columns (stack on mobile). **Left:** Course info. **Right:** Sticky order summary + payment.

**Left column:**
- Title: “Herbal Physician Course”
- Subtitle: “Level 1 Certification”
- Course image placeholder (e.g. St. Lucia botanical / herbs)
- **What’s Included:** checklist – 40+ hours live instruction, 200+ hours recorded, private community, 1-on-1 mentorship, hands-on St. Lucia, materials & herb samples, Level 1 Certificate, lifetime alumni access.
- **Details:** Starts March 1, 2026 | Duration 10 months | Certificate included | Lifetime access.
- **Trust:** “Trusted by 2,500+ practitioners worldwide” | SSL Secure, PCI Compliant | “Your information is encrypted and secure.”

**Right column (sticky):**
- **Order summary card:**  
  - “ORDER SUMMARY”  
  - Full Tuition: $8,300  
  - Discount: -$900 (updates with plan)  
  - Total: $7,400 (or dynamic based on plan)  
- **Payment options (radio cards):**
  1. **Pay in Full** – Best Value. ~~$8,300~~ **$7,400**. SAVE $900. (Default selected.)
  2. **2 Payments** – ~~$4,150~~ $4,000 each. SAVE $300.
  3. **3 Payments** – $2,766.67 per payment. Total $8,300.
  4. **4 Payments** – Most Flexible. $2,075 per payment. Total $8,300.
- Button: “COMPLETE ENROLLMENT”
- Note: “By enrolling, you agree to our Terms of Service”

When user selects a plan, update “Discount” and “Total” in the summary (e.g. full = $7,400; 2 payments = $8,000 total; 3 = $8,300; 4 = $8,300).

### 4.3 Footer (Enrollment Page)

Minimal: Terms of Service | Privacy Policy | support@mountkailashslu.com

### 4.4 Shared with Landing

- Same WhatsApp widget on enrollment page.
- Same Login/Register modals and theme toggle behavior (light/dark).

---

## 5. FUNCTIONALITY & INTERACTIVITY

- **Theme (light/dark):** Toggle in nav and sticky header. Persist choice (e.g. localStorage). Optional: auto theme by time of day (e.g. 6am–6pm light, else dark) if no saved preference.
- **Smooth scroll** for in-page anchors.
- **Sticky header:** Show after scrolling past hero; hide when at top.
- **Instructor modals:** Open with full bio; close on button or overlay click.
- **FAQ:** Accordion or `<details>` – one open at a time optional.
- **Auth (demo):** Login/Register can be client-side only (store user in state/localStorage, show avatar and dropdown). “Sign in with Google” can be placeholder or wired to Google Identity Services if you have client ID.
- **Enrollment page:** Payment plan selection updates order summary total and discount.
- **Brochure download:** Link to PDF (e.g. `assets/downloads/herbal-physician-brochure.pdf` or your URL).
- **All primary CTAs** “Start Your Application”, “Apply Now”, “BEGIN YOUR JOURNEY”, “Begin Your Journey”, “COMPLETE ENROLLMENT” → go to enrollment page (or checkout step if you add one).

---

## 6. ASSETS TO PREPARE / REFERENCE

- **Logo:** Mount Kailash School logo (transparent PNG preferred for hero and nav).
- **Hero image:** Herbal flat lay – mortar and pestle, essential oil bottles, lavender/rosemary, dried herbs, dark slate background. (Right side of hero.)
- **Final CTA background:** Hands preparing herbs (e.g. mortar and pestle, herbs on wooden table, warm light).
- **Instructor photos:** One headshot per instructor (10 total). Consistent style (e.g. circular or rounded) for cards.
- **Trust logos:** Government of Saint Lucia, Ministry of Health St. Lucia, Johns Hopkins, Hackney Community College, Ubuntu Movement, University of the West Indies. Use single-color or grayscale for marquee.
- **Brochure:** PDF for “Download Brochure” (e.g. herbal-physician-brochure.pdf).
- **Video testimonials:** Optional – placeholder or real YouTube embed URLs.
- **OG image:** For social sharing (e.g. 1200×630).

If building in Lovable without assets, use clear placeholders (e.g. “Logo”, “Hero – herbal composition”, “Instructor photo”, “Brochure PDF”) and describe the intended asset in alt text or comments.

---

## 7. SEO & META

- **Title (landing):** “Herbal Physician Certification Program | Government-Recognized Training | Mount Kailash School”
- **Description (landing):** “Earn your Herbal Physician certification in 10 months. Government of Saint Lucia recognized. Study with Johns Hopkins Fellows & master healers. Online + hands-on training in St. Lucia. 2,500+ graduates practicing worldwide.”
- **Keywords:** herbal medicine certification, herbal physician training, plant medicine course, herbalist certification, holistic healing certification, natural medicine school, St Lucia herbal school, government recognized herbalist program
- **Enrollment page title:** “Enroll in Herbal Physician Course | Mount Kailash School”
- **Enrollment description:** “Secure your spot in the Level 1 Herbal Physician Certification. Flexible payment plans. Cohort starts March 2026.”
- **Canonical URL:** e.g. https://schools.mountkailashslu.com
- **Open Graph / Twitter Card:** Set og:title, og:description, og:image, og:url, twitter:card, twitter:title, twitter:description.
- **Schema:** Course structured data – name, description, provider (Mount Kailash School of Esoteric Knowledge, Saint Lucia), offers (price 7400 USD), start date 2026-03-01, course mode blended.

---

## 8. TECHNICAL NOTES FOR LOVABLE

- **Fonts:** Load from Google Fonts: Cormorant Garamond (300, 400, 600, italic), Crimson Text (400, 600, italic), Space Grotesk (400, 500, 600).
- **Responsive:** Mobile-first; breakpoints e.g. 768px, 1024px. Hero on mobile: single column, left then right; height 100vh total; ensure March cohort still visible in first viewport.
- **Accessibility:** Semantic HTML (header, nav, main, section, footer), aria-labels on icon buttons, focus states for keyboard (e.g. visible outline in Ochre). Contrast ratios: aim for WCAG AA (4.5:1) or AAA (7:1) for text.
- **Performance:** Lazy-load images below fold; optimize hero and CTA images (WebP if possible). Marquee should be CSS-based (animation) to avoid layout shift.
- **No generic AI look:** Avoid purple gradients, Inter/Roboto, centered blocks, pill buttons, pure white backgrounds. Prefer Olive Drab, Terracotta, Ochre, Raw Linen, asymmetry, serif headlines, sharp buttons.

---

## 9. COPY-PASTE SUMMARY FOR LOVABLE

**One-line brief:**  
Build a two-page site for Mount Kailash School’s Herbal Physician Certification: (1) a long-scroll landing page “The Herbal Physician Journey” with hero (split layout, stats panel, quote), transformation, trusted-by marquee, 10 instructors with bio modals, 5-stage curriculum timeline, experience breakdown, outcomes, video + text testimonials, FAQ, and final CTA “The world needs healers”; (2) a minimal enrollment page with course summary, what’s included, and 4 payment options (full $7,400 to 4×$2,075). Design: “Sacred Modernism” – Cormorant Garamond + Crimson Text + Space Grotesk; palette Olive Drab #3D4A2C, Terracotta #A0522D, Ochre #C9A227, Espresso #1A1816, Raw Linen #F5F1E8; sharp buttons, asymmetric layouts, light/dark theme. Include top nav with logo, theme toggle, Login/Register and user dropdown; sticky CTA bar after hero; WhatsApp widget; instructor modals with full bios; FAQ accordion; brochure download; and ensure March 2026 cohort is visible above the fold in the hero.

Use the sections above for exact copy, instructor bios, payment numbers, and structure. Adjust only where Lovable requires (e.g. component names or file structure); keep content and design intent the same.
