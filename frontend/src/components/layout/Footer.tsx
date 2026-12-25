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
    <footer className="border-t border-white/[0.08] bg-obsidian-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-300">
            {profile?.fullName || 'Abhishek Mutthalkar'}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            My Digital Universe — {profile?.title || 'Full Stack Developer | Data Analyst'}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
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
              className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.1] text-zinc-400 transition-colors hover:border-white/30 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 border border-white/[0.14] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-sky-300/60 hover:text-white"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
