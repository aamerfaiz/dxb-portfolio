import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import IntroAnimation from "@/components/IntroAnimation";
import FloatingNavbar from "@/components/FloatingNavbar";
import HeroSection from "@/components/HeroSection";
import IdentitySection from "@/components/IdentitySection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CaseStudies from "@/components/CaseStudies";
import ImpactMetrics from "@/components/ImpactMetrics";
import TechStackMatrix from "@/components/TechStackMatrix";
import ProjectsSection from "@/components/ProjectsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  return (
    <>
      <AnimatePresence>
        {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      </AnimatePresence>
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <FloatingNavbar />
        <HeroSection />
        <IdentitySection />
        <ExperienceTimeline />
        <CaseStudies />
        <ImpactMetrics />
        <TechStackMatrix />
        <ProjectsSection />
        <PhilosophySection />
        <ContactSection />
      </main>
    </>
  );
};

export default Index;
