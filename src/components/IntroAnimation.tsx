import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");

  useEffect(() => {
    const holdTimer = setTimeout(() => setPhase("hold"), 500);
    const exitTimer = setTimeout(() => setPhase("exit"), 1800);
    const doneTimer = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? null : null}
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
        initial={{ opacity: 1 }}
        animate={phase === "exit" ? { opacity: 0, scale: 1.1 } : { opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
        onAnimationComplete={() => {
          if (phase === "exit") onComplete();
        }}
      >
        {/* Animated grid background */}
        <div className="absolute inset-0 animated-grid opacity-40" />

        {/* Floating gold particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 200 + i * 80,
                height: 200 + i * 80,
                background: `radial-gradient(circle, hsl(var(--primary) / ${0.12 - i * 0.015}), transparent 70%)`,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                x: [0, 30 * (i % 2 === 0 ? 1 : -1), 0],
                y: [0, -20 * (i % 2 === 0 ? -1 : 1), 0],
              }}
              transition={{
                duration: 6 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Giant name */}
        <div className="relative z-20 select-none flex flex-col items-center">
          <motion.h1
            className="font-heading font-black text-[20vw] md:text-[14vw] lg:text-[12vw] leading-[0.85] tracking-tighter whitespace-nowrap"
            style={{ color: "hsl(var(--primary))" }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={
              phase === "exit"
                ? { opacity: 0, y: -80, scale: 1.3 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          >
            AAMER
          </motion.h1>
          <motion.h1
            className="font-heading font-black text-[20vw] md:text-[14vw] lg:text-[12vw] leading-[0.85] tracking-tighter whitespace-nowrap"
            style={{ color: "hsl(var(--accent))" }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={
              phase === "exit"
                ? { opacity: 0, y: -80, scale: 1.3 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          >
            FAIZ
          </motion.h1>

          {/* Glow line under name */}
          <motion.div
            className="mt-6 h-[2px] rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent, hsl(var(--primary)), hsl(var(--accent)), transparent)",
            }}
            initial={{ width: 0, opacity: 0 }}
            animate={
              phase === "exit"
                ? { width: 0, opacity: 0 }
                : { width: "60vw", opacity: 1 }
            }
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          />
        </div>

        {/* Subtle corner vignettes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 50%, hsl(var(--background)) 100%)",
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
