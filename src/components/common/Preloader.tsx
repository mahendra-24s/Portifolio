import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textMRef = useRef<HTMLDivElement>(null);
  const fullNameRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.6,
            ease: 'power3.inOut',
            onComplete: () => {
              onComplete();
            }
          });
        }
      });

      // Smooth progress counter from 0 to 100 within 1s
      const counterObj = { val: 0 };
      tl.to(counterObj, {
        val: 100,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: () => {
          const current = Math.floor(counterObj.val);
          setProgress(current);
        }
      }, 0);

      // Monogram M appearance
      tl.fromTo(
        textMRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' },
        0.05
      );

      // Transition M into full Mahendra Bokka
      tl.to(textMRef.current, { opacity: 0, duration: 0.2 }, 0.4);
      tl.fromTo(
        fullNameRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
        0.45
      );
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <aside
      ref={containerRef}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#000000] text-white select-none"
    >
      {/* Brand Monogram / Name */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Monogram 'M' */}
        <div
          ref={textMRef}
          className="text-6xl md:text-7xl font-semibold font-display tracking-tight text-white"
        >
          M
        </div>

        {/* Full Name 'Mahendra Bokka' */}
        <div
          ref={fullNameRef}
          className="absolute text-2xl md:text-3xl font-semibold font-display tracking-tight text-white opacity-0 whitespace-nowrap"
        >
          Mahendra Bokka
        </div>

        {/* Subline */}
        <div className="mt-8 flex items-center gap-2">
          <span className="text-xs text-[#86868b] tracking-tight">
            Electronics & Communication Engineering · 2026
          </span>
        </div>
      </div>

      {/* Minimal Apple Progress bar */}
      <div className="absolute bottom-16 w-48 max-w-[70vw] flex flex-col items-center gap-3">
        <div className="w-full h-[2px] bg-white/10 relative overflow-hidden rounded-full">
          <div
            ref={lineRef}
            className="h-full bg-white origin-left rounded-full transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between w-full text-[11px] font-mono text-[#86868b]">
          <span>Loading</span>
          <span ref={counterRef} className="text-white font-medium">{progress}%</span>
        </div>
      </div>
    </aside>
  );
};
