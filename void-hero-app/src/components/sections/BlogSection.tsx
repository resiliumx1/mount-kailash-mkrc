import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Tag } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const posts = [
  {
    category: "AI Strategy",
    title: "How Caribbean Businesses Can Use AI to Compete with Global Brands",
    excerpt:
      "You don't need a Silicon Valley budget to leverage AI. Here's how small and mid-size Caribbean businesses are using AI tools to punch above their weight.",
    readTime: "5 min read",
    gradient: "from-cyan-500/20 to-blue-500/20",
    featured: true,
  },
  {
    category: "Social Media",
    title: "The Death of 'Post and Pray' Marketing in the Caribbean",
    excerpt:
      "If your social media strategy is 'post something and hope for the best,' you're burning money. Here's what to do instead.",
    readTime: "4 min read",
    gradient: "from-violet-500/20 to-purple-500/20",
    featured: false,
  },
  {
    category: "WhatsApp",
    title: "WhatsApp Marketing: The Channel Caribbean Businesses Are Sleeping On",
    excerpt:
      "With 2 billion users, WhatsApp is the most underutilized marketing channel in the Caribbean. Here's how to build automated funnels that convert.",
    readTime: "6 min read",
    gradient: "from-green-500/20 to-emerald-500/20",
    featured: false,
  },
  {
    category: "Local SEO",
    title: "Why Your Google Business Profile is Your Most Valuable Digital Asset",
    excerpt:
      "Forget expensive ads. A properly optimized Google Business Profile can drive more qualified leads than any paid campaign.",
    readTime: "3 min read",
    gradient: "from-orange-500/20 to-amber-500/20",
    featured: false,
  },
];

export default function BlogSection() {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="relative py-24 md:py-32 bg-[#0A0A0A]">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={0}
              className="inline-block text-xs font-mono text-cyan-400 tracking-[0.3em] uppercase mb-4"
            >
              Insights & Resources
            </motion.span>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              custom={1}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
            >
              Stay ahead of{" "}
              <span className="text-gradient">the curve</span>
            </motion.h2>
          </div>
          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            custom={2}
            href="#blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors group"
          >
            View all articles
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </motion.a>
        </div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Post */}
          <motion.a
            href="#"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            custom={0}
            className="group relative rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/20 transition-all duration-500 lg:row-span-2"
          >
            {/* Gradient Image Placeholder */}
            <div
              className={`aspect-[4/3] lg:aspect-auto lg:h-full bg-gradient-to-br ${featured.gradient} relative`}
            >
              <div className="absolute inset-0 bg-[#0A0A0A]/60 group-hover:bg-[#0A0A0A]/50 transition-colors duration-500" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-mono rounded-full">
                    <Tag size={10} />
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
                    <Clock size={10} />
                    {featured.readTime}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-cyan-100 transition-colors duration-300">
                  {featured.title}
                </h3>
                <p className="text-white/50 leading-relaxed text-sm max-w-lg">
                  {featured.excerpt}
                </p>
              </div>
            </div>
            <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={18} className="text-white" />
            </div>
          </motion.a>

          {/* Other Posts */}
          {rest.map((post, i) => (
            <motion.a
              key={post.title}
              href="#"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              custom={i + 1}
              className="group flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border border-white/5 hover:border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Thumbnail */}
              <div
                className={`w-full sm:w-32 h-24 sm:h-auto rounded-xl bg-gradient-to-br ${post.gradient} shrink-0`}
              />
              <div className="flex flex-col justify-center min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-cyan-400">
                    {post.category}
                  </span>
                  <span className="text-xs text-white/30">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-white mb-2 leading-snug group-hover:text-cyan-100 transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-white/40 text-xs leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
