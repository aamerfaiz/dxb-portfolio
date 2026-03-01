import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="scroll-mt-24 py-24 lg:py-32 border-t border-border relative overflow-hidden">
      <div className="particle-bg" />
      <div
        ref={ref}
        className={`container max-w-[1100px] relative z-10 transition-all duration-700 easing-smooth ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex flex-col items-center gap-3 mb-12 lg:flex-row lg:items-center lg:gap-4">
          <h2 className="text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground">
            Connect
          </h2>
          <span className="level-badge">OPEN TO PARTY</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { href: "mailto:aamrfz@gmail.com", icon: <Mail className="w-4 h-4" />, label: "aamrfz@gmail.com", iconContainerClass: "px-[1px]" },
            { href: undefined, icon: <MapPin className="w-4 h-4" />, label: "Dubai, UAE", iconContainerClass: "" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="glass-matte rounded-xl p-4 flex items-center gap-3"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className={`w-8 h-8 shrink-0 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary ${item.iconContainerClass}`}
              >
                {item.icon}
              </div>
              {item.href ? (
                <a href={item.href} className="font-mono text-sm text-text-secondary hover:text-primary transition-colors">
                  {item.label}
                </a>
              ) : (
                <span className="font-mono text-sm text-text-secondary">{item.label}</span>
              )}
            </motion.div>
          ))}

          <motion.a
            href="https://github.com/aamerfaiz"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-matte rounded-xl p-4 flex items-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="inline-flex items-center gap-2 font-mono text-sm text-text-secondary hover:text-primary transition-colors">
              <img src="/icons/github.svg" alt="GitHub" className="w-4 h-4" />
              GitHub
            </span>
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/aamerfaiz"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-matte rounded-xl p-4 flex items-center"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <span className="inline-flex items-center gap-2 font-mono text-sm text-text-secondary hover:text-primary transition-colors">
              <img src="/icons/linkedin.svg" alt="LinkedIn" className="w-4 h-4" />
              LinkedIn
            </span>
          </motion.a>
        </div>

        <p className="font-mono text-xs text-text-subtle mt-16">
          © {new Date().getFullYear()} Aamer Faiz. Engineered with precision.
        </p>
      </div>
    </section>
  );
}
