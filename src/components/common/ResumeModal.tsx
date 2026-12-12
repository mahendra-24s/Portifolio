import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Printer,
  Briefcase,
  GraduationCap,
  Code,
  MapPin,
  Phone,
  Mail,
  Award,
  CheckCircle,
  Download,
  ExternalLink,
  FileText,
  Sparkles,
  Globe
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'dossier'>('pdf');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-resume-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-8 bg-black/60 dark:bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overscroll-contain"
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[94vh] flex flex-col rounded-[28px] sm:rounded-[32px] bg-white dark:bg-[#161617] border border-black/[0.08] dark:border-white/[0.1] shadow-2xl dark:shadow-[0_25px_80px_rgba(0,0,0,0.9)] text-[#1d1d1f] dark:text-white overflow-hidden"
      >
        {/* Modal Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/90 dark:bg-[#161617]/90 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0071e3] dark:text-[#2997ff]">
              <span className="w-2 h-2 rounded-full bg-[#0071e3] dark:bg-[#2997ff] animate-pulse" />
              <span className="hidden sm:inline">Official Resume ·</span>
              <span className="text-[#1d1d1f] dark:text-white font-semibold">Mahendra Bokka</span>
            </div>

            {/* Apple Segmented View Mode Toggle */}
            <div className="flex items-center p-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.04] dark:border-white/[0.06]">
              <button
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  viewMode === 'pdf'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>PDF Document</span>
              </button>
              <button
                onClick={() => setViewMode('dossier')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  viewMode === 'dossier'
                    ? 'bg-white dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white shadow-sm'
                    : 'text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Digital Dossier</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Direct PDF Download */}
            <a
              href="/Mahendra_Bokka_Resume.pdf"
              download="Mahendra_Bokka_Resume.pdf"
              data-cursor="DOWNLOAD"
              className="px-3.5 py-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-none"
              title="Download official PDF copy"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            {/* Google Drive Resume Link */}
            <a
              href="https://drive.google.com/file/d/1tQkktZCAh_L5y3ACeUNkF7C52mFv6RHM/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-1.5 transition-colors"
              title="Open Resume on Google Drive"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#2997ff]" />
              <span className="hidden sm:inline">Google Drive</span>
            </a>

            {/* Open in new tab */}
            <a
              href="/Mahendra_Bokka_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-1.5 transition-colors"
              title="Open PDF in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>

            {/* Print */}
            <button
              onClick={handlePrint}
              className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-1.5 transition-colors"
              title="Print resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              data-cursor="CLOSE"
              className="p-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-8">
          {viewMode === 'pdf' ? (
            /* TAB 1: PDF Viewer */
            <div className="w-full flex flex-col items-center">
              <div className="w-full h-[74vh] rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 shadow-inner relative flex flex-col">
                <iframe
                  src="/Mahendra_Bokka_Resume.pdf#toolbar=1&navpanes=0&scrollbar=1"
                  title="Mahendra Bokka Resume PDF"
                  className="w-full h-full border-none rounded-2xl"
                />

                {/* Mobile / Fallback Overlay */}
                <div className="sm:hidden p-3 bg-neutral-900 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-400">Viewing PDF</span>
                  <a
                    href="/Mahendra_Bokka_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-400 underline font-semibold"
                  >
                    Open in Fullscreen
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* TAB 2: Digital Dossier View */
            <div className="space-y-8 max-w-4xl mx-auto">
              {/* Dossier Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-neutral-200 dark:border-white/10">
                <div>
                  <h2 id="modal-resume-title" className="text-3xl sm:text-4xl font-extrabold font-display text-neutral-900 dark:text-white">
                    MAHENDRA BOKKA
                  </h2>
                  <p className="text-sm font-mono text-indigo-600 dark:text-indigo-400 mt-1">
                    B.Tech Electronics & Communication Engineering Graduate (2026 Batch)
                  </p>
                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-neutral-600 dark:text-neutral-400 mt-2 font-mono">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
                      Malikipuram, Konaseema, Andhra Pradesh, India
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
                      +91 7989733649
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500" />
                      mahendrabokka24@gmail.com
                    </span>
                  </div>

                  {/* Verified Links Bar */}
                  <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-neutral-200/60 dark:border-white/5">
                    <a
                      href="https://www.linkedin.com/in/mahendra-24s/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5" />
                      <span>in/mahendra-24s</span>
                    </a>
                    <a
                      href="https://github.com/mahendra-24s"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:underline"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>github.com/mahendra-24s</span>
                    </a>
                    <a
                      href="https://orcid.org/0009-0000-9526-118X"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>ORCID: 0009-0000-9526-118X</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-500/30 text-left sm:text-right shrink-0">
                  <span className="text-[10px] font-mono uppercase text-indigo-700 dark:text-indigo-300 block">Raghu Engineering College</span>
                  <span className="text-xl font-bold font-display text-neutral-900 dark:text-white">CGPA: 9.14 / 10.0</span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 block mt-0.5">Nov. 2022 – Apr. 2026</span>
                </div>
              </div>

              {/* Professional Summary */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
                  // PROFESSIONAL SUMMARY
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                  Electronics and Communication Engineering graduate with a strong foundation in computer vision, machine learning, data analysis, and software development. Experienced in working with visual datasets, image classification, model evaluation, and structured data workflows through hands-on academic and technical projects. Combines analytical thinking with strong attention to detail to identify patterns, assess data quality, follow defined processes, and produce consistent results. Particularly interested in applying these capabilities to ML Data Operations, computer vision, data annotation, and machine learning workflows.
                </p>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>EDUCATION</span>
                </h3>
                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                      Raghu Engineering College
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Bachelor of Technology in Electronics and Communication Engineering · Visakhapatnam, Andhra Pradesh
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300 block">Nov. 2022 – Apr. 2026</span>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">CGPA: 9.14 / 10.0</span>
                  </div>
                </div>
              </div>

              {/* Internship Experience */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>INTERNSHIP EXPERIENCE</span>
                </h3>
                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Teckybot — VLSI Intern</h4>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">India</span>
                    </div>
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-300">Jan. 29, 2026 – Mar. 15, 2026</span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Completed a 45-day VLSI internship program focused on practical exposure to VLSI concepts, technical workflows, and engineering processes.
                  </p>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  <span>TECHNICAL PROJECTS</span>
                </h3>

                <div className="space-y-4">
                  {/* Skin Cancer */}
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <a
                        href="https://github.com/mahendra-24s/Skin-Cancer-Classification"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-neutral-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors flex items-center gap-1.5 group"
                      >
                        <span>Early Automated Classification System for Skin Cancer Diagnosis using CNN</span>
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" />
                      </a>
                      <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">Python · MATLAB · CNN</span>
                    </div>
                    <ul className="text-xs text-neutral-600 dark:text-neutral-300 space-y-1 list-disc pl-4 font-light">
                      <li>Developed a skin-lesion classification system using the HAM10000 dataset containing 10,015 dermoscopic images across 7 lesion classes.</li>
                      <li>Compared ResNet-18, ResNet-50, and EfficientNet-B0 using transfer learning, image preprocessing, and data augmentation.</li>
                      <li>Integrated a channel-attention mechanism to enhance feature representation and emphasize relevant visual information.</li>
                      <li>Evaluated models using accuracy, precision, recall, F1-score, and confusion matrix, achieving approximately 89% validation accuracy with attention-enhanced EfficientNet-B0.</li>
                      <li>Developed a MATLAB GUI supporting image upload, lesion classification, and prediction-confidence visualization.</li>
                    </ul>
                  </div>

                  {/* Algorithmic Trading */}
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <a
                        href="https://github.com/mahendra-24s/Autonomus-Algorithmic-Trading"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors flex items-center gap-1.5 group"
                      >
                        <span>Algorithmic Options Trading System</span>
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-300" />
                      </a>
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">Python · Pandas · pandas-ta · Groww API</span>
                    </div>
                    <ul className="text-xs text-neutral-600 dark:text-neutral-300 space-y-1 list-disc pl-4 font-light">
                      <li>Developed an automated NIFTY options trading system using multi-timeframe technical signals, ATR/VIX-based SL/TSL, position sizing, risk controls, and end-of-day square-off.</li>
                      <li>Built paper and live trading engines with automated order execution, P&L tracking, transaction-cost analysis, structured trade logging, and Telegram notifications.</li>
                    </ul>
                  </div>

                  {/* TestLync */}
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                        TestLync — Diagnostic Healthcare Platform (In Development)
                      </h4>
                      <span className="text-xs font-mono text-sky-600 dark:text-sky-400">Flutter · Supabase · SQL</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-light">
                      Developing a cross-platform healthcare platform for diagnostic test booking, home sample collection, and digital report delivery; implementing patient, booking, report, notification, and database workflows using Supabase and SQL.
                    </p>
                  </div>

                  {/* ParkMySlot */}
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">
                        ParkMySlot — Smart Parking Marketplace (In Development)
                      </h4>
                      <span className="text-xs font-mono text-amber-600 dark:text-amber-400">React · TypeScript · Node.js · PostgreSQL</span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-light">
                      Developing a full-stack marketplace for parking discovery, booking, payments, and parking-space management; implementing JWT authentication, role-based access, QR/OTP check-in, dynamic pricing, reviews, payouts, and REST APIs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                  <span>ACHIEVEMENTS</span>
                </h3>
                <div className="p-4 rounded-xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                      <span>IEEE Xtreme 18.0 (Oct. 2024) – Competitive Programming</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                        Global Rank 984 · India Rank 280
                      </span>
                    </h4>
                    <a
                      href="https://drive.google.com/file/d/1478DGrhcXt6s2_5Aer8uCIX3qp_yri_l/view?pli=1"
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Certificate</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="text-xs text-neutral-600 dark:text-neutral-300 space-y-1 list-disc pl-4 font-light">
                    <li>Secured 3rd place in Raghu Engineering College among 19,000+ participants worldwide as part of Team MTriangle.</li>
                    <li>Ranked 984th globally and 280th in India in the rigorous 24-hour IEEE Xtreme programming competition.</li>
                    <li>Demonstrated algorithmic problem solving, debugging, teamwork, and performance under time constraints.</li>
                  </ul>
                </div>

                {/* Verified Certifications */}
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <a
                    href="https://www.hackerrank.com/certificates/9d6d54769496"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 hover:border-indigo-500/40 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-medium text-neutral-900 dark:text-white">HackerRank SQL Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  </a>
                  <a
                    href="https://matlabacademy.mathworks.com/progress/share/certificate.html?id=0aeccbdd-52ec-4881-a941-6524ed8aeb3a&"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 hover:border-indigo-500/40 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-medium text-neutral-900 dark:text-white">MATLAB Onramp Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  </a>
                  <a
                    href="https://ivannus.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 hover:border-indigo-500/40 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-medium text-neutral-900 dark:text-white">Founder · AlgoFolio (ivannus.in)</span>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Competencies */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>TECHNICAL COMPETENCIES</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5">
                    <span className="font-mono text-neutral-500 dark:text-neutral-400 block mb-1">Computer Vision & Data Analysis:</span>
                    <span className="text-neutral-900 dark:text-white">Image Analysis, Video Analysis, Classification, Object Detection & Tracking, Visual Inspection, Data Quality</span>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5">
                    <span className="font-mono text-neutral-500 dark:text-neutral-400 block mb-1">Programming & Data:</span>
                    <span className="text-neutral-900 dark:text-white">Python, SQL, Pandas, NumPy, MATLAB, Excel</span>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5">
                    <span className="font-mono text-neutral-500 dark:text-neutral-400 block mb-1">Machine Learning:</span>
                    <span className="text-neutral-900 dark:text-white">CNN Architectures, Transfer Learning, Image Preprocessing, Data Augmentation, Precision/Recall, Confusion Matrix</span>
                  </div>
                  <div className="p-3 rounded-lg bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5">
                    <span className="font-mono text-neutral-500 dark:text-neutral-400 block mb-1">Software Development:</span>
                    <span className="text-neutral-900 dark:text-white">Flutter, React, TypeScript, Node.js, Supabase, PostgreSQL, REST APIs, Git, GitHub</span>
                  </div>
                </div>
              </div>

              {/* Languages & Career Interest */}
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-white/[0.02] border border-neutral-200 dark:border-white/5 text-xs font-mono text-neutral-600 dark:text-neutral-400 space-y-1">
                <div><span className="text-neutral-900 dark:text-neutral-200 font-semibold">Languages:</span> English, Telugu, Hindi</div>
                <div><span className="text-neutral-900 dark:text-neutral-200 font-semibold">Career Interest:</span> ML Data Operations, Computer Vision, Data Annotation, Machine Learning Operations, Software Engineering</div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="px-6 py-3.5 border-t border-neutral-200 dark:border-white/10 bg-neutral-50/90 dark:bg-[#0c0d14]/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-neutral-600 dark:text-neutral-400 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-neutral-900 dark:text-white font-medium">Mahendra Bokka</span>
            <span className="text-neutral-400 dark:text-neutral-600">·</span>
            <span>Raghu Engineering College (2026 Batch)</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/file/d/1tQkktZCAh_L5y3ACeUNkF7C52mFv6RHM/view?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-600 dark:text-neutral-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline flex items-center gap-1 font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Google Drive Link</span>
            </a>

            <a
              href="/Mahendra_Bokka_Resume.pdf"
              download="Mahendra_Bokka_Resume.pdf"
              className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <span className="text-neutral-400 dark:text-neutral-600">|</span>
            <button
              onClick={onClose}
              className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
