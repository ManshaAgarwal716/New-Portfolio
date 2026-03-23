import { motion } from "framer-motion";

const footerChars = ["<", "M", "A", " ", "/", ">"];

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono text-xl font-bold flex">
            {footerChars.map((ch, i) => (
              <motion.span
                key={i}
                whileHover={{ y: -2 }}
                className="gradient-text cursor-default"
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </div>

          <p className="text-white/20 text-sm font-mono">
            © 2025 Mansha Agarwal · Built with React + Framer Motion
          </p>

          <div className="flex items-center gap-1.5 text-xs font-mono text-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4a90d9] animate-pulse-slow inline-block" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
