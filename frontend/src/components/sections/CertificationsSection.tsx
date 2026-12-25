import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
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

const CATEGORY_ACCENT: Record<string, string> = {
  'Data Analytics': 'border-accent/40 bg-accent/10 text-accent',
  'Software Engineering': 'border-slateEd/35 bg-slateEd/10 text-slateEd',
  Cybersecurity: 'border-ink/25 bg-paper text-ink',
  Other: 'border-rule bg-paper text-muted',
};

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
    <section id="certifications" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Certifications"
            title="Verified Credential Gallery"
            description="Approved course certificates, workshops, and technical credentials curated separately from Forage virtual job simulations."
            accent="data"
          />
        </Reveal>

        <Reveal delay={0.05} className="mb-12">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter certifications">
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
                  className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-ink text-paper'
                      : 'border border-rule bg-surface text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-sm px-1.5 py-0.5 text-[10px] ${
                      isActive ? 'bg-paper/15 text-paper' : 'bg-paper text-muted'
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
            <Award className="mb-3 h-8 w-8 text-muted" />
            <p className="font-display text-xl font-semibold text-ink">
              No {activeCategory === 'All' ? '' : `${activeCategory} `}Certificates Yet
            </p>
            <p className="mt-2 max-w-md text-sm text-muted">
              Approved certificates added in the Admin Dashboard will automatically appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((cert, index) => {
              const doc = cert.document ?? null;
              const isImage = doc?.mimeType?.startsWith('image/');
              const resolvedPreview = doc?.previewUrl ? resolveMediaUrl(doc.previewUrl) : null;
              const catKey = cert.category || 'Other';
              const badgeClass = CATEGORY_ACCENT[catKey] || CATEGORY_ACCENT.Other;

              return (
                <Reveal key={cert.id} delay={Math.min(index * 0.05, 0.3)} className="flex">
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="editorial-card group flex w-full flex-col overflow-hidden bg-surface"
                  >
                    <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-rule bg-linen p-3">
                      <div className="h-full w-full overflow-hidden border border-rule bg-surface">
                        {resolvedPreview && isImage ? (
                          <img
                            src={resolvedPreview}
                            alt={cert.title}
                            loading="lazy"
                            className="editorial-photo h-full w-full object-cover"
                          />
                        ) : resolvedPreview ? (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-paper px-6 text-center">
                            <FileText className="h-8 w-8 text-slateEd" />
                            <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                              PDF Certificate Attached
                            </span>
                          </div>
                        ) : (
                          <div className="hairline-grid flex h-full w-full flex-col items-center justify-center bg-paper px-6 text-center">
                            <Award className="h-8 w-8 text-accent" />
                            <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                              {cert.issuer}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                        <span className={`border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] backdrop-blur-sm ${badgeClass}`}>
                          {catKey}
                        </span>
                        <span className="inline-flex items-center gap-1 border border-rule bg-surface/95 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink backdrop-blur-sm">
                          <ShieldCheck className="h-2.5 w-2.5 text-slateEd" />
                          Verified
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slateEd">
                          {cert.issuer}
                        </p>
                        <span className="font-display text-lg font-medium italic leading-none text-rule">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-ink">
                        {cert.title}
                      </h3>

                      {cert.issueDate && (
                        <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
                          {cert.issueDate}
                        </p>
                      )}

                      {cert.description && (
                        <p className="mt-3 text-sm leading-relaxed text-muted">{cert.description}</p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-rule pt-5">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(cert)}
                          className="btn-editorial-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>

                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-editorial-secondary inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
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
