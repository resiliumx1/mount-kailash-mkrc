import { site } from "@shared/lib/site";

/** Herbal Physician School facts. Main-site [MK] values; conflicting facts (dates, cohort size, alumni counts, income) are left out on purpose. */
export const ENROL = "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-enrollment";
export const BROCHURE = "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-herbal-physician-brochure.pdf";
export const admissions = site.whatsappLink("Hello, I'm interested in enrolling in the Herbal Physician Course Level 1. Could I speak with admissions?");
/** The one line every school page uses for facts that are not confirmed yet (review 2026-12, K1). */
export const COHORT = "Next intake, class size and fees confirmed on enquiry";

export type LessonType = "R" | "Q" | "A" | "N";
export const TYPE_LABEL: Record<LessonType, string> = { R: "Recording", Q: "Quiz", A: "Assignment", N: "Notes" };
export type Module = { n: number; title: string; lessons: [string, LessonType][] };
const L = (s: string): [string, LessonType][] => s.split(";").map((x) => { const [t, k] = x.trim().split("|"); return [t, (k ?? "R") as LessonType]; });

export const PART1: Module[] = [
  { n: 1, title: "Orientation", lessons: L("Welcome to HSEK; Course Overview & Expectations; Learning Platform Guide|N") },
  { n: 2, title: "Academic English for the Herbal Physician", lessons: L("Academic Writing Foundations; Scientific Terminology; English Proficiency Assessment|Q") },
  { n: 3, title: "Research Skills & Methodology", lessons: L("Introduction to Research Methods; Literature Review Techniques; Research Proposal Assignment|A") },
  { n: 4, title: "History of Herbal Medicine", lessons: L("Ancient Healing Traditions; African Diaspora & Caribbean Roots; Modern Herbal Renaissance; History Assessment|Q") },
  { n: 5, title: "Ethnobotany I & Pharmacognosy", lessons: L("Introduction to Ethnobotany; Plant Classification Systems; Caribbean Medicinal Flora; Pharmacognosy Fundamentals; Field Identification Techniques; Ethnobotany Assessment|Q") },
  { n: 6, title: "Philosophy & Principles of Herbal Medicine", lessons: L("Holistic Healing Philosophy; Principles of Herbal Practice") },
  { n: 7, title: "Histology", lessons: L("Cell & Tissue Biology; Histology Quiz|Q") },
  { n: 8, title: "Human Anatomy", lessons: L("Structural Anatomy Systems; Anatomy Assessment|Q") },
  { n: 9, title: "Embryology", lessons: L("Human Development Stages; Embryological Foundations; Embryology Quiz|Q") },
  { n: 10, title: "Biochemistry & Nutrition", lessons: L("Biochemical Processes in Healing; Nutritional Science for Herbalists") },
  { n: 11, title: "Physiology", lessons: L("Body Systems & Function; Physiology Assessment|Q") },
  { n: 12, title: "Phytochemistry", lessons: L("Plant Chemistry & Active Compounds; Phytochemistry Quiz|Q") },
  { n: 13, title: "Pathophysiology", lessons: L("Disease Mechanisms & Herbal Interventions; Pathophysiology Quiz|Q") },
  { n: 14, title: "Pharmacology", lessons: L("Drug-Herb Interactions; Pharmacological Principles") },
  { n: 15, title: "Astronomy for the Herbal Physician", lessons: L("Celestial Cycles & Plant Harvesting; Lunar Phases in Traditional Medicine; Planetary Influences on Health; Seasonal Healing Calendars; Astronomy Assessment|Q") },
  { n: 16, title: "Phytotherapy: The Elderly & Children", lessons: L("Safe Herbal Practice for Vulnerable Groups; Dosage Adjustments & Considerations") },
  { n: 17, title: "Toxicity, Contraindications & Safety", lessons: L("Identifying Toxic Plants; Safety Protocols in Herbal Practice") },
  { n: 18, title: "Herbal Actions & Materia Medica", lessons: L("Classification of Herbal Actions; Caribbean Materia Medica") },
  { n: 19, title: "Legal Framework", lessons: L("Regulatory Environment for Herbal Practice; Product Registration & Compliance; Legal Framework Assessment|Q") },
  { n: 20, title: "Comprehensive Examination — Part 1", lessons: L("Written Comprehensive Exam|Q") },
];
export const PART2: Module[] = [
  { n: 1, title: "In-Person Practical Training", lessons: L("Laboratory Equipment & Techniques; Patient Examination Methods; Wild Herb Identification Field Trip; Herbal Product Formulation Workshop; Manufacturing & Labelling Practical; Clinical Case Studies; Wellness Medicine Walk with Priest Kailash") },
  { n: 2, title: "Research Proposal", lessons: L("Research Proposal Submission|A; Proposal Defence|A") },
  { n: 3, title: "Comprehensive Examination — Part 2", lessons: L("Practical Comprehensive Exam|Q") },
];
export const mod = (n: number) => PART1.find((m) => m.n === n)!;

/** The five-stage ascent, mapped onto the main site's module list (no month claims). */
export const CAMPS = [
  { key: "I", name: "The Foundation", line: "Before you heal others, understand the lineage of healing.", modules: [1, 2, 3, 4, 6], kind: "root" as const, part: 1 },
  { key: "II", name: "The Wisdom of Plants", line: "Learn the language of plants and they will teach you their secrets.", modules: [5, 12, 18, 15], kind: "vervain" as const, part: 1 },
  { key: "III", name: "The Science", line: "Master the body's blueprint to heal with precision.", modules: [7, 8, 9, 10, 11, 13], kind: "fern" as const, part: 1 },
  { key: "IV", name: "Clinical Practice", line: "Theory meets practice: begin treating with confidence.", modules: [14, 16, 17, 19, 20], kind: "cassia" as const, part: 1 },
  { key: "V", name: "The Summit: St. Lucia", line: "This is where you become a Herbal Physician.", modules: [], kind: "sprig" as const, part: 2 },
];

export const ABILITIES = ["Use laboratory equipment effectively", "Examine patients professionally", "Identify herbs in the wild", "Formulate herbal products", "Diagnose using anatomical systems", "Start your own herbal practice"];
export const INCLUDES = ["Live online sessions with recordings", "10-day in-person practical in St. Lucia", "Accommodation included in Part 2", "All course materials provided digitally", "Comprehensive final examination", "Level 1 Herbal Physician certification"];
export const CREATES = [
  { tag: "Clinical skills", title: "Patient Protocol", text: "An anonymised herbal treatment plan demonstrating patient assessment, herb selection, dosage, and follow-up scheduling." },
  { tag: "Lab practical", title: "Formulation Recipe", text: "A complete tincture preparation document including herb ratios, maceration times, quality control notes, and labelling." },
  { tag: "Entrepreneurship", title: "Business Plan", text: "A clinic launch strategy covering market analysis, service menu, pricing, and first-year projections." },
];
export const REQUIREMENTS = ["Successful completion of all quizzes and assignments", "Passing grade on Comprehensive Examination Part 1 (written)", "Full attendance of the 10-day in-person practical (Part 2)", "Passing grade on Comprehensive Examination Part 2 (practical)", "Submission and defence of Research Proposal"];
export const PACKING = ["The New Herbal Manual — Rt. Hon. Priest Kailash Kay Leonce", "Medical Herbalism — David Hoffmann", "PPE", "Lab coat", "Scrubs", "A willing heart", "Love for self, Creator and creation"];
export const FACULTY = [
  { name: "Rt Hon Priest Kailash K Leonce", role: "Lead Instructor", title: "Grand Master Herbal Physician & Founder, HSEK", quote: "Founder of Mount Kailash Rejuvenation Centre and lead instructor of the Herbal School of Esoteric Knowledge. He teaches the core herbal modules online and leads the in-person practical in Saint Lucia.", img: "priestKailashHost" as const },
  { name: "Goddess Ronda Itopia Archer", role: "Co-founder", title: "Co-founder & Academic Coordinator, HSEK", quote: "Co-founder of the Herbal School of Esoteric Knowledge and an instrumental force behind the school's curriculum development and academic coordination. She ensures the highest standards of education and student support throughout the program.", img: "goddessItopia" as const },
];
export const PLANS = [
  { id: "full", name: "Pay in full", per: 7400, count: 1, total: 7400, sched: "One payment once you are accepted", note: "Save $900", flag: "Best value" },
  { id: "two", name: "2 payments", per: 4000, count: 2, total: 8000, sched: "$4,000 on acceptance, then $4,000 30 days later", note: "Save $300" },
  { id: "three", name: "3 payments", per: 2766.67, count: 3, total: 8300, sched: "$2,766.67 on acceptance, then 2 monthly payments" },
  { id: "four", name: "4 payments", per: 2075, count: 4, total: 8300, sched: "$2,075 on acceptance, then 3 monthly payments", flag: "Most flexible" },
];
export const FAQS = [
  { q: "Is this certification recognized?", a: "The Level 1 Herbal Physician Certification is issued by the Herbal School of Esoteric Knowledge (HSEK), the school of Mount Kailash. It is a school certificate, not a government licence. Rules for herbal practice differ from country to country, so please check your own country's requirements before you enrol; admissions can answer questions about the course itself." },
  { q: "Do I need prior experience?", a: "No prior experience is required. The program is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone passionate about plant medicine. Phase 1 covers foundational subjects—history, academic English, and research methodology—before advancing to sciences and herbal mastery. We welcome students from all walks of life." },
  { q: "What if I can't attend the in-person portion?", a: "We understand travel requires planning. If you cannot attend the scheduled Part 2 immersion, you may defer to the next available cohort at no additional cost. Part 2 dates are offered multiple times per year. Contact admissions to arrange a reschedule—your Part 1 completion never expires." },
  { q: "Are there payment plans?", a: "Yes. The plans currently listed are: Pay in Full ($7,400), 2 Payments of $4,000, 3 Payments of $2,766.67, or 4 Payments of $2,075, all interest-free. Fees and plans are confirmed by admissions after your application is accepted, before you pay anything." },
  { q: "What's the time commitment?", a: "Part 1 (Online) requires approximately 10–15 hours per week, including live Wednesday sessions (90 minutes), Sunday presentations, and self-paced study. All sessions are recorded for flexible review. Part 2 (In-Person) is a full-time 10-day immersion at our campus in Marc, Castries, Saint Lucia." },
  { q: "Is there a refund policy?", a: "We offer a 30-day refund for the online portion (Part 1) if the program isn't the right fit. The Part 2 immersion deposit is non-refundable, as it secures your accommodation and materials. You may, however, defer your Part 2 attendance to a future cohort. Full refund terms are provided upon enrollment." },
];
export const DESCRIPTIONS: [string, string][] = [
  ["Academic English for the Herbal Physician", "Enhances academic English skills for students of herbal medicine: academic writing, reading, listening and speaking, with a focus on medical terminology, research papers and presentations. Students learn to communicate complex medical concepts, write case studies and critically analyse scientific literature."],
  ["History of Herbal Medicine", "The historical development of herbal medicine from ancient times to the present: significant milestones, influential figures and cultural practices, the evolution of herbal remedies, their integration into modern medicine, and the preservation of traditional knowledge."],
  ["Ethnobotany & Pharmacognosy", "The relationship between people and plants and how cultures use plants as medicine, together with the study of medicinal substances derived from plants and other natural sources."],
  ["Philosophy of Herbal Medicine", "The philosophical underpinnings of herbal medicine: theories of health, disease and healing, the holistic approach, ethical considerations, and the integration of traditional wisdom with contemporary science."],
  ["Embryology", "Human development from fertilisation to birth: the stages of embryonic development, formation of tissues and organs, and the genetic and environmental factors that influence development."],
  ["Anatomy", "The structure and function of the body systems — skeletal, muscular, nervous, cardiovascular, respiratory, digestive and reproductive — with practical identification of key structures."],
  ["Biochemistry & Nutrition", "Biomolecules, enzyme activity, metabolic pathways and the molecular basis of disease; macronutrients, digestion, absorption and metabolism, and the interaction between diet and herbal treatment."],
  ["Phytochemistry", "The chemical compounds produced by plants: extraction, identification and analysis of phytochemicals, their biological activity and their applications in herbal medicine."],
  ["Astronomy for the Herbal Physician", "Connections between celestial phenomena and herbal practice: historical and cultural perspectives, lunar cycles and their influence on plant growth and medicinal efficacy."],
  ["Toxicity, Contraindications & Safety", "Toxicity, contraindications and drug interactions, with the regulatory standards and guidelines for herbal product safety."],
  ["Legal Framework", "The legal side of establishing and running a herbal medicine business: intellectual property, licensing, regulatory compliance and ethics."],
];
export const money = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
