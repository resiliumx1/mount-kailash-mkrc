/**
 * Herbal Physician School content, from docs/content/web/school.md + pages/school-herbal-physician.md.
 * Where sources disagree (cohort dates, length of the in-person part, refunds, alumni counts, income,
 * recognition) we follow the main site or stay vague. Unverified stats and stock testimonials are left out.
 */
import { palette, type Palette } from "./colour";
import { site } from "@shared/lib/site";

/** Where every "Apply" button goes: the application form in the prospectus (no payment is taken there). */
export const APPLY_TO = "/school/herbal-physician#apply";
export const BROCHURE_URL = "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-herbal-physician-brochure.pdf";
export const ADMISSIONS = site.whatsappLink("Hello, I'm interested in enrolling in the Herbal Physician Course Level 1. Could I speak with admissions?");
/** One set of facts, used by both school pages. Sources disagree on dates, class size and length, so these stay "on enquiry". */
export const COHORT = "Next intake and class size confirmed on enquiry";
export const LENGTH = "Programme length and practical dates confirmed on enquiry";

export const SCHOOL_NAME = "Herbal School of Esoteric Knowledge";
export const CREDENTIAL = "Level 1 Herbal Physician Certification";

/** Subject families: each wears its own label colour in the prospectus. */
export const FAMILY: Record<string, { label: string; c: Palette }> = {
  found: { label: "Foundations", c: palette("#C8571B") },
  plant: { label: "Plant sciences", c: palette("#2F7D3A") },
  body: { label: "Body sciences", c: palette("#3567B5") },
  clinic: { label: "Clinical practice & safety", c: palette("#B83A6F") },
  sky: { label: "Esoteric & celestial", c: palette("#6A4BA8") },
  law: { label: "Law & business", c: palette("#A87A0C") },
  exam: { label: "Examinations", c: palette("#193325", 0.12) },
};

export type Module = { n: number; title: string; fam: keyof typeof FAMILY; lessons: string[] };

export const PART1: Module[] = [
  { n: 1, title: "Orientation", fam: "found", lessons: ["Welcome to HSEK", "Course overview & expectations", "Learning platform guide"] },
  { n: 2, title: "Academic English for the Herbal Physician", fam: "found", lessons: ["Academic writing foundations", "Scientific terminology", "English proficiency assessment"] },
  { n: 3, title: "Research Skills & Methodology", fam: "found", lessons: ["Introduction to research methods", "Literature review techniques", "Research proposal assignment"] },
  { n: 4, title: "History of Herbal Medicine", fam: "found", lessons: ["Ancient healing traditions", "African diaspora & Caribbean roots", "Modern herbal renaissance", "History assessment"] },
  { n: 5, title: "Ethnobotany I & Pharmacognosy", fam: "plant", lessons: ["Introduction to ethnobotany", "Plant classification systems", "Caribbean medicinal flora", "Pharmacognosy fundamentals", "Field identification techniques", "Ethnobotany assessment"] },
  { n: 6, title: "Philosophy & Principles of Herbal Medicine", fam: "found", lessons: ["Holistic healing philosophy", "Principles of herbal practice"] },
  { n: 7, title: "Histology", fam: "body", lessons: ["Cell & tissue biology", "Histology quiz"] },
  { n: 8, title: "Human Anatomy", fam: "body", lessons: ["Structural anatomy systems", "Anatomy assessment"] },
  { n: 9, title: "Embryology", fam: "body", lessons: ["Human development stages", "Embryological foundations", "Embryology quiz"] },
  { n: 10, title: "Biochemistry & Nutrition", fam: "body", lessons: ["Biochemical processes in healing", "Nutritional science for herbalists"] },
  { n: 11, title: "Physiology", fam: "body", lessons: ["Body systems & function", "Physiology assessment"] },
  { n: 12, title: "Phytochemistry", fam: "plant", lessons: ["Plant chemistry & active compounds", "Phytochemistry quiz"] },
  { n: 13, title: "Pathophysiology", fam: "body", lessons: ["Disease mechanisms & herbal interventions", "Pathophysiology quiz"] },
  { n: 14, title: "Pharmacology", fam: "clinic", lessons: ["Drug–herb interactions", "Pharmacological principles"] },
  { n: 15, title: "Astronomy for the Herbal Physician", fam: "sky", lessons: ["Celestial cycles & plant harvesting", "Lunar phases in traditional medicine", "Planetary influences on health", "Seasonal healing calendars", "Astronomy assessment"] },
  { n: 16, title: "Phytotherapy: the Elderly & Children", fam: "clinic", lessons: ["Safe herbal practice for vulnerable groups", "Dosage adjustments & considerations"] },
  { n: 17, title: "Toxicity, Contraindications & Safety", fam: "clinic", lessons: ["Identifying toxic plants", "Safety protocols in herbal practice"] },
  { n: 18, title: "Herbal Actions & Materia Medica", fam: "plant", lessons: ["Classification of herbal actions", "Caribbean materia medica"] },
  { n: 19, title: "Legal Framework", fam: "law", lessons: ["Regulatory environment for herbal practice", "Product registration & compliance", "Legal framework assessment"] },
  { n: 20, title: "Comprehensive Examination, Part 1", fam: "exam", lessons: ["Written comprehensive exam"] },
];
export const PART2: Module[] = [
  { n: 1, title: "In-Person Practical Training", fam: "clinic", lessons: ["Laboratory equipment & techniques", "Patient examination methods", "Wild herb identification field trip", "Herbal product formulation workshop", "Manufacturing & labelling practical", "Clinical case studies", "Wellness medicine walk with Priest Kailash"] },
  { n: 2, title: "Research Proposal", fam: "found", lessons: ["Research proposal submission", "Proposal defence"] },
  { n: 3, title: "Comprehensive Examination, Part 2", fam: "exam", lessons: ["Practical comprehensive exam"] },
];

export const OUTCOMES = [
  "Use laboratory equipment effectively",
  "Examine patients professionally",
  "Identify herbs in the wild",
  "Formulate herbal products",
  "Diagnose using anatomical systems",
  "Start your own herbal practice",
];

export const INCLUDES = [
  "Live online sessions with recordings",
  "In-person practical in Saint Lucia",
  "Accommodation and meals included in Part 2",
  "All course materials provided digitally",
  "Comprehensive final examination",
  CREDENTIAL,
];

export const GRADUATION = [
  "Successful completion of all quizzes and assignments",
  "Passing grade on Comprehensive Examination Part 1 (written)",
  "Full attendance of the in-person practical (Part 2)",
  "Passing grade on Comprehensive Examination Part 2 (practical)",
  "Submission and defence of a research proposal",
];

export const CREATE = [
  { tag: "Clinical skills", title: "Patient protocol", body: "An anonymised herbal treatment plan demonstrating patient assessment, herb selection, dosage, and follow-up scheduling.", c: palette("#B83A6F") },
  { tag: "Lab practical", title: "Formulation recipe", body: "A complete tincture preparation document including herb ratios, maceration times, quality control notes, and labelling.", c: palette("#2F7D3A") },
  { tag: "Entrepreneurship", title: "Business plan", body: "A clinic launch strategy covering market analysis, service menu, pricing, and first-year projections.", c: palette("#A87A0C") },
];

export const REQUIREMENTS = [
  { t: "The New Herbal Manual", s: "Rt. Hon. Priest Kailash K. Leonce" },
  { t: "Medical Herbalism", s: "David Hoffmann" },
  { t: "PPE, lab coat and scrubs", s: "For the practical in Saint Lucia" },
  { t: "A willing heart", s: "And love for self, Creator and creation" },
];

export const PRACTICAL_TOPICS = [
  "Orientation and exploring Mount Kailash",
  "Fasting and its health benefits",
  "Vitals and physical examination",
  "Materia medica and herbal actions",
  "Herbal modalities: poultices, steams, baths",
  "Herbal products, from bench to bottle",
  "Ethnobotany II in the mountains and forest",
  "Reasoning with Priest Kailash, microscopy",
  "Revision and final practical exam",
];

export const LIST_PRICE = 8300;
export type Plan = { id: string; name: string; per: number; count: number; note: string; badge?: string; total: number };
export const PLANS: Plan[] = [
  { id: "full", name: "Pay in full", per: 7400, count: 1, total: 7400, note: "One payment. Save $900.", badge: "Best value" },
  { id: "two", name: "2 payments", per: 4000, count: 2, total: 8000, note: "Today, then 30 days later. Save $300." },
  { id: "three", name: "3 payments", per: 2766.67, count: 3, total: 8300, note: "Today, then 2 monthly payments." },
  { id: "four", name: "4 payments", per: 2075, count: 4, total: 8300, note: "Today, then 3 further instalments.", badge: "Most flexible" },
];
export const money = (n: number) => "US$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const FAQ = [
  { q: "Is this certification recognised?", a: "The Level 1 Herbal Physician Certification is issued by the Herbal School of Esoteric Knowledge (HSEK). Herbal medicine regulation varies by country, so we recommend checking your own jurisdiction's requirements for herbal practice before you apply." },
  { q: "Do I need prior experience?", a: "No prior experience is required. The programme is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone passionate about plant medicine. Part 1 starts with foundations (history, academic English, research methods) before moving into the sciences and herbal practice." },
  { q: "What's the time commitment?", a: "Part 1 is online: live Zoom sessions on Wednesdays (90 minutes), graded presentations on Sundays, and self-paced study. All classes are recorded. Part 2 is a full-time, in-person practical at Mount Kailash in Saint Lucia. Exact dates and length for each cohort are confirmed by admissions." },
  { q: "What if I can't attend the in-person part?", a: "Speak to admissions. Students who cannot attend the scheduled practical can arrange to join a later cohort." },
  { q: "Are there payment plans?", a: "Yes, four: pay in full (US$7,400, saving US$900), 2 payments of US$4,000, 3 payments of US$2,766.67, or 4 payments of US$2,075. No credit check and no interest. Fees are confirmed in writing by admissions, and no payment is taken until your application is accepted." },
  { q: "What is the refund policy?", a: "Refund and transfer terms are set out in writing when you enrol. Ask admissions before you pay if you'd like to see them first." },
  { q: "When does the next cohort start, and how long is the programme?", a: "Admission is by application only. The next intake date, class size, programme length and practical dates are confirmed by admissions when you enquire, so you have them in writing before you pay anything." },
];

export const FACULTY = [
  { name: "Rt. Hon. Priest Kailash K. Leonce", role: "Lead instructor · Grand Master Herbal Physician & founder, HSEK", bio: "Founder of Mount Kailash Rejuvenation Centre and of the Herbal School of Esoteric Knowledge. He leads the teaching online and the practical in Saint Lucia.", img: "https://mountkailashslu.com/assets/priest-kailash-host-CrD5Lj45.webp" },
  { name: "Goddess Ronda Itopia Archer", role: "Co-founder & academic coordinator, HSEK", bio: "Co-founder of the Herbal School of Esoteric Knowledge and an instrumental force behind the school's curriculum development and academic coordination.", img: "https://mountkailashslu.com/assets/goddess-itopia-Bt_qLXnE.webp" },
];

/** The ascent (variant B): five stages, from the school's own "base camp" journey. No month labels: lengths differ between sources. */
export const STAGES = [
  { k: "Base camp 1", t: "The foundation", line: "Before you heal others, understand the lineage of healing.", subjects: ["History & philosophy of herbal medicine", "Research skills for practitioners", "Academic English for herbalists"], c: palette("#C8571B"), mode: "Online" },
  { k: "Base camp 2", t: "The wisdom of plants", line: "Learn the language of plants and they will teach you their secrets.", subjects: ["Ethnobotany & cultural plant medicine", "Pharmacognosy & phytochemistry", "Herb identification in the field"], c: palette("#2F7D3A"), mode: "Online" },
  { k: "Base camp 3", t: "The science", line: "Master the body's blueprint to heal with precision.", subjects: ["Anatomy & physiology", "Biochemistry & nutrition", "Pathophysiology & disease processes"], c: palette("#3567B5"), mode: "Online" },
  { k: "Base camp 4", t: "Clinical practice", line: "Theory meets practice: begin treating with confidence.", subjects: ["Pharmacology & toxicology", "Treatment protocols & case studies", "Special populations & safety"], c: palette("#B83A6F"), mode: "Online" },
  { k: "The summit", t: "Saint Lucia", line: "This is where you become a Herbal Physician.", subjects: ["Hands-on herb harvesting & identification", "Patient consultations", "Final certification & ceremony"], c: palette("#E2B52C", 0.26), mode: "In person" },
];
