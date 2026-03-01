import { motion } from "framer-motion";
import { ChevronDown, Zap, Trophy, Star, Download } from "lucide-react";

const easing = [0.22, 0.61, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="particle-bg" />
      <div className="animated-grid absolute inset-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background pointer-events-none" />

      <div className="container relative z-10 flex flex-col items-center justify-center text-center py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          className="max-w-3xl"
        >
          {/* Badge removed */}

          <motion.h1
            className="font-heading text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="glow-text bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              AAMER FAIZ
            </span>
          </motion.h1>

          <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-semibold text-text-secondary tracking-wide">
            Frontend Systems — Engineered for Scale
          </p>

          <p className="mt-6 font-mono text-sm sm:text-base text-text-secondary tracking-wide">
            React · TypeScript · Production Stability · Real-Time Systems
          </p>

          {/* XP Bar */}
          <motion.div
            className="mt-8 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-text-subtle">EXPERIENCE POINTS</span>
              <span className="font-mono text-xs text-primary">5+ YEARS / ∞</span>
            </div>
            <div className="xp-bar">
              <motion.div
                className="xp-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ delay: 0.8, duration: 1.5, ease: easing }}
              />
            </div>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            className="flex gap-6 mt-8 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            {[
              { icon: <Zap className="w-4 h-4 text-accent" />, label: "200+ Scripts", sub: "Deployed" },
              { icon: <Trophy className="w-4 h-4 text-accent" />, label: "2 Awards", sub: "Earned" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                  {s.icon}
                </div>
                <div className="text-left">
                  <p className="font-mono text-sm font-semibold text-foreground">{s.label}</p>
                  <p className="font-mono text-xs text-text-subtle">{s.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Download CV Button — below stats */}
          <motion.a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3 mt-10 rounded-full font-mono text-sm font-bold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-[0_0_20px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_30px_hsl(var(--accent)/0.4)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-4 h-4" />
            Download CV
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 inset-x-0 mx-auto w-fit flex flex-col items-center gap-1 text-text-subtle"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs">Scroll to explore</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
