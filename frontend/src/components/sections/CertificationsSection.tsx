import { useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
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
  type Experience,
} from '../../types/portfolio';

interface CertificationsSectionProps {
  certifications: Certification[];
  simulations?: Experience[];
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

export function CertificationsSection({
  certifications,
  simulations = [],
}: CertificationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<Certification | null>(null);

  // Merge any completed Forage simulations that aren't already represented as a Certification card
  const allItems = useMemo(() => {
    const existingKeys = new Set(
      certifications.map((c) => c.title.toLowerCase().replace(/[^a-z0-9]/g, ''))
    );

    const extraFromSimulations: Certification[] = simulations
      .filter((sim) => {
        const normalized = sim.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        const alreadyPresent = Array.from(existingKeys).some(
          (k) => k.includes(normalized) || normalized.includes(k)
        );
        return !alreadyPresent;
      })
      .map((sim) => ({
        id: `sim-${sim.id}`,
        title: sim.title,
        issuer: sim.organization,
        issueDate: sim.endDate || sim.startDate || null,
        credentialId: null,
        credentialUrl: sim.credentialUrl,
        category: 'Data Analytics',
        description: sim.description,
        document: null,
        isApproved: true,
        sortOrder: 900 + sim.sortOrder,
      }));

    return [...certifications, ...extraFromSimulations];
  }, [certifications, simulations]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return allItems;
    return allItems.filter((c) => (c.category || 'Other') === activeCategory);
  }, [allItems, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('All', allItems.length);
    for (const cat of CERTIFICATION_CATEGORIES) {
      counts.set(cat, 0);
    }
    for (const item of allItems) {
      const key = item.category || 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [allItems]);

  return (
    <section
      id="certifications"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Certifications & Achievements"
            title="Verified Courses, Internships & Hackathons"
            description="Completed course certificates, internship credentials, and hackathons — kept separate from Forage virtual job simulations."
            accent="data"
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.05} className="mb-10">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter certifications by category"
          >
            {FILTER_OPTIONS.map((cat) => {
              const isActive = activeCategory === cat;
              const count = categoryCounts.get(cat) ?? 0;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'border-amber-400/70 bg-amber-400/[0.12] text-amber-200'
                      : 'border-white/[0.1] bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-amber-400/20 text-amber-200'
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

        {/* Cards Grid */}
        {filteredItems.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="glass-panel border-dashed p-10 text-center">
              <Award className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                No {activeCategory === 'All' ? '' : `${activeCategory} `}Certificates Published Yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500">
                Only verified, admin-approved credentials are displayed here. Upload and approve
                new certificates from the Admin Document Management portal.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((cert, index) => {
              const doc = cert.document ?? null;
              const isImage = doc?.mimeType?.startsWith('image/');
              const resolvedPreview = doc?.previewUrl ? resolveMediaUrl(doc.previewUrl) : null;
              const cat = cert.category || 'Other';

              return (
                <Reveal key={cert.id} delay={index * 0.05} className="flex">
                  <article className="glass-panel group flex w-full flex-col overflow-hidden transition-colors hover:border-amber-400/35">
                    {/* Preview Header */}
                    <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-obsidian-950/80">
                      {resolvedPreview && isImage ? (
                        <img
                          src={resolvedPreview}
                          alt={cert.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : resolvedPreview ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-400/[0.06] via-obsidian-950 to-sky-400/[0.05] px-6 text-center">
                          <div className="flex h-12 w-12 items-center justify-center border border-amber-400/35 bg-amber-400/[0.1] text-amber-300">
                            <FileText className="h-6 w-6" />
                          </div>
                          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                            PDF Certificate Attached
                          </span>
                          <span className="mt-1 max-w-[200px] truncate font-mono text-[10px] text-zinc-500">
                            {doc?.originalName}
                          </span>
                        </div>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-white/[0.03] via-obsidian-950 to-amber-400/[0.04] px-6 text-center">
                          <div className="flex h-12 w-12 items-center justify-center border border-white/[0.12] bg-white/[0.03] text-amber-300/90">
                            <Award className="h-6 w-6" />
                          </div>
                          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            {cert.issuer}
                          </span>
                        </div>
                      )}

                      {/* Top Badges */}
                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md ${getCategoryAccent(
                            cat
                          )}`}
                        >
                          {cat}
                        </span>
                        <span
                          title="Verified & Approved"
                          className="inline-flex items-center gap-1 border border-emerald-400/30 bg-obsidian-950/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300 backdrop-blur-md"
                        >
                          <ShieldCheck className="h-3 w-3" />
                          Verified
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-semibold leading-snug text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-amber-300/90">
                        <Sparkles className="h-3 w-3 shrink-0" />
                        {cert.issuer}
                      </p>

                      {cert.issueDate && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                          <Calendar className="h-3 w-3 shrink-0" />
                          Completed: {cert.issueDate}
                        </p>
                      )}

                      {cert.description && (
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                          {cert.description}
                        </p>
                      )}

                      {/* Actions */}
                      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
                        {doc ? (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(cert)}
                            className="inline-flex items-center gap-1.5 bg-zinc-100 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-obsidian-950 transition-colors hover:bg-amber-300"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Certificate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(cert)}
                            className="inline-flex items-center gap-1.5 border border-white/[0.14] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-amber-300/60 hover:text-amber-200"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>
                        )}

                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                          >
                            Credential <ExternalLink className="h-3 w-3" />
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

      {/* Certificate Preview Modal */}
      <DocumentPreviewModal
        open={Boolean(previewItem)}
        title={previewItem?.title || ''}
        subtitle={
          previewItem
            ? `${previewItem.issuer}${previewItem.issueDate ? ` • ${previewItem.issueDate}` : ''}${
                previewItem.category ? ` • ${previewItem.category}` : ''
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
