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
    <section id="experience" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Experience"
            title="Verified Experience & Milestones"
            description="Only verified internships, academic work, and achievements — strictly separated from virtual job simulations."
            accent="dev"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slateEd">
              <Briefcase className="h-4 w-4" />
              Internships &amp; Work Experience
            </div>

            {workItems.length === 0 ? (
              <div className="editorial-card border-dashed bg-surface p-8">
                <p className="font-display text-xl font-semibold text-ink">
                  Open to Internships &amp; Entry-Level Roles
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                  No placeholder or invented employment records are displayed here. Completed
                  virtual job simulations are documented separately to maintain full transparency.
                </p>
              </div>
            ) : (
              <div className="space-y-5 border-l-2 border-slateEd/35 pl-6 sm:pl-8">
                {workItems.map((item) => (
                  <article key={item.id} className="editorial-card relative p-6 sm:p-8">
                    <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-paper bg-accent sm:-left-[39px]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="border border-slateEd/35 bg-slateEd/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slateEd">
                        {item.type === 'INTERNSHIP' ? 'Internship' : 'Work Experience'}
                      </span>
                      {(item.startDate || item.endDate) && (
                        <span className="font-mono text-[11px] text-muted">
                          {item.startDate}
                          {item.isCurrent ? ' — Present' : item.endDate ? ` — ${item.endDate}` : ''}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      {item.organization}
                      {item.location ? ` • ${item.location}` : ''}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">
                      {item.description}
                    </p>
                    {item.highlights.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-rule pt-4">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-ink"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </Reveal>

          <div className="space-y-8 lg:col-span-5">
            {simulationItems.length > 0 && (
              <Reveal delay={0.1}>
                <div className="mb-5 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  <Laptop2 className="h-4 w-4" />
                  Virtual Simulations
                </div>
                <div className="space-y-4">
                  {simulationItems.map((item) => (
                    <div key={item.id} className="editorial-card p-6">
                      <span className="border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                        Forage Simulation
                      </span>
                      <h4 className="mt-3 font-display text-xl font-semibold text-ink">
                        {item.title}
                      </h4>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slateEd hover:text-accent"
                        >
                          Verify Credential <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                  <a
                    href="#simulations"
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                  >
                    Browse all Job Simulations →
                  </a>
                </div>
              </Reveal>
            )}

            {achievementItems.length > 0 && (
              <Reveal delay={0.14}>
                <div className="mb-5 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
                  <Award className="h-4 w-4 text-accent" />
                  Academic Milestones
                </div>
                <div className="space-y-4">
                  {achievementItems.map((ach) => (
                    <div key={ach.id} className="editorial-card border-l-2 border-l-accent p-5">
                      <h4 className="font-display text-lg font-semibold text-ink">{ach.title}</h4>
                      <p className="mt-1 font-mono text-[11px] text-slateEd">{ach.organization}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {ach.description}
                      </p>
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
