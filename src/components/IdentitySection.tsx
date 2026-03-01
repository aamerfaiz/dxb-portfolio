import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import { Shield, Cpu, Layers, Gauge } from "lucide-react";

const markers = [
  { label: "Rapid Issue Resolution", icon: <Shield className="w-4 h-4" />, color: "text-neon-green" },
  { label: "System Stability", icon: <Cpu className="w-4 h-4" />, color: "text-neon-cyan" },
  { label: "Scalable Architecture", icon: <Layers className="w-4 h-4" />, color: "text-primary" },
  { label: "Performance-First", icon: <Gauge className="w-4 h-4" />, color: "text-accent" },
];

export default function IdentitySection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="identity" className="scroll-mt-24 py-24 lg:py-32 relative overflow-hidden">
      <div className="particle-bg" />
      <div
        ref={ref}
        className={`container max-w-[1100px] relative z-10 transition-all duration-700 easing-smooth ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="level-badge mb-8">
          <span>📋</span> PLAYER PROFILE
        </div>

        <p className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold leading-relaxed text-foreground max-w-3xl">
          5+ years building{" "}
          <span className="bg-gradient-to-r from-primary to-neon-cyan bg-clip-text text-transparent">
            production-grade frontend systems
          </span>{" "}
          across Big Data Analytics, Logistics Automation, and EdTech.{" "}
          <br />
          From WebSocket-driven real-time platforms to 200+ automation script deployments.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {markers.map((m, i) => (
            <motion.div
              key={m.label}
              className="glass-matte rounded-xl p-5 text-center group cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <div className={`${m.color} mb-3 flex justify-center`}>
                {m.icon}
              </div>
              <span className="font-mono text-xs text-text-secondary group-hover:text-foreground transition-colors">
                {m.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
