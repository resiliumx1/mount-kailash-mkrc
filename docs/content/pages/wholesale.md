# /wholesale — Wholesale (B2B)

**Purpose:** B2B landing page for clinics, practitioners and retailers. It moves visitors to a lead form that saves the lead and then opens WhatsApp.

**Source:** src/pages/Wholesale.tsx and src/components/wholesale/*. The page uses its own Footer and StickyMobileCTA, not the store footer. All sections are wrapped in FadeInStagger.

## SEO
- title: "Wholesale Caribbean Botanicals | Mount Kailash"
- description: "Single-origin Saint Lucia botanicals, tinctures and sea moss for clinics and practitioners. COA documentation, bulk pricing, 3-day US delivery."
- path: /wholesale

## Section order
Hero → DirectAnswer → ProblemSolution → ProductGrid → SourcingProcess → ComplianceTrust → PrivateLabel → LeadForm (#quote-form) → Testimonials → PartnershipGuarantees → FaqSection → wholesale Footer → WhatsAppButton → StickyMobileCTA (mobile)

## 1. Hero
- Background: src/assets/wholesale-warehouse-hero.webp, with a 60% dark overlay.
- H1: a screen-reader-only prefix "Wholesale Caribbean Botanicals & Wellness Medicine Supplier — " followed by the visible text **"Eliminate Batch Variability"**.
- Sub: "Direct-from-farm Caribbean botanicals with full documentation and Miami warehousing. Custom solutions for your volume."
- Pills: "US & UK Export Ready" · "Batch-Level Traceability" · "Miami 3-Day Shipping"
- CTAs:
  - **"Speak With Our Sourcing Team"** → https://wa.me/13059429407 with the prefilled text: "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?"
  - **"Product Catalogue"** → /mount-kailash-product-catalogue.pdf (download name Mount-Kailash-Product-Catalogue.pdf)
  - **"Bulk Pricing"** → the URL from MKRC_Bulk_Pricing_Final.pdf.asset.json (see data/asset-urls.json)
- Scroll indicator at the bottom.

## 2. DirectAnswer (AEO block)
- Q: "What does Mount Kailash wholesale offer?"
- A: "Mount Kailash wholesales single-origin Caribbean botanicals from Soufrière, Saint Lucia — herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs — to clinics, practitioners and wellness retailers. Every batch ships with documentation, tiered pricing scales with case volume, and most U.S. orders arrive in roughly three business days from our Miami fulfillment point."

## 3. ProblemSolution
- Eyebrow "Why Partner With Us"; H2 "Your Sourcing Challenges, Solved" ("Solved" is in gold).
- Sub: "We understand the pain of unreliable supply chains. Here's how we're different."
- Three cards. Each shows a "The Problem" label with a title, then an "Our Solution" label with text:
  | Problem | Solution | Image | Icon |
  |---|---|---|---|
  | Inconsistent Quality | Single-Origin St. Lucian Harvesting. Meet your farmer, inspect your batch. | inconsistent-quality.webp | ShieldCheck |
  | Documentation Delays | Pre-Cleared COAs & Import Docs. FDA-compliant, customs-ready. | bottle-lineup-wholesale.webp | Clock |
  | Unpredictable Lead Times | Miami Warehouse Stock. Order today, receive this week. | miami-warehouse.webp | Truck |

## 4. ProductGrid (bg #0F281E)
- Eyebrow "Product Categories"; H2 "Caribbean Botanicals, Sourced at Origin".
- Sub: "Single-origin St. Lucian herbs, naturally harvested with full documentation for every batch."
- Four cards. Each has a "Request a Quote →" button that smooth-scrolls to #quote-form.
  - **Ocean Botanicals** (ocean-botanicals.webp): Golden Seamoss & Bladderwrack / Full Spectrum Sea Capsules / Handcrafted Seamoss Soaps
  - **Traditional Wellness Medicine** (bush-medicine-basket.webp): Soursop Leaves (Whole & Powder) / Guinea Hen Weed (Anamu) / Gully Root, Blue Vervaine, Cassia
  - **Clinical Formulations** (bottle-lineup-wholesale.webp): The Answer (Immune Protocol) / Prosperity (Men's Vitality) / Feminine Balance, Gut Balance, Nerve Tonic
  - **Single Herbs & Teas** (herb-processing.webp): Vervine & Bitter Melon / Red Raspberry Leaf, Patchouli / Curated Wellness Tea Blends

## 5. SourcingProcess
- Eyebrow "How It Works"; H2 "From First Call to First Delivery". Each step is labelled "Step N".
  1. **Tell Us Your Needs**: "Brief consultation to understand your product requirements and volume."
  2. **Receive Custom Quote**: "Tailored pricing and availability built around your specific volume."
  3. **Sample Approval**: "100g samples with full documentation. Evaluate before you commit."
  4. **Direct Delivery**: "Miami warehouse or farm-direct shipping to your door."

## 6. ComplianceTrust
- Eyebrow "Compliance & Trust"; H2 "Documentation That Satisfies US & UK Customs".
- Sub: "Every shipment includes batch-level COAs, origin certificates, and export-compliant labeling. No surprises at the border."
- Badges:
  - Certified Processing Facility: "St. Lucian government certified"
  - cGMP Compliant: "Current Good Manufacturing Practice"
  - 100% Natural: "No synthetics or additives"
  - US & UK Export Ready: "Pre-cleared documentation"
- Lead-magnet card:
  - Eyebrow "FREE RESOURCE"; title "Caribbean Import Compliance Checklist".
  - Text: "Everything US and UK customs requires — COAs, origin certificates, region-compliant labeling. Pre-filled for St. Lucian botanicals."
  - Button "Download Free Guide". **FLAG:** the button only scrolls to the form; no guide file exists.

## 7. PrivateLabel
- Image: bottle-lineup-wholesale.webp, alt "Mount Kailash herbal tincture product lineup — Pure Gold, Pure Green, Colax, Male Balance, Anamu Syrup, Herbal Detox".
- Eyebrow "Private Label & Custom Manufacturing"; H2 "Your Formulations, Our Infrastructure".
- Body: "Leverage our certified St. Lucian processing facility and 21 years of formulation expertise to bring your vision to market."
- Checklist: "Custom blends from 50 units" · "White-label ready packaging" · "Full regulatory support" · "MOQ flexibility for growing brands"
- Button "Discuss Custom Manufacturing" scrolls to the form.

## 8. LeadForm (#quote-form; section bg #0a1f0a, card #F5F5F0)
- H2 "Partner With Mount Kailash" (#D4AF37).
- Lines: "Wholesale & white-label access to Caribbean botanical formulations." Then, in italics: "Custom supply solutions for clinics, apothecaries, and conscious retailers."
- Fields:
  - "Business / Practice Name *": placeholder "Your business name"
  - "Email *": placeholder "your@company.com"; hint "Preferably your business domain"
  - "Business Type *": select, placeholder "Select your business type". Options:
    - Wellness Clinic / Practitioner
    - Herbal Apothecary / Store
    - Retail Boutique / Brick & Mortar
    - E-commerce / Online Retail
    - White Label / Private Brand
    - Distributor / Reseller
    - Other
  - "Estimated Monthly Volume": select, placeholder "Select volume range". Options:
    - Sample / Trial order
    - Under 50 units / month
    - 50 – 200 units / month
    - 200 – 1,000 units / month
    - 1,000+ units / month
    - Not sure yet
  - "Products of Interest": multi-select toggle chips. Options: The Answer · Kingly Tea Bundle · Foy Duran · Vervain · Soursop Leaves · Full catalogue · White label / custom formulation
  - "Short Intent Note *": textarea, placeholder "Briefly tell us your goals, timeline, or any custom requirements..."
- Submit button: **"Send via WhatsApp →"**
- Trust text: "Our partnership team responds to all inquiries within 24 business hours." / "21 years of documented formulations."
- What submit does:
  1. Runs `supabase.from('wholesale_leads').insert({company_name, email, business_type, needs, source: location.pathname, whatsapp_sent: true})`. The `needs` field is the note, plus "Volume: …" and "Products: …" lines.
  2. Fires tracking: gtag `generate_lead`, dataLayer `wholesale_lead`, fbq `Lead`.
  3. Calls `window.open('https://wa.me/13059429407?text=…')` with this message: "Hello Mount Kailash — wholesale inquiry / Business: … / Email: … / Business type: … / Estimated volume: … / Products of interest: … / Notes: …"
  4. Shows the toast "Inquiry sent" / "Opening WhatsApp to complete your message."
  - On error it shows the toast "Something went wrong" / "Please try again or WhatsApp us directly."
- Success state replaces the form: "Thank You" / "Our partnership team will contact you within 24 hours."

## 9. Testimonials
- Eyebrow "Partner Testimonials"; H2 "Trusted Across 3 Continents". Each card shows 5 gold stars.
- Data: `useManagedTestimonials('b2b')`, which runs `testimonials.select('*').eq('audience','b2b').eq('is_featured',true).order('display_order')` and refetches every 30 s. The live DB returns these, so they are what visitors see:
  - **Dr. Mariana Vega**, Naturopathic Physician, Miami FL: "The consistency of potency is what my patients notice within two weeks. I've been sourcing from Mount Kailash for 8 years and the quality has never wavered."
  - **James Okonkwo**, Owner, Roots & Remedies Apothecary, Atlanta: "Their COA documentation is more thorough than labs twice their size. My dispensary trusts Mount Kailash implicitly."
  - **Dr. Chen Wei**, TCM Practitioner, San Francisco: "Graduate pricing made it possible to scale my practice. Started with 20 units, now ordering 200+ monthly."
- Hard-coded fallback, used only if the DB returns nothing:
  - Sarah L., Operations Manager: "Finally a Caribbean supplier with proper COAs and consistent quality. Every batch matches the last."
  - Dr. Anita R., Naturopathic Practitioner: "Their documentation package is impeccable. Customs clearance has never been smoother."
  - James T., Purchasing Director: "The Miami warehousing changed everything. We went from 6-week lead times to quick deliveries."

## 10. PartnershipGuarantees
- Eyebrow "Our Commitment"; H2 "Zero-Risk Partnership".
  - **Sample Program**: "Evaluate quality before committing. 100g samples with full COAs."
  - **Origin Guarantee**: "Every batch traceable to Sulphur Ridge farms in St. Lucia."
  - **Dedicated Support**: "Miami-based account manager assigned to your business."

## 11. FAQ
- FaqSection with heading "Wholesale — frequently asked questions". The FAQ data is `wholesaleFaqs`, and its verbatim Q&A is in global.md (FAQ data). The section emits FAQPage JSON-LD.

## 12. Wholesale Footer
- Brand "Mount Kailash".
  - Lines: "Nature's Answers for Optimum Health and Wellbeing. Direct-trade Caribbean botanicals since 2003." and "Founded by Hon. Priest Kailash".
- "Contact Us": ContactNumbers (store_settings phones), a mailto to the store email, and "Miami, FL (Fulfillment Center)" / "St. Lucia, West Indies (Farm & Processing)".
- SiteFooterLinks appear only when the store_settings key site_navigation exists. It does not exist in the live DB, so they are hidden.
- "Resources" (plain text, not links): Compliance Docs · Sample Request · Shipping Info
- "Business Hours": "Miami Office (EST)" / "Mon - Fri: 9:00 AM - 5:00 PM" / "WhatsApp available 24/7"
- Disclaimers:
  - "For manufacturing and formulation use only. Not for retail consumer resale without proper labeling."
  - "Custom pricing subject to availability and certification verification."
- "© {year} Mount Kailash Rejuvenation Centre. All rights reserved." Legal links: Privacy Policy, Terms & Conditions.

## 13. StickyMobileCTA (mobile only; 64px bar, #0F281E)
- "Speak With Our Team" → wa.me/13059429407 with the same prefilled text as the hero.

## Supabase
- Read: testimonials (b2b).
- Write: wholesale_leads INSERT (anon).
- store_settings is read through store-context, for phones and email.

## Images
wholesale-warehouse-hero.webp, inconsistent-quality.webp, bottle-lineup-wholesale.webp, miami-warehouse.webp, ocean-botanicals.webp, bush-medicine-basket.webp, herb-processing.webp (all in src/assets).

## Flags / placeholders
- The WhatsApp number 13059429407 is hard-coded in Hero, LeadForm and StickyMobileCTA. The live store_settings sales WhatsApp is +17582855195.
- "Download Free Guide" has no guide behind it. The "Resources" footer items are not links.
- The copy says both "since 2003" and "21 years". The cGMP and "government certified" claims are unverified.
- The b2b testimonials look seeded: all have the same created_at.
- The "Products of Interest" chips include "Foy Duran" and "Vervain", which do not match any product names (the catalogue spells it blue-vervain / blue-vervaine).
- The ProductGrid mentions teas, but no product has product_type "tea".
