# /school/herbal-physician: Herbal Physician Certification (course page)

**Purpose:** a sales page for the Level 1 Herbal Physician course run by the Herbal School of Esoteric Knowledge (HSEK) / Mount Kailash School of Wellness Medicine. Every "Apply", "Enroll" and "Download" button opens an **external site**: https://herbalphysicianschoolmountkailash.netlify.app. Nothing is purchased on this site.

- **Source:** src/pages/HerbalPhysicianCourse.tsx and src/components/school/*
- **Components that exist but are not used on this page:** SchoolHero, CallingSection, CurriculumJourney, CourseStructure, CourseRequirements, InstructorGrid, AuthorityLogos, SchoolEnrollCTA
- **Styling:** standard light theme tokens; buttons use the `hero` / `heroSecondary` variants
- **Footer:** StoreFooter. It also uses RelatedLinks nodeId "school".

## SEO
- **title:** "Herbal Physician Certification | Mount Kailash School"
- **description:** "Train as a clinical herbal physician with Priest Kailash. 500+ graduates. Cohort-based certification in Caribbean clinical wellness medicine."
- **path:** /school/herbal-physician
- **breadcrumbs:** getBreadcrumbs("school")
- **JSON-LD Course:**
  - name: "Clinical Herbal Physician Certification"
  - description: "A cohort-based certification program training students as clinical herbal physicians in Caribbean wellness medicine, led by Rt. Hon. Priest Kailash K. Leonce. Over 500 herbal physicians trained."
  - provider: "Mount Kailash School of Wellness Medicine"
  - CourseInstance location: Soufrière, Saint Lucia
  - **BUG:** several fields still hold unfilled template placeholders: `courseMode: "{{online | onsite | blended}}"`, `courseWorkload: "{{e.g. PT12W …}}"` and `offers.price: "{{TUITION_PRICE}}"`.

## Data
None. All copy is hard-coded. SchoolVideoGallery queries `retreat_videos`, but it shows only the categories school/lecture. The live table has none, so **that section does not render**.

## Section order and verbatim copy

### 0. SchoolStickyHeader
- Fixed bar, 64px tall, rgba(15,40,30,.95). It appears once the page has scrolled past 500px.
- Text: "Herbal Physician Certification" / "Cohort starts March 2026 • 12 spots left"
- Button: "[12 Spots Left •] Apply Now", linking to the external site.

### 1. CourseDetailHero
- **Breadcrumb:** Home › "Herbal Physician Course Level 1"
- **Main column (2/3):**
  - Image from `https://schools.mountkailashslu.com/wp-content/uploads/2024/09/herbal-physician-course-thumbnail.jpg`, alt "Herbal Physician Course Level 1". It is a hot-linked external WordPress image and hides itself if it fails to load.
  - Chips: "Level 1 (C5)" · "Next Cohort: March 2026"
  - H1: **"Herbal Physician Certification Course — Mount Kailash School of Wellness Medicine"**
  - Sub: "Admittance by Application Only • 50 Students Per Cohort"
  - Stats: "Intermediate Level" · "14+ Enrolled" · "Lifetime Access" · "Certificate of Completion"
  - Callout (ShieldCheck icon): "We review each application to ensure cohort quality and diverse global representation. Limited to 50 students per cohort."
  - H2 "About This Course":
    - "Learn how to effectively use laboratory equipment, examine patients, identify herbs in the wild, and formulate herbal products. This comprehensive program covers all aspects of herbal medicine from traditional wisdom to modern scientific practice."
    - "The Level 1 Herbal Physician Course is a comprehensive program that blends the knowledge of traditional medicine, esoteric herbs, and astrology with modern scientific approaches to health and healing. Delivered in two parts—online theory followed by an immersive in-person practical in Saint Lucia—this program prepares you for a career as a certified herbal physician."
- **Sticky sidebar card:**
  - "Full Program": **$7,400**, with $8,300 struck through
  - "Save $900 — Pay in Full" / "or from $2,075/mo"
  - Buttons:
    - "Apply Now" links to the external site.
    - "Speak to Admissions" opens WhatsApp wa.me/13059429407 with the message "Hello, I'm interested in enrolling in the Herbal Physician Course Level 1. Could I speak with admissions?"
  - "This course includes:"
    - Live online sessions with recordings
    - 10-day in-person practical in St. Lucia
    - Accommodation included in Part 2
    - All course materials provided digitally
    - Comprehensive final examination
    - Level 1 Herbal Physician certification
  - "Instructors": Rt Hon Priest Kailash K Leonce / Goddess Ronda Itopia Archer
- **Mobile bottom bar:** "Starting at $2,075" / "4 payment plans available", with an [Enroll Now] button linking to the external site.

### 2. DirectAnswer
- Q: "How do you become a clinical herbal physician?"
- A: "At Mount Kailash, you become a clinical herbal physician by completing a cohort-based certification program led by Rt. Hon. Priest Kailash K. Leonce. The blended curriculum covers Caribbean materia medica, formulation, case-taking and supervised clinical hours at the Soufrière estate, preparing graduates to consult and formulate within their own community's legal scope of practice."

### 3. TransformationPromise: "What You Will Be Able to Do"
Six tiles:
- Use laboratory equipment effectively
- Examine patients professionally
- Identify herbs in the wild
- Formulate herbal products
- Diagnose using anatomical systems
- Start your own herbal practice

### 4. CurriculumAccordion: "Full Curriculum"
Multi-open accordion. Each module header shows a number badge, the title and "{n} items". Each lesson shows a type icon, the title and its type label (Recording / Quiz / Assignment / Notes).

**"Part 1 — Online Theory" (20 modules · 50 items)**
1. Orientation: Welcome to HSEK (Recording); Course Overview & Expectations (Recording); Learning Platform Guide (Notes)
2. Academic English for the Herbal Physician: Academic Writing Foundations (R); Scientific Terminology (R); English Proficiency Assessment (Quiz)
3. Research Skills & Methodology: Introduction to Research Methods (R); Literature Review Techniques (R); Research Proposal Assignment (Assignment)
4. History of Herbal Medicine: Ancient Healing Traditions (R); African Diaspora & Caribbean Roots (R); Modern Herbal Renaissance (R); History Assessment (Q)
5. Ethnobotany I & Pharmacognosy: Introduction to Ethnobotany (R); Plant Classification Systems (R); Caribbean Medicinal Flora (R); Pharmacognosy Fundamentals (R); Field Identification Techniques (R); Ethnobotany Assessment (Q)
6. Philosophy & Principles of Herbal Medicine: Holistic Healing Philosophy (R); Principles of Herbal Practice (R)
7. Histology: Cell & Tissue Biology (R); Histology Quiz (Q)
8. Human Anatomy: Structural Anatomy Systems (R); Anatomy Assessment (Q)
9. Embryology: Human Development Stages (R); Embryological Foundations (R); Embryology Quiz (Q)
10. Biochemistry & Nutrition: Biochemical Processes in Healing (R); Nutritional Science for Herbalists (R)
11. Physiology: Body Systems & Function (R); Physiology Assessment (Q)
12. Phytochemistry: Plant Chemistry & Active Compounds (R); Phytochemistry Quiz (Q)
13. Pathophysiology: Disease Mechanisms & Herbal Interventions (R); Pathophysiology Quiz (Q)
14. Pharmacology: Drug-Herb Interactions (R); Pharmacological Principles (R)
15. Astronomy for the Herbal Physician: Celestial Cycles & Plant Harvesting (R); Lunar Phases in Traditional Medicine (R); Planetary Influences on Health (R); Seasonal Healing Calendars (R); Astronomy Assessment (Q)
16. Phytotherapy: The Elderly & Children: Safe Herbal Practice for Vulnerable Groups (R); Dosage Adjustments & Considerations (R)
17. Toxicity, Contraindications & Safety: Identifying Toxic Plants (R); Safety Protocols in Herbal Practice (R)
18. Herbal Actions & Materia Medica: Classification of Herbal Actions (R); Caribbean Materia Medica (R)
19. Legal Framework: Regulatory Environment for Herbal Practice (R); Product Registration & Compliance (R); Legal Framework Assessment (Q)
20. Comprehensive Examination — Part 1: Written Comprehensive Exam (Q)

**"Part 2 — In-Person Practical" (3 modules · 10 items)**
1. In-Person Practical Training: Laboratory Equipment & Techniques; Patient Examination Methods; Wild Herb Identification Field Trip; Herbal Product Formulation Workshop; Manufacturing & Labelling Practical; Clinical Case Studies; Wellness Medicine Walk with Priest Kailash (all labelled Recording)
2. Research Proposal: Research Proposal Submission (A); Proposal Defence (A)
3. Comprehensive Examination — Part 2: Practical Comprehensive Exam (Q)

### 5. StudentWorkSamples: "What You'll Create"
- Sub: "Real deliverables from real students. Here's a preview of the work you'll produce during the program."
- Cards (tag / title / text):
  - Clinical Skills / **Patient Protocol**: "An anonymised herbal treatment plan demonstrating patient assessment, herb selection, dosage, and follow-up scheduling."
  - Lab Practical / **Formulation Recipe**: "A complete tincture preparation document including herb ratios, maceration times, quality control notes, and labelling."
  - Entrepreneurship / **Business Plan**: "A clinic launch strategy from a recent graduate—covering market analysis, service menu, pricing, and first-year projections."
- Button "Download Sample Curriculum" links to the external site. It does not download a file.

### 6. LeadInstructorFeature: "Meet Your Lead Instructors"
No photos; each instructor has an initials avatar.
- **PK**, chip "Lead Instructor": **Rt Hon Priest Kailash K Leonce**, "Grand Master Herbal Physician & Founder, HSEK"
  - Stats: "21+ Years" Clinical Practice; "500+" Herbalists Trained
  - Quote: "Western medicine treats symptoms. Wellness medicine addresses terrain—the cellular environment where disease takes root. We don't fight the body; we restore its intelligence."
- **RA**: **Goddess Ronda Itopia Archer**, "Co-founder & Academic Coordinator, HSEK"
  - "Co-founder of the Herbal School of Esoteric Knowledge and an instrumental force behind the school's curriculum development and academic coordination. She ensures the highest standards of education and student support throughout the program."

### 7. CareerOutcomes: "Career Outcomes & Income Potential"
- Sub: "A Level 1 Herbal Physician certification opens doors across wellness, education, manufacturing, and integrative healthcare."
- Tiers:
  - 0–2 years · **New Practitioner** · $45k–$65k/year: "Build your client base, work in wellness centres, assist established physicians."
  - 3–5 years · **Established Physician** (featured ring) · $75k–$120k/year: "Run a private practice, launch product lines, offer consulting to brands."
  - 5+ years · **Master Practitioner** · $150k+/year: "International consulting, teach at institutions, formulate proprietary lines."
- Footnotes: "Based on 2024 graduate survey of 500+ alumni" / "Results vary by location, dedication, and market conditions."

### 8. PaymentCalculator: "Investment & Payment Plans"
- Sub: "Choose the plan that works for you. No credit check required."
- Radio rows:
  - **Pay in Full** [BEST VALUE]: "One-time payment today", ~~$8,300~~ $7,400, "Save $900"
  - **2 Payments**: "$4,000 today, then $4,000 in 30 days", ~~$8,300~~ $4,000, "Save $300"
  - **3 Payments**: "$2,766.67 today, then 2 monthly payments", $2,766.67
  - **4 Payments** [MOST FLEXIBLE]: "$2,075 today, then 3 monthly payments", $2,075
- Total box: "Total program cost" with ${total} and the plan's schedule.
- Button "Enroll Now — ${perPayment}[/mo]" links to the external site.
- Fine print: "Payment plans available for all options. No credit check required."
- Note: the /pay/:planId payment-plan page exists separately (see pay-[planId].md).

### 9. SchoolVideoGallery (hidden while there is no data)
- Would show H2 "School Videos" and "Watch lectures, demonstrations, and student experiences from our herbal medicine programs."
- Tabs: All / School / Lectures / Other

### 10. GraduationSection: "Graduation & Certification"
- "Upon successful completion, you receive the **Level 1 Herbal Physician Certification** from the Herbal School of Esoteric Knowledge."
- "Requirements for graduation:"
  - Successful completion of all quizzes and assignments
  - Passing grade on Comprehensive Examination Part 1 (written)
  - Full attendance of the 10-day in-person practical (Part 2)
  - Passing grade on Comprehensive Examination Part 2 (practical)
  - Submission and defence of Research Proposal

### 11. SchoolFAQ: "Frequently Asked Questions"
- Sub: "Everything you need to know before applying."
- Custom accordion with a plus icon that rotates 45°; the open item gets a gold left border.
  1. **Is this certification recognized?** The Level 1 Herbal Physician Certification is issued by the Herbal School of Esoteric Knowledge (HSEK), an institution with over 21 years of practice. While herbal medicine regulation varies by country, our graduates practice in the Caribbean, United States, United Kingdom, Canada, and across Africa. The curriculum aligns with international standards in ethnobotany, phytotherapy, and traditional medicine. We recommend checking your local jurisdiction's requirements for herbal practice.
  2. **Do I need prior experience?** No prior experience is required. The program is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone passionate about plant medicine. Phase 1 covers foundational subjects—history, academic English, and research methodology—before advancing to sciences and herbal mastery. We welcome students from all walks of life.
  3. **What if I can't attend the in-person portion?** We understand travel requires planning. If you cannot attend the scheduled Part 2 immersion, you may defer to the next available cohort at no additional cost. Part 2 dates are offered multiple times per year. Contact admissions to arrange a reschedule—your Part 1 completion never expires.
  4. **Are there payment plans?** Yes. We offer four flexible payment options: Pay in Full ($7,400—save $900), 2 Payments of $4,000, 3 Payments of $2,766.67, or 4 Payments of $2,075. No credit check is required and all plans are interest-free. Payment plans are available for every student upon enrollment.
  5. **What's the time commitment?** Part 1 (Online) requires approximately 10–15 hours per week, including live Wednesday sessions (90 minutes), Sunday presentations, and self-paced study. All sessions are recorded for flexible review. Part 2 (In-Person) is a full-time 10-day immersion at our campus in Marc, Castries, Saint Lucia.
  6. **Is there a refund policy?** We offer a 30-day refund for the online portion (Part 1) if the program isn't the right fit. The Part 2 immersion deposit is non-refundable, as it secures your accommodation and materials. You may, however, defer your Part 2 attendance to a future cohort. Full refund terms are provided upon enrollment.
- No FAQPage JSON-LD is emitted for this section.

### 12. EnrollmentCTA (bg primary / forest)
- H2 "Begin Your Journey as a Herbal Physician"
- Quote: "Come learn to heal yourself that you can heal others."
- "**$8,300** | March 2026"
- Buttons "Enroll Now →" and "Download Brochure". Both link to the external site.

### 13. RelatedLinks ("school") and 14. StoreFooter

## Images
- The hot-linked external course thumbnail (schools.mountkailashslu.com). No local assets are used.
- Unused school assets: school-faculty-ceremony.webp and pillar-school.webp (the latter is used on the homepage).

## Flags
- **Stale cohort:** the page still advertises "March 2026", which has passed (today is 2026-12-14), along with "12 spots left".
- **Placeholder JSON-LD:** courseMode, courseWorkload and price still hold template placeholders.
- **Price mismatch:** EnrollmentCTA shows $8,300, the sidebar shows $7,400, and the 2-payment plan totals $8,000.
- **Unverified claims:** "500+ Herbalists Trained" / "500+ alumni" sit beside "14+ Enrolled"; the income figures are also unverified.
- **Location mismatch:** the FAQ puts the campus in "Marc, Castries", while DirectAnswer and the schema say Soufrière.
- **WhatsApp number:** hard-coded to 13059429407.
- **External funnel:** the whole funnel is on an external Netlify site. The brochure and sample-curriculum buttons download nothing.
