import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    name: "Vireon",
    subtitle: "Developer Collaboration Platform",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description:
      "Full-stack platform for developers to upload and collaborate on projects. Features REST APIs for project and user management, scalable backend architecture, and project analysis tools.",
    icon: "🔗",
    accent: "rgba(74,144,217,0.25)",
    border: "rgba(74,144,217,0.2)",
    glow: "rgba(74,144,217,0.08)",
    features: ["REST API Design", "User Management", "Project Analysis", "Scalable Backend"],
  },
  {
    name: "CodeSense",
    subtitle: "AI Code Analysis Tool",
    tech: ["Node.js", "Express", "OpenAI API"],
    description:
      "AI-powered backend system for intelligent code analysis. Provides smart suggestions and real-time feedback processing using OpenAI's advanced language models.",
    icon: "🤖",
    accent: "rgba(143,168,204,0.2)",
    border: "rgba(143,168,204,0.18)",
    glow: "rgba(143,168,204,0.07)",
    features: ["AI Integration", "Code Analysis", "Real-time Feedback", "Smart Suggestions"],
  },
  {
    name: "AirScript",
    subtitle: "Air Writing System",
    tech: ["Python", "OpenCV", "MediaPipe"],
    description:
      "Real-time air writing using hand gesture recognition. MediaPipe tracks hand movements while OpenCV renders the strokes, delivering smooth and responsive performance.",
    icon: "✍️",
    accent: "rgba(42,82,152,0.3)",
    border: "rgba(42,82,152,0.25)",
    glow: "rgba(42,82,152,0.1)",
    features: ["Gesture Recognition", "Real-time Rendering", "MediaPipe Tracking", "OpenCV Integration"],
  },
  {
    name: "DevHub",
    subtitle: "Developer Showcase Platform",
    tech: ["React", "Node.js", "MongoDB"],
    description:
      "A platform for developers to showcase and explore projects. Features a responsive UI with seamless backend integration for discovering and sharing development work.",
    icon: "🚀",
    accent: "rgba(184,200,232,0.2)",
    border: "rgba(184,200,232,0.15)",
    glow: "rgba(184,200,232,0.06)",
    features: ["Project Showcase", "Responsive UI", "Developer Profiles", "Backend Integration"],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="group relative rounded-2xl overflow-hidden card-hover-3d cursor-pointer spin-border"
    >
      <div
        className="relative h-full rounded-2xl glass p-7 flex flex-col gap-5 z-10"
        style={{ border: `1px solid ${project.border}` }}
      >
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ boxShadow: `0 0 50px ${project.glow} inset` }}
        />

        <div className="flex items-start justify-between">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: project.accent }}
          >
            {project.icon}
          </div>
          <div className="flex flex-wrap gap-1.5 justify-end">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-2.5 py-1 rounded-full glass text-white/40 border border-white/8"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white/90 mb-1 group-hover:gradient-text transition-all">
            {project.name}
          </h3>
          <p className="text-white/30 text-sm font-medium">{project.subtitle}</p>
        </div>

        <p className="text-white/45 text-sm leading-relaxed flex-1">{project.description}</p>

        <div className="grid grid-cols-2 gap-2">
          {project.features.map((f) => (
            <div key={f} className="flex items-center gap-1.5 text-xs text-white/35">
              <div className="w-1 h-1 rounded-full flex-shrink-0 bg-[#4a90d9]/60" />
              {f}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <span className="text-xs text-white/20 font-mono">Explore project</span>
          <motion.div
            whileHover={{ x: 4 }}
            className="text-white/25 group-hover:text-white/55 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="projects" className="relative py-32 section-glow">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass neon-border-cyan rounded-full px-5 py-2 mb-6 text-sm font-mono text-[#8fa8cc]"
          >
            <span>{"< "}</span>Projects<span>{" />"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white/90 mb-4"
          >
            Things I've <span className="gradient-text">Built</span>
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
            A showcase spanning full-stack web development, AI integration, and computer vision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
