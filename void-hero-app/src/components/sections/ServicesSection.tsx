import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Search,
  MessageCircle,
  Globe,
  Bot,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const services = [
  {
    icon: Sparkles,
    title: "AI-Powered Social Media",
    tagline: "Stop posting into the void.",
    description:
      "We don't guess — we use AI to analyze, create, schedule, and optimize your social content so it actually converts. Your social media becomes a revenue engine, not a time sink.",
    features: [
      "AI content generation & scheduling",
      "Performance analytics & optimization",
      "Audience growth strategies",
    ],
    accent: "from-cyan-400 to-blue-500",
    accentBg: "bg-cyan-500/10",
    accentText: "text-cyan-400",
  },
  {
    icon: Search,
    title: "Google Business Optimization",
    tagline: "Own your local search results.",
    description:
      "When someone in your area searches for what you do, we make sure YOU show up first — with a profile so polished it practically closes the deal before they call.",
    features: [
      "Profile optimization & management",
      "Review generation system",
      "Local SEO dominance",
    ],
    accent: "from-emerald-400 to-teal-500",
    accentBg: "bg-emerald-500/10",
    accentText: "text-emerald-400",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Marketing & Automation",
    tagline: "Your customers are already there.",
    description:
      "We build automated WhatsApp flows that nurture leads, confirm bookings, send promotions, and keep your business top-of-mind — all without you lifting a finger.",
    features: [
      "Automated conversation flows",
      "Broadcast campaigns",
      "Lead nurturing sequences",
    ],
    accent: "from-green-400 to-emerald-500",
    accentBg: "bg-green-500/10",
    accentText: "text-green-400",
  },
  {
    icon: Globe,
    title: "Website Design & Development",
    tagline: "Websites that actually work.",
    description:
      "Beautiful, fast, conversion-optimized websites that don't just look good — they work. Every site we build is designed to turn visitors into paying customers.",
    features: [
      "Conversion-focused design",
      "Mobile-first development",
      "SEO-ready architecture",
    ],
    accent: "from-violet-400 to-purple-500",
    accentBg: "bg-violet-500/10",
    accentText: "text-violet-400",
  },
  {
    icon: Bot,
    title: "AI Automation & Consulting",
    tagline: "Do more with less. A lot less.",
    description:
      "From customer service bots to automated workflows to AI-powered analytics — we show Caribbean businesses how to put AI to work across their entire operation.",
    features: [
      "Custom AI chatbots",
      "Workflow automation",
      "AI strategy consulting",
    ],
    accent: "from-orange-400 to-amber-500",
    accentBg: "bg-orange-500/10",
    accentText: "text-orange-400",
  },
];

export default function ServicesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 md:py-32 bg-[#080808]">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={0}
            className="inline-block text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={1}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6"
          >
            Five ways we{" "}
            <span className="text-gradient">supercharge</span> your business
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={2}
            className="text-white/50 text-lg"
          >
            Every service is built on AI — so you get better results, faster, for
            less.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-4">
          {services.map((service, i) => {
            const isExpanded = expandedIndex === i;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                custom={i}
                onClick={() => setExpandedIndex(isExpanded ? null : i)}
                className="group relative rounded-2xl border border-white/5 hover:border-white/10 bg-white/[0.02] hover:bg-white/[0.04] cursor-pointer transition-all duration-500 overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-5">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl ${service.accentBg} flex items-center justify-center shrink-0`}
                    >
                      <service.icon size={22} className={service.accentText} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display text-xl font-semibold text-white">
                          {service.title}
                        </h3>
                        <ChevronRight
                          size={20}
                          className={`text-white/30 transition-transform duration-300 shrink-0 ml-4 ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                        />
                      </div>
                      <p className={`text-sm font-medium ${service.accentText} mb-2`}>
                        {service.tagline}
                      </p>
                      <p className="text-white/50 text-sm leading-relaxed line-clamp-2 md:line-clamp-none">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 pl-[68px]">
                          <div className="flex flex-wrap gap-3 mb-6">
                            {service.features.map((feature) => (
                              <span
                                key={feature}
                                className="px-3 py-1.5 text-xs font-mono text-white/70 bg-white/5 rounded-full border border-white/5"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                          <a
                            href="#contact"
                            className={`inline-flex items-center gap-2 text-sm font-semibold ${service.accentText} hover:underline`}
                          >
                            Get started with {service.title.split(" ")[0]}
                            <ArrowRight size={14} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Accent line on left */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-display font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-[1.02]"
          >
            Explore a Custom Strategy
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
