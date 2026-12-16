import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Smartphone,
  Atom,
  FileCode2,
  Palette,
  Sparkles,
  Terminal,
  Cpu,
  Braces,
  Network,
  Server,
  Layers,
  Database,
  BrainCircuit,
  Eye,
  CircuitBoard,
  Radio,
  Binary,
  GitBranch,
  Box,
  TerminalSquare,
  Search,
} from 'lucide-react';
import { skillsData, skillsCategories } from '../../data/skills';
import type { SkillItem } from '../../types';
import { SectionHeading } from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Atom,
  FileCode2,
  Palette,
  Sparkles,
  Terminal,
  Cpu,
  Braces,
  Network,
  Server,
  Layers,
  Database,
  BrainCircuit,
  Eye,
  CircuitBoard,
  Radio,
  Binary,
  GitBranch,
  Box,
  TerminalSquare,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(skillsData[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory =
      selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.relatedTech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const inspectorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !inspectorRef.current) return;

    gsap.fromTo(
      inspectorRef.current,
      { opacity: 0.7, y: 6 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
    );
  }, [activeSkill]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-card-item',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      <SectionHeading
        badge="Technical Arsenal"
        title="Engineered across the stack."
        subtitle="Spanning computer vision, deep learning pipelines, quantitative financial engines, full-stack development, and embedded hardware."
      />

      {/* Apple-Style Segmented Control & Live Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        {/* Apple Segmented Filter Bar */}
        <div className="flex flex-wrap items-center gap-1 p-1.5 sm:p-1 rounded-2xl sm:rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] w-full sm:w-fit">
          {skillsCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-tight transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                  : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Apple Search Field */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b]" />
          <input
            type="text"
            placeholder="Search technologies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-xs text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] dark:focus:border-[#2997ff] transition-colors"
          />
        </div>
      </div>

      {/* Main Grid + Active Skill Inspector Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Skills Cards Grid */}
        <div
          ref={gridRef}
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
        >
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Terminal;
            const isSelected = activeSkill.name === skill.name;

            return (
              <div
                key={skill.name}
                onMouseEnter={() => setActiveSkill(skill)}
                onClick={() => setActiveSkill(skill)}
                data-cursor="EXPLORE"
                className={`skill-card-item group relative p-4 rounded-[20px] transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-white dark:bg-[#1c1c1e] border-[#0071e3] dark:border-[#2997ff] shadow-[0_4px_16px_rgba(0,113,227,0.12)]'
                    : 'bg-white dark:bg-[#161617] border-black/[0.06] dark:border-white/[0.08] hover:border-black/[0.12] dark:hover:border-white/[0.18] shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`p-2 rounded-xl transition-colors duration-200 ${
                      isSelected
                        ? 'bg-[#0071e3]/10 dark:bg-[#2997ff]/20 text-[#0071e3] dark:text-[#2997ff]'
                        : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b] group-hover:text-[#1d1d1f] dark:group-hover:text-white'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-[#86868b]">
                    {skill.category}
                  </span>
                </div>

                <h4 className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1">
                  {skill.name}
                </h4>

                <p className="text-xs text-[#86868b] line-clamp-2 leading-relaxed mb-3">
                  {skill.description}
                </p>

                {/* Related Tags */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {skill.relatedTech.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-[#86868b]"
                    >
                      {tech}
                    </span>
                  ))}
                  {skill.relatedTech.length > 2 && (
                    <span className="text-[10px] font-mono text-[#86868b]">
                      +{skill.relatedTech.length - 2}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {filteredSkills.length === 0 && (
            <div className="col-span-full py-16 text-center text-[#86868b] text-sm">
              No matching technologies found for "{searchQuery}".
            </div>
          )}
        </div>

        {/* Active Skill Inspector Pane */}
        <div
          ref={inspectorRef}
          className="lg:col-span-4 sticky top-24 p-6 sm:p-7 rounded-[24px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-4 mb-5">
            <span className="text-[11px] font-mono tracking-widest text-[#0071e3] dark:text-[#2997ff] uppercase">
              Technology Inspector
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7]">
              {activeSkill.level}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            {React.createElement(iconMap[activeSkill.icon] || Terminal, {
              className: 'w-6 h-6 text-[#0071e3] dark:text-[#2997ff]',
            })}
            <h3 className="text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
              {activeSkill.name}
            </h3>
          </div>

          <p className="text-sm text-[#86868b] leading-relaxed mb-6 font-normal">
            {activeSkill.description}
          </p>

          {/* Related Technologies */}
          <div className="mb-6">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#86868b] block mb-2">
              Related Technologies & Tooling:
            </span>
            <div className="flex flex-wrap gap-2">
              {activeSkill.relatedTech.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Production note */}
          <div className="p-3.5 rounded-[16px] bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] text-xs text-[#86868b] leading-relaxed flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
            <span>
              Applied in verified real-world architectures, machine learning workflows, and hardware projects with zero fabricated metrics.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
