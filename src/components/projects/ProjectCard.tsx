import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import type { Project } from '../../types';
import { ProjectMockup } from './ProjectMockup';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenDetails,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mockupContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2.out' });
    const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle Apple tilt
      const deltaX = ((x - centerX) / centerX) * 2.5;
      const deltaY = -((y - centerY) / centerY) * 2.5;

      rotX(deltaY);
      rotY(deltaX);
    };

    const handleMouseLeave = () => {
      rotX(0);
      rotY(0);
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(card);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ perspective: 1000 }}
      data-cursor="VIEW"
      onClick={() => onOpenDetails(project)}
      className="group relative rounded-[24px] sm:rounded-[32px] p-5 sm:p-9 lg:p-11 transition-all duration-300 cursor-pointer bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_50px_rgba(0,0,0,0.8)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
        {/* Left: Project Details & Meta */}
        <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b]">
                {project.number}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-[#86868b]">
                {project.category}
              </span>
            </div>

            {project.isFlagship && (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] text-xs font-medium">
                Flagship Project
              </span>
            )}
          </div>

          <div>
            <h3 className="text-xl sm:text-3xl md:text-4xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors flex items-start sm:items-center gap-2 min-w-0">
              <span className="break-words min-w-0">{project.title}</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 mt-1 sm:mt-0 text-[#86868b] group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors" />
            </h3>
            <p className="mt-1 text-sm sm:text-base font-normal text-[#0071e3] dark:text-[#2997ff]">
              {project.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#86868b] font-normal leading-relaxed">
            {project.description}
          </p>

          {/* Key Feature Bullets */}
          <div className="space-y-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
            {project.features.slice(0, 3).map((feature, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#86868b]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0071e3] dark:bg-[#2997ff] shrink-0 mt-2" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-xs font-normal px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="text-xs font-normal px-2.5 py-1 rounded-full text-[#86868b]">
                +{project.technologies.length - 5} more
              </span>
            )}
          </div>

          {/* Direct Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors shadow-none"
                title={`Open ${project.title} on GitHub`}
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 text-white/80" />
              </a>
            )}

            <button
              onClick={() => onOpenDetails(project)}
              className="px-4 py-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.06] dark:border-white/[0.08] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Architecture Specs</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Right: High-Fidelity UI Mockup */}
        <div
          ref={mockupContainerRef}
          className="lg:col-span-6 min-w-0 w-full rounded-2xl overflow-hidden border border-black/[0.06] dark:border-white/[0.08] shadow-sm dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <ProjectMockup project={project} />
        </div>
      </div>
    </div>
  );
};
