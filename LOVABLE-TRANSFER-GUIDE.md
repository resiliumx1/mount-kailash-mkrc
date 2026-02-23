# Transfer Goddess Business Card to Lovable

## Option 1: Screenshot (Fastest)

1. Open the business card in your browser: `goddess-business-card.html`
2. Take a **full-page screenshot** (e.g. Cmd+Shift+4 on Mac, or use [GoFullPage Chrome Extension](https://chromewebstore.google.com/detail/gofullpage-full-page-scre/fdpohaocaechififmbbbbbknoalclacl))
3. Go to [lovable.dev](https://lovable.dev/) → Create new project
4. Paste or drag-drop the screenshot into the prompt box
5. Lovable will recreate the page structure — you can refine with follow-up prompts

---

## Option 2: Detailed Prompt (Most Control)

Create a new project at [lovable.dev](https://lovable.dev/) and paste this prompt:

---

**PROMPT TO PASTE:**

Create a single-page digital business card for **Goddess R Itopia Archer** as a route/page in my website. Mobile-first design, max-width 480px, centered card layout.

### Hero Section
- Dark gradient header (navy #1a1a2e to #2c2c4a) with subtle animated radial gradient overlay
- Circular photo (180px) with gradient ring (orange #E67E22, gold #C8A84E, green #2D5A4A)
- Name: "Goddess R Itopia Archer" in Playfair Display, bold, white
- Photo clickable to open lightbox (full-screen overlay)

### Quick Actions Bar (above bio, floating)
- 4 buttons in a row: Call, Email, WhatsApp, Share
- Call: tel:+13059429407
- Email: mailto:goddessitopia@mountkailashslu.com
- WhatsApp: https://wa.me/13059429407
- Share: Web Share API or fallback to copy link
- Icons: phone, email, WhatsApp, share. Use theme-aware colors (green, orange, etc.)

### Bio Section
- Bio text in Cormorant Garamond font
- Paragraph 1: "Goddess R. Itopia Archer is a Sovereign Matriarch — a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building."
- Paragraph 2: "As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge — bridging ancient wisdom with modern strategy to guide youth, women, and families into self-mastery and collective elevation."
- Paragraph 3: "She does not simply lead initiatives — she cultivates ecosystems."

### Roles & Organizations
- Section label: "Roles & Organizations"
- **Card 1 (Ubuntu):** Badge "Community", Title "Founder & President", Org "The Ubuntu Movement", Tagline "I am because we are" — The African philosophy of interconnectedness.", Email goddessitopia@theubuntumovement.com. Logo top-right. Cream/orange gradient background.
- **Card 2 (Kailash):** Badge "Commerce", Title "Managing Director", Org "Mount Kailash Rejuvenation Centre", Tagline "Nature's answer for optimum health and well being", "Established 1977". Logo top-right. Light green gradient background.
- **Card 3 (Kailash):** Badge "Education", Title "Academic Coordinator", Org "Mount Kailash Herbal School of Esoteric Knowledge", Tagline "Bridging ancient wisdom with modern herbal medicine training". Logo top-right.

### Contact Section
- Phone (US): +1 (305) 942-9407
- Phone (St Lucia): +1 (758) 285-5195
- Email (The Ubuntu Movement): goddessitopia@theubuntumovement.com
- Email (Mount Kailash): goddessitopia@mountkailashslu.com
- Website: mountkailashslu.com

### CTAs
- Save to Contacts (vCard download)
- Share This Card
- Message on WhatsApp

### QR Code
- Generate QR code for the current page URL

### Footer
- "The Ubuntu Movement • Mount Kailash Rejuvenation Centre" (link to mountkailashslu.com)

### Features
- **Light/Dark mode toggle** (sun/moon icon in hero top-right). Persist preference in localStorage.
- **Theme-aware styling:** In dark mode use dark card background (#16161d), light text. Quick action buttons must have visible text in both modes.
- **Role taglines** (quotes) must be clearly visible in both themes — use dark text #1a1a2e on the light role card backgrounds.

### Assets Needed
- Photo: goddess-photo.png
- Ubuntu logo: ubuntu-movement-logo.svg
- Mount Kailash logo: mount-kailash-logo.png (green version)

Upload these to your Lovable project's public/assets folder and reference them in the component.

### Tech
- Use Tailwind CSS for styling
- React with TypeScript
- Make it a page/route (e.g. /goddess or /business-card)

---

## Option 3: Export & Manual Port

If you connect Lovable to GitHub, you can:
1. Create a React component manually from the HTML
2. Push to your repo
3. Lovable will sync

I can generate a React + Tailwind component version of the business card if you want to go this route.

---

## Assets to Upload to Lovable

Copy these files into your Lovable project (typically `public/` or `src/assets/`):

| File | Location in your project |
|------|---------------------------|
| goddess-photo.png | `c:\Users\yannick\cursor proj\goddess-photo.png` |
| ubuntu-movement-logo.svg | `c:\Users\yannick\cursor proj\ubuntu-movement-logo.svg` |
| mount-kailash-logo.png | `c:\Users\yannick\cursor proj\mount-kailash-logo.png` |
