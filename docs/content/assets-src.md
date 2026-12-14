# Assets: src/assets and public/

**Can these files be read through the Lovable code tool? No.**
- Test: `read_source_code_file` on `src/assets/priest-kailash-host.webp` and `src/assets/hero-farm.webp`.
- Result: text comes back (≈203 KB and ≈1.2 MB). It starts with `RIFF….WEBPVP8 `, but the tool decoded the binary as UTF-8. Every byte ≥ 0x80 became U+FFFD (46,594 and 276,205 replacement characters). The bytes cannot be recovered, so the images cannot be rebuilt this way.
- What to use instead:
  - The live, hashed, publicly served copies at `https://mountkailashslu.com/assets/<name>-<hash>.webp`. They are listed below and in web/live-images.json.
  - Lovable CDN assets at `https://mountkailashslu.com/__l5e/assets-v1/<uuid>/<file>`. See data/asset-urls.json.
- I did not download any image files.

"Uses" below comes from grepping imports, plus `src/lib/page-image-catalog.ts`, which lists the admin-replaceable image slots. "Live URL" is the hashed filename seen on the live site.

## src/assets — bundled images

| File | Depicts (from live alt text / slot label) | Used by | Live URL |
|---|---|---|---|
| mt-kailash-logo.webp | Round Mount Kailash Rejuvenation Centre logo | StoreHeader, StoreFooter, HomepageFooter, UnifiedFooter, wholesale Header, ComingSoon (every page) | /assets/mt-kailash-logo-DITNGKBQ.webp |
| mount-kailash-logo-green.webp | Green Mount Kailash logo | /goddess (GoddessCard.kailashLogo) | /assets/mount-kailash-logo-green-CV1beS6p.webp |
| priest-kailash-host.webp | "Rt Hon Priest Kailash K Leonce welcoming guests" — main founder portrait (≈1024px wide, per the VP8 header) | Home HeroSection + ConsultationCTA, trinity PriestKailashConsultation, /retreats PriestKailashBio, /webinars WebinarHost, /consultations practitioner photo | /assets/priest-kailash-host-CrD5Lj45.webp |
| priest-kailash-harvesting.webp | Priest Kailash harvesting herbs | Only in src/lib/image-map.ts, which nothing imports: **unused** | — |
| pillar-wholesale.webp | "Professional Supply — Clinical formulations for practitioners & retailers" | Home HeroSection pillar card | /assets/pillar-wholesale-DcHSSh8p.webp |
| pillar-apothecary.webp | "The Apothecary — Hand-crafted remedies for personal use" | Home pillar card | /assets/pillar-apothecary-Dzn0mD93.webp |
| pillar-retreat.webp | "Sacred Immersions — Seven-day stress recovery retreats" | Home pillar card | /assets/pillar-retreat-CDjTOHHz.webp |
| pillar-school.webp | "Herbal Physician School — Master-level clinical certification" | Home pillar card | /assets/pillar-school-McS65SXw.webp |
| apothecary-display.webp | Alt text says "Harvesting medicinal herbs on the ridge at dawn"; slot label "Apothecary display" | Home SourceStory | /assets/apothecary-display-BP98iMrK.webp |
| retreat-hero-yoga.webp | Retreat / yoga scene in Saint Lucia | Home RidgeRetreat, trinity TrinityHero + ReSegmentation, /retreats hero + og:image + default gallery | /assets/retreat-hero-yoga-D0WBld5C.webp |
| school-faculty-ceremony.webp | "Three herbal medicine practitioners in traditional ceremonial red sashes during certification" | Home SchoolSection, trinity OriginStory | /assets/school-faculty-ceremony-x3XsmksA.webp |
| home-hero-forest.webp | Forest hero background | trinity TrinityHero (check home.md for whether it renders) | — (not seen live) |
| shop-hero-flatlay.webp | Shop flat-lay | trinity TrinityHero, ReSegmentation | — |
| wholesale-hero.webp | Wholesale hero | trinity TrinityHero, ReSegmentation | — |
| wholesale-collage.webp | Wholesale collage | trinity OriginStory | — |
| shop-hero-apothecary.webp | Mount Kailash apothecary shelves | /shop ShopHero background + og:image | /assets/shop-hero-apothecary-D3SmFiKm.webp |
| hero-farm.webp | Farm / growing grounds | /retreats default gallery, StoreHero (legacy) | /assets/hero-farm-CxfrHMXL.webp (in bundle only) |
| herb-processing.webp | Herb processing | /wholesale ProductGrid "Single Herbs & Teas", /retreats default gallery, SchoolHero | /assets/herb-processing-AUQcVego.webp |
| seamoss-harvest.webp | Sea moss harvest | /retreats default gallery (fallback when retreat_gallery is empty) | /assets/seamoss-harvest-D8RSvesM.webp |
| ocean-botanicals.webp | "Ocean Botanicals" | /wholesale ProductGrid | /assets/ocean-botanicals-DezLyfOM.webp |
| bush-medicine-basket.webp | "Traditional Wellness Medicine" basket | /wholesale ProductGrid | /assets/bush-medicine-basket-DfZy_L_2.webp |
| bottle-lineup-wholesale.webp | Bottle line-up; alt "Pre-Cleared COAs & Import Docs. FDA-compliant, customs-ready." | /wholesale PrivateLabel, ProblemSolution, ProductGrid | /assets/bottle-lineup-wholesale-BaCuxchl.webp |
| inconsistent-quality.webp | "Single-Origin St. Lucian Harvesting. Meet your farmer, inspect your batch." | /wholesale ProblemSolution | /assets/inconsistent-quality-9ndoTpR-.webp |
| miami-warehouse.webp | "Miami Warehouse Stock. Order today, receive this week." | /wholesale ProblemSolution | /assets/miami-warehouse-DqUh9CpK.webp |
| wholesale-warehouse-hero.webp | "Mount Kailash wholesale warehouse" | /wholesale Hero | /assets/wholesale-warehouse-hero-wHURW7Jy.webp |
| wholesale-hero-botanical.webp | Botanical wholesale hero | **unused** | — |
| mkrc-webinar-featured.webp | Webinar featured image | /webinars WebinarFeatured + og:image | /assets/mkrc-webinar-featured-JRQD-Tfv.webp |
| mkrc-answer-tincture.webp | "The Answer tincture bottle by MKRC" | /the-answer ritual + final sections | /assets/mkrc-answer-tincture-BjooY0Ho.webp |
| the-answer-chronixx-bottle.webp | The Answer bottle with Chronixx | /the-answer hero bottle + og:image | /assets/the-answer-chronixx-bottle-Dld_7Ksd.webp |
| the-answer-chronixx-studio.webp | Chronixx in studio with The Answer | /shop FeaturedProduct | /assets/the-answer-chronixx-studio-CSbe52Eg.webp |
| the-answer-hero-chronixx.webp, chronixx-portrait.webp, chronixx-portrait-full.webp, mkrc-the-answer-bottle.webp, mkrc-hero-bg.webp | Chronixx / Answer / hero variants | **unused** | — |
| goddess-itopia.webp | Portrait of Goddess R Itopia Archer | /goddess | /assets/goddess-itopia-Bt_qLXnE.webp |
| ubuntu-logo.webp | Ubuntu Movement logo | /goddess | — |
| wce-retreat-landscape.jpg | WCE (Caribbean Wellness event) landscape | **unused** (WCE retired) | — |

## src/assets/*.asset.json — Lovable CDN assets (URLs in data/asset-urls.json)

| Name | Depicts | Used by |
|---|---|---|
| og-default.jpg | Default social share image, 1200×630 (stored as image/png despite the .jpg name, 1.26 MB) | SEOHead default og:image, index.html |
| MKRC_Bulk_Pricing_Final.pdf | Wholesale bulk pricing sheet (150 KB) | /wholesale Hero download button |
| caribbean-wellness-2026.png | Caribbean Wellness 2026 event artwork | DB `retreat_types.image_url` for slug caribbean-wellness-2026 (shown on /retreats cards) |
| main-conference-livestream.jpg | WCE main conference livestream artwork | retreat_types caribbean-wellness-2026-livestream |
| fortification-retreat.jpg | Fortification Retreat artwork | retreat_types fortification-retreat-2026 (inactive) |
| ltlyl-logo-color.png, ltlyl-logo-cream.png | "LTLYL" partner/event logo | not imported in src (WCE leftovers) |
| partner-jah9 / kamilas-kitchen / lifecraft-jamaica / mount-kailash-seal / mount-kailash / ubuntu-movement .png | WCE partner logos | not imported (WCE retired) |
| portrait-bobby-price / jah9 / kailash / kamila-mcdonald / karlyn-percil / rizza-islam / wayne-rose .jpg | WCE speaker portraits | not imported (WCE retired). portrait-kailash.jpg is a usable founder portrait. |

## public/

| File | What | Used by |
|---|---|---|
| star-seal-for-lovable.png | Mount Kailash star seal (gold/transparent PNG) | Gate skeleton (index.html), GateEntrance, ChatWidget FAB, /pay seal, 404 seal. Preloaded as LCP. |
| star-seal.png | Star seal | JSON-LD `logo`; image-map (unused) |
| favicon.ico | Favicon | index.html |
| placeholder.svg | Lovable placeholder | fallback |
| mount-kailash-product-catalogue.pdf | Product catalogue PDF | /wholesale Hero "download" link (saved as Mount-Kailash-Product-Catalogue.pdf) |
| videos/hero-background.mp4 | Background video | VideoFooter (**unused** component) |
| media/wce-hero-1600.mp4, wce-hero-960.mp4 | WCE hero video | unused (WCE retired) |
| og/speaker-*.jpg (7), og/wce-2026(-square).jpg | WCE OG images | only old migrations (WCE retired) |
| ptz-3ds-done.html | PowerTranz 3DS callback page (legacy payment test) | none in public flows |
| robots.txt, sitemap.xml, llms.txt | see global.md | — |

## Images that do not live in src (see supabase.md)
- Product photos are in Supabase Storage `product-images`. Live examples include `pure-green-main.webp`, `pure-green-alt-1.webp`, `the-answer-isolated.webp` (supplement facts label), `the-answer-forest.webp`. The full list is in data/products.json (`image_url`, `images`) and web/live-images.json.
- Retreat gallery: Supabase `retreat-images` bucket, uuid.webp (data/retreat_gallery.json).
- Webinar thumbnails: YouTube `https://img.youtube.com/vi/<id>/maxresdefault.jpg`.
- Reviews: DiceBear avatar SVGs on review cards (`https://api.dicebear.com/9.x/notionists/svg?seed={name}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf&radius=50`). These are generated, not real photos.
- School course image: hot-linked from https://schools.mountkailashslu.com/wp-content/uploads/2024/09/herbal-physician-course-thumbnail.jpg
- The Netlify school site has its own photo set (BEX00447… graduation and classroom photos, faculty PNGs). These are good real photography for the school page; see web/live-images.json.
