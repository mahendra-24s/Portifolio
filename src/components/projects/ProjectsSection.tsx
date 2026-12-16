import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsData } from '../../data/projects';
import type { Project } from '../../types';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from '../common/ProjectDetailModal';
import { SectionHeading } from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-scroll-card');

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            scale: 0.95,
            opacity: 0.8,
            y: 30,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.4,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      <SectionHeading
        badge="Featured Engineering"
        title="Pro performance. Real-world systems."
        subtitle="Clinical computer vision models, autonomous quantitative trading bots, and scalable production applications."
      />

      {/* Projects List Container */}
      <div ref={cardsContainerRef} className="space-y-12 sm:space-y-16">
        {projectsData.map((project) => (
          <div key={project.id} className="project-scroll-card">
            <ProjectCard
              project={project}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          </div>
        ))}
      </div>

      {/* Deep-Dive Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
