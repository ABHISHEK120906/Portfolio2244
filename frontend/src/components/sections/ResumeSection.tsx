import { Download, ExternalLink, FileText } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { resolveMediaUrl } from '../../api/client';
import type { Profile } from '../../types/portfolio';

interface ResumeSectionProps {
  profile: Profile | null;
}

export function ResumeSection({ profile }: ResumeSectionProps) {
  const resumeSrc = resolveMediaUrl(profile?.resumeUrl);
  const isPdf = resumeSrc ? /\.pdf($|\?)/i.test(resumeSrc) : false;
  const isImage = resumeSrc ? /\.(png|jpe?g|webp)($|\?)/i.test(resumeSrc) : false;

  return (
    <section id="resume" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Resume"
            title="Curriculum Vitae"
            description="Preview or download the latest verified resume."
            accent="data"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-panel grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-white/[0.08] p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center border border-amber-400/30 bg-amber-400/[0.07] text-amber-300">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                  {profile?.fullName || 'Abhishek Mutthalkar'}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {profile?.title || 'Full Stack Developer | Data Analyst'}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                  Only actual uploaded resume documents are served here — no fabricated experience, qualifications, or mock PDF content.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {resumeSrc ? (
                  <>
                    <a
                      href={resumeSrc}
                      download
                      className="inline-flex items-center gap-2.5 bg-zinc-100 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-obsidian-950 transition-colors hover:bg-amber-300"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                    <a
                      href={resumeSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-white/40"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Full View
                    </a>
                  </>
                ) : (
                  <p className="border border-dashed border-white/[0.14] px-4 py-3 font-mono text-xs text-zinc-400">
                    Upload your resume PDF in the Admin Dashboard to enable live preview and one-click download.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-obsidian-950/70 p-6 sm:p-8 lg:col-span-7">
              {resumeSrc && isPdf ? (
                <div className="h-[460px] w-full overflow-hidden border border-white/[0.1]">
                  <iframe
                    src={`${resumeSrc}#toolbar=0&navpanes=0`}
                    title="Resume PDF Preview"
                    className="h-full w-full bg-white"
                  />
                </div>
              ) : resumeSrc && isImage ? (
                <div className="max-h-[560px] w-full overflow-auto border border-white/[0.1] bg-white p-2">
                  <img
                    src={resumeSrc}
                    alt={`${profile?.fullName || 'Abhishek Mutthalkar'} Resume`}
                    className="mx-auto h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="hairline-grid flex h-[340px] flex-col items-center justify-center border border-dashed border-white/[0.12] p-8 text-center">
                  <FileText className="mb-4 h-9 w-9 text-zinc-600" />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    {resumeSrc ? 'External Resume Linked' : 'Awaiting Resume PDF Upload'}
                  </p>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-500">
                    {resumeSrc
                      ? 'Use the buttons on the left to view or download the linked resume document.'
                      : 'Sign in to /admin and upload your actual PDF file (or paste a hosted PDF link) under Profile & Resume.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

