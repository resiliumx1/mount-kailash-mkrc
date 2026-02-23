export const SITE = {
  name: "New Horizon Digital",
  tagline: "Built with AI. Delivered with craft.",
  email: "hello@newhorizondigital.com",
  whatsapp: "+1268XXXXXXX",
  whatsappLink: "https://wa.me/1268XXXXXXX?text=Hi%2C%20I%20saw%20the%20demo%20on%20your%20site%20—%20I'm%20interested%20in%20learning%20more",
} as const;

export const NAV_LINKS = [
  { label: "How We Help", href: "#services" },
  { label: "Guarantee", href: "#guarantee" },
  { label: "Results", href: "#results" },
  { label: "Process", href: "#process" },
  { label: "Recent Wins", href: "#recent-wins" },
] as const;

export const ACTIVITY_TICKER = [
  "🔥 Just now: Website launched for Barbados hospitality client",
  "⚡ 2 hours ago: WhatsApp automation deployed for restaurant group",
  "💬 Yesterday: New lead captured via automated booking flow",
  "📈 This week: Client hit #1 on Google Maps — St. Lucia",
] as const;

export const PATHWAYS = [
  {
    id: "bookings",
    icon: "calendar",
    title: "I Need More Bookings",
    subtext: "Tourism · Hospitality · Wellness",
    href: "#services",
  },
  {
    id: "admin",
    icon: "clock",
    title: "I'm Drowning in Admin",
    subtext: "Service Businesses · Agencies · Operations",
    href: "#services",
  },
  {
    id: "invisible",
    icon: "eye",
    title: "I'm Invisible Online",
    subtext: "New Businesses · Legacy Brands · Retail",
    href: "#services",
  },
] as const;

export const ROI_RESPONSE_LOSS: Record<string, number> = {
  "under-1": 0,
  "1-4": 0.15,
  "4-24": 0.4,
  "over-24": 0.65,
} as const;

export const SERVICES = [
  {
    id: "whatsapp",
    icon: "message",
    headline: "The 'Never Miss a Booking Again' System",
    copy: "You're losing 40% of your leads right now because nobody responds at 11pm on a Saturday. Our WhatsApp automation confirms bookings, answers FAQs, sends promotions, and follows up with every single inquiry — instantly, 24/7. Open rates that make email marketers cry.",
    speed: "Live in 14 days",
    cta: "See how it works →",
  },
  {
    id: "google",
    icon: "map",
    headline: "Get Found First. Get Chosen First.",
    copy: "When someone in your area searches for what you sell, your competitors show up and you don't. We change that. Full profile optimization, review generation systems, weekly Google Posts, and local SEO that puts you at the top of the map — without paying for a single ad.",
    speed: "Results visible within 4-6 weeks",
    cta: "Check your Google visibility →",
  },
  {
    id: "website",
    icon: "globe",
    headline: "Websites That Convert — Delivered in 9 Days",
    copy: "Your competitor just got a $50K quote for a website that takes 3 months. We'll have yours live next Friday for a fraction of the cost — and it'll convert better. Every page is built to turn visitors into paying customers, not just look pretty on a designer's portfolio.",
    speed: "9 days from kickoff to launch — guaranteed",
    cta: "See your 9-day timeline →",
  },
  {
    id: "social",
    icon: "instagram",
    headline: "Instagram That Actually Sells Rooms (Not Just Gets Likes)",
    copy: "Vanity metrics pay zero bills. We use AI to create, schedule, and optimize content that drives real business outcomes — inquiries, bookings, purchases. Full strategy deployed in your first week. Content that makes your competitors wonder who you hired.",
    speed: "Strategy + first month of content: 7 days",
    cta: "See content examples →",
  },
  {
    id: "automation",
    icon: "zap",
    headline: "Recover 15 Hours a Week of Lost Admin Time",
    copy: "Still manually chasing invoices, confirming appointments, and answering the same 10 questions? We build AI-powered systems that handle your bookings, follow-ups, customer service, and internal workflows — so you can stop being your business's busiest employee.",
    speed: "Most automations live within 14 days",
    cta: "See what we can automate →",
  },
  {
    id: "ads",
    icon: "trending",
    headline: "Paid Ads That Pay You Back",
    copy: "We don't throw your money at the wall. Every campaign is built on AI-driven targeting, creative testing, and conversion tracking. Our last tourism client saw 11x return on ad spend in month one. When you're ready to scale, we pour fuel on the fire.",
    speed: "First campaigns live within 10 days",
    cta: "Calculate your potential ROI →",
  },
] as const;

export const CASE_STUDIES = [
  {
    tag: "Tourism · Hospitality",
    client: "Luxury Villa, St. Lucia",
    pain: "Guests were booking competitors because their website looked outdated and took 8 seconds to load. Inquiries went unanswered for hours.",
    built: "9-day website rebuild + WhatsApp automation for instant inquiry responses",
    result: "340%",
    resultLabel: "booking increase",
    resultSecondary: "4.9★ Google rating",
    cta: "Read the full story →",
  },
  {
    tag: "Service Business · Wellness",
    client: "Caribbean Wellness Spa",
    pain: "Completely invisible on Google. All bookings came from word of mouth. New competitors were eating market share.",
    built: "Google Business optimization + review generation system + local SEO",
    result: "#1",
    resultLabel: "local Google ranking in 6 weeks",
    resultSecondary: "72% fewer missed inquiries",
    cta: "Read the full story →",
  },
  {
    tag: "Tourism · Experiences",
    client: "Island Tour Operator",
    pain: "Spending $2,000/month on ads with no tracking, no optimization, and no idea what was working.",
    built: "AI-optimized ad campaigns across Google + Meta with conversion tracking",
    result: "11x",
    resultLabel: "return on ad spend",
    resultSecondary: "Cost per booking down 63%",
    cta: "Read the full story →",
  },
] as const;

export const PROCESS_STEPS = [
  { day: "Day 1", label: "Discovery Call", copy: "We learn your business, your goals, and where you're leaking money. This isn't a pitch — it's a working session. You'll leave with actionable insights whether you hire us or not." },
  { day: "Day 2-3", label: "Strategy & Blueprint", copy: "Within 48 hours, you get a clear plan: what we'll build, what it costs, and exactly when it ships. No surprises. No hidden fees." },
  { day: "Day 3-7", label: "Design & Build", copy: "Our team gets to work. AI accelerates everything — design, development, copy, automation. You get daily progress updates, not radio silence." },
  { day: "Day 8-9", label: "Test & Launch", copy: "Final review, performance testing, and go-live. Your new site / automation / campaign is live and generating results." },
  { day: "After Launch", label: "Optimize & Scale", copy: "Launch isn't the finish line. We monitor, test, and refine. As results come in, we find the next growth lever and help you pull it." },
] as const;

export const TESTIMONIALS = [
  {
    quote: "I genuinely didn't believe they could build our site in 9 days. We'd waited 4 months with our last agency and got nothing. New Horizon had us live in 8. The site looks better than anything we'd seen quoted at three times the price.",
    attribution: "General Manager, Boutique Hotel, Antigua",
    stars: 5,
  },
  {
    quote: "I was skeptical about the AI thing — I didn't want cookie-cutter templates and robot-sounding copy. What they delivered was completely custom and felt like us. Our guests actually compliment our website now, which has literally never happened before.",
    attribution: "Owner, Luxury Villa Rental, St. Lucia",
    stars: 5,
  },
  {
    quote: "After two bad experiences with overseas agencies, I was done trusting anyone. These guys understood how business works here — WhatsApp, not email. Google Maps, not just SEO. We've saved at least 15 hours a week on admin alone. Worth every dollar.",
    attribution: "Founder, Service Business, Barbados",
    stars: 5,
  },
] as const;

export const RECENT_WINS = [
  { date: "Feb 2026", description: "Luxury villa booking site launched for St. Lucia client", tag: "Website" },
  { date: "Feb 2026", description: "WhatsApp automation deployed for Antigua restaurant group", tag: "Automation" },
  { date: "Jan 2026", description: "Google #1 ranking achieved for wellness resort", tag: "Google Business" },
  { date: "Jan 2026", description: "Social media strategy launched for Caribbean retail brand", tag: "Social Media" },
  { date: "Jan 2026", description: "Paid ad campaign delivering 8x ROAS for tour operator", tag: "Paid Ads" },
] as const;

export const STATS = {
  projectsDelivered: 150,
  avgTurnaround: "11-Day",
  clientRating: "4.9★",
  projectsThisMonth: 12,
} as const;

export const BUSINESS_TYPES = [
  "Tourism / Hospitality",
  "Service Business",
  "Retail",
  "Real Estate",
  "Other",
] as const;
