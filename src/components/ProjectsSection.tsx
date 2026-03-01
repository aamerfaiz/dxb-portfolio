import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

const projects = [
  {
    title: "FOOTMOB AUCTIONS",
    desc: "Real-time football player auction platform that streamlines local team auctions with live bidding and player management.",
    tech: ["React", "Firebase", "Real-time DB"],
    outcome: "Streamlined local team auction workflows",
    status: "Active",
    icon: "⚽",
    rarity: "EPIC",
  },
  {
    title: "THAT GAMING THING",
    desc: "Social gaming community platform with active Discord presence and plans for a desktop application.",
    tech: ["React", "Community Platform", "Discord"],
    outcome: "Growing social gaming community",
    status: "In Development",
    icon: "🎮",
    rarity: "RARE",
  },
];

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="scroll-mt-24 py-24 lg:py-32 relative overflow-hidden">
      <div className="particle-bg" />
      <div className="container max-w-[1100px] relative z-10">
        <div className="flex flex-col items-center gap-3 mb-16 lg:flex-row lg:items-center lg:gap-4">
          <h2
            ref={ref}
            className={`text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground transition-all duration-700 easing-smooth ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            🎮 Side Quests
          </h2>
          <span className="level-badge">2 ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="glass-matte rounded-xl p-6 lg:p-8 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <h3 className="font-heading text-lg font-bold text-foreground">{p.title}</h3>
                </div>
                <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  p.rarity === "EPIC" ? "text-primary border-primary/30 bg-primary/10" : "text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10"
                }`}>
                  {p.rarity}
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">{p.desc}</p>
              <p className="text-sm text-text-secondary mb-4">
                <span className="font-mono text-xs text-text-subtle">Outcome: </span>
                {p.outcome}
              </p>
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-border text-text-subtle hover:border-primary/30 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className={`font-mono text-xs font-bold sm:ml-4 ${p.status === "Active" ? "text-neon-green" : "text-accent"}`}>
                  {p.status === "Active" ? "● " : "◌ "}{p.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

