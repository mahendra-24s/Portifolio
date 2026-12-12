import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, Layers, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/60 dark:bg-black/80 backdrop-blur-xl animate-in fade-in duration-200 overscroll-contain"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#161617] border border-black/[0.08] dark:border-white/[0.1] shadow-2xl dark:shadow-[0_25px_80px_rgba(0,0,0,0.8)] text-[#1d1d1f] dark:text-white p-6 sm:p-10 focus:outline-none"
      >
        {/* Apple Close Button */}
        <button
          onClick={onClose}
          data-cursor="CLOSE"
          className="absolute top-6 right-6 p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] border border-black/[0.04] dark:border-white/[0.06] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors focus:outline-none"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Metadata */}
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b]">
            Project {project.number}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[#86868b]">
            {project.category}
          </span>
          {project.isFlagship && (
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff]">
              Flagship Innovation
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <h2 id="modal-project-title" className="text-3xl sm:text-4xl md:text-5xl font-semibold font-display tracking-tight mb-1 text-[#1d1d1f] dark:text-white">
          {project.title}
        </h2>
        <p className="text-base sm:text-lg text-[#0071e3] dark:text-[#2997ff] font-normal mb-6">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-[#86868b] leading-relaxed font-normal mb-8">
          {project.description}
        </p>

        {/* Apple Metric Grid */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-[20px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] mb-8">
            {project.metrics.map((metric, i) => (
              <div key={i} className="text-center sm:text-left">
                <span className="text-[11px] font-medium tracking-wider text-[#86868b] block uppercase mb-1">
                  {metric.label}
                </span>
                <span className="text-2xl font-semibold font-display text-[#1d1d1f] dark:text-white">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Architecture Specifications */}
        {project.architecture && (
          <div className="mb-8">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#0071e3] dark:text-[#2997ff] mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>System & Technology Architecture</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {project.architecture.frontend && (
                <div className="p-4 rounded-[16px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
                  <span className="text-xs text-[#86868b] block mb-1">
                    Client Tier:
                  </span>
                  <p className="text-sm font-medium text-[#1d1d1f] dark:text-neutral-200">
                    {project.architecture.frontend}
                  </p>
                </div>
              )}
              {project.architecture.backend && (
                <div className="p-4 rounded-[16px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
                  <span className="text-xs text-[#86868b] block mb-1">
                    Service & Backend Tier:
                  </span>
                  <p className="text-sm font-medium text-[#1d1d1f] dark:text-neutral-200">
                    {project.architecture.backend}
                  </p>
                </div>
              )}
              {project.architecture.databaseOrModel && (
                <div className="p-4 rounded-[16px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
                  <span className="text-xs text-[#86868b] block mb-1">
                    Database / Model Engine:
                  </span>
                  <p className="text-sm font-medium text-[#1d1d1f] dark:text-neutral-200">
                    {project.architecture.databaseOrModel}
                  </p>
                </div>
              )}
              {project.architecture.deploymentOrApi && (
                <div className="p-4 rounded-[16px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
                  <span className="text-xs text-[#86868b] block mb-1">
                    Deployment / API Integration:
                  </span>
                  <p className="text-sm font-medium text-[#1d1d1f] dark:text-neutral-200">
                    {project.architecture.deploymentOrApi}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Features Checklist */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold tracking-wider uppercase text-[#0071e3] dark:text-[#2997ff] mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Key Engineering Implementations</span>
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-[14px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#0071e3] dark:bg-[#2997ff] shrink-0 mt-2" />
                <span className="text-sm text-[#86868b] leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack Tags */}
        <div className="mb-8">
          <span className="text-xs font-medium uppercase tracking-wider text-[#86868b] block mb-3">
            Tech Stack:
          </span>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-xs sm:text-sm tracking-tight inline-flex items-center gap-2 transition-colors shadow-none"
              >
                <span>Live Experience</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="px-6 py-2.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-[#1d1d1f] dark:text-white border border-black/[0.06] dark:border-white/[0.08] text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Repository</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs font-mono text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
          >
            Press ESC or click to close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
