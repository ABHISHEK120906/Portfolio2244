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
    <section id="resume" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="08"
            eyebrow="Curriculum Vitae"
            title="Verified Resume."
            description="Preview or download the latest uploaded resume document directly."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 border border-rule bg-surface lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-rule p-8 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center border border-ink bg-ink text-surface">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-bold text-ink">
                  {profile?.fullName || 'Abhishek Mutthalkar'}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  {profile?.title || 'Full Stack Developer | Data Analyst'}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  Actual uploaded resume file served directly for preview and one-click download.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {resumeSrc ? (
                  <>
                    <a
                      href={resumeSrc}
                      download
                      className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                    <a
                      href={resumeSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Full View
                    </a>
                  </>
                ) : (
                  <p className="border border-dashed border-rule bg-paper px-4 py-3 font-mono text-xs text-muted">
                    Upload your resume in Admin to enable preview &amp; download.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-paper p-6 sm:p-8 lg:col-span-7">
              {resumeSrc && isPdf ? (
                <div className="h-[520px] w-full overflow-hidden border border-rule bg-surface">
                  <iframe
                    src={`${resumeSrc}#toolbar=0&navpanes=0`}
                    title="Resume PDF Preview"
                    className="h-full w-full bg-white"
                  />
                </div>
              ) : resumeSrc && isImage ? (
                <div className="max-h-[560px] w-full overflow-auto border border-rule bg-surface p-2">
                  <img
                    src={resumeSrc}
                    alt={`${profile?.fullName || 'Abhishek Mutthalkar'} Resume`}
                    className="editorial-photo mx-auto h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-[320px] flex-col items-center justify-center border border-dashed border-rule bg-surface p-8 text-center">
                  <FileText className="mb-3 h-8 w-8 text-subtle" />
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
