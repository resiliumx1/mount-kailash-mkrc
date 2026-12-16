/** Herbal Physician School content. Facts follow the main site (mountkailashslu.com/school/herbal-physician);
 * where sources disagree (dates, cohort size, immersion length, refunds) copy stays vague on purpose. */
export const SCHOOL = {
  credential: "Level 1 Herbal Physician Certification",
  issuer: "Herbal School of Esoteric Knowledge (HSEK)",
  school: "Mount Kailash School of Wellness Medicine",
  nextCohort: "Dates on enquiry",
  listPrice: 8300,
  part1: 3900,
  part2: 4400,
  admissionsWhatsApp: "13059429407",
  admissionsMsg: "Hello, I'm interested in enrolling in the Herbal Physician Course Level 1. Could I speak with admissions?",
  brochure: "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-herbal-physician-brochure.pdf",
  /** One line used everywhere the school states intake, class size, length or fees (review K1). */
  facts: "Next intake, class size and fees confirmed on enquiry.",
  length: "Part 1 online, then a full-time in-person practical in Saint Lucia; exact length confirmed on enquiry.",
};
export const admissionsLink = () => `https://wa.me/${SCHOOL.admissionsWhatsApp}?text=${encodeURIComponent(SCHOOL.admissionsMsg)}`;

export type Lesson = [string, "Recording" | "Quiz" | "Assignment" | "Notes"];
export const PART1: { t: string; l: Lesson[] }[] = [
  { t: "Orientation", l: [["Welcome to HSEK", "Recording"], ["Course Overview & Expectations", "Recording"], ["Learning Platform Guide", "Notes"]] },
  { t: "Academic English for the Herbal Physician", l: [["Academic Writing Foundations", "Recording"], ["Scientific Terminology", "Recording"], ["English Proficiency Assessment", "Quiz"]] },
  { t: "Research Skills & Methodology", l: [["Introduction to Research Methods", "Recording"], ["Literature Review Techniques", "Recording"], ["Research Proposal Assignment", "Assignment"]] },
  { t: "History of Herbal Medicine", l: [["Ancient Healing Traditions", "Recording"], ["African Diaspora & Caribbean Roots", "Recording"], ["Modern Herbal Renaissance", "Recording"], ["History Assessment", "Quiz"]] },
  { t: "Ethnobotany I & Pharmacognosy", l: [["Introduction to Ethnobotany", "Recording"], ["Plant Classification Systems", "Recording"], ["Caribbean Medicinal Flora", "Recording"], ["Pharmacognosy Fundamentals", "Recording"], ["Field Identification Techniques", "Recording"], ["Ethnobotany Assessment", "Quiz"]] },
  { t: "Philosophy & Principles of Herbal Medicine", l: [["Holistic Healing Philosophy", "Recording"], ["Principles of Herbal Practice", "Recording"]] },
  { t: "Histology", l: [["Cell & Tissue Biology", "Recording"], ["Histology Quiz", "Quiz"]] },
  { t: "Human Anatomy", l: [["Structural Anatomy Systems", "Recording"], ["Anatomy Assessment", "Quiz"]] },
  { t: "Embryology", l: [["Human Development Stages", "Recording"], ["Embryological Foundations", "Recording"], ["Embryology Quiz", "Quiz"]] },
  { t: "Biochemistry & Nutrition", l: [["Biochemical Processes in Healing", "Recording"], ["Nutritional Science for Herbalists", "Recording"]] },
  { t: "Physiology", l: [["Body Systems & Function", "Recording"], ["Physiology Assessment", "Quiz"]] },
  { t: "Phytochemistry", l: [["Plant Chemistry & Active Compounds", "Recording"], ["Phytochemistry Quiz", "Quiz"]] },
  { t: "Pathophysiology", l: [["Disease Mechanisms & Herbal Interventions", "Recording"], ["Pathophysiology Quiz", "Quiz"]] },
  { t: "Pharmacology", l: [["Drug-Herb Interactions", "Recording"], ["Pharmacological Principles", "Recording"]] },
  { t: "Astronomy for the Herbal Physician", l: [["Celestial Cycles & Plant Harvesting", "Recording"], ["Lunar Phases in Traditional Medicine", "Recording"], ["Planetary Influences on Health", "Recording"], ["Seasonal Healing Calendars", "Recording"], ["Astronomy Assessment", "Quiz"]] },
  { t: "Phytotherapy: The Elderly & Children", l: [["Safe Herbal Practice for Vulnerable Groups", "Recording"], ["Dosage Adjustments & Considerations", "Recording"]] },
  { t: "Toxicity, Contraindications & Safety", l: [["Identifying Toxic Plants", "Recording"], ["Safety Protocols in Herbal Practice", "Recording"]] },
  { t: "Herbal Actions & Materia Medica", l: [["Classification of Herbal Actions", "Recording"], ["Caribbean Materia Medica", "Recording"]] },
  { t: "Legal Framework", l: [["Regulatory Environment for Herbal Practice", "Recording"], ["Product Registration & Compliance", "Recording"], ["Legal Framework Assessment", "Quiz"]] },
  { t: "Comprehensive Examination — Part 1", l: [["Written Comprehensive Exam", "Quiz"]] },
];
export const PART2: { t: string; l: Lesson[] }[] = [
  { t: "In-Person Practical Training", l: [["Laboratory Equipment & Techniques", "Recording"], ["Patient Examination Methods", "Recording"], ["Wild Herb Identification Field Trip", "Recording"], ["Herbal Product Formulation Workshop", "Recording"], ["Manufacturing & Labelling Practical", "Recording"], ["Clinical Case Studies", "Recording"], ["Wellness Medicine Walk with Priest Kailash", "Recording"]] },
  { t: "Research Proposal", l: [["Research Proposal Submission", "Assignment"], ["Proposal Defence", "Assignment"]] },
  { t: "Comprehensive Examination — Part 2", l: [["Practical Comprehensive Exam", "Quiz"]] },
];

/** Story chapters for the circle variant: the 20 online modules grouped by theme, then the mountain. */
export const CHAPTERS: { n: string; t: string; it: string; mods: number[]; line: string }[] = [
  { n: "I", t: "The", it: "lineage", mods: [0, 1, 2, 3, 5], line: "Before you heal others, understand where healing comes from: the history, the philosophy, and how to read and write about it well." },
  { n: "II", t: "The language of", it: "plants", mods: [4, 11, 17], line: "Ethnobotany, pharmacognosy, plant chemistry and the Caribbean materia medica. The herbs stop being names and start being neighbours." },
  { n: "III", t: "The", it: "body", mods: [6, 7, 8, 9, 10, 12, 13], line: "Cells, anatomy, embryology, biochemistry, physiology, disease and pharmacology: the map you need before you treat anyone." },
  { n: "IV", t: "The sky and the", it: "law", mods: [14, 15, 16, 18], line: "Lunar cycles and harvesting, care for elders and children, toxicity and safety, and the legal ground a practice stands on." },
];

export const WEEK = [
  { d: "Mon", t: "Self-paced", b: "Recordings and reading" },
  { d: "Tue", t: "Self-paced", b: "Notes and quizzes" },
  { d: "Wed", t: "Live session", b: "90 minutes on Zoom with the faculty", live: true },
  { d: "Thu", t: "Self-paced", b: "Assignments" },
  { d: "Fri", t: "Self-paced", b: "Study circle" },
  { d: "Sat", t: "Prepare", b: "Presentation work" },
  { d: "Sun", t: "Presentations", b: "Graded, in front of the cohort", live: true },
];

export const MOUNTAIN = [
  { t: "Arriving", b: "Orientation, a walk of the land at Mount Kailash, and getting to know each other." },
  { t: "Fasting", b: "Fasting and its health benefits, with reflection." },
  { t: "Materia medica", b: "Herbal actions, vitals and physical examination, food that supports wellness." },
  { t: "Herbal products", b: "Daily hands-on sessions making remedies: poultices, steams, herbal baths." },
  { t: "Ethnobotany II", b: "Out into St Lucia's mountains and forest to meet native plants." },
  { t: "Reasoning", b: "Reasoning with Priest Kailash, and microscopy." },
  { t: "The exam", b: "Revision, then the practical comprehensive examination." },
];

export const CAN_DO = ["Use laboratory equipment effectively", "Examine patients professionally", "Identify herbs in the wild", "Formulate herbal products", "Diagnose using anatomical systems", "Start your own herbal practice"];

export const CREATE = [
  { tag: "Clinical skills", t: "Patient protocol", b: "An anonymised herbal treatment plan demonstrating patient assessment, herb selection, dosage, and follow-up scheduling." },
  { tag: "Lab practical", t: "Formulation recipe", b: "A complete tincture preparation document including herb ratios, maceration times, quality control notes, and labelling." },
  { tag: "Entrepreneurship", t: "Business plan", b: "A clinic launch strategy covering market analysis, service menu, pricing, and first-year projections." },
];

export const GRAD = [
  "Successful completion of all quizzes and assignments",
  "Passing grade on Comprehensive Examination Part 1 (written)",
  "Full attendance of the in-person practical (Part 2)",
  "Passing grade on Comprehensive Examination Part 2 (practical)",
  "Submission and defence of a research proposal",
];

export const LEADS = [
  { name: "Rt. Hon. Priest Kailash K. Leonce", role: "Grand Master Herbal Physician & Founder, HSEK", tag: "Lead instructor", initials: "PK",
    quote: "" },
  { name: "Goddess Ronda Itopia Archer", role: "Co-founder & Academic Coordinator, HSEK", tag: "Academic coordinator", initials: "RA",
    quote: "Co-founder of the Herbal School of Esoteric Knowledge and an instrumental force behind the school's curriculum development and academic coordination." },
];
/** Wider faculty as listed by the school's own site and brochure. */
export const FACULTY = [
  { name: "Dr. Marcel Archer-Thomas", cred: "Doctor of Education", note: "Lecturer at the school; facilitator at UWI Global Campus" },
  { name: "Ras Dr. Wayne A. Rose", cred: "PhD, African Diaspora History", note: "Lecturer, Morgan State University" },
  { name: "Hon. Priest T.O.N. Isaac", cred: "Archaeoastronomer and author", note: "University lecturer, Antigua and Barbuda" },
  { name: "Dr. Bobby Price", cred: "Doctor of Pharmacy", note: "Leads the pharmacology course; plant-based nutritionist" },
  { name: "Ing. Verne Edward Emmanuel", cred: "Chemical engineer", note: "Director, Saint Lucia Bureau of Standards" },
  { name: "Dylan Norbert-Inglis", cred: "Legal consultant", note: "Called to the Saint Lucian Bar, 2011" },
  { name: "Karl M. Augustine", cred: "Forest engineer", note: "Sustainable land management and the green economy" },
  { name: "Dr. Stephen King", cred: "Pathologist, OBE", note: "Fellow, Royal College of Physicians of Canada" },
];

export const PLANS = [
  { id: "full", t: "Pay in full", n: 1, each: 7400, total: 7400, note: "One payment at enrolment", tag: "Best value", save: 900 },
  { id: "two", t: "2 payments", n: 2, each: 4000, total: 8000, note: "Today, then 30 days later", save: 300 },
  { id: "three", t: "3 payments", n: 3, each: 2766.67, total: 8300, note: "Today, then 2 monthly payments" },
  { id: "four", t: "4 payments", n: 4, each: 2075, total: 8300, note: "Today, then 3 further payments", tag: "Most flexible" },
];

export const SCHOOL_FAQ = [
  { q: "Who issues the certification?", a: "The Level 1 Herbal Physician Certification is issued by the Herbal School of Esoteric Knowledge (HSEK) at Mount Kailash. Herbal medicine regulation varies by country, so check your own jurisdiction's requirements for herbal practice." },
  { q: "Do I need prior experience?", a: "No prior experience is required. The programme is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone passionate about plant medicine. Part 1 begins with history, academic English and research methods before moving into the sciences." },
  { q: "What's the time commitment?", a: "Part 1 (online) is roughly 10–15 hours a week, including a live 90-minute session every Wednesday, graded presentations on Sundays, and self-paced study. Sessions are recorded. Part 2 is a full-time, in-person practical at Mount Kailash in Saint Lucia; its length and dates are confirmed on enquiry." },
  { q: "What if I can't attend the in-person part?", a: "You can defer Part 2 to a later cohort. Contact admissions to arrange it; your Part 1 progress is kept." },
  { q: "What are the fees, and are there payment plans?", a: "Fees and any payment plans are confirmed by admissions on enquiry, in writing, before you pay anything. Applying is free and commits you to nothing." },
  { q: "When does the next cohort start, and how many places are there?", a: "Next intake, class size and fees confirmed on enquiry. Admission is by application; the school reviews each one to keep the cohort balanced." },
  { q: "What about refunds?", a: "Refund and deferral terms are given in writing when you enrol. Ask admissions before you apply if you'd like to see them first." },
];

export const SCHOOL_VIDEOS = [
  { id: "eP5yn7UYMrg", t: "Priest Kailash on becoming a herbal physician" },
  { id: "xfANyT3lKBc", t: "The Herbal School of Esoteric Knowledge, with Dr Bobby Price" },
];
export const GRAD_POSTS = [
  { href: "https://www.instagram.com/p/CrtJmatOf_5/", t: "A graduate on finishing the first Herbal Physician school" },
  { href: "https://www.instagram.com/reel/De26jYxBUIT/", t: "A graduate, grateful, on Instagram" },
];
