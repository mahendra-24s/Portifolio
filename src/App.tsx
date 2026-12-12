import React, { useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { CustomCursor } from './components/common/CustomCursor';
import { Preloader } from './components/common/Preloader';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { AlgoFolioSection } from './components/venture/AlgoFolioSection';
import { JourneySection } from './components/journey/JourneySection';
import { ExploringSection } from './components/exploring/ExploringSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/common/Footer';
import { ResumeModal } from './components/common/ResumeModal';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const { scrollTo } = useSmoothScroll();

  const handleNavigate = (sectionId: string) => {
    scrollTo(`#${sectionId}`);
  };

  return (
    <div className="relative min-h-screen bg-[#ffffff] text-[#1d1d1f] dark:bg-[#000000] dark:text-[#f5f5f7] font-sans selection:bg-[#0071e3]/20 selection:text-[#1d1d1f] dark:selection:bg-[#2997ff]/25 dark:selection:text-white transition-colors duration-300">
      {/* Interactive Custom Cursor (Desktop Only) */}
      <CustomCursor />

      {/* Initial Minimalist Preloader Sequence */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      {/* Floating Pill Navigation */}
      <Navbar
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        {/* Hero Section */}
        <HeroSection
          onExploreProjects={() => handleNavigate('projects')}
          onContactMe={() => handleNavigate('contact')}
        />

        {/* Editorial About Section */}
        <AboutSection />

        {/* Interactive Skills Matrix Section */}
        <SkillsSection />

        {/* Featured Projects Section */}
        <ProjectsSection />

        {/* Founder Venture: AlgoFolio (ivannus.in) */}
        <AlgoFolioSection />

        {/* Experience & Education Timeline */}
        <JourneySection />

        {/* Currently Exploring & Frontiers */}
        <ExploringSection />

        {/* Dramatic Contact Section */}
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onBackToTop={() => handleNavigate('hero')} />

      {/* Resume / Dossier Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
