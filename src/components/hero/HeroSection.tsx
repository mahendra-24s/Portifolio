import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Award, Activity, Cpu, TrendingUp } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onContactMe: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onContactMe,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const availabilityRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'vision' | 'algo' | 'academics'>('vision');
  const bgImageRef = useRef<HTMLDivElement>(null);
  const tabContentRef = useRef<HTMLDivElement>(null);
  const metricNumberRef = useRef<HTMLSpanElement>(null);

  // Smooth tab content transition and metric counter with GSAP
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (tabContentRef.current) {
      gsap.fromTo(
        tabContentRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }

    if (metricNumberRef.current) {
      if (activeTab === 'vision') {
        const obj = { val: 80 };
        gsap.to(obj, {
          val: 99.2,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            if (metricNumberRef.current) {
              metricNumberRef.current.textContent = `${obj.val.toFixed(1)}%`;
            }
          }
        });
      } else if (activeTab === 'academics') {
        const obj = { val: 7.0 };
        gsap.to(obj, {
          val: 9.14,
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            if (metricNumberRef.current) {
              metricNumberRef.current.textContent = obj.val.toFixed(2);
            }
          }
        });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Availability tag reveal
      tl.fromTo(
        availabilityRef.current,
        { opacity: 0, y: -15 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.1
      );

      // Headline reveal
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.25
      );

      // Subtitle reveal
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.4
      );

      // Description reveal
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.55
      );

      // CTAs reveal
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.7
      );

      // Showcase card reveal
      tl.fromTo(
        showcaseRef.current,
        { opacity: 0, y: 30, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 },
        0.85
      );

      // Scroll indicator continuous bounce
      gsap.to('.scroll-arrow', {
        y: 6,
        repeat: -1,
        yoyo: true,
        duration: 1.3,
        ease: 'power1.inOut',
      });
    }, containerRef);

    // Subtle fluid mouse parallax on desktop
    const container = containerRef.current;
    if (container && !window.matchMedia('(pointer: coarse)').matches) {
      const bgXTo = gsap.quickTo(bgImageRef.current, 'x', { duration: 1.4, ease: 'power2.out' });
      const bgYTo = gsap.quickTo(bgImageRef.current, 'y', { duration: 1.4, ease: 'power2.out' });
      const cardXTo = gsap.quickTo(showcaseRef.current, 'x', { duration: 1.6, ease: 'power2.out' });
      const cardYTo = gsap.quickTo(showcaseRef.current, 'y', { duration: 1.6, ease: 'power2.out' });

      const handleMouseMove = (e: MouseEvent) => {
        const xOffset = (e.clientX / window.innerWidth - 0.5) * 20;
        const yOffset = (e.clientY / window.innerHeight - 0.5) * 16;

        bgXTo(-xOffset * 0.7);
        bgYTo(-yOffset * 0.7);
        cardXTo(xOffset * 0.35);
        cardYTo(yOffset * 0.35);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        ctx.revert();
      };
    }

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-28 pb-20 overflow-hidden bg-[#ffffff] dark:bg-[#000000] transition-colors duration-300"
    >
      {/* Pleasant & Professional Apple Keynote Hero Background Image with GSAP Parallax */}
      <div
        ref={bgImageRef}
        className="absolute inset-[-20px] overflow-hidden pointer-events-none select-none will-change-transform"
      >
        {/* Light Mode: Frosted Platinum & Brushed Titanium Ribbon Image */}
        <img
          src="/hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center dark:hidden opacity-70 transition-opacity duration-500"
        />

        {/* Dark Mode: Deep Obsidian Glass & Sapphire Titanium Image */}
        <img
          src="/hero-bg-dark.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center hidden dark:block opacity-65 transition-opacity duration-500"
        />

        {/* Apple Gradient Vignette & Seamless Fade Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/40 to-white dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black hidden dark:block" />
        <div className="absolute inset-0 apple-vignette" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center text-center">
        {/* Availability Pill & Academic Tag */}
        <div
          ref={availabilityRef}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] text-xs font-normal text-[#1d1d1f] dark:text-[#f5f5f7]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for 2026 Engineering Roles</span>
            <span className="text-[#86868b] hidden sm:inline">· Class of 2026</span>
          </div>

          <a
            href="https://drive.google.com/file/d/1478DGrhcXt6s2_5Aer8uCIX3qp_yri_l/view?pli=1"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] border border-black/[0.08] dark:border-white/[0.1] text-[#1d1d1f] dark:text-[#f5f5f7] text-xs font-normal transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>IEEE Xtreme 18.0 (2024): Rank 280 in India</span>
          </a>

          <a
            href="https://ivannus.in/"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0071e3]/10 hover:bg-[#0071e3]/15 dark:bg-[#2997ff]/15 dark:hover:bg-[#2997ff]/25 border border-[#0071e3]/20 dark:border-[#2997ff]/30 text-[#0071e3] dark:text-[#2997ff] text-xs font-medium transition-colors"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Founder · AlgoFolio (ivannus.in)</span>
          </a>
        </div>

        {/* Apple Keynote Headline with Metallic Titanium Gradient */}
        <div className="mb-4">
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#0071e3] dark:text-[#2997ff] mb-3">
            Electronics & Communication Engineer · AI & Systems Developer
          </p>
          <h1
            ref={headlineRef}
            className="apple-headline-gradient text-[2.35rem] sm:text-6xl md:text-8xl lg:text-[96px] font-semibold font-display tracking-tight leading-[1.08] sm:leading-[1.04] break-words"
          >
            Hardware precision.
            <br className="hidden sm:inline" />
            Algorithmic intelligence.
          </h1>
        </div>

        {/* Subhead Narrative */}
        <div
          ref={subtitleRef}
          className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base md:text-lg font-normal text-[#86868b] mb-4"
        >
          <span className="text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">Mahendra Bokka</span>
          <span>·</span>
          <span>Raghu Engineering College (9.14 / 10.0 CGPA)</span>
          <span>·</span>
          <span>IEEE Top 984 Global</span>
        </div>

        {/* Supporting Copy */}
        <p
          ref={descRef}
          className="max-w-2xl text-sm sm:text-lg md:text-xl text-[#86868b] font-normal leading-relaxed mb-8 px-1 sm:px-4"
        >
          Specializing in Computer Vision, Machine Learning Data Operations, and Autonomous Software Architecture. Engineering clinical-grade classification models, low-latency financial systems, and full-stack digital products.
        </p>

        {/* Apple Pill Action Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-14"
        >
          <MagneticButton
            onClick={onExploreProjects}
            data-cursor="VIEW"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-sm tracking-tight flex items-center justify-center gap-2 transition-colors duration-200 shadow-none"
          >
            <span>Explore Engineering Projects</span>
            <ArrowUpRight className="w-4 h-4 text-white/90" />
          </MagneticButton>

          <MagneticButton
            onClick={onContactMe}
            data-cursor="OPEN"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-black/[0.04] dark:bg-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-white font-medium text-sm tracking-tight flex items-center justify-center gap-2 border border-black/[0.06] dark:border-white/[0.08] transition-colors duration-200"
          >
            <span>Get in Touch</span>
          </MagneticButton>
        </div>

        {/* Apple-Style Glass Showcase Deck */}
        <div
          ref={showcaseRef}
          className="w-full max-w-4xl rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#161617] border border-black/[0.08] dark:border-white/[0.08] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-4 sm:p-8 text-left transition-all duration-300"
        >
          {/* Segmented Control / Apple Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div className="flex flex-wrap sm:inline-flex items-center justify-center sm:justify-start gap-1 p-1 rounded-2xl sm:rounded-full bg-black/[0.04] dark:bg-white/[0.06] w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('vision')}
                className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-medium tracking-tight transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'vision'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                Computer Vision AI
              </button>
              <button
                onClick={() => setActiveTab('algo')}
                className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-medium tracking-tight transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'algo'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                Algorithmic Engine
              </button>
              <button
                onClick={() => setActiveTab('academics')}
                className={`flex-1 sm:flex-initial px-3 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-medium tracking-tight transition-all duration-200 whitespace-nowrap ${
                  activeTab === 'academics'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                Academic Distinction
              </button>
            </div>

            <span className="text-[11px] font-mono uppercase tracking-wider text-[#86868b]">
              Live Engineering Metric
            </span>
          </div>

          {/* Active Tab Spec View */}
          <div ref={tabContentRef} key={activeTab}>
            {activeTab === 'vision' && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff]">
                    <Activity className="w-4 h-4" />
                    <span>Dermatological Diagnostics · HAM10000 Dataset</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    Skin Cancer Classification CNN
                  </h2>
                  <p className="text-sm text-[#86868b] leading-relaxed">
                    Dual-model architecture benchmarked across 10,015 clinical dermoscopic images. Enhanced EfficientNet-B0 and ResNet-50 with channel-attention mechanism for early malignancy screening.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      EfficientNet-B0
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      7 Diagnostic Classes
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      PyTorch & OpenCV
                    </span>
                  </div>
                </div>
                <div className="md:col-span-4 p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] text-center md:text-right">
                  <span className="text-[11px] font-mono tracking-widest text-[#86868b] uppercase block mb-1">
                    Validation Accuracy
                  </span>
                  <span ref={metricNumberRef} className="text-4xl sm:text-5xl font-semibold font-display text-[#1d1d1f] dark:text-white block">
                    99.2%
                  </span>
                  <span className="text-xs text-[#86868b] block mt-1">
                    Balanced Softmax & Attention
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'algo' && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff]">
                    <TrendingUp className="w-4 h-4" />
                    <span>Quantitative Finance · Groww Open API</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    Autonomous Options Algorithmic Trader
                  </h2>
                  <p className="text-sm text-[#86868b] leading-relaxed">
                    Real-time market order routing with multi-timeframe VWAP + RSI momentum execution, dynamic trailing stop loss, paper trading mode, and instant Telegram trade alerts.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      Python 3.11
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      VWAP + RSI
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      Telegram Bot API
                    </span>
                  </div>
                </div>
                <div className="md:col-span-4 p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] text-center md:text-right">
                  <span className="text-[11px] font-mono tracking-widest text-[#86868b] uppercase block mb-1">
                    Latency & Control
                  </span>
                  <span className="text-4xl sm:text-5xl font-semibold font-display text-[#1d1d1f] dark:text-white block">
                    &lt;100ms
                  </span>
                  <span className="text-xs text-[#86868b] block mt-1">
                    Dynamic Risk Engine
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'academics' && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff]">
                    <Cpu className="w-4 h-4" />
                    <span>Raghu Engineering College · B.Tech ECE</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                    Academic & Competitive Programming Standing
                  </h2>
                  <p className="text-sm text-[#86868b] leading-relaxed">
                    Electronics and Communication Engineering curriculum covering digital signal processing, VLSI design, semiconductor physics, and algorithmic problem-solving.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      Visakhapatnam, AP
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      Teckybot VLSI Intern
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
                      IEEE Xtreme 18.0
                    </span>
                  </div>
                </div>
                <div className="md:col-span-4 p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] text-center md:text-right">
                  <span className="text-[11px] font-mono tracking-widest text-[#86868b] uppercase block mb-1">
                    Cumulative GPA
                  </span>
                  <span ref={metricNumberRef} className="text-4xl sm:text-5xl font-semibold font-display text-[#1d1d1f] dark:text-white block">
                    9.14
                  </span>
                  <span className="text-xs text-[#86868b] block mt-1">
                    Out of 10.0 Maximum Scale
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div
        ref={scrollIndicatorRef}
        onClick={onExploreProjects}
        data-cursor="SCROLL"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExploreProjects();
          }
        }}
        className="mt-16 flex flex-col items-center gap-2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] transition-colors cursor-pointer group"
        aria-label="Scroll to explore projects"
      >
        <span className="text-[11px] font-medium tracking-tight">Scroll to explore</span>
        <div className="w-7 h-7 rounded-full border border-black/[0.1] dark:border-white/[0.15] flex items-center justify-center transition-colors group-hover:border-[#0071e3] dark:group-hover:border-[#2997ff]">
          <ArrowDown className="scroll-arrow w-3 h-3 text-[#1d1d1f] dark:text-[#f5f5f7]" />
        </div>
      </div>
    </section>
  );
};
