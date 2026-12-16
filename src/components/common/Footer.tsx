import React, { useEffect, useState } from 'react';
import { ArrowUp, Mail, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08] text-[#86868b] select-none">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Apple Identity */}
        <div className="flex items-center gap-2 text-center sm:text-left">
          <div className="w-6 h-6 rounded-full bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] flex items-center justify-center font-display font-semibold text-xs">
            M
          </div>
          <span className="font-display font-semibold text-xs tracking-tight text-[#1d1d1f] dark:text-white">
            Mahendra Bokka
          </span>
        </div>

        {/* Center: System Clock & Coordinates */}
        <div className="flex items-center gap-2.5 text-xs font-mono text-[#86868b]">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>IND {timeString ? `${timeString} IST` : '19:00:00'}</span>
          <span>·</span>
          <span>16.36° N, 81.90° E</span>
        </div>

        {/* Right: Socials & Back to Top */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/mahendra-24s"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            aria-label="GitHub Profile (mahendra-24s)"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com/in/mahendra-24s/"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            aria-label="LinkedIn Profile (mahendra-24s)"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href="https://orcid.org/0009-0000-9526-118X"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            aria-label="ORCID Record"
          >
            <Globe className="w-4 h-4" />
          </a>

          <a
            href="mailto:mahendrabokka24@gmail.com"
            data-cursor="MAIL"
            className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
            aria-label="Send an email"
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* Magnetic Back to Top button */}
          <MagneticButton
            onClick={onBackToTop}
            data-cursor="TOP"
            className="p-2 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-[#1d1d1f] dark:text-white transition-colors ml-1"
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
};
