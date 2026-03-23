import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const contactInfo = [
  {
    label: "Email",
    value: "ssridhiman2009@gmail.com",
    href: "mailto:ssridhiman2009@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    accent: "rgba(74,144,217,0.2)",
  },
  {
    label: "Phone",
    value: "+91 9555893219",
    href: "tel:+919555893219",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    accent: "rgba(143,168,204,0.18)",
  },
  {
    label: "Location",
    value: "Sonipat, India",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    accent: "rgba(42,82,152,0.25)",
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass = "w-full glass rounded-xl px-4 py-3 text-white/80 placeholder-white/15 text-sm border border-white/6 focus:border-[#4a90d9]/40 focus:outline-none focus:ring-1 focus:ring-[#4a90d9]/20 transition-all bg-transparent";

  return (
    <section id="contact" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 glass neon-border-cyan rounded-full px-5 py-2 mb-6 text-sm font-mono text-[#8fa8cc]"
          >
            <span>{"< "}</span>Contact<span>{" />"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white/90 mb-4"
          >
            Let's <span className="gradient-text">Connect</span>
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
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                whileHover={{ scale: 1.02, x: 4 }}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4 glass rounded-2xl p-5 border border-white/6 hover:border-[#4a90d9]/20 transition-all group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-[#8fa8cc] group-hover:text-white transition-colors flex-shrink-0"
                  style={{ background: info.accent }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="text-white/25 text-xs font-mono mb-0.5">{info.label}</p>
                  <p className="text-white/65 font-medium text-sm">{info.value}</p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-6 border border-white/6"
            >
              <p className="text-white/30 text-sm mb-4 font-medium">Find me on</p>
              <div className="flex gap-3">
                {[
                  { label: "GitHub", href: "https://github.com/manshaagarwal", color: "#b8c8e8" },
                  { label: "LinkedIn", href: "https://linkedin.com/in/manshaagarwal", color: "#4a90d9" },
                  { label: "Codeforces", href: "https://codeforces.com/profile/manshaagarwal", color: "#8fa8cc" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex-1 glass py-3 rounded-xl text-center text-xs font-mono transition-all border border-white/6 hover:border-[#4a90d9]/25"
                    style={{ color: social.color }}
                  >
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8 border border-white/6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">✉️</div>
                  <h3 className="text-2xl font-bold gradient-text mb-2">Message Sent!</h3>
                  <p className="text-white/35">Thanks for reaching out. I'll get back to you soon.</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSubmitted(false)}
                    className="mt-6 neon-btn px-6 py-3 rounded-xl text-sm font-medium text-white/70 relative z-10"
                  >
                    Send Another
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/30 text-xs font-mono mb-2">Name</label>
                      <input type="text" required placeholder="Your name" value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-white/30 text-xs font-mono mb-2">Email</label>
                      <input type="email" required placeholder="your@email.com" value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/30 text-xs font-mono mb-2">Subject</label>
                    <input type="text" required placeholder="What's this about?" value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className={inputClass} />
                  </div>

                  <div>
                    <label className="block text-white/30 text-xs font-mono mb-2">Message</label>
                    <textarea required rows={5} placeholder="Tell me about your project..." value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={`${inputClass} resize-none`} />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl font-semibold text-white relative overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, #2a5298, #4a90d9)",
                      boxShadow: "0 0 25px rgba(74,144,217,0.2)",
                    }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send Message
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                          <line x1="22" y1="2" x2="11" y2="13" />
                          <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                      </span>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
