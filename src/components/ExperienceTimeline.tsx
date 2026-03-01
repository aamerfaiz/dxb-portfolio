import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import { Trophy, Star, MapPin, Flag } from "lucide-react";

const techLogos: Record<string, string> = {
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  ReactJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Express: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
};

interface Role {
  company: string;
  location: string;
  duration: string;
  title: string;
  systemBuilt: string;
  decisions: string[];
  impact: string[];
  award?: string;
  level: string;
  xp: number;
  highlightedTech: string[];
}

const roles: Role[] = [
  {
    company: "Suadeo.fr / Sonorbi",
    location: "Dubai, UAE",
    duration: "Dec 2024 – Present",
    title: "Senior Frontend Developer",
    systemBuilt: "Self-Service BI Platform with AI Chatbot + Real-time Messaging",
    decisions: [
      "WebSockets for live data streaming",
      "Lazy loading improving render efficiency 25–35%",
      "Structured response parsing for AI chatbot output",
      "ETL pipeline visualization via JointJS",
      "DevExpress/DevExtreme for interactive dashboards",
      "Real-time ship tracking tool with Leaflet, third-party tracking integration, and AI shipment details module",
    ],
    impact: [
      "30+ reusable frontend components built",
      "Awarded early increment in 6 months",
      "Trusted production problem solver",
    ],
    award: "Early Increment — 6 months",
    level: "LEGENDARY",
    xp: 95,
    highlightedTech: ["JavaScript", "React", "Express"],
  },
  {
    company: "AVRL",
    location: "Austin, TX (Remote)",
    duration: "Jan 2022 – Dec 2024",
    title: "Frontend Developer -> Supervisor",
    systemBuilt: "Logistics Automation Platform — TMS + Desktop App",
    decisions: [
      "200+ automation scripts for logistics workflows",
      "ElectronJS desktop application for offline operations",
      "REST API integrations with third-party logistics",
      "Responsive cross-platform interfaces",
    ],
    impact: [
      "50% productivity improvement across operations",
      "Promoted to Supervisor for operational leadership",
      "Streamlined carrier & shipment management",
    ],
    award: "Promoted to Supervisor",
    level: "EPIC",
    xp: 82,
    highlightedTech: ["JavaScript"],
  },
  {
    company: "Presenova",
    location: "Bangalore, India",
    duration: "Jan 2021 – Dec 2021",
    title: "Frontend Developer",
    systemBuilt: "EdTech Infrastructure — Video Conferencing + E-Learning",
    decisions: [
      "ElectronJS + BigBlueButton for video conferencing",
      "150+ API integrations for LMS platform",
      "Assessment and grading automation system",
    ],
    impact: [
      "80% improvement in assessment efficiency",
      "Full e-learning platform delivered",
      "Scalable video conferencing solution shipped",
    ],
    level: "RARE",
    xp: 70,
    highlightedTech: ["BigBlueButton", "DOM Handling", "ReactJS"],
  },
];

function RoadCard({ role, index }: { role: Role; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  const levelBadgeColor =
    role.level === "LEGENDARY"
      ? "text-accent border-accent/30 bg-accent/10"
      : role.level === "EPIC"
      ? "text-primary border-primary/30 bg-primary/10"
      : "text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10";

  const nodeGlow =
    role.level === "LEGENDARY"
      ? "shadow-[0_0_30px_hsl(var(--accent)/0.5)] border-accent"
      : role.level === "EPIC"
      ? "shadow-[0_0_24px_hsl(var(--primary)/0.4)] border-primary"
      : "shadow-[0_0_18px_hsl(48_100%_70%/0.3)] border-primary/60";

  return (
    <motion.div
      ref={ref}
      className={`relative transition-all duration-700 easing-smooth ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      viewport={{ once: true }}
    >
      {/* Checkpoint node */}
      <div className="flex justify-center mb-4">
        <motion.div
          className="relative"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: index * 0.2 + 0.1, type: "spring", stiffness: 200 }}
          viewport={{ once: true }}
        >
          <div className={`w-14 h-14 rounded-full bg-background border-[3px] ${nodeGlow} flex items-center justify-center`}>
            {index === 0 ? (
              <Flag className="w-5 h-5 text-accent" />
            ) : (
              <MapPin className="w-5 h-5 text-primary" />
            )}
          </div>
          <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-mono text-[10px] font-black">
            {roles.length - index}
          </div>
        </motion.div>
      </div>

      {/* Card */}
      <div className="glass-matte rounded-xl p-6 lg:p-7 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)), transparent)`,
          }}
        />

        <div className="flex flex-wrap items-center gap-3 mb-2">
          <h3 className="font-heading text-lg font-bold text-foreground">{role.company}</h3>
          <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${levelBadgeColor}`}>
            {role.level}
          </span>
          {role.award && (
            <span className="flex w-full sm:w-auto items-center gap-1 font-mono text-[11px] text-accent">
              <Trophy className="w-3 h-3" /> {role.award}
            </span>
          )}
        </div>
        <p className="font-mono text-[11px] text-text-subtle sm:hidden">
          {role.title}
          <br />
          {role.location}
          <br />
          {role.duration}
        </p>
        <p className="hidden sm:block font-mono text-[11px] text-text-subtle">
          {role.title} · {role.location} · {role.duration}
        </p>

        {role.highlightedTech.length > 0 && (
          <div className="mt-3">
            <span className="font-mono text-[10px] text-text-subtle uppercase tracking-wider">🔑 Key Tech</span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {role.highlightedTech.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border border-primary/50 bg-primary/10 text-primary"
                >
                  {techLogos[tech] && (
                    <img src={techLogos[tech]} alt={tech} className="w-3.5 h-3.5" loading="lazy" />
                  )}
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3 mb-4">
          <div className="flex justify-between mb-1">
            <span className="font-mono text-[10px] text-text-subtle">QUEST PROGRESS</span>
            <span className="font-mono text-[10px] text-primary">{role.xp}%</span>
          </div>
          <div className="xp-bar">
            <motion.div
              className="xp-bar-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${role.xp}%` }}
              transition={{ delay: 0.4, duration: 1.2 }}
              viewport={{ once: true }}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <span className="font-mono text-xs text-text-subtle uppercase tracking-wider flex items-center gap-2">
              <Star className="w-3 h-3 text-accent" /> System Built
            </span>
            <p className="text-sm text-text-secondary mt-1">{role.systemBuilt}</p>
          </div>
          <div>
            <span className="font-mono text-xs text-text-subtle uppercase tracking-wider">⚔️ Technical Decisions</span>
            <ul className="mt-1 space-y-0.5">
              {role.decisions.map((d) => (
                <li key={d} className="text-sm text-text-secondary flex gap-2">
                  <span className="text-primary mt-0.5">→</span> {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-mono text-xs text-text-subtle uppercase tracking-wider">🏆 Impact Achieved</span>
            <ul className="mt-1 space-y-0.5">
              {role.impact.map((imp) => (
                <li key={imp} className="text-sm text-text-secondary flex gap-2">
                  <span className="text-neon-green mt-0.5">✓</span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: imp.replace(
                        /(\d+[\+%–-]*\d*%?)/g,
                        '<span class="font-mono text-accent font-bold">$1</span>'
                      ),
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* Road connector between two stops — renders a curved dashed SVG */
function RoadConnector({ from, to }: { from: "left" | "center" | "right"; to: "left" | "center" | "right" }) {
  // Map positions to X percentages
  const xMap = { left: 20, center: 50, right: 80 };
  const x1 = xMap[from];
  const x2 = xMap[to];

  return (
    <div className="hidden lg:block w-full h-28 relative" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Shadow */}
        <path
          d={`M ${x1} 0 C ${x1} 50, ${x2} 50, ${x2} 100`}
          stroke="hsl(var(--primary))"
          strokeWidth="0.8"
          fill="none"
          opacity="0.08"
          filter="blur(2px)"
        />
        {/* Dashed road */}
        <path
          d={`M ${x1} 0 C ${x1} 50, ${x2} 50, ${x2} 100`}
          stroke="hsl(var(--primary))"
          strokeWidth="0.4"
          strokeDasharray="2.5 2"
          fill="none"
          opacity="0.35"
          strokeLinecap="round"
        />
      </svg>
      {/* Glowing dot at midpoint */}
      <div
        className="absolute w-2 h-2 rounded-full bg-primary/40 shadow-[0_0_8px_hsl(var(--primary)/0.4)]"
        style={{ left: `${(x1 + x2) / 2}%`, top: "50%", transform: "translate(-50%, -50%)" }}
      />
    </div>
  );
}

// Layout: Suadeo=left, AVRL=center, Presenova=right (top to bottom)
const gridPositions = [
  "lg:col-start-1 lg:col-end-2",  // left
  "lg:col-start-2 lg:col-end-3",  // center
  "lg:col-start-3 lg:col-end-4",  // right
] as const;

const connectorPairs: Array<{ from: "left" | "center" | "right"; to: "left" | "center" | "right" }> = [
  { from: "left", to: "center" },
  { from: "center", to: "right" },
];

export default function ExperienceTimeline() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="scroll-mt-24 py-24 lg:py-32 relative overflow-hidden">
      <div className="container max-w-[1200px] relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 mb-20 text-center">
          <h2
            ref={ref}
            className={`font-heading text-3xl lg:text-4xl font-bold text-foreground transition-all duration-700 easing-smooth ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            🗺️ Career Roadmap
          </h2>
          <span className="level-badge">
            <Flag className="w-3 h-3" />
            3 CHECKPOINTS CLEARED
          </span>
          <p className="font-mono text-sm text-text-subtle max-w-md">
            Follow the road — each checkpoint is a level-up with new skills unlocked and bosses defeated.
          </p>
        </div>

        {/* Desktop: 3-column grid with road connectors */}
        <div className="hidden lg:block">
          {/* Suadeo — left column */}
          <div className="grid grid-cols-3 gap-8">
            <div className={gridPositions[0]}>
              <RoadCard role={roles[0]} index={0} />
            </div>
          </div>

          {/* Connector: left → center */}
          <RoadConnector from="left" to="center" />

          {/* AVRL — center column */}
          <div className="grid grid-cols-3 gap-8">
            <div className={gridPositions[1]}>
              <RoadCard role={roles[1]} index={1} />
            </div>
          </div>

          {/* Connector: center → right */}
          <RoadConnector from="center" to="right" />

          {/* Presenova — right column */}
          <div className="grid grid-cols-3 gap-8">
            <div className={gridPositions[2]}>
              <RoadCard role={roles[2]} index={2} />
            </div>
          </div>

          {/* Connector to START */}
          <div className="hidden lg:flex justify-end pr-[calc(33.333%/2)] h-16">
            <div className="w-px bg-gradient-to-b from-primary/30 to-transparent" />
          </div>

          {/* Journey start */}
          <div className="grid grid-cols-3 gap-8">
            <div className="lg:col-start-3 lg:col-end-4">
              <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center bg-background">
                  <span className="font-mono text-[10px] text-text-subtle font-bold">START</span>
                </div>
                <span className="font-mono text-[10px] text-text-subtle">2021 · Journey Begins</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile: stacked layout */}
        <div className="lg:hidden flex flex-col gap-12">
          {roles.map((role, i) => (
            <div key={role.company}>
              <RoadCard role={role} index={i} />
              {i < roles.length - 1 && (
                <div className="flex justify-center my-6">
                  <div className="w-px h-16 bg-gradient-to-b from-primary/40 to-primary/10" />
                </div>
              )}
            </div>
          ))}
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center bg-background">
              <span className="font-mono text-[10px] text-text-subtle font-bold">START</span>
            </div>
            <span className="font-mono text-[10px] text-text-subtle">2021 · Journey Begins</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



