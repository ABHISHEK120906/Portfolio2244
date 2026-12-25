import { Award, Briefcase, ExternalLink, Laptop2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { Certification, Experience } from '../../types/portfolio';

interface ExperienceSectionProps {
  experiences: Experience[];
  certifications: Certification[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const workItems = experiences.filter(
    (e) => e.type === 'WORK_EXPERIENCE' || e.type === 'INTERNSHIP'
  );
  const simulationItems = experiences.filter((e) => e.type === 'VIRTUAL_SIMULATION');
  const achievementItems = experiences.filter((e) => e.type === 'ACHIEVEMENT');

  return (
    <section id="experience" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Experience"
            title="Internships & Verified Milestones."
            description="Actual internships and experience kept clearly separated from virtual job simulations."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
              <Briefcase className="h-3.5 w-3.5" />
              Internships &amp; Work Experience
            </div>

            {workItems.length === 0 ? (
              <div className="border border-dashed border-rule bg-surface p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                  Open to Internships &amp; Entry-Level Roles
                </p>
                <p className="mt-2 text-xs text-muted">
                  No placeholder or invented employment records are shown here.
                </p>
              </div>
            ) : (
              <div className="space-y-4 border-l border-ink/30 pl-6 sm:pl-8">
                {workItems.map((item) => (
                  <div key={item.id} className="relative border border-rule bg-surface p-6 sm:p-7">
                    <span className="absolute -left-[29px] top-8 h-2.5 w-2.5 bg-ink sm:-left-[37px]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="border border-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
                        {item.type === 'INTERNSHIP' ? 'Internship' : 'Work'}
                      </span>
                      {(item.startDate || item.endDate) && (
                        <span className="font-mono text-[11px] text-subtle">
                          {item.startDate}
                          {item.isCurrent ? ' — Present' : item.endDate ? ` — ${item.endDate}` : ''}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {item.organization}
                      {item.location ? ` • ${item.location}` : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                    {item.highlights.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-4">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="border border-rule bg-paper px-2.5 py-1 font-mono text-[10px] text-ink"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <div className="space-y-8 lg:col-span-5">
            {simulationItems.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <Laptop2 className="h-3.5 w-3.5" />
                  Virtual Simulations
                </div>
                <div className="space-y-4">
                  {simulationItems.map((item) => (
                    <div key={item.id} className="border border-rule bg-surface p-6">
                      <span className="border border-rule px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                        Forage Simulation
                      </span>
                      <h4 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-subtle">
                        {item.organization}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink hover:underline"
                        >
                          Verify <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                  <a
                    href="#simulations"
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink underline-offset-4 hover:underline"
                  >
                    Browse all Job Simulations →
                  </a>
                </div>
              </Reveal>
            )}

            {achievementItems.length > 0 && (
              <Reveal delay={0.14}>
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                  <Award className="h-3.5 w-3.5" />
                  Achievements
                </div>
                <div className="space-y-3">
                  {achievementItems.map((ach) => (
                    <div key={ach.id} className="border border-rule bg-surface p-5">
                      <h4 className="font-display text-base font-bold text-ink">{ach.title}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-subtle">{ach.organization}</p>
                      <p className="mt-2 text-xs text-muted">{ach.description}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
