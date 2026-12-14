# Brand, social and press: mountkailashslu.com

Scraped live on 2026-12-14 with Firecrawl. Sources are the live pages, the JSON-LD in the homepage `<head>`, the footer JS chunk (`/assets/HomepageFooter-BJLZ5aGs.js`) and two web searches.

## What the live site footer actually links to
- The global footer on all main-site pages, rendered in the scraped markdown, links to **`https://instagram.com/`** and **`https://facebook.com/`**. These are bare placeholder URLs, not real profiles. Fix this in the redesign.
- The homepage-specific footer (`HomepageFooter` chunk) has no social links. It has a "Chat on WhatsApp" button, the address "Marc, Castries, St. Lucia", the tagline "Traditional St. Lucian wellness medicine for cellular wellness. 21+ years of clinical practice.", a "Replay Intro" button, and Privacy/Terms links.
- Header/meta: `twitter:site` = **@MountKailash**.

## Official profiles

### Declared by the site (JSON-LD `sameAs` on mountkailashslu.com)
- Instagram: **https://www.instagram.com/mountkailashslu/** (also the target of the "Enter the Challenge" CTA on /the-answer: "tag @mountkailashslu", hashtag **#MyAnswerStory**)
- X/Twitter: **https://twitter.com/MountKailash**. Declared but not verified; no web-search result confirmed it.
- LinkedIn (Priest Kailash, Person schema): https://www.linkedin.com/in/hon-priest-kailash-leonce-0259271b

### Linked from the school site
- YouTube channel "Rt. Hon. Priest Kailash" (10K subscribers, per the embed): **https://www.youtube.com/channel/UC8b3jx4WgRTQiGWfFLESN1Q**
- The /webinars page shows about 220 YouTube video thumbnails (220 unique video IDs) (IDs in live-images.json) but has no channel link.

### Found via web search, not linked on the site (verify with the client)
- Facebook page "Mount Kailash Rejuvenation Centre" (149 followers; recent post about "Caribbean Wellness Saint Lucia 2026 October 11-17, 2026"): https://www.facebook.com/p/Mount-Kailash-Rejuvenation-Centre-61584395412106/
- Priest Kailash's personal Instagram: https://www.instagram.com/honpriestkailash/ (bio: "Herbal physician promoting holistic health with natural herbal products · Rooted in nature, guided by rhythm.")
- Instagram profile title in search: "Mount Kailash Rejuvenation Centre (@mountkailashslu) · Castries — Re-treat, Rejuvenate, Restore"
- Third-party TikTok embedded on /retreats: @tishwonders (https://www.tiktok.com/@tishwonders/video/7414056557769411873)

## Contact (footer, consistent across main-site pages)
- goddessitopia@mountkailashslu.com
- US 305-942-9407 · LC +1 (758) 285-5195 · LC +1 (758) 722-3660
- WhatsApp https://wa.me/17582855195
- "Mount Kailash Rejuvenation Centre, St. Lucia, West Indies"
- Address inconsistency: the footer says Marc, Castries; the JSON-LD `PostalAddress` says Soufrière. The Destinito directory lists "Marc, Bexon LC06 301, Castries". National Geographic describes it as "a winding 30-minute drive from St Lucia's capital, Castries".

## Press and endorsements
- **National Geographic**: "On the botanical wellness travel trail in St Lucia", https://www.nationalgeographic.com/travel/article/on-the-botanical-wellness-travel-trail-in-st-lucia. It is referenced in the homepage JSON-LD as an Article about Priest Kailash and MKRC, but it is not shown visibly on the site. This is a strong press asset for the redesign.
- **"Featured by St. Lucia Tourism"** appears as a trust-bar item on the homepage (twice). There is no link or detail. Search found a Ministry of Tourism Saint Lucia Facebook post congratulating "Caribbean Wellness Saint Lucia 2026" organizers, which mentions Hon. Priest Kailash and Dr. Bobby Price: https://www.facebook.com/MinTourismSLU/posts/congratulations-to-the-organizers-of-caribbean-wellness-saint-lucia-2026-for-hos/1549890187184391/
- **Chronixx** (reggae artist): /the-answer says "Endorsed by Chronixx · 3.4M+ Monthly Listeners". There are image assets `the-answer-chronixx-bottle` and `the-answer-chronixx-studio`, and a /webinars video titled "Rt. Hon. Priest Kailash with Chronixx" (YouTube ID qvmfzif2KTY).
- Other coverage from search, not on the site:
  - Two Saints blog, "3 experiences in St Lucia that go beyond the beach": https://www.twossaints.com/blog/thingstodoinstlucia2026
  - CalabashTV, "Food of Seven with Hon Priest Kailash K Leonce": https://www.youtube.com/watch?v=9uTOlmE0tOI
  - YouTube, "Herbal Physician Hon. Priest Kailash - St Lucia": https://www.youtube.com/watch?v=VSorNXiaHSY
  - ineverknewtv.com article on Priest Kailash and sea moss
  - Destinito directory listing (4.9 rating from 16 reviews)
- Other trust-bar claims on the homepage: "21+ Years Clinical Practice", "500+ Physicians Trained", "COA Documentation", "3-Day US Delivery", "Secure & Trusted".
- School-site partner logos (claims to verify): Government of Saint Lucia, Ministry of Health St. Lucia, "Johns Hopkins-affiliated Faculty", Hackney Community College, Ubuntu Movement, University of the West Indies. The enrollment page adds "Not affiliated with or endorsed by Johns Hopkins University."

## Issue spotted while scraping
- The /shop/the-answer product page shows a spam review titled "Good product". It promotes a third-party "herbal Dr" with a foreign WhatsApp number and Gmail address and makes HIV/cancer cure claims. It should be removed from the reviews database and not carried into the redesign.
