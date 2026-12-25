import { useEffect } from 'react';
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

  if (!open) return null;

  const resolvedUrl = resolveMediaUrl(previewUrl);
  const isImage = mimeType?.startsWith('image/');
  const isPdf = mimeType === 'application/pdf' || (!isImage && Boolean(resolvedUrl));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-rule bg-surface shadow-editorial"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule bg-paper px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <FileText className="h-4 w-4 shrink-0 text-accent" />
              <h3 className="truncate font-display text-lg font-semibold text-ink sm:text-xl">
                {title}
              </h3>
              {isPublicApproved && (
                <span className="inline-flex items-center gap-1 border border-emerald-300/40 bg-emerald-300/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              )}
            </div>
            {subtitle && (
              <p className="mt-1 font-mono text-xs text-muted">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-rule bg-surface text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            aria-label="Close document preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-linen p-4 sm:p-6">
          {!resolvedUrl ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
              <FileText className="h-10 w-10 text-muted" />
              <p className="mt-3 text-sm text-muted">
                No file preview is attached to this record yet.
              </p>
              {credentialUrl && (
                <a
                  href={credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-primary mt-4 inline-flex items-center gap-2 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em]"
                >
                  Open Credential URL <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : isImage ? (
            <div className="flex items-center justify-center bg-surface p-2 border border-rule">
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
              className="h-[65vh] w-full border border-rule bg-white"
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-paper px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {resolvedUrl && (
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-primary inline-flex items-center gap-1.5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em]"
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
                className="btn-editorial-secondary inline-flex items-center gap-1.5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                Verify Credential <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-rule bg-surface px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:border-ink hover:text-ink"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
