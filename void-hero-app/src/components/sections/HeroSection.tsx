import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Scene } from "@/components/ui/void-hero";

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-svh w-full overflow-hidden bg-[#0A0A0A]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">
              AI-Powered Marketing Agency
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
          >
            The Future of{" "}
            <span className="text-gradient">Caribbean Marketing</span>{" "}
            Has Arrived
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mb-10"
          >
            We weaponize AI to make every dollar, every post, and every customer
            touchpoint work 10x harder for Caribbean businesses ready to dominate.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-display font-semibold text-base rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-[1.02]"
            >
              Get Your Free AI Growth Audit
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
            <a
              href="#about"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 glass hover:bg-white/10 text-white font-display font-medium text-base rounded-xl transition-all duration-300"
            >
              <Play size={16} className="text-cyan-400" />
              See What&apos;s Possible
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">
          Scroll
        </span>
        <div className="w-[1px] h-8 relative overflow-hidden">
          <div
            className="w-full h-full bg-cyan-400/60 absolute"
            style={{ animation: "scroll-hint 2s ease-in-out infinite" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
