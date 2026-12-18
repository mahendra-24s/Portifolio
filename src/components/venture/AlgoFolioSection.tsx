import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Shield,
  Globe,
  BarChart3,
  ExternalLink,
  RefreshCw,
  Lock,
  Terminal,
  Zap,
  CheckCircle2,
  Monitor
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { MagneticButton } from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const AlgoFolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [previewMode, setPreviewMode] = useState<'live' | 'architecture'>('live');
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [iframeInteractive, setIframeInteractive] = useState<boolean>(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.algofolio-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleReloadPreview = () => {
    setIframeLoaded(false);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <section
      id="algofolio"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      <SectionHeading
        badge="Founder · Production Venture"
        title="AlgoFolio. Institutional Trading Systems."
        subtitle="Full-stack commercial platform built from scratch to showcase and distribute encrypted algorithmic trading strategies across leading Indian stock brokers."
      />

      {/* Top Venture Banner & Live Preview Window */}
      <div className="algofolio-reveal rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_8px_36px_rgba(0,0,0,0.04)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.65)] overflow-hidden mb-10">
        {/* macOS Safari-style Chrome Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7]/80 dark:bg-[#1d1d1f]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-black/40 border border-black/[0.06] dark:border-white/[0.08] text-xs font-mono text-[#1d1d1f] dark:text-[#f5f5f7]">
              <Lock className="w-3 h-3 text-emerald-500" />
              <span>https://ivannus.in/</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Segmented Switch: Live Website vs Architecture Snapshot */}
            <div className="flex items-center p-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.06] border border-black/[0.04] dark:border-white/[0.06]">
              <button
                onClick={() => setPreviewMode('live')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  previewMode === 'live'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </button>
              <button
                onClick={() => setPreviewMode('architecture')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  previewMode === 'architecture'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Platform Stack</span>
              </button>
            </div>

            {previewMode === 'live' && (
              <button
                onClick={handleReloadPreview}
                className="p-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
                title="Reload live preview"
                aria-label="Reload AlgoFolio live preview"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}

            <a
              href="https://ivannus.in/"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="px-3.5 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Visit ivannus.in</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Preview Body */}
        {previewMode === 'live' ? (
          <div className="relative w-full h-[380px] sm:h-[580px] bg-[#0a0b0f]">
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6 bg-[#0a0b0f] text-neutral-300 pointer-events-none">
                <Zap className="w-7 h-7 text-[#2997ff] animate-pulse" />
                <p className="text-sm font-medium">Loading live preview of ivannus.in...</p>
                <p className="text-xs text-neutral-500 max-w-md">
                  AlgoFolio — Production Algorithmic Trading Systems for Leading Brokers
                </p>
              </div>
            )}
            <iframe
              key={iframeKey}
              src="https://ivannus.in/"
              title="AlgoFolio — Production Algorithmic Trading Systems (ivannus.in)"
              onLoad={() => setIframeLoaded(true)}
              className={`relative z-10 w-full h-full border-0 bg-white ${
                iframeInteractive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {!iframeInteractive && (
              <button
                type="button"
                onClick={() => setIframeInteractive(true)}
                className="absolute inset-0 z-20 flex items-end justify-start p-3 sm:p-4 bg-transparent cursor-pointer group"
                aria-label="Enable interaction with AlgoFolio live preview"
              >
                <span className="px-3.5 py-1.5 rounded-full bg-black/75 group-hover:bg-black/90 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white transition-colors">
                  Click to interact with live preview (scroll-safe)
                </span>
              </button>
            )}
            <div className="absolute bottom-3 right-3 z-30 flex items-center gap-2">
              {iframeInteractive && (
                <button
                  type="button"
                  onClick={() => setIframeInteractive(false)}
                  className="px-3 py-1.5 rounded-full bg-black/80 hover:bg-black backdrop-blur-md border border-white/15 text-[11px] font-medium text-white transition-colors"
                >
                  Lock preview (resume page scroll)
                </button>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] text-neutral-200">
                <span className="hidden sm:inline">Preview not loading?</span>
                <a
                  href="https://ivannus.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#2997ff] font-medium hover:underline inline-flex items-center gap-1"
                >
                  Open in new tab
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-10 bg-gradient-to-br from-[#0b0e14] via-[#090c11] to-[#05070a] text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                  <Zap className="w-3.5 h-3.5" />
                  <span>ZERO SOURCE LEAKS · CLIENT-SIDE EXECUTION</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight">
                  AlgoFolio: Production Algorithmic Trading Platform
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Built from scratch with 100% intellectual property protection, independent customer-machine execution, Razorpay instant checkout, Supabase entitlement provisioning, and zero paid hosting dependencies.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Zerodha', 'Angel One', 'Upstox', 'Fyers', 'Dhan', 'Razorpay', 'Supabase', 'Python Binary Compiler'].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-neutral-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 p-5 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs space-y-2.5">
                <div className="text-neutral-400 border-b border-white/10 pb-2 flex justify-between">
                  <span>packager/encrypt_strategy.py</span>
                  <span className="text-emerald-400">PROTECTED</span>
                </div>
                <div className="text-sky-300">[1] Compile strategy.py -&gt; strategy_core.bin / .pyd</div>
                <div className="text-neutral-300">[2] Inject anti-tampering checksums &amp; key guard</div>
                <div className="text-neutral-300">[3] Ship clean launcher.py / run.bat + config.env</div>
                <div className="text-emerald-400">[4] Orders execute directly from client IP</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3 Key Architecture & Highlights Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* 1. 100% Code & Logic Encryption */}
        <div className="algofolio-reveal p-7 rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-none flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-[#0071e3]/10 dark:bg-[#2997ff]/15 text-[#0071e3] dark:text-[#2997ff] flex items-center justify-center mb-5">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] block mb-1">
              01 · Zero Source Leaks
            </span>
            <h3 className="text-xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-white mb-3">
              100% Code &amp; Logic Encryption
            </h3>
            <p className="text-sm text-[#86868b] leading-relaxed mb-4">
              Instead of exposing trading rules in <code className="font-mono text-xs text-[#1d1d1f] dark:text-white break-all">.py</code> or <code className="font-mono text-xs text-[#1d1d1f] dark:text-white break-all">.pyc</code> files, <code className="font-mono text-xs text-[#1d1d1f] dark:text-white break-all">packager/encrypt_strategy.py</code> compiles strategies into encrypted binary payloads (<code className="font-mono text-xs text-[#1d1d1f] dark:text-white break-all">strategy_core.bin / .pyd</code>) with anti-tampering checksums.
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-xs text-[#86868b]">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
              <span>Clients only receive clean launcher.py / run.bat &amp; config.env</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
              <span>Indicators, formulas, and entry/exit rules stay protected</span>
            </div>
          </div>
        </div>

        {/* 2. Multi-Broker API Architecture */}
        <div className="algofolio-reveal p-7 rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-none flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
              02 · Independent Execution
            </span>
            <h3 className="text-xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-white mb-3">
              Multi-Broker API Architecture
            </h3>
            <p className="text-sm text-[#86868b] leading-relaxed mb-4">
              Seamless REST &amp; WebSocket execution across Zerodha, Angel One, Upstox, Fyers, and Dhan. Orders originate directly from the customer's own machine or VPS with their own broker API key and secret.
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-xs text-[#86868b]">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Interactive Broker API &amp; Static IP Setup Wizard</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Built-in Live Public IP Detector with one-click copy</span>
            </div>
          </div>
        </div>

        {/* 3. Categorized Marketplace & Interactive Features */}
        <div className="algofolio-reveal p-7 rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-none flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
              03 · Commercial Marketplace
            </span>
            <h3 className="text-xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-white mb-3">
              Marketplace, Backtests &amp; Portals
            </h3>
            <p className="text-sm text-[#86868b] leading-relaxed mb-4">
              Strategies organized across Intraday Scalping, Momentum Breakout, Options Selling, and Swing Trading — paired with interactive SVG Equity Curve charts, win rates, drawdowns, and trade logs.
            </p>
          </div>
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-2 text-xs text-[#86868b]">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Razorpay Checkout (UPI/Cards) + Supabase access provisioning</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Customer Workspace Portal &amp; Seller Admin Revenue Console</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="algofolio-reveal flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://ivannus.in/"
          target="_blank"
          rel="noreferrer"
          data-cursor="OPEN"
        >
          <MagneticButton className="px-7 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-medium text-sm tracking-tight inline-flex items-center gap-2 transition-colors">
            <span>Explore AlgoFolio Live (ivannus.in)</span>
            <ExternalLink className="w-4 h-4" />
          </MagneticButton>
        </a>
      </div>
    </section>
  );
};
