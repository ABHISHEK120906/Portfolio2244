import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { resolveMediaUrl } from '../../api/client';

interface DocumentPreviewModalProps {
  open: boolean;
  title: string;
  subtitle?: string | null;
  previewUrl: string | null;
  mimeType?: string | null;
  credentialUrl?: string | null;
  isPublicApproved?: boolean;
  onClose: () => void;
}

export function DocumentPreviewModal({
  open,
  title,
  subtitle,
  previewUrl,
  mimeType,
  credentialUrl,
  isPublicApproved,
  onClose,
}: DocumentPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const resolvedUrl = resolveMediaUrl(previewUrl);
  const isImage = mimeType?.startsWith('image/');
  const isPdf = mimeType === 'application/pdf' || (!isImage && Boolean(resolvedUrl));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-rule bg-surface shadow-editorial"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule bg-surface px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <FileText className="h-4 w-4 shrink-0 text-accent" />
                  <h3 className="truncate font-display text-lg font-semibold text-ink">{title}</h3>
                  {isPublicApproved && (
                    <span className="inline-flex items-center gap-1 border border-slateEd/35 bg-slateEd/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-slateEd">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </span>
                  )}
                </div>
                {subtitle && (
                  <p className="mt-1 font-mono text-[11px] text-muted">{subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-rule bg-paper text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                aria-label="Close document preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-linen/50 p-4 sm:p-6">
              {!resolvedUrl ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
                  <FileText className="h-9 w-9 text-muted" />
                  <p className="mt-3 text-sm text-muted">
                    No file preview attached to this record.
                  </p>
                  {credentialUrl && (
                    <a
                      href={credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-primary mt-5 inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em]"
                    >
                      Open Credential URL <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ) : isImage ? (
                <div className="flex items-center justify-center border border-rule bg-surface p-2 shadow-editorialSoft">
                  <img
                    src={resolvedUrl}
                    alt={title}
                    className="max-h-[65vh] w-auto object-contain"
                  />
                </div>
              ) : isPdf ? (
                <iframe
                  src={resolvedUrl}
                  title={title}
                  className="h-[65vh] w-full border border-rule bg-white shadow-editorialSoft"
                />
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-surface px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                {resolvedUrl && (
                  <a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-primary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Open / Download
                  </a>
                )}
                {credentialUrl && (
                  <a
                    href={credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-secondary inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
                  >
                    Verify <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="border border-rule bg-paper px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
