import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";

const techLogos: Record<string, string> = {
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  NextJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "Material UI": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  Firebase: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  ElectronJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg",
  NodeJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  ExpressJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  JIRA: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
};

const stack: Record<string, { techs: string[]; icon: string }> = {
  Core: { techs: ["React", "TypeScript", "JavaScript", "NextJS", "HTML", "CSS", "ElectronJS"], icon: "⚔️" },
  "UI Frameworks": { techs: ["Material UI", "Bootstrap", "DevExtreme", "DevExpress", "JointJS"], icon: "🎨" },
  "Real-Time": { techs: ["WebSockets", "Firebase"], icon: "⚡" },
  "Backend Basics": { techs: ["NodeJS", "ExpressJS", "Python", "MongoDB", "MySQL"], icon: "🗄️" },
  Tools: { techs: ["Git", "JIRA", "Monday"], icon: "🛠️" },
};

export default function TechStackMatrix() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="stack" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container max-w-[1100px]">
        <div className="flex flex-col items-center gap-3 mb-16 lg:flex-row lg:items-center lg:gap-4">
          <h2
            ref={ref}
            className={`text-center lg:text-left font-heading text-3xl lg:text-4xl font-bold text-foreground transition-all duration-700 easing-smooth ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            🎒 Skill Inventory
          </h2>
          <span className="level-badge">{Object.values(stack).reduce((a, b) => a + b.techs.length, 0)} SKILLS</span>
        </div>

        <div className="space-y-8">
          {Object.entries(stack).map(([category, { techs, icon }], catIndex) => {
            const { ref: rowRef, isVisible: rowVisible } = useScrollReveal(0.1);
            return (
              <motion.div
                key={category}
                ref={rowRef}
                className={`transition-all duration-700 easing-smooth ${
                  rowVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: catIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="font-mono text-xs text-text-subtle uppercase tracking-wider flex items-center gap-2">
                  {icon} {category}
                </span>
                <div className="flex flex-wrap gap-2 mt-3">
                  {techs.map((t, i) => (
                    <motion.span
                      key={t}
                      className="font-mono text-xs px-4 py-2.5 rounded-lg border border-border bg-surface-2 text-text-secondary hover:border-primary/50 hover:text-foreground hover:shadow-[0_0_20px_hsl(var(--primary)/0.15)] hover:bg-surface-3 transition-all duration-200 cursor-default flex items-center gap-2"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: catIndex * 0.05 + i * 0.03 }}
                      viewport={{ once: true }}
                    >
                      {techLogos[t] && (
                        <img src={techLogos[t]} alt={t} className="w-4 h-4" loading="lazy" />
                      )}
                      {t}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

