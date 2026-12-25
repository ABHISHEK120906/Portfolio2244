import { ArrowUp, Github, Linkedin } from 'lucide-react';
import type { Profile } from '../../types/portfolio';

interface FooterProps {
  profile: Profile | null;
}

export function Footer({ profile }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-rule bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-ink">
            {profile?.fullName || 'Abhishek Mutthalkar'}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {profile?.title || 'Full Stack Developer | Data Analyst'} — Editorial Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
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
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-slateEd hover:bg-slateEd hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 border border-ink bg-surface px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
