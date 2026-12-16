import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume?: () => void;
}

const navLinks = [
  { label: 'Home', target: 'hero' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'AlgoFolio', target: 'algofolio' },
  { label: 'Experience', target: 'experience' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenResume }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const navContainerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef<number>(0);
  const isHiddenRef = useRef<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (document.body.style.overflow === 'hidden') return;
      const currentScrollY = window.scrollY;
      
      // Blurred glass when scrolling past 40px
      setIsScrolled(currentScrollY > 40);

      // Auto-hide when scrolling down, show when scrolling up
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY.current && !isHiddenRef.current) {
          // Scrolling down -> hide navbar
          isHiddenRef.current = true;
          gsap.to(navContainerRef.current, {
            y: -100,
            opacity: 0,
            duration: 0.35,
            ease: 'power3.out'
          });
        } else if (currentScrollY < lastScrollY.current && isHiddenRef.current) {
          // Scrolling up -> show navbar
          isHiddenRef.current = false;
          gsap.to(navContainerRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: 'power3.out'
          });
        }
      } else {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          gsap.to(navContainerRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.3,
            ease: 'power3.out'
          });
        }
      }

      lastScrollY.current = currentScrollY;

      // Active section spy
      const sections = navLinks.map((link) => document.getElementById(link.target));
      const scrollPosition = currentScrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].target);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onNavigate(target);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        ref={navContainerRef}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-3 md:py-4 transition-all duration-300 pointer-events-none"
      >
        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 md:gap-8 px-4 md:px-6 py-2.5 rounded-full border transition-all duration-300 max-w-5xl w-full ${
            isScrolled
              ? 'bg-[#ffffff]/85 dark:bg-[#161617]/85 backdrop-blur-xl border-black/[0.08] dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
              : 'bg-[#f5f5f7]/80 dark:bg-[#161617]/50 backdrop-blur-md border-black/[0.05] dark:border-white/[0.05]'
          }`}
        >
          {/* Logo / Apple-Style Monogram M */}
          <button
            onClick={(e) => handleLinkClick(e, 'hero')}
            data-cursor="TOP"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Scroll to home"
          >
            <div className="w-7 h-7 rounded-full bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] flex items-center justify-center font-display font-semibold text-xs tracking-tight transition-transform duration-200 group-hover:scale-105">
              M
            </div>
            <span className="font-display font-semibold text-xs md:text-sm tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] whitespace-nowrap">
              Mahendra Bokka
            </span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <button
                  key={link.target}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  className={`relative px-3 py-1 text-[13px] font-normal tracking-tight transition-colors duration-200 rounded-full focus:outline-none ${
                    isActive
                      ? 'text-[#0071e3] dark:text-[#2997ff] font-medium'
                      : 'text-[#1d1d1f]/70 dark:text-[#f5f5f7]/70 hover:text-[#1d1d1f] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3.5 h-[1.5px] rounded-full bg-[#0071e3] dark:bg-[#2997ff]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Availability, Theme Toggle & Actions */}
          <div className="flex items-center gap-2">
            {/* Live Availability Dot */}
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available 2026</span>
            </div>

            {/* Dark / Light Theme Toggle Switcher */}
            <button
              onClick={toggleTheme}
              data-cursor={theme === 'dark' ? 'LIGHT' : 'DARK'}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-[#1d1d1f] dark:hover:text-white transition-colors duration-200 focus:outline-none"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-300 animate-in spin-in-90 duration-300" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#1d1d1f] animate-in spin-in-90 duration-300" />
              )}
            </button>

            {/* Apple Blue Resume Pill CTA */}
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                data-cursor="OPEN"
                className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium tracking-tight transition-colors duration-200 focus:outline-none shadow-none"
              >
                <span>CV / Resume</span>
                <ArrowUpRight className="w-3 h-3 text-white/90" />
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#1d1d1f] dark:text-white rounded-full bg-black/[0.04] dark:bg-white/5 focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (Apple iOS Style) */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 bg-[#ffffff]/98 dark:bg-[#000000]/98 backdrop-blur-2xl flex flex-col justify-between p-8 md:hidden transition-all duration-300 animate-in fade-in"
        >
          <div className="pt-20 flex flex-col gap-6">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
              <span className="text-[12px] font-mono tracking-widest text-[#86868b] uppercase">
                Menu
              </span>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/5 border border-black/[0.08] dark:border-white/[0.1] text-xs font-mono text-[#1d1d1f] dark:text-[#f5f5f7]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-300" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#1d1d1f]" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={(e) => handleLinkClick(e, link.target)}
                className={`text-left text-2xl font-display font-semibold tracking-tight transition-colors flex items-center justify-between ${
                  activeSection === link.target
                    ? 'text-[#0071e3] dark:text-[#2997ff]'
                    : 'text-[#1d1d1f]/80 hover:text-[#1d1d1f] dark:text-[#f5f5f7]/80 dark:hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.target && (
                  <span className="w-2 h-2 rounded-full bg-[#0071e3] dark:bg-[#2997ff]" />
                )}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for 2026 roles & projects</span>
            </div>

            {onOpenResume && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] font-medium text-sm text-white flex items-center justify-center gap-2 transition-colors shadow-none"
              >
                <span>View Full Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

