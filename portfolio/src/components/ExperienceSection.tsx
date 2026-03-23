import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    role: "Core Team Member – Tech Division",
    company: "PRERA (Startup)",
    period: "Jan 2026 – Mar 2026",
    type: "Full-time",
    description: [
      "Worked on digital tools for event operations",
      "Contributed to technical execution across projects",
      "Collaborated in a fast-paced startup environment",
    ],
    icon: "⚡",
    accent: "rgba(74,144,217,0.3)",
    glowColor: "rgba(74,144,217,0.2)",
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="experience" className="relative py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass neon-border-cyan rounded-full px-5 py-2 mb-6 text-sm font-mono text-[#8fa8cc]"
          >
            <span>{"< "}</span>Experience<span>{" />"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white/90 mb-4"
          >
            Where I've <span className="gradient-text">Worked</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-line w-24 mx-auto"
          />
        </div>

        <div className="relative">
          <div
            className="absolute left-8 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(180deg, transparent, rgba(74,144,217,0.4), rgba(184,200,232,0.25), transparent)",
            }}
          />

          {experiences.map((exp, i) => {
            const cardRef = useRef<HTMLDivElement>(null);
            const cardInView = useInView(cardRef, { once: true });

            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, x: -40 }}
                animate={cardInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="relative pl-20 pb-12"
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="absolute left-4 top-5 w-9 h-9 rounded-xl flex items-center justify-center text-lg z-10"
                  style={{
                    background: "linear-gradient(135deg, #2a5298, #4a90d9)",
                    boxShadow: `0 0 18px ${exp.glowColor}`,
                  }}
                >
                  {exp.icon}
                </motion.div>

                <div className="glass rounded-2xl p-8 border border-white/6 hover:border-[#4a90d9]/20 transition-all duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="text-xl font-bold text-white/85 mb-1 group-hover:gradient-text transition-all">
                        {exp.role}
                      </h3>
                      <p className="text-white/40 font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className="text-xs font-mono px-3 py-1.5 rounded-full glass border border-[#4a90d9]/20 text-[#8fa8cc]"
                      >
                        {exp.period}
                      </span>
                      <span className="text-xs text-white/25 font-mono">{exp.type}</span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.description.map((point, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={cardInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + j * 0.1 }}
                        className="flex items-start gap-3 text-white/45 text-sm"
                      >
                        <div
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "linear-gradient(135deg, #2a5298, #4a90d9)" }}
                        />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="pl-20"
        >
          <div className="glass rounded-2xl p-6 border border-dashed border-white/8 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-xl">🔮</div>
            <div>
              <p className="text-white/45 text-sm font-medium">Looking for new opportunities</p>
              <p className="text-white/20 text-xs">Open to full-time roles & freelance projects</p>
            </div>
            <motion.a
              href="mailto:ssridhiman2009@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-btn ml-auto px-5 py-2 rounded-lg text-sm font-semibold text-white/75 relative z-10 whitespace-nowrap"
            >
              Reach Out
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
