import { Award, Briefcase, ExternalLink, Laptop2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { Certification, Experience } from '../../types/portfolio';

interface ExperienceSectionProps {
  experiences: Experience[];
  certifications: Certification[];
}

export function ExperienceSection({ experiences, certifications }: ExperienceSectionProps) {
  const workItems = experiences.filter(
    (e) => e.type === 'WORK_EXPERIENCE' || e.type === 'INTERNSHIP'
  );
  const simulationItems = experiences.filter((e) => e.type === 'VIRTUAL_SIMULATION');
  const achievementItems = experiences.filter((e) => e.type === 'ACHIEVEMENT');

  return (
    <section id="experience" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Experience & Achievements"
            title="Verified Experience, Simulations & Credentials"
            description="Internships and work experience are clearly differentiated from Forage virtual job simulations and certifications."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Virtual Job Simulations (Forage) */}
          <Reveal className="lg:col-span-6" delay={0.05}>
            <div className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">
              <Laptop2 className="h-4 w-4" />
              Virtual Job Simulations (Forage)
            </div>

            {simulationItems.length === 0 ? (
              <div className="glass-panel p-6 text-sm text-zinc-500">
                No virtual job simulations added yet. Add them from the Admin Dashboard.
              </div>
            ) : (
              <div className="space-y-4 border-l border-amber-400/30 pl-6">
                {simulationItems.map((item) => (
                  <div key={item.id} className="glass-panel relative p-6">
                    <span className="absolute -left-[29px] top-7 h-2.5 w-2.5 border border-amber-400 bg-obsidian-950" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="border border-amber-400/30 bg-amber-400/[0.06] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300">
                        Virtual Simulation
                      </span>
                      {(item.startDate || item.endDate) && (
                        <span className="font-mono text-[11px] text-zinc-500">
                          {item.startDate}
                          {item.endDate ? ` — ${item.endDate}` : item.isCurrent ? ' — Present' : ''}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">{item.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                    {item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-xs text-zinc-400">
                            <span className="mt-1.5 h-1 w-1 shrink-0 bg-amber-400" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300 hover:underline"
                      >
                        View Credential <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          {/* Column 2: Work Experience / Internships + Achievements & Certifications */}
          <div className="space-y-10 lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
                <Briefcase className="h-4 w-4" />
                Work Experience &amp; Internships
              </div>

              {workItems.length === 0 ? (
                <div className="glass-panel border-dashed p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                    Seeking First Verified Internship / Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    No fake or placeholder work experience is listed here. Verified internships and work roles will appear here as they are added via the Admin Dashboard.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 border-l border-sky-300/30 pl-6">
                  {workItems.map((item) => (
                    <div key={item.id} className="glass-panel relative p-6">
                      <span className="absolute -left-[29px] top-7 h-2.5 w-2.5 border border-sky-300 bg-obsidian-950" />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="border border-sky-300/30 bg-sky-300/[0.06] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sky-300">
                          {item.type === 'INTERNSHIP' ? 'Internship' : 'Work Experience'}
                        </span>
                        {(item.startDate || item.endDate) && (
                          <span className="font-mono text-[11px] text-zinc-500">
                            {item.startDate}
                            {item.isCurrent ? ' — Present' : item.endDate ? ` — ${item.endDate}` : ''}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-zinc-400">
                        {item.organization}
                        {item.location ? ` • ${item.location}` : ''}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300">
                <Award className="h-4 w-4 text-zinc-400" />
                Certifications &amp; Achievements
              </div>

              {certifications.length === 0 && achievementItems.length === 0 ? (
                <div className="glass-panel border-dashed p-6">
                  <p className="text-sm leading-relaxed text-zinc-500">
                    Additional verified certifications and academic achievements can be added anytime through the Admin Dashboard.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="glass-panel flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <h4 className="font-display text-base font-medium text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 font-mono text-xs text-zinc-400">
                          {cert.issuer}
                          {cert.issueDate ? ` • ${cert.issueDate}` : ''}
                        </p>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 hover:border-white/40 hover:text-white"
                        >
                          Verify <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}

                  {achievementItems.map((ach) => (
                    <div key={ach.id} className="glass-panel p-5">
                      <h4 className="font-display text-base font-medium text-white">{ach.title}</h4>
                      <p className="mt-1 font-mono text-xs text-zinc-400">{ach.organization}</p>
                      <p className="mt-2 text-sm text-zinc-300">{ach.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

