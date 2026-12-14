# /webinars — Webinars (free video library)

**Purpose:** A free library of replays from Priest Kailash's YouTube webinars (220 rows in `webinar_videos`). It feeds visitors into consultations, The Answer and the shop.

- **Source:** src/pages/Webinars.tsx, src/components/webinar/*, src/hooks/use-webinar-videos.ts, src/styles/webinar.css.
- **Theme:** forces `html.dark` while mounted. Fonts are Cormorant Garamond for headings and Jost for body text. Colour tokens are `--site-bg-primary/secondary/deep`, `--site-gold`, plus #f2ead8 and #D4A373. Sections reveal on scroll by adding `.visible` to `.webinar-reveal`.
- **Footer:** WebinarFooter. The global StoreHeader stays on top.

## SEO
- title: "Free Herbal Medicine Webinars | Mount Kailash"
- description: "Free and paid webinars on clinical wellness medicine, herbal protocols and healing practices, led by Priest Kailash."
- path: /webinars
- ogImage: mkrc-webinar-featured.webp
- JSON-LD (only when videos exist): an ItemList of the first 20 videos. Each item is an `EducationEvent`:
  - name: the video title, or "Herbal Medicine Webinar"
  - description: the video description, or "Free herbal medicine webinar with Priest Kailash."
  - OnlineEventAttendanceMode
  - VirtualLocation: the YouTube watch URL
  - organizer: MKRC

## Data
- `useWebinarVideos()` runs `webinar_videos.select('*').order('published_at', {ascending:false})`. Only 8 rows have published_at, so the rest come back in NULL order.
- Search is client-side and matches title, description and category.
- Live counts (data/webinar_videos.json, 220 rows): general 130, nutrition 69, herbal 8, women 8, detox 3, men 2. None are featured.
- Thumbnail: `https://img.youtube.com/vi/<youtube_video_id>/maxresdefault.jpg`, stored in thumbnail_url.
- ConsultationBookingBand uses `useNextConsultationSlot()` from use-consultations; see consultations.md.

## Section order
Hero → Featured → Community → Showcase (#archive) → Trust → Host → ConsultationBookingBand → Signup → Explore → WebinarFooter, plus a video Dialog.

### 1. WebinarHero (full screen; gradient with noise, 50% black overlay, 20 floating gold particles)
- Badge: "✦ Free Wellness Education by MKRC"
- H1:
  - sr-only prefix: "Free Herbal Medicine Webinars with Priest Kailash — "
  - Line 1: "Your Healing Journey Starts With"
  - Line 2: "Knowledge." (bold italic, shimmer)
- Sub: "Rt Hon Priest Kailash K Leonce and the MKRC team share 21 years of herbal wisdom — through free, expert-led webinars you can watch anytime."
- Proof line: "Join 1,000+ monthly attendees from 40+ countries"
- CTAs:
  - "Browse Sessions" → #featured (gold #BC8A5F)
  - "Watch Past Replays" → #archive (outline)
- Scroll cue: "Explore Topics" with a chevron (bounces).

### 2. WebinarFeatured (#featured), two columns
- Image: mkrc-webinar-featured.webp, alt "Featured MKRC Webinar — Reproductive Wellness".
  - Badge "90 min".
  - Pill "Featured Replay". A hard-coded `isLive=false` switches it to a red "Upcoming Live Session" pill.
- Eyebrow: "Featured Session"
- H2: "Reproductive Wellness: Nature's Approach to Fertility, Hormonal Balance & Vitality"
- Text: "Discover Caribbean herbal protocols that have helped hundreds restore hormonal balance, boost fertility, and reclaim vitality — with Priest Kailash."
- Chips: "🌸 Women's Health" · "~90 min" · "1.2K views"
- Buttons:
  - **"Watch Recording"** ("Reserve My Seat" when live) → a hard-coded **Zoom meeting join link** (us06web.zoom.us/j/83340011876 with a pwd query param; see source). FLAG: this is a meeting room, not a recording.
  - "Browse All Sessions" → scrolls to #archive.
- Footnote: "Originally streamed March 2025"

### 3. WebinarCommunity ("Stories From the Sessions"; hard-coded)
- Eyebrow "Community Wisdom". Sub: "Real transformations from real attendees. These webinars change lives."
- Cards (flag avatar, name, location, quote, then the link "Watch the session that helped {name} →" to #archive):
  - 🇺🇸 A.L., Atlanta, GA: "The Food of 7 Fertility session gave me the courage to stop my hormone therapy. Three months later, I'm pregnant. Best decision I ever made."
  - 🇨🇦 D.R., Toronto, Canada: "I came for the detox webinar, stayed for the community. Priest Kailash doesn't just teach — he makes you believe your body already knows how to heal."
  - 🇬🇧 N.B., Brixton, London: "My husband watched the prostate health session and started The Answer the same week. His PSA levels dropped at his next checkup. We're believers."
- The sessionTitle values are not rendered.

### 4. WebinarShowcase (#archive)
- H2 "Past Sessions & Replays". Sub: "Explore every topic, watch at your own pace."
- Search input: placeholder "Search by concern: fertility, detox, blood pressure..."
- Filter pills: All · Most Popular · Women's Health · Men's Health · Nutrition · Herbal Medicine · Detox · Mental Wellness · General. "Most Popular" behaves the same as All.
- All view: one carousel row per category, in the order women, men, nutrition, herbal, detox, mental, general. Empty categories are skipped.
- Row header: a gold dot, the label, a "{n} sessions" chip, and a "View All →" / "Show Carousel ←" toggle. Below it, the category description:
  - 🌸 Women's Health: "Fertility, hormonal balance, fibroids, PCOS, and reproductive wellness."
  - 💪 Men's Health: "Prostate health, testosterone, and men's vitality protocols."
  - 🩸 Nutrition: "Blood-building, alkaline diets, fasting, and Caribbean superfoods."
  - 🌿 Herbal Medicine: "Wellness medicine, tinctures, cupping, and plant-based healing."
  - 🧹 Detox: "Parasite cleansing, colon health, and full-body detox protocols."
  - 🧠 Mental Wellness: "Stress relief, sleep, anxiety, and nervous system support." (0 videos)
  - 🎥 General: "General wellness topics and live Q&A sessions."
- Carousel behaviour:
  - Infinite loop built from cloned slides.
  - Cards per view: 1 below 640px, 2 below 1024px, otherwise 3. Gap 16px.
  - Auto-advances every 6 s and pauses on hover.
  - Prev/next arrows are always visible; dots below.
- Video card:
  - Thumbnail with gradient scrim.
  - "New" badge if published within the last 30 days.
  - Category chip at bottom-left; date "Mon YYYY" at bottom-right.
  - Title in Cormorant: "Copy of " is stripped, and "Priest Kailash Student Testi…" becomes "Student Testimony".
  - Two-line description, then "Watch Now →".
  - Click opens the Dialog.
- Empty states:
  - Category with no videos: "No webinars in this category yet."
  - No videos at all: "No webinar videos yet." / "Check back soon for new sessions."
  - Search with no results: `No results for "{q}"` / "Try searching for a different topic or browse categories above."
- Dialog: title is the video title or "Webinar Replay"; body is an iframe `https://www.youtube.com/embed/<id>?autoplay=1`.

### 5. WebinarTrust
- H2 "Ancient Wisdom. Zero Cost. Real Results."
- Sub: "Priest Kailash believes healing knowledge belongs to everyone. These sessions are our gift to you."
- Cards:
  - 🌿 Rooted in Tradition: "20+ years of herbal medicine practice"
  - 🎓 Expert-Led: "Every session hosted by certified practitioners"
  - 💛 Always Free: "No subscription. No paywall. Ever."
  - 🌍 Watch Anywhere: "Live or replay, on any device"

### 6. WebinarHost
- Image: priest-kailash-host.webp, alt "Rt Hon Priest Kailash K Leonce — herbal medicine practitioner and MKRC founder". Floating badge: "21 Years • Herbal Medicine • MKRC Founder".
- Eyebrow "Your Host & Guide". H2 "Rt Hon Priest Kailash K Leonce". Gold line: "Founder, Mount Kailash Rejuvenation Centre".
- Bio: "For over two decades, Priest Kailash has dedicated his life to the study and practice of herbal medicine from the mountains of Saint Lucia. He created these free webinars because he believes healing knowledge belongs to everyone — not locked behind paywalls."
- Chips: Herbal Medicine · Nutrition · Holistic Wellness
- Bridge box: "Learn more about his signature formulation:" with link "Discover The Answer — Oak-Aged Immune Elixir →" to /the-answer.
- Button "Learn More About MKRC →" to /.

### 7. ConsultationBookingBand (gradient #0B1F15 → #0F281E)
- Eyebrow "Go deeper, one to one". H2 "Book a private hour with Rt. Hon. Priest Kailash".
- Text: "The webinars are the teaching. A consultation is your own protocol, built around your history and the pattern beneath your condition."
- Meta row:
  - Clock: duration label from the service
  - Leaf: "{$price} USD", or "USD 300" as fallback
  - Video: "Online or in Saint Lucia"
- "Next opening: {full date/time in the visitor's timezone}" appears only when a slot exists.
- Button "Reserve your session" (#C9A227) → /consultations#book.

### 8. WebinarSignup
- Eyebrow "Be First to Heal". H2 "New Wisdom Drops Monthly." (shimmer)
- Text: "Join 1,000+ subscribers who receive session notifications before anyone else."
- Form: email field ("Your email address", required) and a "Notify Me" button.
- Success state: "✦" / "You're In." / "We'll notify you when the next session goes live."
- Note below the form: "No spam. Unsubscribe anytime. Your email is sacred to us."
- **FLAG:** the form is fake. Submit only sets local state; the email is not stored or sent anywhere.

### 9. WebinarExplore
- H2 "The Library Is Always Open."
- Sub: "No live session right now — but thousands of minutes of healing wisdom are waiting for you."
- Cards:
  - Browse Replays: "Thousands of minutes of healing wisdom, organized by topic" → #archive
  - Explore by Topic: "Find sessions on your specific concern — fertility, detox, immunity" → #archive
  - Start Your Journey: "Ready to move from education to action? Try The Answer." → /the-answer

### 10. WebinarFooter
- FooterVine decoration.
- Left: "MKRC".
- Nav: Shop (/shop), Retreats (/retreats), **School → https://herbalphysicianschoolmountkailash.netlify.app** (external), Webinars (/webinars).
- Right: "© Mount Kailash Rejuvenation Centre".

## Images
- mkrc-webinar-featured.webp
- priest-kailash-host.webp
- YouTube thumbnails

## Flags
- The newsletter signup is non-functional.
- "Watch Recording" opens a live Zoom room.
- The testimonials are hard-coded and make medical claims (stopping hormone therapy, PSA drop).
- These stats are unverified: "1,000+ monthly attendees from 40+ countries", "1,000+ subscribers", "1.2K views".
- The "Mental Wellness" pill always shows an empty result.
- 130 of 220 videos are uncategorised "general".
- Many titles are raw YouTube titles, for example "Rt. Hon. Priest Kailash is live!".
- "20+ years" (Trust section) and "21 years" (Host section) are inconsistent.
- The footer's School link points to an external Netlify site, while /school/herbal-physician exists on this site.
