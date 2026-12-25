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
    <section id="resume" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Curriculum Vitae"
            title="Verified Resume"
            description="Preview or download the latest uploaded resume document directly."
            accent="data"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="editorial-card grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-rule bg-surface p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center border border-accent/35 bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-ink">
                  {profile?.fullName || 'Abhishek Mutthalkar'}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-slateEd">
                  {profile?.title || 'Full Stack Developer | Data Analyst'}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  Only actual uploaded resume documents are served here — ready for quick review,
                  full-screen inspection, and one-click download.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {resumeSrc ? (
                  <>
                    <a
                      href={resumeSrc}
                      download
                      className="btn-editorial-primary inline-flex items-center gap-2.5 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em]"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                    <a
                      href={resumeSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Full View
                    </a>
                  </>
                ) : (
                  <p className="border border-dashed border-rule bg-paper px-4 py-3 font-mono text-xs text-muted">
                    Upload your resume in the Admin Dashboard to enable live preview and download.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-linen p-6 sm:p-8 lg:col-span-7">
              {resumeSrc && isPdf ? (
                <div className="h-[520px] w-full overflow-hidden border border-rule bg-surface shadow-editorialSoft">
                  <iframe
                    src={`${resumeSrc}#toolbar=0&navpanes=0`}
                    title="Resume PDF Preview"
                    className="h-full w-full bg-white"
                  />
                </div>
              ) : resumeSrc && isImage ? (
                <div className="max-h-[560px] w-full overflow-auto border border-rule bg-surface p-2 shadow-editorialSoft">
                  <img
                    src={resumeSrc}
                    alt={`${profile?.fullName || 'Abhishek Mutthalkar'} Resume`}
                    className="mx-auto h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="hairline-grid flex h-[340px] flex-col items-center justify-center border border-dashed border-rule bg-paper p-8 text-center">
                  <FileText className="mb-4 h-9 w-9 text-muted" />
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
                    {resumeSrc ? 'External Resume Linked' : 'Awaiting Resume Upload'}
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
