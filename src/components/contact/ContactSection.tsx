import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  Copy,
  Check,
  FileText,
  ArrowUpRight,
  MessageSquare,
  Phone,
  MapPin,
  Globe,
  Download,
  ExternalLink,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { MagneticButton } from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const profilesCardRef = useRef<HTMLDivElement>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmission, setLastSubmission] = useState<{
    name: string;
    email: string;
    subject: string;
    availabilitySummary: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    roleOrSubject: '',
    message: ''
  });

  const emailAddress = 'mahendrabokka24@gmail.com';
  const phoneNumber = '+91 7989733649';
  const resumeDriveUrl =
    'https://drive.google.com/file/d/1tQkktZCAh_L5y3ACeUNkF7C52mFv6RHM/view?usp=drive_link';

  const buildAvailabilityReply = (name: string, subject: string, message: string) => {
    const combined = `${subject} ${message}`.toLowerCase();
    let availabilitySummary =
      'I am currently available for 2026 engineering roles, technical discussions, and collaborations (Mon–Sat, 10:00 AM – 8:00 PM IST). I will review your message and respond personally within 12–24 hours.';

    if (
      combined.includes('algofolio') ||
      combined.includes('trading') ||
      combined.includes('broker') ||
      combined.includes('ivannus')
    ) {
      availabilitySummary =
        'I am available for AlgoFolio (ivannus.in) strategy architecture, multi-broker API, and quantitative engineering discussions (Mon–Sat, 10:00 AM – 8:00 PM IST; evening slots available on request). I will follow up personally within 12 hours.';
    } else if (
      combined.includes('vision') ||
      combined.includes('bev') ||
      combined.includes('ml') ||
      combined.includes('ai') ||
      combined.includes('cnn')
    ) {
      availabilitySummary =
        'I am actively open for Computer Vision, ML Data Operations, and AI engineering roles or research collaborations (available Mon–Sat, 10:00 AM – 8:00 PM IST for interviews and technical calls). Expect a personal reply within 12–24 hours.';
    }

    const topicLabel = subject.trim() || 'your inquiry';
    const greetingMessage = [
      `Hi ${name},`,
      ``,
      `Thank you for reaching out regarding "${topicLabel}". I have received your message and appreciate you connecting with me.`,
      ``,
      `My Availability:`,
      availabilitySummary,
      ``,
      `Best regards,`,
      `Mahendra Bokka`,
      `B.Tech ECE (9.14 CGPA) · Founder, AlgoFolio (https://ivannus.in/)`,
      `Phone: +91 7989733649 | GitHub: https://github.com/mahendra-24s`
    ].join('\n');

    return { availabilitySummary, greetingMessage };
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const subject = formData.roleOrSubject.trim() || 'Portfolio Direct Message';
    const { availabilitySummary, greetingMessage } = buildAvailabilityReply(
      formData.name.trim(),
      subject,
      formData.message.trim()
    );

    const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined;

    try {
      if (webhookUrl && webhookUrl.trim().length > 0) {
        const res = await fetch(webhookUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject,
            message: formData.message.trim(),
            availabilitySummary,
            greetingMessage
          })
        });

        if (!res.ok) {
          throw new Error(`Mail service returned status ${res.status}`);
        }
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${emailAddress}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            _replyto: formData.email.trim(),
            subject,
            message: formData.message.trim(),
            _subject: `[Portfolio DM] ${subject} — from ${formData.name.trim()}`,
            _autoresponse: greetingMessage,
            _template: 'table'
          })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Unable to deliver message automatically right now.');
        }
      }

      setLastSubmission({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject,
        availabilitySummary
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', roleOrSubject: '', message: '' });

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#0071e3', '#2997ff', '#ffffff']
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not send automatically. Please use the direct email button below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      if (formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formCardRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      gsap.fromTo(
        '.contact-profile-card',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: profilesCardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      {/* Apple Keynote Headline */}
      <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-xs font-semibold uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] dark:bg-[#2997ff] animate-pulse" />
          <span>Connect with Mahendra Bokka</span>
        </div>

        <h2
          ref={headlineRef}
          className="apple-headline-gradient text-[2.25rem] sm:text-6xl md:text-7xl lg:text-8xl font-semibold font-display tracking-tight leading-[1.08] sm:leading-[1.04]"
        >
          Let's engineer the future.
        </h2>

        <p className="mt-5 text-base sm:text-lg md:text-xl text-[#86868b] font-normal max-w-2xl mx-auto leading-relaxed">
          Open for engineering opportunities in Computer Vision, Machine Learning Data Operations, and Autonomous Software Systems.
        </p>

        {/* Quick Contact Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {/* Email */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.02)] max-w-full min-w-0">
            <Mail className="w-4 h-4 shrink-0 text-[#0071e3] dark:text-[#2997ff]" />
            <a
              href={`mailto:${emailAddress}`}
              className="text-xs sm:text-sm font-mono text-[#1d1d1f] dark:text-[#f5f5f7] hover:underline truncate"
            >
              {emailAddress}
            </a>
            <button
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="ml-1 p-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors focus:outline-none"
              title="Copy email to clipboard"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <a
              href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
              className="text-xs sm:text-sm font-mono text-[#1d1d1f] dark:text-[#f5f5f7] hover:underline"
            >
              {phoneNumber}
            </a>
            <button
              onClick={handleCopyPhone}
              data-cursor="COPY"
              className="ml-1 p-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-white transition-colors focus:outline-none"
              title="Copy phone number to clipboard"
            >
              {copiedPhone ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.05] dark:border-white/[0.08] text-xs text-[#86868b]">
            <MapPin className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#2997ff]" />
            <span>Konaseema, AP, India</span>
          </div>
        </div>
      </div>

      {/* Main Form & Direct Connect Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
        {/* Left: Contact Form */}
        <div
          ref={formCardRef}
          className="lg:col-span-7 min-w-0 p-5 sm:p-9 rounded-[24px] sm:rounded-[28px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
        >
          <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-1 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#0071e3] dark:text-[#2997ff]" />
            <span>Send a Direct Message</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#86868b] mb-6 font-normal">
            Reach out regarding engineering opportunities, research collaborations, or technical projects.
          </p>

          {submitted ? (
            <div className="p-7 sm:p-8 rounded-[20px] bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.08] text-center space-y-4 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-[#0071e3]/10 dark:bg-[#2997ff]/20 mx-auto flex items-center justify-center text-[#0071e3] dark:text-[#2997ff]">
                <Check className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                  Message Sent to {emailAddress}
                </h4>
                <p className="text-xs text-[#86868b] mt-1">
                  Thank you for reaching out, {lastSubmission?.name || 'there'}. A greeting and availability reply has been dispatched to{' '}
                  <span className="text-[#1d1d1f] dark:text-white font-medium">{lastSubmission?.email}</span>.
                </p>
              </div>
              {lastSubmission?.availabilitySummary && (
                <div className="p-4 rounded-xl bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] text-left text-xs text-[#86868b] space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#0071e3] dark:text-[#2997ff] block">
                    Availability Sent for &ldquo;{lastSubmission.subject}&rdquo;
                  </span>
                  <p className="leading-relaxed">{lastSubmission.availabilitySummary}</p>
                </div>
              )}
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-[#0071e3] dark:text-[#2997ff] hover:underline pt-1"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 flex flex-col gap-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                  <a
                    href={`mailto:${emailAddress}?subject=${encodeURIComponent(
                      formData.roleOrSubject || 'Portfolio Direct Message'
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
                    )}`}
                    className="inline-flex items-center gap-1 font-medium underline w-fit"
                  >
                    <span>Send directly via your email app instead</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#86868b] block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-sm text-[#1d1d1f] dark:text-white placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] dark:focus:border-[#2997ff] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium uppercase tracking-wider text-[#86868b] block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-sm text-[#1d1d1f] dark:text-white placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] dark:focus:border-[#2997ff] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[#86868b] block mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  placeholder="Computer Vision / ML Data Operations / Software Engineering"
                  value={formData.roleOrSubject}
                  onChange={(e) => setFormData({ ...formData, roleOrSubject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-sm text-[#1d1d1f] dark:text-white placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] dark:focus:border-[#2997ff] transition-colors"
                />
              </div>

              <div>
                <label className="text-[11px] font-medium uppercase tracking-wider text-[#86868b] block mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your project, team opportunity, or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] text-sm text-[#1d1d1f] dark:text-white placeholder-[#86868b] focus:outline-none focus:border-[#0071e3] dark:focus:border-[#2997ff] transition-colors resize-none"
                />
              </div>

              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                data-cursor="SEND"
                className="w-full py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-white font-medium text-sm tracking-tight flex items-center justify-center gap-2 transition-colors shadow-none"
              >
                {isSubmitting ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </MagneticButton>
            </form>
          )}
        </div>

        {/* Right: Verified Channels */}
        <div ref={profilesCardRef} className="lg:col-span-5 min-w-0 space-y-3.5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#86868b] block mb-2">
            Verified Profiles & Documentation
          </span>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/mahendra-24s/"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="contact-profile-card p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-black/[0.12] dark:hover:border-white/[0.18] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between group transition-all duration-200"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#0077b5]/10 text-[#0077b5]">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  Mahendra Bokka | LinkedIn
                </div>
                <div className="text-xs text-[#86868b] font-mono">
                  in/mahendra-24s
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] dark:group-hover:text-white transition-colors" />
          </a>

          {/* GitHub Card */}
          <a
            href="https://github.com/mahendra-24s"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="contact-profile-card p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-black/[0.12] dark:hover:border-white/[0.18] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between group transition-all duration-200"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#1d1d1f] dark:text-white">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  mahendra-24s (GitHub)
                </div>
                <div className="text-xs text-[#86868b] font-mono">
                  github.com/mahendra-24s
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] dark:group-hover:text-white transition-colors" />
          </a>

          {/* ORCID Card */}
          <a
            href="https://orcid.org/0009-0000-9526-118X"
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="contact-profile-card p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] hover:border-black/[0.12] dark:hover:border-white/[0.18] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-center justify-between group transition-all duration-200"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  Mahendra Bokka — ORCID
                </div>
                <div className="text-xs text-[#86868b] font-mono">
                  0009-0000-9526-118X
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#86868b] group-hover:text-[#1d1d1f] dark:group-hover:text-white transition-colors" />
          </a>

          {/* Official Resume Card */}
          <div className="contact-profile-card p-5 rounded-[20px] bg-white dark:bg-[#161617] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col gap-3.5">
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-[#0071e3]/10 text-[#0071e3] dark:text-[#2997ff]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                  Official Resume (PDF)
                </div>
                <div className="text-xs text-[#86868b]">
                  B.Tech ECE · CGPA 9.14 · Raghu Eng College
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/[0.04] dark:border-white/[0.06]">
              <button
                onClick={onOpenResume}
                data-cursor="EXPLORE"
                className="flex-1 py-2 px-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-xs font-medium text-white transition-colors flex items-center justify-center gap-1.5 shadow-none"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View</span>
              </button>

              <a
                href={resumeDriveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="py-2 px-3 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06] transition-colors flex items-center justify-center gap-1.5"
                title="Open Resume on Google Drive"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#2997ff]" />
                <span>Drive</span>
              </a>

              <a
                href="/Mahendra_Bokka_Resume.pdf"
                download="Mahendra_Bokka_Resume.pdf"
                data-cursor="DOWNLOAD"
                className="py-2 px-3 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.1] text-xs font-medium text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.04] dark:border-white/[0.06] transition-colors flex items-center justify-center gap-1.5"
                title="Download PDF directly"
              >
                <Download className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#2997ff]" />
                <span>PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
