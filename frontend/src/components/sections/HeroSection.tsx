import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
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

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const shapeY = useTransform(scrollYProgress, [0, 1], [0, -36]);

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
      className="relative overflow-hidden border-b border-rule pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Subtle architectural magazine grid */}
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Abstract Editorial Geometric Accent */}
      <motion.div
        style={{ y: shapeY }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-accent/[0.08] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-10 h-80 w-80 rounded-full bg-slateEd/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Magazine Masthead Top Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]"
        >
          <span>{fullName}</span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile?.availabilityStatus || 'Open to Internships & Collaborations'}
          </span>
          <span>
            {profile?.location || 'Maharashtra, India'} • ED. 2026
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mb-5 inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-slateEd"
            >
              <span className="h-px w-8 bg-accent" />
              Full Stack Developer <span className="text-accent">|</span> Data Analyst
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-semibold leading-[1.01] tracking-editorial text-ink sm:text-6xl lg:text-[4.45rem]"
            >
              Building Digital Experiences.{' '}
              <span className="font-normal italic text-slateEd">
                Finding Meaning in Data<span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              I&rsquo;m {fullName}, a BCA undergraduate at G. H. Raisoni SkillTech University who
              enjoys engineering practical web applications, designing relational databases, and
              turning raw datasets into clear, decision-ready insights.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="btn-editorial-primary group inline-flex items-center gap-2.5 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em]"
              >
                View My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              {resumeSrc ? (
                <a
                  href={resumeSrc}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-secondary inline-flex items-center gap-2.5 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleScrollTo('resume')}
                  className="btn-editorial-secondary inline-flex items-center gap-2.5 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              )}
            </motion.div>

            {/* Editorial Metadata & Socials Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-rule pt-6"
            >
              <div className="flex items-center gap-6 font-mono text-xs text-muted">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em]">SGPA</span>
                  <span className="mt-0.5 block font-display text-xl font-semibold text-ink">
                    {profile?.sgpa || '9.96'}
                  </span>
                </div>
                <span className="h-8 w-px bg-rule" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em]">CGPA</span>
                  <span className="mt-0.5 block font-display text-xl font-semibold text-ink">
                    {profile?.cgpa || '9.50'}
                  </span>
                </div>
                <span className="h-8 w-px bg-rule" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em]">Degree</span>
                  <span className="mt-0.5 block font-display text-xl font-semibold text-ink">
                    BCA
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:ml-auto">
                {profile?.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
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
                    className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-slateEd hover:bg-slateEd hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Framed REAL Portrait + Abstract Graphic */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Abstract Editorial Offset Frames */}
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 h-full w-full border border-slateEd/35"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-28 w-28 bg-accent/20"
              />

              <figure className="editorial-card relative overflow-hidden bg-surface p-3 shadow-editorial">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-linen">
                  {avatarSrc ? (
                    <img
                      src={avatarSrc}
                      alt={`${fullName} portrait`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                      <User className="h-12 w-12 text-muted" />
                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                        Profile Photograph
                      </p>
                    </div>
                  )}
                </div>

                <figcaption className="flex items-center justify-between px-1 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span>FIG. 01 — PORTRAIT</span>
                  <span className="text-accent">BCA &rsquo;27</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
