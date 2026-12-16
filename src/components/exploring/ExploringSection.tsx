import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { exploringTopics, tickerKeywords } from '../../data/exploring';
import { SectionHeading } from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const ExploringSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Infinite horizontal ticker animation
      if (tickerRef.current) {
        gsap.to('.ticker-track', {
          xPercent: -50,
          repeat: -1,
          duration: 35,
          ease: 'none',
        });
      }

      // Staggered reveal for exploration cards
      gsap.fromTo(
        '.explore-card',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="exploring"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] overflow-hidden"
    >
      <SectionHeading
        badge="Active Frontiers"
        title="Emerging Domains."
        subtitle="Pursuing deep knowledge across modern computer vision architectures, quantitative algorithmic models, and edge silicon."
      />

      {/* Infinite Animated Marquee Ticker */}
      <div
        ref={tickerRef}
        className="relative w-full overflow-hidden py-4 mb-16 border-y border-black/[0.06] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02]"
      >
        <div className="ticker-track flex items-center gap-8 whitespace-nowrap will-change-transform">
          {[...tickerKeywords, ...tickerKeywords].map((keyword, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="text-lg sm:text-xl font-display font-medium tracking-tight text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors cursor-default select-none">
                {keyword}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3]/60 dark:bg-[#2997ff]/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Bento Grid of Active Areas of Interest */}
      <div
        ref={cardsRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {exploringTopics.map((topic, index) => (
          <div
            key={index}
            data-cursor="EXPLORE"
            className="explore-card p-6 rounded-[24px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.02)] dark:shadow-none transition-all duration-300 flex flex-col justify-between group hover:border-black/[0.12] dark:hover:border-white/[0.18]"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-semibold text-[#0071e3] dark:text-[#2997ff] uppercase tracking-wider">
                  {topic.category}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b]">
                  {topic.progress}
                </span>
              </div>

              <h4 className="text-base font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">
                {topic.title}
              </h4>

              <p className="text-xs sm:text-sm text-[#86868b] leading-relaxed font-normal mb-4">
                {topic.description}
              </p>
            </div>

            {/* Keyword tags */}
            <div className="pt-3 border-t border-black/[0.04] dark:border-white/[0.06] flex flex-wrap gap-1.5">
              {topic.keywords.slice(0, 3).map((kw, i) => (
                <span
                  key={i}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b]"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
