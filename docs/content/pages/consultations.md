# /consultations: Private Consultations

**Purpose:** Lets a visitor book a paid one-to-one session with Rt. Hon. Priest Kailash. A step-by-step wizard holds a time slot, the visitor pays by card (Authorize.net), and the system creates a Zoom link automatically.

- **Source files:**
  - src/pages/Consultations.tsx
  - src/components/consultation/ConsultationWizard.tsx, SlotPicker.tsx, MonthCalendar.tsx, ZoomJoinPanel.tsx
  - src/components/consultations/ServiceCard.tsx, ConsultationIcons.tsx
  - src/hooks/use-consultations.ts
  - src/lib/consultation-utils.ts
  - src/styles/consultation.css
- **Footer:** the page renders none of its own. Only the global header and widgets appear.
- **Palette** (`.consult` scope; light first, dark in brackets):
  - --c-bg #F4EFEA (#193325)
  - --c-ink #193325 (#F4EFEA)
  - --c-ink-soft #47604F (#CFDCD1)
  - --c-gold #BC8A5F (#D4A373)
  - --c-gold-deep #85562C (#EAC79E)
  - --c-forest #14432E
  - --c-danger #A32E17
- **Fonts:** serif headings (`.consult-serif`) and DM Sans.

## SEO
- **title:** "Herbal Consultation in Saint Lucia or Online | Mount Kailash"
- **description:** "Book a private herbal wellness consultation with Rt Hon Priest Kailash K Leonce in Saint Lucia or by video. Pick a time online and get a clear care plan."
- **path:** /consultations
- **JSON-LD:**
  - FAQPage built from the 7 FAQs below.
  - `Service`, only when the availability call returns:
    - name = service.name, serviceType "Herbal consultation"
    - provider Person (practitioner name and title), worksFor MKRC
    - areaServed "Worldwide"
    - Offer at price_usd USD, InStock

## Data
- **`useConsultationAvailability()`** calls the edge function `consultation-availability` with body `{}`. It returns `{service, practitioner, range, slots[], open_dates[]}`. The page uses it for the hero figures, the practitioner bio and the JSON-LD.
- **`useConsultationCatalog()`** queries:
  `consultation_services.select('id,name,slug,description,long_description,duration_minutes,duration_display_label,price_usd,price_xcd,mode,image_url,min_notice_hours,max_advance_days,display_order,requires_payment,icon').eq('is_active',true).order('display_order')`
- **`useServiceAvailability(id)`** calls `consultation-availability` with `{service_id}`.
- **`useIntakeQuestions(id)`** queries:
  `consultation_intake_questions.select('id,question,type,options,is_required,display_order').eq('service_id',id).eq('is_active',true).order('display_order')`
  The live table is **empty**.
- **`useNextConsultationSlot()`** calls `consultation-availability` with `{next_only:true}`. It is used on /webinars and the homepage.
- **Live services** (data/consultation_services.json). All four are online only, 45 minutes, shown as "30–45 minutes", with 24 h minimum notice, a 60-day booking window and a 15-minute buffer after each session.

  | # | Name | Slug | Price | Icon | Description |
  |---|---|---|---|---|---|
  | 1 | MKRC Consultation | mkrc-consultation | $300 (810 XCD) | consultation | "A one-to-one session with Priest Kailash focused on your wellness." |
  | 2 | MKRC Consultation (5 Sessions Package) | mkrc-consultation-5-sessions | $1200 (3240 XCD) | package | "Five one-to-one sessions with Priest Kailash, booked as a package." |
  | 3 | MKRC Consultation Package One-on-One (Sessions 2–5) | mkrc-package-sessions-2-5 | $0, requires_payment=false | continuing | "For clients continuing an existing five-session package." |
  | 4 | Business Consultation | business-consultation | $300, **price_needs_confirmation=true** | business | "A one-to-one session focused on your business in the wellness economy." |

  The long_description values are in the JSON. They are not rendered in the wizard.
- **Practitioner** (data/consultation_practitioners.json):
  - Name: "Rt. Hon. Priest Kailash"
  - Title: "Herbal Physician & Founder, Mount Kailash Rejuvenation Centre"
  - photo_url: null, so the page falls back to priest-kailash-host.webp
  - Timezone: America/St_Lucia
  - Bio: "Rt. Hon. Priest Kailash is a herbal physician and the founder of Mount Kailash Rejuvenation Centre in Saint Lucia. He has spent decades working with the island's mineral rich soil and its botanicals, guiding people through fortification and rejuvenation rooted in traditional practice."
- **Weekly schedule** (data/consultation_availability.json): **Tuesdays and Thursdays, 14:00–17:00 Saint Lucia time**. There are no overrides.

## Section order and verbatim copy

### 1. Hero
- Round 200px photo with a 3px gold border, scaling in. Alt: "Rt. Hon. Priest Kailash, herbal physician and founder of Mount Kailash Rejuvenation Centre". Image key: Consultations.priestPhoto.
- Eyebrow: "Private practice · Saint Lucia"
- H1: **"A session with Rt. Hon. Priest Kailash"**
- Lead: "One-to-one sessions with Rt. Hon. Priest Kailash, held online. Choose a single consultation, a five session package, a follow-on session from an existing package, or a business consultation. Only open times appear below."
- Meta row:
  - Clock: "{30–45 minutes}, one to one"
  - Leaf: "From {$300.00} USD". This is the default service price; the fallback is "300".
  - Video: "Online video room"
  - MapPin: "Saint Lucia practice"

### 2. DirectAnswer
- Q: "How do I book a consultation with Priest Kailash?"
- A: "Choose one of the four consultations on this page, pick an open time, and pay the fee, which starts at USD 300. The time is reserved for you immediately and a confirmation with a calendar invitation and a private video link arrives by email. Sessions are one to one with Rt. Hon. Priest Kailash himself, and every confirmation includes a link to reschedule or cancel."

### 3. Booking wizard (#book)
- Progress line: "Step {n} of {total} · {label}", followed by a dot stepper.
- Step labels: Session · Format · Time · Details · Payment · Confirmed.
- The Format step is skipped because all services are online only. The Payment step is skipped for services with requires_payment = false.
- Loading shows skeletons.
- Error state: "Booking is briefly unavailable" / "Something went wrong. Please try again, or contact us if it continues." with a [Try again] button.

**Step 1: Session**
- Eyebrow "Consultations". H2 "Choose a Consultation".
- Intro: "Select the session that best fits what you're seeking. Each is a one-to-one meeting with Priest Kailash."
- Grid of ServiceCards: 1 column on mobile, 2 on md, 4 on xl.
- Each card shows:
  - an icon (consultation / package / continuing / business)
  - a "Package" flag, only when icon is "package" or "repeat"
  - the name and description
  - the price, "${n}.00 USD" or "No payment required"
  - the duration and the format ("Online")
- Card motion: rises in on scroll, lifts on hover, ripples on click, and shows a check badge when selected.
- Fine print: "All sessions are held online. You'll receive joining details by email once your booking is confirmed."

**Step 2: Format** (hidden in the live data)
- H2 "Online or In Person". Intro "Choose how you would like to meet."
- Choice "Online": "A private video link is emailed to you once your booking is confirmed. You will need a stable internet connection and somewhere quiet to sit."
- Choice "In person": "At the Mount Kailash Rejuvenation Centre, Saint Lucia. No video link is created. Directions are included in your confirmation email."
- Summary box:
  - In person: "Where to come" / "Mount Kailash Rejuvenation Centre, Saint Lucia" / "Bring any medication you are taking and a note of anything you have already tried. Arrive a few minutes early. Full directions arrive with your confirmation email."
  - Online: "How it reaches you" / "A private video link is emailed on confirmation." / "A stable internet connection is needed. The link also sits on your booking page, so you can open it from any device."
- Buttons: "Back" and "Choose a time →".

**Step 3: Time**
- Eyebrow "Date and time". H2 "Choose a Date and Time".
- Intro: "Consultations are held on Tuesdays and Thursdays. Select a date to see the times available."
- SlotPicker:
  - Line "Times shown in **{Zone Name}**." with a Change/Close toggle that reveals a "Your timezone" select listing every IANA zone.
  - MonthCalendar marks dates that have open slots and dates the schedule opens. Clicking a date lists its slot buttons ("2:00 pm") beside the calendar on desktop, or below it on mobile.
  - Empty states:
    - "No times available" / "No times are available in this period. Try a later month."
    - "No times remaining on this date. Try {first date}."
- Errors: "The calendar did not load" with the error message and [Try again].
- Buttons: "Back" and "Continue →". Continue stays disabled until a slot is chosen.

**Step 4: Details**
- Eyebrow and H2 "Your Details". Intro: "We'll use these to confirm your booking and send your joining details." Then the clock line with the chosen time.
- Fields:
  - "Full name *" (placeholder "Your full name"; must be longer than 1 character)
  - "Email address *" ("you@example.com"; checked with a regex)
  - "Phone or WhatsApp (optional)" ("Include your country code")
  - Free services only: "Email used on your package purchase *", with the hint "This lets us match your booking to the five-session package you already paid for." and the note "No payment is required — this session is part of your existing package."
  - Intake questions, if any exist: text, textarea, select ("Please choose") or checkbox. A required question gets " *" appended.
  - "Anything you'd like Priest Kailash to know beforehand" (textarea), hint "Optional."
  - Paid services only: "Discount code" ("Enter a code", shown in uppercase), with the hint "Applied when your time is held."
  - Required checkbox: "I understand this consultation is traditional herbal guidance and is not a substitute for diagnosis or treatment by a licensed medical practitioner."
- Buttons:
  - "Back"
  - Main button: "Review and pay →" for paid services, "Confirm this session →" for free ones. While working it reads "Holding your time…".
- On submit the page calls **`supabase.functions.invoke('consultation-book', {body:{service_id, start, mode, customer_name, customer_email, customer_phone, customer_timezone, notes, intake_answers, coupon_code, package_email, attribution}})`**.
  - attribution comes from captureAttribution(): the utm_* params, ref/referral as referral_code, and landing_path.
  - Response codes `slot_unavailable` / `slot_taken`: return to the Time step with the toast "That time has just been booked" / "Please choose another."
  - `res.confirmed` (free service): jump to Done.
  - Otherwise `res.booking` is the hold `{id, reference, starts_at, ends_at, amount_due_usd, discount_usd, price_usd, coupon_code, hold_expires_at}`. Tracking fires dataLayer `begin_checkout` and Pixel `InitiateCheckout`.

**Step 5: Payment / Review**
- Eyebrow "Review". H2 "Review Your Booking". Intro: "Please check the details below before continuing to payment."
- Summary list:
  - Session
  - Format ("Online, private video link" or "In person, …")
  - Your time
  - Saint Lucia time
  - Length
  - Reference
  - Total. When a coupon applies, the original price is struck through and "· {CODE} applied" follows.
- Hold notice: "This time is held for you for **m:ss**." This is a live countdown. When it reaches 0, the toast "Your hold expired" / "That time has just been released. Please choose another." appears and the wizard returns to Time.
- Line: "You'll be taken to secure checkout to complete your booking."
- AuthorizeNetCardForm with button label "Pay ${due} and confirm". It collects the billing address. See checkout.md for the card fields.
- Payment calls **`supabase.functions.invoke('consultation-pay', {body:{booking_id, opaqueData, cardholder_name, billing_address, threeDS}})`**. On success: dataLayer `purchase` and Pixel `Purchase`.
- Payment error: "Your payment didn't go through. Your time slot is held for a few more minutes — please try again."
- Footnote: "Card details go straight to our payment processor and never touch our servers."
- Button "Back to your details".

**Step 6: Confirmed**
- Icon CalendarCheck. H2 "Your Booking Is Confirmed".
- "We've sent a confirmation to **{email}**, including your joining link and a calendar invitation."
- "Your booking reference is **{ref}**. Keep this for your records."
- Summary:
  - Your time
  - Saint Lucia time
  - Payment ("${x} USD paid" or "Covered by your package")
  - Where
- ZoomJoinPanel (online sessions only):
  - Link ready: "Join your session", [Join on Zoom] [Copy link → "Copied"], the URL text, and "Open the link a few minutes early. The same link works for the whole session."
  - Link pending: "Your video room" / "Your join link is being prepared and will arrive by email shortly — it will also appear on this page."
  - When pending is false and there is no link: "This is an online session. Your link will be sent to you."
- Buttons: "Manage this booking" (→ /consultations/manage/{manage_token}) and "Explore the herbs" (→ /shop).
- Fine print: "Need to change your booking? You can reschedule or cancel using the link in your confirmation email."

### 4. Practical details
- Eyebrow: "Practical details". Three cards:
  - **Online:** "A private video link is emailed once your booking is confirmed. You will need a stable internet connection and somewhere quiet to sit."
  - **In person:** "At the Mount Kailash Rejuvenation Centre in Saint Lucia. Directions arrive with your confirmation. Bring any medication you are taking."
  - **Times and changes:** "All times are shown in your own timezone and confirmed in Saint Lucia time as well. Your confirmation carries a private link to move or cancel the session."

### 5. Practitioner note (shown when a bio exists)
Eyebrow "Your practitioner", then the name, the title in gold, and the bio quoted above.

### 6. FAQ: "Before you book"
Eyebrow "Questions". The items are static cards, not an accordion.
1. **How long is a private consultation with Priest Kailash?** Sessions run 30 to 45 minutes, one to one with Rt. Hon. Priest Kailash. The full 45 minutes is reserved for you, and a session that finishes early simply ends early.
2. **How much does a consultation cost?** A single private consultation is USD 300, which is 810 XCD at our standard rate. The five session package is USD 1,200, and a follow-on session inside an existing package takes no further payment. Payment is taken at the time of booking, which is what reserves the time in the calendar.
3. **Can I meet online instead of travelling to Saint Lucia?** Yes. Consultations are held either online or in person at the Mount Kailash Rejuvenation Centre in Saint Lucia. Online bookings receive a private video link by email once the booking is confirmed; in person bookings receive directions to the centre.
4. **When are consultations held?** Open times are published on this page as Priest Kailash releases them. Only times he has open appear in the calendar, so whatever you can select is genuinely available.
5. **Can I reschedule or cancel?** Yes. Every confirmation email contains a private link where you can move your session to another open time or cancel it, subject to the notice period stated on that page.
6. **Is this medical treatment?** No. A consultation is traditional herbal guidance rooted in decades of practice with Saint Lucia's mineral rich soil and its botanicals. It is not a substitute for diagnosis or treatment by a licensed medical practitioner.
7. **What do I need to have ready?** For an online session, a stable internet connection and somewhere quiet to sit. For an in person session at the centre, bring any medication you are taking. In both cases the booking form has space for anything you would like him to know beforehand.

Disclaimer (with a ShieldCheck icon): "Consultations are traditional herbal guidance and are not a substitute for diagnosis or treatment by a licensed medical practitioner. If you are pregnant, nursing, or taking prescribed medication, please say so during your session."

## Edge functions
- consultation-availability
- consultation-book
- consultation-pay
- consultation-manage (see consultations-manage-[token].md)
- Zoom meetings are created on the server side.

## Images
priest-kailash-host.webp, because practitioner.photo_url is null.

## Flags
- **Online vs in person.** FAQ 3 and the "In person" practical-details card promise in-person sessions, but every live service is online only.
- **Business Consultation price.** It is flagged price_needs_confirmation, yet it still shows $300 and takes payment.
- **Unused legacy settings.** consultation_settings holds legacy Calendly values (fee $150, 30 min) that the current wizard does not use.
- **No intake questions** are configured.
- **5-session package.** The package books only the first session. The remaining four use the free "Sessions 2–5" service, which matches on the purchase email.
