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

const WORLD_LABEL: Record<ProjectWorld, string> = {
  FULL_STACK: 'Full Stack',
  DATA_ANALYTICS: 'Data Analytics',
  HYBRID: 'Full Stack + BI',
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'ALL' | ProjectWorld>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = filter === 'ALL' ? projects : projects.filter((p) => p.world === filter);

  return (
    <section id="projects" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Selected Projects"
            title="Editorial Case Studies."
            description="Practical applications engineered with clean architecture, relational databases, and real-world clarity."
          />
        </Reveal>

        <div className="mb-10 flex flex-wrap gap-1.5">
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
                className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                  isActive
                    ? 'bg-ink text-surface'
                    : 'border border-rule bg-surface text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {labels[key]}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed border-rule bg-surface p-14 text-center">
            <Layers className="mx-auto mb-3 h-7 w-7 text-subtle" />
            <p className="font-display text-lg font-bold text-ink">
              No projects in this category yet
            </p>
            <p className="mt-1 text-xs text-muted">
              Add new projects anytime from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((project, index) => {
              const label = WORLD_LABEL[project.world] || 'Full Stack';
              const imgSrc = resolveMediaUrl(project.imageUrl);
              const isReversed = index % 2 === 1;

              return (
                <Reveal key={project.id} delay={index * 0.05}>
                  <article className="editorial-card group grid grid-cols-1 overflow-hidden lg:grid-cols-12">
                    <div
                      className={`relative min-h-[290px] overflow-hidden border-b border-rule bg-paper lg:col-span-7 lg:min-h-[390px] lg:border-b-0 ${
                        isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      }`}
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`${project.title} preview`}
                          className="editorial-photo h-full w-full object-cover"
                        />
                      ) : (
                        <div className="hairline-grid flex h-full w-full flex-col justify-between p-8 sm:p-12">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                            <span>PROJECT {String(index + 1).padStart(2, '0')}</span>
                            <span className="border border-rule bg-surface px-2.5 py-0.5 text-ink">
                              {project.status}
                            </span>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                              {project.subtitle || label}
                            </p>
                            <p className="mt-3 font-display text-4xl font-bold leading-[0.98] tracking-editorial text-ink sm:text-5xl lg:text-6xl">
                              {project.title}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-rule bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex flex-col justify-between bg-surface p-7 sm:p-10 lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span className="border border-rule px-2.5 py-1 text-ink">{label}</span>
                          <span className="font-display text-xl font-bold text-rule">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-ink">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                            {project.subtitle}
                          </p>
                        )}
                        <p className="mt-5 text-sm leading-relaxed text-muted">
                          {project.description}
                        </p>

                        {project.technologies.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-rule bg-paper px-2.5 py-1 font-mono text-[10px] text-ink"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-rule pt-6">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.15em]"
                        >
                          View Project
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-editorial-secondary inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]"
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
                            className="btn-editorial-secondary inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]"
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

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-ink bg-surface p-7 sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center border border-rule text-ink hover:border-ink hover:bg-ink hover:text-surface"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                {WORLD_LABEL[activeProject.world] || activeProject.world}
              </span>
              <h3 className="mt-2 pr-10 font-display text-3xl font-bold text-ink">
                {activeProject.title}
              </h3>
              {activeProject.subtitle && (
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {activeProject.subtitle}
                </p>
              )}

              {activeProject.imageUrl && (
                <div className="mt-6 aspect-video overflow-hidden border border-rule bg-paper">
                  <img
                    src={resolveMediaUrl(activeProject.imageUrl) ?? ''}
                    alt={activeProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-muted">
                {activeProject.longDescription || activeProject.description}
              </p>

              {activeProject.features.length > 0 && (
                <div className="mt-7 border-t border-rule pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-ink" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.technologies.length > 0 && (
                <div className="mt-7 border-t border-rule pt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    Technologies
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-5">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-secondary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em]"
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
