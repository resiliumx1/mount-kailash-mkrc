import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Star, Quote } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { value: 340, suffix: "%", label: "Average increase in bookings" },
  { value: 5, suffix: "x", label: "Return on ad spend" },
  { value: 89, suffix: "%", label: "Client retention rate" },
  { value: 10, suffix: "k+", label: "Leads generated monthly" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const testimonials = [
  {
    quote:
      "New Horizon Digital completely transformed our online presence. Within 3 months, our bookings tripled and we had to hire two more staff members just to keep up.",
    author: "Maria S.",
    role: "Owner, Island Glow Spa",
    location: "St. Lucia",
    rating: 5,
  },
  {
    quote:
      "I was doing everything myself — social media, website, ads. Yannick and his team took it all off my plate and the results were instant. Best investment I've made in my business.",
    author: "David T.",
    role: "Founder, Caribbean Eats",
    location: "Antigua & Barbuda",
    rating: 5,
  },
  {
    quote:
      "The WhatsApp automation alone saves us 20 hours a week. Our customers love the instant responses and we're closing more sales while doing less manual work.",
    author: "Keisha R.",
    role: "Director, BreezeWay Tours",
    location: "Barbados",
    rating: 5,
  },
];

const clientLogos = [
  "Island Glow", "Caribbean Eats", "BreezeWay Tours",
  "Tropic Build", "SunRise Hotels", "Coral & Co",
];

export default function ResultsSection() {
  return (
    <section id="results" className="relative py-24 md:py-32 bg-[#0A0A0A]">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/[0.02] rounded-full blur-[150px]" />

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
            Proven Results
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={1}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6"
          >
            Numbers that speak{" "}
            <span className="text-gradient">louder than promises</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={2}
            className="text-white/50 text-lg"
          >
            Real results from real Caribbean businesses. No fluff, no vanity
            metrics — just growth you can take to the bank.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={i}
              className="group text-center p-6 md:p-8 rounded-2xl border border-white/5 hover:border-cyan-500/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
            >
              <div className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-white/40 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={i}
              className="group relative p-8 rounded-2xl glass hover:border-cyan-500/10 transition-all duration-500"
            >
              <Quote
                size={32}
                className="text-cyan-500/20 mb-4"
              />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="text-cyan-400 fill-cyan-400"
                  />
                ))}
              </div>
              <p className="text-white/70 leading-relaxed text-sm mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-white/5 pt-4">
                <p className="font-display font-semibold text-white text-sm">
                  {t.author}
                </p>
                <p className="text-white/40 text-xs">
                  {t.role} — {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          <p className="text-center text-xs font-mono text-white/30 uppercase tracking-[0.3em] mb-8">
            Trusted by Caribbean businesses
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {clientLogos.map((name) => (
              <div
                key={name}
                className="flex items-center gap-2 opacity-30 hover:opacity-60 transition-opacity duration-300"
              >
                <TrendingUp size={16} className="text-white/50" />
                <span className="font-display font-medium text-white/50 text-sm">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
