# /goddess: Digital business card for Goddess R Itopia Archer

**Purpose:** A mobile-first digital business card, max width 480px, that can be shared by link or QR code. Its subject is the Managing Director of MKRC. The page is a standalone design and does not use the site theme.

- **Source:** src/pages/GoddessCard.tsx
- **Libraries:** qrcode.react, framer-motion
- **Images:**
  - src/assets/goddess-itopia.webp (photo)
  - src/assets/ubuntu-logo.webp
  - src/assets/mount-kailash-logo-green.webp
- **Page-image scope:** "GoddessCard"
- **Card URL:** `CARD_URL = SITE_URL + '/goddess'`. SITE_URL comes from src/lib/site-config.
- **SEO:** none. There is no SEOHead.
- **Header:** the global StoreHeader still renders above the card.

## Theme
- Light/dark toggle (sun/moon button) at the top right of the hero. The choice persists in localStorage `goddess-card-theme`. The default follows `prefers-color-scheme`.
- Light colours: background #f4f0e8, cards white, text #1a1a2e.
- Dark colours: background #0e0e16, cards #16161d.
- Accent colours: gold #C8A84E, orange #E67E22, green #1F3A2E / #2D5A4A.
- Font: DM Sans.

## Sections and verbatim copy

### 1. Hero
- Background: a gradient from #1a1a2e to #2c2c4a to #1F3A2E, with a pulsing gold radial glow.
- Round 192px photo with a ring gradient from #E67E22 through #C8A84E to #2D5A4A. Clicking the photo opens it full screen in a lightbox.
  - Alt text: "Goddess R Itopia Archer"
  - aria-label: "View full photo"
- H1: **"Goddess R Itopia Archer"**
- Sub: "Sovereign Matriarch · Community Transformer · Healer"

### 2. Quick actions
A row of four buttons on a floating card:
- **Call:** tel:+13059429407
- **Email:** mailto:goddessitopia@mountkailashslu.com
- **WhatsApp:** https://wa.me/13059429407
- **Share:** uses navigator.share with:
  - title "Goddess R Itopia Archer"
  - text "Digital Business Card — Managing Director, Mount Kailash Rejuvenation Centre"
  - url CARD_URL
  - If navigator.share is unavailable, it copies the URL to the clipboard and the label changes to "Copied!".

### 3. Bio
- "Goddess R. Itopia Archer is a **Sovereign Matriarch** — a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building."
- "As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge — bridging ancient wisdom with modern strategy to guide youth, women, and families into self-mastery and collective elevation."
- Blockquote with a gold left border: "She does not simply lead initiatives — she cultivates ecosystems."

### 4. "Roles & Organizations"
Three gradient cards, each with a logo at the top right.
- **[Community] The Ubuntu Movement**
  - Role: "Founder & President"
  - Tagline: "I am because we are" — The African philosophy of interconnectedness.
  - **BUG:** the opening quotation mark is missing in the code, which renders as `"I am because we are" — …"`.
  - Email: goddessitopia@theubuntumovement.com
  - Orange gradient; ubuntu-logo.
- **[Commerce] Mount Kailash Rejuvenation Centre**
  - Role: "Managing Director"
  - Tagline: "Nature's answer for optimum health and well being — Established 1977"
  - Green gradient; kailash logo.
- **[Education] Mount Kailash Herbal School of Esoteric Knowledge**
  - Role: "Academic Coordinator"
  - Tagline: "Bridging ancient wisdom with modern herbal medicine training"
  - Yellow gradient.

### 5. "Contact" list
- US / Main: +1 (305) 942-9407
- Saint Lucia: +1 (758) 285-5195
- Ubuntu Movement: goddessitopia@theubuntumovement.com
- Mount Kailash: goddessitopia@mountkailashslu.com
- Website: mountkailashslu.com

### 6. CTAs
- **"Save to Contacts"** downloads `goddess-itopia-archer.vcf` (vCard 3.0) with these fields:
  - FN "Goddess R Itopia Archer"
  - ORG Mount Kailash Rejuvenation Centre
  - TITLE Managing Director
  - TEL +13059429407 (pref) and +17582855195
  - Two emails (the Ubuntu Movement and Mount Kailash addresses above)
  - URL https://mountkailashslu.com
- **"Share Card"** (gold-to-orange gradient) uses the same handler as the Share quick action.
- **"WhatsApp"** links to wa.me/13059429407 (green gradient).

### 7. "Scan to Share This Card"
- A collapsible section that shows a QR code, 180px at level H, with the green logo cut out of the centre.
- Caption: "Point a camera here to open this card · Tap to enlarge"
- Tapping the QR code opens a lightbox with a 280px QR code, the caption "Point your camera here to open this card", and the card URL.

### 8. Footer
- "The Ubuntu Movement · Mount Kailash Rejuvenation Centre" (links to https://mountkailashslu.com)
- "mountkailashslu.com"

## Flags
- **Founding date conflict:** this page says MKRC was "Established 1977". The wholesale page says "since 2003", and other pages say "21 years".
- **Name spelling:** the course page spells the name "Goddess Ronda Itopia Archer".
