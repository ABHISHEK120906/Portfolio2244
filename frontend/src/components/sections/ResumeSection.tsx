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
            description="Preview or download the latest uploaded resume document directly from the portfolio server."
            accent="data"
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="editorial-card grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-rule bg-surface p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center bg-accent text-white shadow-editorialSoft">
                  <FileText className="h-5 w-5" />
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slateEd">
                  Official Document
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink">
                  {profile?.fullName || 'Abhishek Mutthalkar'}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {profile?.title || 'Full Stack Developer | Data Analyst'}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  Served directly as the actual uploaded file for quick browser preview and
                  one-click download.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3 border-t border-rule pt-6">
                {resumeSrc ? (
                  <>
                    <a
                      href={resumeSrc}
                      download
                      className="btn-editorial-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.15em]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Resume
                    </a>
                    <a
                      href={resumeSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Full View
                    </a>
                  </>
                ) : (
                  <p className="border border-dashed border-rule bg-paper px-4 py-3 font-mono text-xs text-muted">
                    Upload your resume in Admin Dashboard to enable preview &amp; download.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-linen/60 p-6 sm:p-8 lg:col-span-7">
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
                    className="editorial-photo mx-auto h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-[340px] flex-col items-center justify-center border border-dashed border-rule bg-surface p-8 text-center">
                  <FileText className="mb-3 h-8 w-8 text-muted" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Awaiting Resume Upload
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
