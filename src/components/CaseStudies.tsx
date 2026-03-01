import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

interface CaseStudy {
  title: string;
  problem: string;
  architecture: string[];
  highlights: { label: string; value: string }[];
  difficulty: string;
  icon: string;
}

const studies: CaseStudy[] = [
  {
    title: "Self-Service BI Platform",
    problem: "Enterprise clients needed real-time analytics with AI-powered insights, ETL pipeline visualization, and interactive dashboards — all within a single unified platform.",
    architecture: ["WebSocket Server", "AI Chatbot Engine", "ETL Pipeline (JointJS)", "DevExpress Dashboards", "Component Library (30+)", "CK Editor"],
    highlights: [
      { label: "Components", value: "30+" },
      { label: "Render Improvement", value: "25–35%" },
      { label: "Real-time Protocol", value: "WebSockets" },
      { label: "Visualization", value: "JointJS + DevExpress" },
    ],
    difficulty: "LEGENDARY",
    icon: "🎯",
  },
  {
    title: "Real-Time Ship Tracking",
    problem: "Operations required live vessel visibility with accurate shipment context in one interface. A real-time ship tracking tool was delivered using Leaflet, integrated with a third-party tracking system and an AI module for shipment details.",
    architecture: ["Leaflet Mapping", "Live Tracking Feed", "Tracking Integration", "AI Shipment Insights", "Route Visualization", "Status Monitoring"],
    highlights: [
      { label: "Mapping Library", value: "Leaflet" },
      { label: "Tracking Source", value: "3rd-Party System" },
      { label: "AI Capability", value: "Shipment Details" },
      { label: "Experience", value: "Real-time Visibility" },
    ],
    difficulty: "LEGENDARY",
    icon: "🚢",
  },
  {
    title: "Logistics Automation",
    problem: "TMS bidding workflows were heavily manual and slow. Web automation scripts were implemented to automate the bidding process, along with a client platform for configuring and managing bidding rules.",
    architecture: ["Automation Engine", "ElectronJS Desktop App", "REST API Gateway", "TMS Integration Layer", "Reporting Dashboard", "Vanilla JavaScript"],
    highlights: [
      { label: "Automation Scripts", value: "200+" },
      { label: "Productivity Gain", value: "50%" },
      { label: "Automation Core", value: "Vanilla JS" },
      { label: "Integration", value: "REST APIs" },
    ],
    difficulty: "EPIC",
    icon: "⚡",
  },
  {
    title: "EdTech Infrastructure",
    problem: "Educational teams needed video conferencing, LMS workflows, and automated assessments in one platform. Frontend modules were integrated with backend-team APIs to support scheduling, classes, exams, grading, and content delivery.",
    architecture: ["Video Engine (BigBlueButton)", "ElectronJS Client", "Multi-Role Dashboards", "Assessment Automation", "E-Learning Platform", "Grading System"],
    highlights: [
      { label: "API Integrations", value: "150+" },
      { label: "Assessment Efficiency", value: "80%" },
      { label: "Video Platform", value: "BigBlueButton" },
      { label: "Desktop App", value: "ElectronJS" },
    ],
    difficulty: "RARE",
    icon: "🚀",
  },
];

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  const diffColor = study.difficulty === "LEGENDARY" ? "text-accent border-accent/30 bg-accent/10" :
    study.difficulty === "EPIC" ? "text-primary border-primary/30 bg-primary/10" :
    "text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10";

  return (
    <motion.div
      ref={ref}
      className={`glass-matte rounded-xl overflow-hidden transition-all duration-700 easing-smooth ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">{study.icon}</span>
          <h3 className="font-heading text-xl font-bold text-foreground">{study.title}</h3>
          <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${diffColor}`}>
            {study.difficulty}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <span className="font-mono text-xs text-text-subtle uppercase tracking-wider">🎮 Mission Brief</span>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed">{study.problem}</p>
          </div>

          <div>
            <span className="font-mono text-xs text-text-subtle uppercase tracking-wider">🏗️ Architecture</span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {study.architecture.map((block) => (
                <motion.div
                  key={block}
                  className="bg-surface-2 rounded-lg px-3 py-2 text-xs font-mono text-text-secondary border border-border/50 hover:border-primary/40 hover:shadow-[0_0_12px_hsl(var(--primary)/0.1)] transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                >
                  {block}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 lg:gap-4 pt-6 border-t border-border/50">
          {study.highlights.map((h) => (
            <div key={h.label} className="text-center">
              <p className="font-mono text-xl font-bold bg-gradient-to-r from-primary to-neon-cyan bg-clip-text text-transparent">{h.value}</p>
              <p className="font-mono text-xs leading-tight text-text-subtle mt-1">{h.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="case-studies" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container max-w-[1100px]">
        <div className="flex justify-center mb-16 lg:justify-start">
          <h2
            ref={ref}
            className={`text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground transition-all duration-700 easing-smooth ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            🗺️ Mission Archive
          </h2>
        </div>

        <div className="space-y-8">
          {studies.map((s, i) => (
            <CaseStudyCard key={s.title} study={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
