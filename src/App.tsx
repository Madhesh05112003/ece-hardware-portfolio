import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06080D] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Accessible Skip-to-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#06080D] focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative">
          <HeroSection />
          <div className="hairline-divider" aria-hidden="true" />
          <AboutSection />
          <div className="hairline-divider" aria-hidden="true" />
          <SkillsSection />
          <div className="hairline-divider" aria-hidden="true" />
          <ProjectsSection />
          <div className="hairline-divider" aria-hidden="true" />
          <ExperienceSection />
          <div className="hairline-divider" aria-hidden="true" />
          <AchievementsSection />
          <div className="hairline-divider" aria-hidden="true" />
          <EducationSection />
          <div className="hairline-divider" aria-hidden="true" />
          <ResumeSection />
          <div className="hairline-divider" aria-hidden="true" />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
