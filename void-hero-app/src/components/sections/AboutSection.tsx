import { motion } from "framer-motion";
import { MapPin, Cpu, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const pillars = [
  {
    icon: MapPin,
    title: "Born in the Caribbean",
    description:
      "Based in Antigua & Barbuda, we understand the Caribbean market inside-out — the culture, the challenges, and the massive untapped opportunity.",
  },
  {
    icon: Cpu,
    title: "Powered by AI",
    description:
      "We don't use AI as a buzzword. It's embedded in everything we do — from content creation to customer analytics to marketing automation.",
  },
  {
    icon: Users,
    title: "Built for Growth",
    description:
      "Every strategy, every campaign, every automation is designed for one thing: measurable business growth you can see in your revenue.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#0A0A0A]">
      {/* Background pattern */}
      <div className="absolute inset-0 dot-pattern opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          <div>
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0}
              className="inline-block text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase mb-4"
            >
              Our Story
            </motion.span>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={1}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
            >
              Caribbean businesses deserve{" "}
              <span className="text-gradient">world-class marketing.</span>
            </motion.h2>
          </div>

          <div className="flex flex-col justify-end">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={2}
              className="text-white/60 text-lg leading-relaxed"
            >
              Yannick — known across Antigua as &ldquo;the AI Guy&rdquo; — saw
              Caribbean businesses getting left behind while the rest of the world
              raced ahead with artificial intelligence. Big-market agencies didn&apos;t
              understand the Caribbean. Local agencies didn&apos;t understand AI.
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={3}
              className="text-white/60 text-lg leading-relaxed mt-4"
            >
              So he built{" "}
              <span className="text-white font-medium">New Horizon Digital</span>{" "}
              — the Caribbean&apos;s first AI-native marketing agency. We combine
              deep Caribbean market knowledge with the most advanced AI tools on
              the planet to give local businesses an unfair advantage.
            </motion.p>
          </div>
        </div>

        {/* Founder Spotlight */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={2}
          className="relative glass rounded-2xl p-8 md:p-12 mb-20 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
          <div className="relative grid md:grid-cols-[200px_1fr] gap-8 items-center">
            {/* Founder Avatar Placeholder */}
            <div className="w-40 h-40 md:w-full md:h-48 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/10 flex items-center justify-center mx-auto md:mx-0">
              <span className="text-5xl font-display font-bold text-cyan-400/60">Y</span>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1">
                Yannick
              </h3>
              <p className="text-cyan-400 font-mono text-sm mb-4">
                Founder & AI Strategist — &ldquo;Antigua&apos;s AI Guy&rdquo;
              </p>
              <p className="text-white/60 leading-relaxed max-w-2xl">
                &ldquo;I started New Horizon Digital because I was tired of watching
                brilliant Caribbean business owners struggle with marketing that
                didn&apos;t work. AI changed everything for me — and I knew it could
                do the same for them. We&apos;re not here to run your typical ad
                campaign. We&apos;re here to give your business superpowers.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={i}
              className="group p-8 rounded-2xl border border-white/5 hover:border-cyan-500/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5 group-hover:bg-cyan-500/20 transition-colors duration-500">
                <pillar.icon size={22} className="text-cyan-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">
                {pillar.title}
              </h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
