import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, User } from 'lucide-react';
import { UniverseScene } from '../three/UniverseScene';
import { resolveMediaUrl } from '../../api/client';
import type { Profile } from '../../types/portfolio';

interface HeroSectionProps {
  profile: Profile | null;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const fullName = profile?.fullName || 'ABHISHEK MUTTHALKAR';
  const title = profile?.title || 'Full Stack Developer | Data Analyst';
  const tagline = profile?.tagline || 'Turning Ideas into Digital Experiences and Data into Insights.';
  const avatarSrc = resolveMediaUrl(profile?.avatarUrl);
  const resumeSrc = resolveMediaUrl(profile?.resumeUrl);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/[0.08] pt-24 pb-16"
    >
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-45" />
      <UniverseScene />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-8 flex flex-wrap items-center gap-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
                MY DIGITAL UNIVERSE
              </span>
              <span className="h-px w-8 bg-white/20" />
              <span className="inline-flex items-center gap-2 border border-white/[0.12] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    profile?.isAvailable === false ? 'bg-zinc-500' : 'bg-emerald-400'
                  }`}
                />
                {profile?.availabilityStatus || 'Open to Internships & Collaborations'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.03em] text-zinc-50 sm:text-6xl md:text-7xl xl:text-[5.25rem]"
            >
              {fullName.split(' ').slice(0, 1).join(' ')}
              <br />
              <span className="text-zinc-400">
                {fullName.split(' ').slice(1).join(' ') || 'MUTTHALKAR'}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.2em] sm:text-sm"
            >
              <span className="text-sky-300">
                {title.split('|')[0]?.trim() || 'Full Stack Developer'}
              </span>
              <span className="text-zinc-600">/</span>
              <span className="text-amber-400">
                {title.split('|')[1]?.trim() || 'Data Analyst'}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-zinc-300 sm:text-xl"
            >
              &ldquo;{tagline}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="group inline-flex items-center gap-3 bg-zinc-100 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-obsidian-950 transition-colors hover:bg-sky-200"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              {resumeSrc ? (
                <a
                  href={resumeSrc}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-white/20 bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-100 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-amber-200"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleScrollTo('resume')}
                  className="inline-flex items-center gap-3 border border-white/20 bg-white/[0.02] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-100 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-amber-200"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </button>
              )}

              <div className="flex items-center gap-2 pl-1">
                {profile?.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-12 w-12 items-center justify-center border border-white/[0.12] bg-white/[0.02] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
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
                    className="inline-flex h-12 w-12 items-center justify-center border border-white/[0.12] bg-white/[0.02] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotateY: -6, rotateX: 4, scale: 1.02 }}
            style={{ transformPerspective: 1000 }}
            className="lg:col-span-4 lg:flex lg:justify-end"
          >
            <div className="relative w-full max-w-[320px]">
              <div className="absolute -left-3 -top-3 h-8 w-8 border-l border-t border-sky-300/60" />
              <div className="absolute -bottom-3 -right-3 h-8 w-8 border-b border-r border-amber-400/60" />

              <div className="glass-panel relative aspect-[4/5] w-full overflow-hidden">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={`${fullName} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-between p-8 text-center">
                    <span className="self-start font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      ID / 001
                    </span>
                    <div className="flex flex-col items-center gap-4">
                      <div className="flex h-24 w-24 items-center justify-center border border-white/[0.12] bg-white/[0.03]">
                        <User className="h-10 w-10 text-zinc-500" />
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                        Portrait Ready
                      </p>
                      <p className="max-w-[200px] text-xs leading-relaxed text-zinc-500">
                        Upload your professional photograph via the Admin Dashboard.
                      </p>
                    </div>
                    <span className="self-end font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                      BCA • {profile?.cgpa || '9.50'}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                <span>01 / Full Stack</span>
                <span>02 / Analytics</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
