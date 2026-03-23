import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const education = [
  {
    degree: "B.Tech CSE (AI)",
    institution: "Rishihood University",
    period: "2025 – 2029",
    detail: "CGPA: 8.08",
    subDetail: "1st Semester",
    icon: "🎓",
    border: "rgba(74,144,217,0.2)",
    accent: "rgba(74,144,217,0.15)",
    badge: "Current",
    badgeColor: "rgba(74,144,217,0.8)",
    badgeBg: "rgba(74,144,217,0.1)",
    badgeBorder: "rgba(74,144,217,0.25)",
  },
  {
    degree: "Class 12",
    institution: "DPS Azaad Nagar",
    period: "Completed",
    detail: "86%",
    subDetail: "CBSE Board",
    icon: "📚",
    border: "rgba(143,168,204,0.18)",
    accent: "rgba(143,168,204,0.12)",
    badge: "CBSE",
    badgeColor: "rgba(143,168,204,0.8)",
    badgeBg: "rgba(143,168,204,0.08)",
    badgeBorder: "rgba(143,168,204,0.2)",
  },
  {
    degree: "Class 10",
    institution: "Mercy Memorial School",
    period: "Completed",
    detail: "97.6%",
    subDetail: "ICSE Board",
    icon: "⭐",
    border: "rgba(42,82,152,0.25)",
    accent: "rgba(42,82,152,0.18)",
    badge: "ICSE",
    badgeColor: "rgba(184,200,232,0.8)",
    badgeBg: "rgba(42,82,152,0.1)",
    badgeBorder: "rgba(42,82,152,0.3)",
  },
];

export default function EducationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="education" className="relative py-32 section-glow">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass neon-border-purple rounded-full px-5 py-2 mb-6 text-sm font-mono text-[#4a90d9]"
          >
            <span>{"< "}</span>Education<span>{" />"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white/90 mb-4"
          >
            My <span className="gradient-text-alt">Journey</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-line w-24 mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, i) => {
            const cardRef = useRef<HTMLDivElement>(null);
            const cardInView = useInView(cardRef, { once: true });

            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, y: 50, scale: 0.92 }}
                animate={cardInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative glass rounded-2xl p-7 overflow-hidden group cursor-default"
                style={{ border: `1px solid ${edu.border}` }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${edu.accent} 0%, transparent 70%)` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: edu.accent }}
                    >
                      {edu.icon}
                    </div>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full"
                      style={{ color: edu.badgeColor, background: edu.badgeBg, border: `1px solid ${edu.badgeBorder}` }}
                    >
                      {edu.badge}
                    </span>
                  </div>

                  <h3 className="text-white/85 font-bold text-xl mb-1">{edu.degree}</h3>
                  <p className="text-white/40 font-medium text-sm mb-4">{edu.institution}</p>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-white/30 text-sm">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12,6 12,12 16,14" />
                      </svg>
                      {edu.period}
                    </div>
                    <div className="text-2xl font-black mt-3 font-mono gradient-text">
                      {edu.detail}
                    </div>
                    <div className="text-white/20 text-xs font-mono">{edu.subDetail}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
