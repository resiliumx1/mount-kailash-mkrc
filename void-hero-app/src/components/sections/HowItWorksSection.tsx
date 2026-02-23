import { motion } from "framer-motion";
import { Phone, ClipboardCheck, Rocket, TrendingUp, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Book a Discovery Call",
    description:
      "A quick, no-pressure conversation where we learn about your business, your goals, and your biggest challenges. Think of it as a free strategy session.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "We Audit Your Business",
    description:
      "Our AI tools analyze your online presence, competitors, and market opportunity. You get a custom report showing exactly where you're leaving money on the table.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "We Build Your AI Strategy",
    description:
      "Based on the audit, we craft a custom AI-powered marketing strategy designed specifically for your business, your market, and your growth goals.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Watch Your Business Grow",
    description:
      "We execute, optimize, and scale. You get real-time reporting, transparent results, and a dedicated team that treats your business like their own.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="process" className="relative py-24 md:py-32 bg-[#080808]">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/[0.02] rounded-full blur-[150px]" />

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
            How It Works
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={1}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6"
          >
            Getting started is{" "}
            <span className="text-gradient">embarrassingly easy</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={2}
            className="text-white/50 text-lg"
          >
            No long contracts, no confusing onboarding. Four simple steps to
            transforming your business.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection Line (desktop) */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-[1px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={i}
              className="group relative"
            >
              <div className="p-8 rounded-2xl border border-white/5 hover:border-cyan-500/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 h-full">
                {/* Number & Icon */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-xs text-cyan-500/50 font-medium">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-500">
                    <step.icon size={22} className="text-cyan-400" />
                  </div>
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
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
          <p className="text-white/40 text-sm mb-6">
            Ready to see what AI can do for your business?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-display font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-[1.02]"
          >
            Book Your Free Strategy Call
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
