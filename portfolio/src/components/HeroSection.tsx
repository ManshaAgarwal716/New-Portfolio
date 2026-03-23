import { useEffect, useRef, useState } from "react";
import { motion, animate } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/manshaagarwal",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
    color: "hover:text-[#b8c8e8]",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/manshaagarwal",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: "hover:text-[#4a90d9]",
  },
  {
    label: "Codeforces",
    href: "https://codeforces.com/profile/manshaagarwal",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.672 21 0 20.328 0 19.5V9c0-.828.672-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5V19.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V4.5C9 3.672 9.672 3 10.5 3h3zm9 7.5c.828 0 1.5.672 1.5 1.5v9c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V15c0-.828.672-1.5 1.5-1.5h3z"/>
      </svg>
    ),
    color: "hover:text-[#8fa8cc]",
  },
];

const stats = [
  { value: 4, label: "Projects Built" },
  { value: 2, label: "Years Coding" },
  { value: 3, label: "Tech Stacks" }
];

function StatCounter({ value, label, loaded }: { value: number; label: string; loaded: boolean }) {
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!loaded) return;
    const node = nodeRef.current;
    if (node) {
      animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) { node.textContent = v.toFixed(0); }
      });
    }
  }, [value, loaded]);

  return (
    <div className="flex flex-col items-center glass p-5 rounded-2xl neon-border-purple w-32">
      <div className="text-3xl font-black gradient-text mb-1">
        <span ref={nodeRef}>0</span>+
      </div>
      <div className="text-white/35 text-xs font-mono text-center">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 200);
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact  = () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg pt-20">
      {/* subtle orbs — muted, low opacity */}
      <div className="hero-orb w-[500px] h-[500px] top-10 -left-32" style={{ background: "rgba(42,82,152,0.18)" }} />
      <div className="hero-orb w-[400px] h-[400px] bottom-10 -right-20" style={{ background: "rgba(74,144,217,0.1)", animationDelay: "4s" }} />
      <div className="hero-orb w-72 h-72 top-1/3 left-1/2 -translate-x-1/2" style={{ background: "rgba(184,200,232,0.06)", animationDelay: "7s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* available badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass neon-border-purple rounded-full px-5 py-2 mb-8 text-sm font-medium text-white/60"
        >
          <span className="w-2 h-2 rounded-full bg-[#4a90d9] animate-pulse-slow" />
          Available for work
        </motion.div>

        {/* name with glitch */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
        >
          <span className="text-white/90">Hi, I'm </span>
          <span className={`gradient-text glitch ${isGlitching ? "active" : ""}`} data-text="Mansha">Mansha</span>
          <br />
          <span className="text-white/90">Agarwal</span>
        </motion.h1>

        {/* typing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl md:text-2xl text-white/50 font-light mb-10 h-12 flex items-center justify-center"
        >
          <TypeAnimation
            sequence={["Full Stack Developer", 2000, "React & Node.js Expert", 2000, "AI Enthusiast", 2000, "Problem Solver", 2000]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="neon-text-cyan font-mono"
          />
        </motion.div>

        {/* description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/40 max-w-2xl mx-auto text-lg leading-relaxed mb-12"
        >
          Building scalable full-stack applications with a passion for clean code,
          exceptional user experiences, and AI-powered innovations.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className="relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #2a5298, #4a90d9)",
              boxShadow: "0 0 25px rgba(74,144,217,0.25)",
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="neon-btn px-8 py-4 rounded-xl font-semibold text-white/80 relative z-10"
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <StatCounter key={i} value={stat.value} label={stat.label} loaded={loaded} />
          ))}
        </motion.div>

        {/* social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex items-center justify-center gap-6"
        >
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.4 + i * 0.1 }}
              className={`glass p-3 rounded-xl text-white/40 ${social.color} transition-all duration-300`}
              title={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
          <motion.a
            href="mailto:ssridhiman2009@gmail.com"
            whileHover={{ scale: 1.15, y: -4 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.7 }}
            className="glass p-3 rounded-xl text-white/40 hover:text-[#b8c8e8] transition-all duration-300"
            title="Email"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </motion.a>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-white/20"
          >
            <span className="text-xs tracking-widest font-mono">SCROLL</span>
            <div className="w-px h-10 bg-gradient-to-b from-[#4a90d9]/40 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
