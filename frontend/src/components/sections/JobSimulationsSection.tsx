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
      return 'border-amber-400/35 bg-amber-400/[0.08] text-amber-300';
    case 'Software Engineering':
      return 'border-sky-300/35 bg-sky-300/[0.08] text-sky-300';
    case 'Cybersecurity':
      return 'border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-300';
    default:
      return 'border-white/[0.14] bg-white/[0.04] text-zinc-300';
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
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Virtual Job Simulations"
            title="Industry Job Simulations (Forage)"
            description="Practical, self-paced virtual job simulations completed with global firms across Data Analytics, Software Engineering, and Cybersecurity — kept distinct from courses and work experience."
            accent="dev"
          />
        </Reveal>

        {/* Category Filter Tabs */}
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
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'border-sky-300/70 bg-sky-300/[0.12] text-sky-200'
                      : 'border-white/[0.1] bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-sky-300/20 text-sky-200'
                        : 'bg-white/[0.05] text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        {filteredItems.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="glass-panel border-dashed p-10 text-center">
              <Laptop2 className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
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
                  <article className="glass-panel group flex w-full flex-col overflow-hidden transition-colors hover:border-sky-300/45">
                    <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-obsidian-950/80">
                      {resolvedPreview && isImage ? (
                        <img
                          src={resolvedPreview}
                          alt={`${sim.issuer} — ${sim.title}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-300/[0.06] via-obsidian-950 to-amber-400/[0.04] px-6 text-center">
                          <div className="flex h-12 w-12 items-center justify-center border border-sky-300/35 bg-sky-300/[0.1] text-sky-300">
                            {resolvedPreview ? (
                              <FileText className="h-6 w-6" />
                            ) : (
                              <Laptop2 className="h-6 w-6" />
                            )}
                          </div>
                          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                            {sim.issuer}
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md ${getCategoryAccent(
                            cat
                          )}`}
                        >
                          {cat}
                        </span>
                        <span
                          title="Verified Simulation"
                          className="inline-flex items-center gap-1 border border-emerald-400/30 bg-obsidian-950/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300 backdrop-blur-md"
                        >
                          <ShieldCheck className="h-3 w-3" />
                          Forage
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-semibold leading-snug text-white">
                        {sim.title}
                      </h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                        <Sparkles className="h-3 w-3 shrink-0" />
                        {sim.issuer}
                      </p>

                      {sim.issueDate && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                          <Calendar className="h-3 w-3 shrink-0" />
                          Completed: {sim.issueDate}
                        </p>
                      )}

                      {sim.description && (
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {sim.description}
                        </p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(sim)}
                          className="inline-flex items-center gap-1.5 bg-zinc-100 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-obsidian-950 transition-colors hover:bg-sky-200"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>

                        {sim.credentialUrl && (
                          <a
                            href={sim.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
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
