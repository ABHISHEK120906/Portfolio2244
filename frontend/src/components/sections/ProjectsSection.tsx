import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { resolveMediaUrl } from '../../api/client';
import type { Project, ProjectWorld } from '../../types/portfolio';

interface ProjectsSectionProps {
  projects: Project[];
}

const WORLD_BADGE: Record<ProjectWorld, { label: string; className: string }> = {
  FULL_STACK: {
    label: 'Full Stack',
    className: 'border-slateEd/35 text-slateEd bg-slateEd/10',
  },
  DATA_ANALYTICS: {
    label: 'Data Analytics',
    className: 'border-accent/40 text-accent bg-accent/10',
  },
  HYBRID: {
    label: 'Full Stack + BI',
    className: 'border-ink/25 text-ink bg-paper',
  },
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'ALL' | ProjectWorld>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = filter === 'ALL' ? projects : projects.filter((p) => p.world === filter);

  return (
    <section id="projects" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Editorial Project Showcase"
            description="Practical applications built with clean architecture, relational databases, and real-world usability. Manage or expand anytime via the Admin Dashboard."
            accent="dev"
          />
        </Reveal>

        {/* Filter Bar */}
        <div className="mb-12 flex flex-wrap items-center gap-2">
          {(['ALL', 'FULL_STACK', 'HYBRID', 'DATA_ANALYTICS'] as const).map((key) => {
            const labels: Record<string, string> = {
              ALL: 'All Work',
              FULL_STACK: 'Full Stack',
              HYBRID: 'Hybrid / BI',
              DATA_ANALYTICS: 'Data Analytics',
            };
            const isActive = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? 'bg-ink text-paper'
                    : 'border border-rule bg-surface text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {labels[key]}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="editorial-card flex flex-col items-center justify-center p-14 text-center">
            <Layers className="mb-3 h-8 w-8 text-muted" />
            <p className="font-display text-xl font-semibold text-ink">
              No projects in this category yet
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              Additional Data Analytics dashboards and future projects can be added directly from
              the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {filtered.map((project, index) => {
              const badge = WORLD_BADGE[project.world] || WORLD_BADGE.FULL_STACK;
              const imgSrc = resolveMediaUrl(project.imageUrl);
              const isReversed = index % 2 === 1;

              return (
                <Reveal key={project.id} delay={index * 0.06}>
                  <article className="editorial-card group grid grid-cols-1 overflow-hidden lg:grid-cols-12">
                    {/* Large Asymmetric Preview Canvas */}
                    <div
                      className={`relative min-h-[300px] overflow-hidden border-b border-rule bg-linen lg:col-span-7 lg:min-h-[410px] lg:border-b-0 ${
                        isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      }`}
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`${project.title} preview`}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="hairline-grid flex h-full w-full flex-col justify-between p-8 sm:p-12">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                            <span>CASE STUDY {String(index + 1).padStart(2, '0')}</span>
                            <span className="border border-rule bg-surface px-2.5 py-1 text-ink">
                              {project.status}
                            </span>
                          </div>

                          <div className="my-8">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                              {project.subtitle || badge.label}
                            </p>
                            <p className="mt-3 font-display text-4xl font-semibold leading-tight tracking-editorial text-ink sm:text-5xl lg:text-[3.5rem]">
                              {project.title}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-rule bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Editorial Content Column */}
                    <div
                      className={`flex flex-col justify-between bg-surface p-7 sm:p-10 lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <span className="font-display text-2xl font-medium italic text-rule">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-editorial text-ink">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                            {project.subtitle}
                          </p>
                        )}
                        <p className="mt-5 text-sm leading-relaxed text-ink/80 sm:text-base">
                          {project.description}
                        </p>

                        {project.technologies.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em]"
                        >
                          View Project
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-editorial-secondary inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-slateEd/40 bg-slateEd/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slateEd transition-colors hover:bg-slateEd hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Editorial Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-rule bg-surface p-7 shadow-editorial sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-rule bg-paper text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                {WORLD_BADGE[activeProject.world]?.label || activeProject.world}
              </span>
              <h3 className="mt-2 pr-10 font-display text-3xl font-semibold text-ink sm:text-4xl">
                {activeProject.title}
              </h3>
              {activeProject.subtitle && (
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {activeProject.subtitle}
                </p>
              )}

              {activeProject.imageUrl && (
                <div className="mt-6 aspect-video overflow-hidden border border-rule bg-linen">
                  <img
                    src={resolveMediaUrl(activeProject.imageUrl) ?? ''}
                    alt={activeProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-ink/85 sm:text-base">
                {activeProject.longDescription || activeProject.description}
              </p>

              {activeProject.features.length > 0 && (
                <div className="mt-8 border-t border-rule pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Key Highlights
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {activeProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-ink">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.technologies.length > 0 && (
                <div className="mt-8 border-t border-rule pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Technologies Used
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-rule bg-paper px-3 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
