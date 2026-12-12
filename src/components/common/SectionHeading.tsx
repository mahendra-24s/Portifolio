import React from 'react';

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'left',
  className = ''
}) => {
  return (
    <div
      className={`mb-14 md:mb-20 ${
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'
      } ${className}`}
    >
      {/* Apple Eyebrow Tag */}
      <div
        className={`inline-flex items-center gap-2 mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-[12px] md:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#0071e3] dark:text-[#2997ff]">
          {badge}
        </span>
      </div>

      {/* Primary Apple Headline */}
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold font-display tracking-tight text-[#1d1d1f] dark:text-[#f5f5f7] leading-[1.08]">
        {title}
      </h2>

      {/* Apple Subhead */}
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg md:text-xl text-[#86868b] font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
