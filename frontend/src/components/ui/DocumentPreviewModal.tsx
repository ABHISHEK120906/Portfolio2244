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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-950/90 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="glass-panel flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border-white/[0.14] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <FileText className="h-4 w-4 shrink-0 text-sky-300" />
              <h3 className="truncate font-display text-lg font-semibold text-white sm:text-xl">
                {title}
              </h3>
              {isPublicApproved && (
                <span className="inline-flex items-center gap-1 border border-emerald-400/35 bg-emerald-400/[0.08] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Approved
                </span>
              )}
            </div>
            {subtitle && (
              <p className="mt-1 font-mono text-xs text-zinc-400">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.12] text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
            aria-label="Close document preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 overflow-auto bg-obsidian-950/60 p-4 sm:p-6">
          {!resolvedUrl ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
              <FileText className="h-10 w-10 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-400">
                No file preview is attached to this record yet.
              </p>
              {credentialUrl && (
                <a
                  href={credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 bg-zinc-100 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200"
                >
                  Open Credential URL <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : isImage ? (
            <div className="flex items-center justify-center">
              <img
                src={resolvedUrl}
                alt={title}
                className="max-h-[65vh] w-auto border border-white/[0.08] object-contain"
              />
            </div>
          ) : isPdf ? (
            <iframe
              src={resolvedUrl}
              title={title}
              className="h-[65vh] w-full border border-white/[0.08] bg-white"
            />
          ) : null}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {resolvedUrl && (
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/[0.14] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-sky-300/50 hover:text-sky-200"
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
                className="inline-flex items-center gap-1.5 border border-amber-400/35 bg-amber-400/[0.08] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300 transition-colors hover:bg-amber-400/[0.15]"
              >
                Verify Credential <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-white/[0.12] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 hover:border-white/30 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
