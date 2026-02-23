import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const contactMethods = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (268) 555-0199",
    href: "tel:+12685550199",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@newhorizondigital.com",
    href: "mailto:hello@newhorizondigital.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message us on WhatsApp",
    href: "https://wa.me/12685550199",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Antigua & Barbuda, Caribbean",
    href: "#",
  },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#080808]">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Top CTA Banner */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase mb-4">
            Let&apos;s Talk
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] mb-6 max-w-4xl mx-auto">
            Your competitors are already using AI.{" "}
            <span className="text-gradient">Don&apos;t get left behind.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Book a free strategy call and discover exactly how AI can transform
            your business. No pressure, no jargon — just a clear path to growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={1}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Smith"
                    className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@business.com"
                    className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    Business Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Business Ltd."
                    className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                    What are you interested in?
                  </label>
                  <select
                    className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white/60 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-300 text-sm appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option value="social">AI Social Media Management</option>
                    <option value="google">Google Business Optimization</option>
                    <option value="whatsapp">WhatsApp Marketing</option>
                    <option value="website">Website Design</option>
                    <option value="automation">AI Automation</option>
                    <option value="all">Full AI Growth Strategy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-2">
                  Tell us about your business
                </label>
                <textarea
                  rows={4}
                  placeholder="What challenges are you facing? What goals do you want to achieve?"
                  className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all duration-300 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-500/50 text-black font-display font-semibold text-base rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:scale-[1.02] disabled:scale-100 disabled:shadow-none"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Claim Your Free AI Audit
                    <Send
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={2}
            className="space-y-4"
          >
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                className="group flex items-start gap-4 p-5 rounded-xl border border-white/5 hover:border-cyan-500/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                  <method.icon size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs font-mono text-white/40 uppercase tracking-wider mb-1">
                    {method.label}
                  </p>
                  <p className="text-white/80 text-sm font-medium group-hover:text-cyan-100 transition-colors">
                    {method.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Social Links */}
            <div className="pt-6 border-t border-white/5">
              <p className="text-xs font-mono text-white/30 uppercase tracking-wider mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {["Instagram", "Facebook", "LinkedIn", "TikTok"].map(
                  (platform) => (
                    <a
                      key={platform}
                      href="#"
                      className="px-4 py-2 text-xs font-medium text-white/50 bg-white/[0.04] hover:bg-white/[0.08] hover:text-white rounded-lg border border-white/5 transition-all duration-300"
                    >
                      {platform}
                    </a>
                  ),
                )}
              </div>
            </div>

            {/* Quick CTA */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/10">
              <p className="font-display font-semibold text-white text-sm mb-2">
                Prefer to talk now?
              </p>
              <p className="text-white/50 text-xs mb-4">
                Skip the form — jump straight to a conversation.
              </p>
              <a
                href="https://wa.me/12685550199"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Open WhatsApp
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
