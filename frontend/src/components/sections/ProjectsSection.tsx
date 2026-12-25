import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X, Layers } from 'lucide-react';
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
    className: 'border-sky-300/30 text-sky-300 bg-sky-300/[0.06]',
  },
  DATA_ANALYTICS: {
    label: 'Data Analytics',
    className: 'border-amber-400/30 text-amber-400 bg-amber-400/[0.06]',
  },
  HYBRID: {
    label: 'Full Stack + BI',
    className: 'border-white/25 text-zinc-200 bg-white/[0.04]',
  },
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'ALL' | ProjectWorld>('ALL');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = filter === 'ALL' ? projects : projects.filter((p) => p.world === filter);

  return (
    <section id="projects" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Selected Digital Products & Platforms"
            description="Practical applications built with clean architecture, relational databases, and real-world usability. Manage or expand with new Data Analytics dashboards anytime via Admin."
          />
        </Reveal>

        <div className="mb-10 flex flex-wrap items-center gap-2">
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
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'bg-zinc-100 text-obsidian-950'
                    : 'border border-white/[0.1] text-zinc-400 hover:border-white/30 hover:text-white'
                }`}
              >
                {labels[key]}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel flex flex-col items-center justify-center p-14 text-center">
            <Layers className="mb-3 h-7 w-7 text-zinc-600" />
            <p className="font-display text-lg text-zinc-200">No projects in this category yet</p>
            <p className="mt-2 max-w-md text-sm text-zinc-500">
              Additional Data Analytics dashboards and future projects can be added directly from the Admin Dashboard.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((project, index) => {
              const badge = WORLD_BADGE[project.world] || WORLD_BADGE.FULL_STACK;
              const imgSrc = resolveMediaUrl(project.imageUrl);
              const isReversed = index % 2 === 1;

              return (
                <Reveal key={project.id} delay={index * 0.06}>
                  <article className="glass-panel glass-panel-hover grid grid-cols-1 overflow-hidden lg:grid-cols-12">
                    <div
                      className={`relative min-h-[280px] overflow-hidden border-b border-white/[0.08] bg-obsidian-900 lg:col-span-7 lg:min-h-[380px] lg:border-b-0 ${
                        isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      }`}
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={`${project.title} preview`}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="hairline-grid flex h-full w-full flex-col justify-between p-8 sm:p-10">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                            <span>PROJECT {String(index + 1).padStart(2, '0')}</span>
                            <span>{project.status}</span>
                          </div>
                          <div>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300/80">
                              {project.subtitle || badge.label}
                            </p>
                            <p className="mt-3 font-display text-4xl font-bold tracking-tight text-white/90 sm:text-5xl">
                              {project.title}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-white/[0.12] bg-obsidian-950/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                          <span className="font-mono text-xs text-zinc-500">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">
                          {project.title}
                        </h3>
                        {project.subtitle && (
                          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                            {project.subtitle}
                          </p>
                        )}
                        <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {project.description}
                        </p>

                        {project.technologies.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-white/[0.09] px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-2 bg-zinc-100 px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-obsidian-950 transition-colors hover:bg-sky-200"
                        >
                          View Project
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-white/[0.14] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-white/40"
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
                            className="inline-flex items-center gap-2 border border-white/[0.14] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/[0.14] bg-obsidian-900 p-7 sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center border border-white/[0.12] text-zinc-400 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-300">
                {WORLD_BADGE[activeProject.world]?.label || activeProject.world}
              </span>
              <h3 className="mt-2 pr-10 font-display text-3xl font-semibold text-white">
                {activeProject.title}
              </h3>
              {activeProject.subtitle && (
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  {activeProject.subtitle}
                </p>
              )}

              {activeProject.imageUrl && (
                <div className="mt-6 aspect-video overflow-hidden border border-white/[0.08] bg-obsidian-950">
                  <img
                    src={resolveMediaUrl(activeProject.imageUrl) ?? ''}
                    alt={activeProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {activeProject.longDescription || activeProject.description}
              </p>

              {activeProject.features.length > 0 && (
                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Key Features
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {activeProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber-400" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.technologies.length > 0 && (
                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                    Technologies Used
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-zinc-100 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-obsidian-950 hover:bg-sky-200"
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
                    className="inline-flex items-center gap-2 border border-amber-400/50 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300 hover:bg-amber-400/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
                {!activeProject.githubUrl && !activeProject.liveUrl && (
                  <p className="font-mono text-[11px] text-zinc-500">
                    Repository and live demo links can be added in the Admin Dashboard.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
