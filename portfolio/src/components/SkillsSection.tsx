import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillGroups = [
  {
    category: "Frontend",
    icon: "🎨",
    accent: "rgba(74,144,217,0.2)",
    border: "rgba(74,144,217,0.2)",
    skills: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    accent: "rgba(143,168,204,0.18)",
    border: "rgba(143,168,204,0.18)",
    skills: [
      { name: "Node.js", level: 87 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "MongoDB", level: 82 },
    ],
  },
  {
    category: "Tools & Other",
    icon: "🛠️",
    accent: "rgba(42,82,152,0.25)",
    border: "rgba(42,82,152,0.22)",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Python", level: 80 },
      { name: "OpenCV", level: 75 },
      { name: "Figma", level: 72 },
    ],
  },
];

const badges = [
  "React", "Node.js", "Express", "MongoDB", "TypeScript", "JavaScript",
  "Python", "OpenCV", "MediaPipe", "Git", "Figma", "REST APIs",
  "NumPy", "Pandas", "Tailwind", "OpenAI API"
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/60 font-medium">{name}</span>
        <span className="text-white/25 font-mono text-xs">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className="h-full rounded-full shimmer-bar"
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const badgesInView = useInView(badgesRef, { once: true });

  return (
    <section id="skills" className="relative py-32 section-glow">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass neon-border-purple rounded-full px-5 py-2 mb-6 text-sm font-mono text-[#4a90d9]"
          >
            <span>{"< "}</span>Skills<span>{" />"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white/90 mb-4"
          >
            My <span className="gradient-text-alt">Arsenal</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-line w-24 mx-auto mb-5"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/35 max-w-xl mx-auto"
          >
            A well-rounded stack spanning modern frontend, robust backend, and cutting-edge tools.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {skillGroups.map((group, i) => {
            const cardRef = useRef<HTMLDivElement>(null);
            const cardInView = useInView(cardRef, { once: true });
            return (
              <motion.div
                key={group.category}
                ref={cardRef}
                initial={{ opacity: 0, y: 50, scale: 0.92 }}
                animate={cardInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-7 transition-all duration-300"
                style={{ border: `1px solid ${group.border}` }}
              >
                <div className="flex items-center gap-3 mb-7">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: group.accent }}
                  >
                    {group.icon}
                  </div>
                  <div>
                    <h3 className="text-white/80 font-bold text-lg">{group.category}</h3>
                    <p className="text-white/25 text-xs font-mono">{group.skills.length} skills</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {group.skills.map((skill, j) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.15 + j * 0.1} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div ref={badgesRef} className="flex flex-wrap gap-3 justify-center">
          {badges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={badgesInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ scale: 1.1, y: -3 }}
              className="glass px-4 py-2 rounded-xl text-sm font-mono text-white/40 border border-white/8 hover:border-[#4a90d9]/30 hover:text-white/70 transition-all cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
