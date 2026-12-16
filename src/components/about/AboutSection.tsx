import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);
  const cgpaRef = useRef<HTMLSpanElement>(null);
  const rankRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Line by line reveal on scroll
      gsap.fromTo(
        '.about-reveal-line',
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: narrativeRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Specs cards staggered entrance
      gsap.fromTo(
        '.about-spec-card',
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Number count-up animations on ScrollTrigger
      if (cgpaRef.current) {
        const cgpaObj = { val: 7.0 };
        gsap.to(cgpaObj, {
          val: 9.14,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            if (cgpaRef.current) {
              cgpaRef.current.textContent = cgpaObj.val.toFixed(2);
            }
          },
        });
      }

      if (rankRef.current) {
        const rankObj = { val: 500 };
        gsap.to(rankObj, {
          val: 280,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            if (rankRef.current) {
              rankRef.current.textContent = Math.round(rankObj.val).toString();
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      {/* Section Header */}
      <SectionHeading
        badge="About · Professional Profile"
        title="Built with rigor. Designed for impact."
        subtitle="Bridging Electronics & Communication Engineering, Computer Vision, and Autonomous Software Systems."
      />

      {/* Main Narrative & Apple Spec Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Narrative Column */}
        <div ref={narrativeRef} className="lg:col-span-7 space-y-6">
          <p className="about-reveal-line text-2xl sm:text-3xl font-display font-medium text-[#1d1d1f] dark:text-[#f5f5f7] leading-snug tracking-tight">
            An Electronics and Communication Engineering graduate from Raghu Engineering College with a <span className="text-[#0071e3] dark:text-[#2997ff] font-semibold">9.14 / 10.0 CGPA</span>, passionate about applying deep mathematical thinking to computer vision, ML data operations, and production software.
          </p>

          <p className="about-reveal-line text-base sm:text-lg text-[#86868b] font-normal leading-relaxed">
            I work at the intersection of complex datasets, neural network architectures, and robust system engineering. From optimizing an <strong className="text-[#1d1d1f] dark:text-white font-medium">attention-enhanced EfficientNet-B0</strong> model for early dermatological lesion diagnosis on 10,015 clinical images, to architecting real-time algorithmic options trading bots on the Groww API with VWAP + RSI momentum execution, every project is engineered with reliability as the primary criterion.
          </p>

          <p className="about-reveal-line text-base sm:text-lg text-[#86868b] font-normal leading-relaxed">
            My background also includes founding <a href="https://ivannus.in/" target="_blank" rel="noreferrer" className="text-[#0071e3] dark:text-[#2997ff] font-medium hover:underline">AlgoFolio (ivannus.in)</a>, completing a 45-day VLSI internship at <span className="text-[#1d1d1f] dark:text-white font-medium">Teckybot</span>, and securing a top national ranking in <span className="text-[#1d1d1f] dark:text-white font-medium">IEEE Xtreme 18.0 (280th in India &amp; 984th globally)</span> out of 19,000+ competitors worldwide. I am dedicated to driving excellence in computer vision, machine learning workflows, data operations, and modern full-stack development.
          </p>

          {/* Clean Apple Capability Tags */}
          <div className="about-reveal-line pt-2 flex flex-wrap gap-2">
            {[
              'Computer Vision & CNNs',
              'ML Data Operations',
              'Algorithmic Trading',
              'Full-Stack Engineering',
              'VLSI & Embedded Systems',
            ].map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Apple Keynote Spec Cards (Right Column) */}
        <div ref={specsRef} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {/* Spec Card 1: Academic Distinction */}
          <div className="about-spec-card p-6 sm:p-7 rounded-[24px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none transition-all duration-300">
            <span className="text-[11px] font-mono tracking-widest text-[#0071e3] dark:text-[#2997ff] uppercase block mb-1">
              Academic Distinction
            </span>
            <div className="text-4xl sm:text-5xl font-semibold font-display text-[#1d1d1f] dark:text-white mb-2 tracking-tight">
              <span ref={cgpaRef}>9.14</span> <span className="text-xl font-normal text-[#86868b]">/ 10.0</span>
            </div>
            <p className="text-xs sm:text-sm text-[#86868b] leading-relaxed">
              B.Tech in Electronics & Communication Engineering (2022 – 2026). Raghu Engineering College, Visakhapatnam.
            </p>
          </div>

          {/* Spec Card 2: IEEE Xtreme 18.0 Standing */}
          <div className="about-spec-card p-6 sm:p-7 rounded-[24px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none transition-all duration-300">
            <span className="text-[11px] font-mono tracking-widest text-amber-600 dark:text-amber-400 uppercase block mb-1">
              Competitive Programming
            </span>
            <div className="text-3xl sm:text-4xl font-semibold font-display text-[#1d1d1f] dark:text-white mb-2 tracking-tight flex items-baseline gap-2">
              <span>Rank <span ref={rankRef}>280</span></span>
              <span className="text-sm font-normal text-[#86868b]">in India</span>
            </div>
            <p className="text-xs sm:text-sm text-[#86868b] leading-relaxed">
              IEEE Xtreme 18.0 (24-hour global coding contest, Oct. 2024). Top 984 globally among 19,000+ competitors. 3rd in college with Team MTriangle.
            </p>
          </div>

          {/* Spec Card 3: Teckybot VLSI Internship */}
          <div className="about-spec-card p-6 sm:p-7 rounded-[24px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none transition-all duration-300">
            <span className="text-[11px] font-mono tracking-widest text-emerald-600 dark:text-emerald-400 uppercase block mb-1">
              Industry Experience
            </span>
            <div className="text-2xl sm:text-3xl font-semibold font-display text-[#1d1d1f] dark:text-white mb-2 tracking-tight">
              Teckybot · VLSI Intern
            </div>
            <p className="text-xs sm:text-sm text-[#86868b] leading-relaxed">
              45-day hands-on internship in VLSI semiconductor fundamentals, hardware synthesis workflows, and design verification.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
