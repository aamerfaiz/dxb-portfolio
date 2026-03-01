import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

const philosophies = [
  { quote: "Production stability isn't a feature — it's the foundation.", icon: "🛡️" },
  { quote: "Architecture decisions compound. Choose deliberately.", icon: "🧠" },
  { quote: "Scale is earned through structure, not speed.", icon: "🏗️" },
];

export default function PhilosophySection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 lg:py-32">
      <div
        ref={ref}
        className={`container max-w-[1100px] transition-all duration-700 easing-smooth ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex flex-col items-center gap-3 mb-16 lg:flex-row lg:items-center lg:gap-4">
          <h2 className="text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground">
            🧠 Passive Skills
          </h2>
          <span className="level-badge">ALWAYS ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16">
          <div className="space-y-6">
            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed">
              I don't build pages! I build{" "}
              <span className="bg-gradient-to-r from-primary to-neon-cyan bg-clip-text text-transparent font-bold">
                systems
              </span>
              . Every component is a contract. Every architecture decision is measured against production stability, render efficiency, and long-term maintainability.
            </p>
            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed">
              The best frontend systems are invisible. Users never see the WebSocket reconnection logic, the lazy-loaded module boundaries, or the structured error recovery. They just see software that works.
            </p>
          </div>

          <div className="space-y-4">
            {philosophies.map((p, i) => (
              <motion.div
                key={i}
                className="achievement-card p-5 rounded-xl"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="text-xl mb-2 block">{p.icon}</span>
                <blockquote className="font-mono text-sm text-text-secondary italic leading-relaxed">
                  "{p.quote}"
                </blockquote>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

