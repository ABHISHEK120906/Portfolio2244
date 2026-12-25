import { ArrowUp, Github, Linkedin } from 'lucide-react';
import type { Profile } from '../../types/portfolio';

interface FooterProps {
  profile: Profile | null;
}

export function Footer({ profile }: FooterProps) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-rule bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-display text-base font-bold uppercase tracking-tight text-ink">
            {profile?.fullName || 'Abhishek Mutthalkar'}
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            {profile?.title || 'Full Stack Developer | Data Analyst'} — Editorial Monograph
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 border border-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-surface"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
