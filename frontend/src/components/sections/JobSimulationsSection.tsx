import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, Eye, FileText, Laptop2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { DocumentPreviewModal } from '../ui/DocumentPreviewModal';
import { resolveMediaUrl } from '../../api/client';
import { CERTIFICATION_CATEGORIES, type Certification } from '../../types/portfolio';

interface JobSimulationsSectionProps {
  simulations: Certification[];
}

const FILTER_OPTIONS = ['All', ...CERTIFICATION_CATEGORIES] as const;

export function JobSimulationsSection({ simulations }: JobSimulationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<Certification | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return simulations;
    return simulations.filter((c) => (c.category || 'Other') === activeCategory);
  }, [simulations, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('All', simulations.length);
    for (const cat of CERTIFICATION_CATEGORIES) counts.set(cat, 0);
    for (const item of simulations) {
      const key = item.category || 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [simulations]);

  return (
    <section id="simulations" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Virtual Experience"
            title="Forage Job Simulations"
            description="Self-paced industry job simulations completed with global organizations — presented separately from employment and internships."
            accent="dev"
          />
        </Reveal>

        <Reveal delay={0.05} className="mb-12">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter simulations">
            {FILTER_OPTIONS.map((cat) => {
              const count = categoryCounts.get(cat) ?? 0;
              if (cat !== 'All' && count === 0) return null;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-slateEd text-white'
                      : 'border border-rule bg-surface text-muted hover:border-slateEd hover:text-ink'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-paper text-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredItems.length === 0 ? (
          <div className="editorial-card flex flex-col items-center justify-center p-14 text-center">
            <Laptop2 className="mb-3 h-8 w-8 text-muted" />
            <p className="font-display text-xl font-semibold text-ink">No Simulations Found</p>
            <p className="mt-2 max-w-md text-sm text-muted">
              Virtual job simulations managed in the Admin Dashboard will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((sim, index) => {
              const doc = sim.document ?? null;
              const isImage = doc?.mimeType?.startsWith('image/');
              const resolvedPreview = doc?.previewUrl ? resolveMediaUrl(doc.previewUrl) : null;

              return (
                <Reveal key={sim.id} delay={Math.min(index * 0.04, 0.25)} className="flex">
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="editorial-card group flex w-full flex-col overflow-hidden bg-surface"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-rule bg-paper p-3">
                      <div className="h-full w-full overflow-hidden border border-rule bg-surface">
                        {resolvedPreview && isImage ? (
                          <img
                            src={resolvedPreview}
                            alt={`${sim.issuer} — ${sim.title}`}
                            loading="lazy"
                            className="editorial-photo h-full w-full object-cover"
                          />
                        ) : (
                          <div className="hairline-grid flex h-full w-full flex-col items-center justify-center bg-paper px-6 text-center">
                            {resolvedPreview ? (
                              <FileText className="h-7 w-7 text-slateEd" />
                            ) : (
                              <Laptop2 className="h-7 w-7 text-slateEd" />
                            )}
                            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                              {sim.issuer}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                        <span className="border border-slateEd/35 bg-surface/95 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-slateEd backdrop-blur-sm">
                          {sim.category || 'Other'}
                        </span>
                        <span className="border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent backdrop-blur-sm">
                          Forage Simulation
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {sim.issuer}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
                        {sim.title}
                      </h3>

                      {sim.issueDate && (
                        <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-slateEd" />
                          {sim.issueDate}
                        </p>
                      )}

                      {sim.description && (
                        <p className="mt-3 text-sm leading-relaxed text-muted">{sim.description}</p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-rule pt-5">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(sim)}
                          className="btn-editorial-secondary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>

                        {sim.credentialUrl && (
                          <a
                            href={sim.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-slateEd/35 bg-slateEd/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slateEd transition-colors hover:bg-slateEd hover:text-white"
                          >
                            Verify <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      <DocumentPreviewModal
        open={Boolean(previewItem)}
        title={previewItem?.title || ''}
        subtitle={
          previewItem
            ? `${previewItem.issuer}${previewItem.issueDate ? ` • ${previewItem.issueDate}` : ''}${
                previewItem.credentialId ? ` • Code: ${previewItem.credentialId}` : ''
              }`
            : null
        }
        previewUrl={previewItem?.document?.previewUrl || null}
        mimeType={previewItem?.document?.mimeType || null}
        credentialUrl={previewItem?.credentialUrl || null}
        isPublicApproved={Boolean(previewItem?.isApproved ?? true)}
        onClose={() => setPreviewItem(null)}
      />
    </section>
  );
}
