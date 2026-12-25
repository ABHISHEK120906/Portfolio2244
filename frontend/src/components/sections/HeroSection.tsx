import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, User } from 'lucide-react';
import { resolveMediaUrl } from '../../api/client';
import type { Profile } from '../../types/portfolio';

interface HeroSectionProps {
  profile: Profile | null;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const fullName = profile?.fullName || 'Abhishek Mutthalkar';
  const avatarSrc = resolveMediaUrl(profile?.avatarUrl);
  const resumeSrc = resolveMediaUrl(profile?.resumeUrl);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hairline-grid relative overflow-hidden border-b border-rule bg-surface pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle"
        >
          <span>Full Stack Developer &nbsp;/&nbsp; Data Analyst</span>
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            {profile?.availabilityStatus || 'Open to Internships & Collaborations'}
          </span>
          <span>{profile?.location || 'Chandrapur, India'} &nbsp;•&nbsp; 2026</span>
        </motion.div>

        {/* Oversized Black & White Editorial Headline with Integrated Real Photo */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.85rem,7.8vw,7.4rem)] font-bold leading-[0.94] tracking-[-0.045em] text-ink"
          >
            <span className="block">I&rsquo;m Abhishek,</span>

            <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-2 sm:gap-x-6">
              <span>I Build</span>

              {/* Real Uploaded Profile Photo positioned creatively inside the typography */}
              <motion.span
                style={{ y: photoY }}
                className="relative inline-block h-[1.15em] w-[1.85em] shrink-0 overflow-hidden border border-ink bg-linen align-middle sm:h-[1.08em] sm:w-[1.95em]"
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={`${fullName} portrait`}
                    className="editorial-photo h-full w-full object-cover object-[50%_22%]"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center">
                    <User className="h-8 w-8 text-muted" />
                  </span>
                )}
              </motion.span>

              <span>Digital</span>
            </span>

            <span className="mt-1 block sm:mt-2">
              Experiences <span className="font-normal text-subtle">&amp;</span>
            </span>
            <span className="mt-1 block sm:mt-2">Discover Insights.</span>
          </motion.h1>
        </div>

        {/* Bottom Asymmetric Editorial Grid: Intro + Actions + Verified Index */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-rule pt-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="lg:col-span-5"
          >
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
              BCA undergraduate at G. H. Raisoni SkillTech University focused on full-stack web
              applications, relational databases, and decision-ready data analytics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3 lg:col-span-4"
          >
            <button
              type="button"
              onClick={() => handleScrollTo('projects')}
              className="btn-editorial-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.15em]"
            >
              View Work
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>

            {resumeSrc ? (
              <a
                href={resumeSrc}
                download
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleScrollTo('resume')}
                className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </button>
            )}

            {profile?.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-rule text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-[42px] w-[42px] items-center justify-center border border-rule text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex items-center justify-between gap-6 border-t border-rule pt-5 font-mono lg:col-span-3 lg:justify-end lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0"
          >
            <div>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-subtle">SGPA</span>
              <span className="mt-0.5 block font-display text-2xl font-bold text-ink">
                {profile?.sgpa || '9.96'}
              </span>
            </div>
            <span className="h-7 w-px bg-rule" />
            <div>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-subtle">CGPA</span>
              <span className="mt-0.5 block font-display text-2xl font-bold text-ink">
                {profile?.cgpa || '9.50'}
              </span>
            </div>
            <span className="h-7 w-px bg-rule" />
            <div>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-subtle">DEG</span>
              <span className="mt-0.5 block font-display text-2xl font-bold text-ink">BCA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
