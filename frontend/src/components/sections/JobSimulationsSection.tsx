import { useMemo, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Laptop2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { DocumentPreviewModal } from '../ui/DocumentPreviewModal';
import { resolveMediaUrl } from '../../api/client';
import {
  CERTIFICATION_CATEGORIES,
  type Certification,
} from '../../types/portfolio';

interface JobSimulationsSectionProps {
  simulations: Certification[];
}

const FILTER_OPTIONS = ['All', ...CERTIFICATION_CATEGORIES] as const;

function getCategoryAccent(category: string | null | undefined) {
  switch (category) {
    case 'Data Analytics':
      return 'border-accent/40 bg-accent/10 text-accent';
    case 'Software Engineering':
      return 'border-slateEd/40 bg-slateEd/10 text-slateEd';
    case 'Cybersecurity':
      return 'border-emerald-300/40 bg-emerald-300/10 text-emerald-300';
    default:
      return 'border-rule bg-paper text-muted';
  }
}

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
    for (const cat of CERTIFICATION_CATEGORIES) {
      counts.set(cat, 0);
    }
    for (const item of simulations) {
      const key = item.category || 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [simulations]);

  return (
    <section
      id="simulations"
      className="relative border-b border-rule py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Virtual Job Simulations"
            title="Industry Job Simulations (Forage)"
            description="Self-paced virtual job simulations completed with global firms across Data Analytics, Software Engineering, and Cybersecurity — clearly separated from actual employment and internships."
            accent="dev"
          />
        </Reveal>

        <Reveal delay={0.05} className="mb-10">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter job simulations by category"
          >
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
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors ${
                    isActive
                      ? 'border-slateEd bg-slateEd text-white'
                      : 'border-rule bg-surface text-muted hover:border-slateEd hover:text-ink'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] ${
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
          <Reveal delay={0.08}>
            <div className="editorial-card border-dashed p-10 text-center">
              <Laptop2 className="mx-auto h-8 w-8 text-muted" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-ink">
                No Job Simulations Found
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((sim, index) => {
              const doc = sim.document ?? null;
              const isImage = doc?.mimeType?.startsWith('image/');
              const resolvedPreview = doc?.previewUrl ? resolveMediaUrl(doc.previewUrl) : null;
              const cat = sim.category || 'Other';

              return (
                <Reveal key={sim.id} delay={index * 0.04} className="flex">
                  <article className="editorial-card group flex w-full flex-col overflow-hidden bg-surface">
                    <div className="relative h-52 w-full overflow-hidden border-b border-rule bg-paper p-3">
                      <div className="h-full w-full overflow-hidden border border-rule bg-surface">
                        {resolvedPreview && isImage ? (
                          <img
                            src={resolvedPreview}
                            alt={`${sim.issuer} — ${sim.title}`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                            {resolvedPreview ? (
                              <FileText className="h-8 w-8 text-slateEd" />
                            ) : (
                              <Laptop2 className="h-8 w-8 text-slateEd" />
                            )}
                            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                              {sim.issuer}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] backdrop-blur-sm ${getCategoryAccent(
                            cat
                          )}`}
                        >
                          {cat}
                        </span>
                        <span className="inline-flex items-center gap-1 border border-slateEd/35 bg-surface/95 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slateEd">
                          <ShieldCheck className="h-3 w-3" />
                          Forage
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                        {sim.title}
                      </h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slateEd">
                        <Sparkles className="h-3 w-3 shrink-0" />
                        {sim.issuer}
                      </p>

                      {sim.issueDate && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Calendar className="h-3 w-3 shrink-0" />
                          {sim.issueDate}
                        </p>
                      )}

                      {sim.description && (
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {sim.description}
                        </p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-rule pt-4">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(sim)}
                          className="btn-editorial-secondary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>

                        {sim.credentialUrl && (
                          <a
                            href={sim.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-rule px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted hover:border-ink hover:text-ink"
                          >
                            Verify <ExternalLink className="h-3 w-3" />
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
