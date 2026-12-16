import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { journeyData } from '../../data/journey';
import { SectionHeading } from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const JourneySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current && containerRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 85%',
              scrub: true,
            },
          }
        );
      }

      const milestoneCards = gsap.utils.toArray<HTMLElement>('.timeline-card');
      milestoneCards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      <SectionHeading
        badge="Credentials & Milestones"
        title="Education & Experience."
        subtitle="A proven progression from academic distinction in electronics and hardware to building production software systems."
      />

      {/* Main Timeline Container */}
      <div ref={containerRef} className="relative max-w-4xl mx-auto pl-6 sm:pl-10">
        {/* Apple subtle hairline track */}
        <div className="absolute left-0 top-3 bottom-3 w-[1.5px] bg-black/[0.08] dark:bg-white/[0.08]" />

        {/* Apple Blue animated progress line */}
        <div
          ref={lineRef}
          className="absolute left-0 top-3 bottom-3 w-[1.5px] bg-[#0071e3] dark:bg-[#2997ff] origin-top"
        />

        {/* Milestone Items */}
        <div className="space-y-10 sm:space-y-12">
          {journeyData.map((milestone, index) => (
            <div key={index} className="timeline-card relative">
              {/* Apple Dot Marker */}
              <div className="absolute -left-[30px] sm:-left-[46px] top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-[#000000] border-2 border-[#0071e3] dark:border-[#2997ff] flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-[#0071e3] dark:bg-[#2997ff]" />
              </div>

              {/* Milestone Card */}
              <div
                className={`p-6 sm:p-8 rounded-[24px] sm:rounded-[28px] border transition-all duration-300 ${
                  milestone.isEducation
                    ? 'bg-white dark:bg-[#161617] border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-none'
                    : 'bg-white dark:bg-[#161617] border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.02)] dark:shadow-none'
                }`}
              >
                {/* Year & Period Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {milestone.year}
                    </span>
                    <span className="text-xs font-mono text-[#0071e3] dark:text-[#2997ff]">
                      {milestone.period}
                    </span>
                  </div>

                  {milestone.isEducation && milestone.score && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
                      <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>CGPA: {milestone.score}</span>
                    </div>
                  )}
                </div>

                {/* Milestone Title & Role */}
                <h3 className="text-xl sm:text-2xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-white mb-1">
                  {milestone.title}
                </h3>
                <p className="text-sm text-[#86868b] mb-4">
                  {milestone.institutionOrContext}
                </p>

                {/* Milestone Description */}
                <p className="text-sm sm:text-base text-[#86868b] leading-relaxed mb-6 font-normal">
                  {milestone.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  {milestone.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#86868b]">
                      <CheckCircle className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tags & Certificate Link */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-normal px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {milestone.certificateUrl && (
                    <a
                      href={milestone.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071e3]/10 hover:bg-[#0071e3]/15 dark:bg-[#2997ff]/15 dark:hover:bg-[#2997ff]/25 text-[#0071e3] dark:text-[#2997ff] text-xs font-medium transition-colors"
                    >
                      <span>{milestone.certificateLabel || 'View Credential'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Certifications Strip */}
      <div className="mt-16 max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] mb-5">
          <ShieldCheck className="w-4 h-4" />
          <span>Verified Certifications</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href="https://drive.google.com/file/d/1478DGrhcXt6s2_5Aer8uCIX3qp_yri_l/view?pli=1"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group p-5 rounded-[22px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#0071e3]/40 dark:hover:border-[#2997ff]/40 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                IEEE Xtreme 18.0 · 2024
              </span>
              <h4 className="text-sm font-semibold text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                IEEE Xtreme 18.0 Certificate
              </h4>
              <p className="text-xs text-[#86868b] mt-1">
                Rank 280 in India · Rank 984 Globally (19,000+ competitors)
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
              <span>View Certificate</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <a
            href="https://www.hackerrank.com/certificates/9d6d54769496"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group p-5 rounded-[22px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#0071e3]/40 dark:hover:border-[#2997ff]/40 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                HackerRank · Database
              </span>
              <h4 className="text-sm font-semibold text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                SQL Verified Certificate
              </h4>
              <p className="text-xs text-[#86868b] mt-1">
                Relational queries, joins, aggregations, and schema optimization
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
              <span>Verify on HackerRank</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <a
            href="https://matlabacademy.mathworks.com/progress/share/certificate.html?id=0aeccbdd-52ec-4881-a941-6524ed8aeb3a&"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group p-5 rounded-[22px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#0071e3]/40 dark:hover:border-[#2997ff]/40 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all flex flex-col justify-between gap-3"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] block mb-1">
                MathWorks Academy
              </span>
              <h4 className="text-sm font-semibold text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                MATLAB Onramp Certificate
              </h4>
              <p className="text-xs text-[#86868b] mt-1">
                Numerical computing, signal processing &amp; matrix workflows
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
              <span>Verify on MathWorks</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
