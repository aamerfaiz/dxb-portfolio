import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const metrics = [
  { value: 30, suffix: "+", label: "Frontend Components", sub: "BI Platform", icon: "🧩" },
  { value: 200, suffix: "+", label: "Automation Scripts", sub: "Deployed", icon: "⚡" },
  { value: 150, suffix: "+", label: "API Integrations", sub: "EdTech", icon: "🔗" },
  { value: 25, suffix: "–35%", label: "Render Efficiency", sub: "Improvement", icon: "🚀" },
  { value: 50, suffix: "%", label: "Productivity", sub: "Improvement", icon: "📈" },
  { value: 80, suffix: "%", label: "Assessment Efficiency", sub: "Gain", icon: "🎯" },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!active || hasRun.current) return;
    hasRun.current = true;
    const duration = 1200;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function ImpactMetrics() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="particle-bg" />
      <div className="container max-w-[1100px] relative z-10">
        <div className="flex flex-col items-center gap-3 mb-16 lg:flex-row lg:items-center lg:gap-4">
          <h2
            className={`text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground transition-all duration-700 easing-smooth ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            🏅 Achievement Stats
          </h2>
          <span className="level-badge">ALL UNLOCKED</span>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 easing-smooth ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="achievement-card p-6 rounded-xl group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -3 }}
            >
              <span className="text-2xl mb-3 block">{m.icon}</span>
              <p className="font-mono text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-neon-cyan bg-clip-text text-transparent">
                <CountUp target={m.value} suffix={m.suffix} active={isVisible} />
              </p>
              <p className="text-sm text-text-secondary mt-2 font-medium">{m.label}</p>
              <p className="font-mono text-xs text-text-subtle">{m.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
