import { useMemo, useState } from 'react';
import { Award, Calendar, ExternalLink, Eye, FileText, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { DocumentPreviewModal } from '../ui/DocumentPreviewModal';
import { resolveMediaUrl } from '../../api/client';
import { CERTIFICATION_CATEGORIES, type Certification } from '../../types/portfolio';

interface CertificationsSectionProps {
  certifications: Certification[];
}

const FILTER_OPTIONS = ['All', ...CERTIFICATION_CATEGORIES] as const;

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<Certification | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    return certifications.filter((c) => (c.category || 'Other') === activeCategory);
  }, [certifications, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('All', certifications.length);
    for (const cat of CERTIFICATION_CATEGORIES) counts.set(cat, 0);
    for (const item of certifications) {
      const key = item.category || 'Other';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [certifications]);

  return (
    <section id="certifications" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Certifications"
            title="Verified Courses, Internships & Hackathons."
            description="Approved certificate gallery curated separately from Forage virtual job simulations."
          />
        </Reveal>

        <Reveal delay={0.04} className="mb-10">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter certifications">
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
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] transition-colors ${
                    isActive
                      ? 'border-ink bg-ink text-surface'
                      : 'border-rule bg-surface text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={isActive ? 'text-surface/70' : 'text-subtle'}>{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredItems.length === 0 ? (
          <div className="border border-dashed border-rule bg-surface p-10 text-center">
            <Award className="mx-auto h-7 w-7 text-subtle" />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
              No {activeCategory === 'All' ? '' : `${activeCategory} `}Certificates Yet
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((cert, index) => {
              const doc = cert.document ?? null;
              const isImage = doc?.mimeType?.startsWith('image/');
              const resolvedPreview = doc?.previewUrl ? resolveMediaUrl(doc.previewUrl) : null;

              return (
                <Reveal key={cert.id} delay={index * 0.04} className="flex bg-surface">
                  <article className="group flex w-full flex-col">
                    <div className="relative h-52 w-full overflow-hidden border-b border-rule bg-paper p-3">
                      <div className="h-full w-full overflow-hidden border border-rule bg-surface">
                        {resolvedPreview && isImage ? (
                          <img
                            src={resolvedPreview}
                            alt={cert.title}
                            className="editorial-photo h-full w-full object-cover"
                          />
                        ) : resolvedPreview ? (
                          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                            <FileText className="h-7 w-7 text-ink" />
                            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                              PDF Attached
                            </span>
                          </div>
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                            <Award className="h-7 w-7 text-ink" />
                            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                              {cert.issuer}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                        <span className="border border-ink bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                          {cert.category || 'Other'}
                        </span>
                        <span className="inline-flex items-center gap-1 border border-rule bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
                          <ShieldCheck className="h-2.5 w-2.5" />
                          Verified
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-bold leading-snug text-ink">
                        {cert.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-muted">{cert.issuer}</p>

                      {cert.issueDate && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] text-subtle">
                          <Calendar className="h-3 w-3 shrink-0" />
                          {cert.issueDate}
                        </p>
                      )}

                      {cert.description && (
                        <p className="mt-3 text-xs leading-relaxed text-muted">{cert.description}</p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-rule pt-4">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(cert)}
                          className="btn-editorial-primary inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
                        >
                          <Eye className="h-3 w-3" />
                          View Certificate
                        </button>

                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-editorial-secondary inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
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
