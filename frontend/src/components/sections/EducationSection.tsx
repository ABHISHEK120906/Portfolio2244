import { GraduationCap } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { Education } from '../../types/portfolio';

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Education"
            title="Academic Foundation"
            description="Structured learning in Computer Applications, software engineering fundamentals, databases, and analytical problem solving."
            accent="dev"
          />
        </Reveal>

        <div className="relative max-w-4xl border-l border-white/[0.12] pl-6 sm:pl-10">
          {education.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.08} className="relative mb-8 last:mb-0">
              <span className="absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center border border-sky-300/70 bg-obsidian-950 sm:-left-[47px]">
                <span className="h-1.5 w-1.5 bg-sky-300" />
              </span>

              <div className="glass-panel p-7 sm:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.fieldOfStudy || 'Academic Program'}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-base text-zinc-300">{edu.institution}</p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    {edu.score && (
                      <span className="border border-amber-400/35 bg-amber-400/[0.08] px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-amber-300">
                        {edu.score}
                      </span>
                    )}
                    {(edu.startDate || edu.endDate) && (
                      <span className="font-mono text-xs text-zinc-500">
                        {edu.startDate}
                        {edu.endDate ? ` — ${edu.endDate}` : ''}
                      </span>
                    )}
                  </div>
                </div>

                {edu.description && (
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {edu.description}
                  </p>
                )}

                {edu.highlights.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

