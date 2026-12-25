import { useRef, useState, type FormEvent } from 'react';
import {
  Eye,
  FileText,
  Lock,
  Pencil,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { apiFetch, getStoredToken, resolveMediaUrl } from '../../api/client';
import { DocumentPreviewModal } from '../ui/DocumentPreviewModal';
import {
  CERTIFICATION_CATEGORIES,
  type DocumentType,
  type ManagedDocument,
} from '../../types/portfolio';

const inputCls =
  'w-full border border-white/[0.12] bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-sky-300/70';
const labelCls = 'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400';

interface DocumentsManagerProps {
  documents: ManagedDocument[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
  onSuccess: (msg: string) => void;
}

function formatBytes(bytes: number): string {
  if (!bytes) return 'Cloud URL';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function DocumentsManager({
  documents,
  onChange,
  onError,
  onSuccess,
}: DocumentsManagerProps) {
  const emptyForm = {
    title: '',
    description: '',
    docType: 'CERTIFICATE' as DocumentType,
    category: 'Data Analytics',
    externalUrl: '',
    isApproved: false,
    sortOrder: 0,
  };

  const [form, setForm] = useState(emptyForm);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [filterType, setFilterType] = useState<'ALL' | DocumentType>('ALL');
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  const [previewState, setPreviewState] = useState<{
    doc: ManagedDocument;
    blobUrl: string | null;
  } | null>(null);

  const openPreview = async (doc: ManagedDocument) => {
    try {
      if (doc.externalUrl) {
        setPreviewState({ doc, blobUrl: doc.externalUrl });
        return;
      }
      // Fetch through authenticated admin endpoint so unapproved documents preview securely
      const token = getStoredToken();
      const url = resolveMediaUrl(doc.previewUrl) || doc.previewUrl;
      const res = await fetch(url, {
        credentials: 'include',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (!res.ok) {
        throw new Error('Could not load document preview.');
      }
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      setPreviewState({ doc, blobUrl });
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to preview document.');
    }
  };

  const closePreview = () => {
    if (previewState?.blobUrl && previewState.blobUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewState.blobUrl);
    }
    setPreviewState(null);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSelectedFile(null);
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await apiFetch(`/api/admin/documents/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
        onSuccess('Document metadata updated.');
      } else {
        const fd = new FormData();
        fd.append('title', form.title);
        if (form.description) fd.append('description', form.description);
        fd.append('docType', form.docType);
        fd.append('category', form.category);
        if (form.externalUrl) fd.append('externalUrl', form.externalUrl);
        fd.append('isApproved', String(form.isApproved));
        fd.append('sortOrder', String(form.sortOrder));
        if (selectedFile) fd.append('file', selectedFile);

        await apiFetch('/api/admin/documents', {
          method: 'POST',
          body: fd,
        });
        onSuccess('Document uploaded securely.');
      }
      resetForm();
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save document.');
    } finally {
      setSubmitting(false);
    }
  };

  const triggerReplace = (docId: string) => {
    setReplacingId(docId);
    replaceInputRef.current?.click();
  };

  const handleReplaceFile = async (file: File | undefined) => {
    if (!file || !replacingId) return;
    try {
      const fd = new FormData();
      fd.append('file', file);
      await apiFetch(`/api/admin/documents/${replacingId}/replace`, {
        method: 'PUT',
        body: fd,
      });
      onSuccess('Document file replaced.');
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to replace file.');
    } finally {
      setReplacingId(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  const toggleApproval = async (doc: ManagedDocument) => {
    try {
      await apiFetch(`/api/admin/documents/${doc.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: doc.title,
          description: doc.description ?? '',
          docType: doc.docType,
          category: doc.category || 'Other',
          externalUrl: doc.externalUrl ?? '',
          isApproved: !doc.isApproved,
          sortOrder: doc.sortOrder,
        }),
      });
      onSuccess(
        !doc.isApproved
          ? 'Document approved for public viewing.'
          : 'Document set back to private.'
      );
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to update approval status.');
    }
  };

  const handleDelete = async (doc: ManagedDocument) => {
    if (!confirm(`Delete "${doc.title}" permanently? This removes the stored file as well.`)) {
      return;
    }
    try {
      await apiFetch(`/api/admin/documents/${doc.id}`, { method: 'DELETE' });
      onSuccess('Document deleted.');
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to delete document.');
    }
  };

  const filtered =
    filterType === 'ALL' ? documents : documents.filter((d) => d.docType === filterType);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white">
            Document Management Vault
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Upload certificates &amp; marksheets securely. Files remain private until explicitly
            approved for public preview.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 border border-emerald-400/30 bg-emerald-400/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
          <Lock className="h-3 w-3" />
          Protected Storage
        </span>
      </div>

      {/* Hidden replace file input */}
      <input
        ref={replaceInputRef}
        type="file"
        accept=".pdf,image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => handleReplaceFile(e.target.files?.[0])}
      />

      {/* Upload / Metadata Form */}
      <form onSubmit={handleSubmit} className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
            {editingId ? 'Edit Document Metadata' : 'Upload New Document'}
          </h3>
        </div>

        <div>
          <label className={labelCls}>Document Title</label>
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. BCG Data Simulation Certificate"
            required
          />
        </div>

        <div>
          <label className={labelCls}>Document Type</label>
          <select
            className={inputCls}
            value={form.docType}
            onChange={(e) => setForm({ ...form, docType: e.target.value as DocumentType })}
          >
            <option value="CERTIFICATE">Certificate</option>
            <option value="MARKSHEET">Semester Marksheet</option>
            <option value="OTHER">Other Academic Document</option>
          </select>
        </div>

        <div>
          <label className={labelCls}>Category</label>
          <select
            className={inputCls}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CERTIFICATION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>Sort Order</label>
          <input
            type="number"
            className={inputCls}
            value={form.sortOrder}
            onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
          />
        </div>

        {!editingId && (
          <div className="sm:col-span-2">
            <label className={labelCls}>Upload File (PDF, PNG, JPEG, WebP — max 8 MB)</label>
            <label className="flex cursor-pointer items-center justify-between gap-3 border border-dashed border-white/[0.18] bg-obsidian-950/60 px-4 py-4 text-xs text-zinc-300 hover:border-sky-300/60">
              <span className="flex items-center gap-2.5 truncate">
                <Upload className="h-4 w-4 shrink-0 text-sky-300" />
                {selectedFile
                  ? `${selectedFile.name} (${formatBytes(selectedFile.size)})`
                  : 'Choose PDF or image file from your computer'}
              </span>
              <input
                type="file"
                accept=".pdf,image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className={labelCls}>External Secure Cloud URL (optional alternative to upload)</label>
          <input
            className={inputCls}
            value={form.externalUrl}
            onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
            placeholder="https://..."
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>Description</label>
          <textarea
            rows={2}
            className={inputCls}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Optional description or context about this document..."
          />
        </div>

        <div className="sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={form.isApproved}
              onChange={(e) => setForm({ ...form, isApproved: e.target.checked })}
              className="h-4 w-4 accent-emerald-400"
            />
            Approve for Public Preview (uncheck to keep strictly private in Admin Vault)
          </label>
        </div>

        <div className="flex gap-2 sm:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="bg-zinc-100 px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200 disabled:opacity-60"
          >
            {submitting
              ? 'Saving...'
              : editingId
              ? 'Update Document'
              : 'Upload Document'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="border border-white/20 px-4 py-2 font-mono text-xs uppercase text-zinc-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {(['ALL', 'CERTIFICATE', 'MARKSHEET', 'OTHER'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
              filterType === t
                ? 'border-sky-300/60 bg-sky-300/[0.12] text-sky-200'
                : 'border-white/[0.1] text-zinc-400 hover:text-white'
            }`}
          >
            {t === 'ALL' ? `All (${documents.length})` : t}
          </button>
        ))}
      </div>

      {/* Document List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass-panel p-8 text-center text-sm text-zinc-500">
            No documents uploaded in this category yet.
          </div>
        ) : (
          filtered.map((doc) => (
            <div
              key={doc.id}
              className="glass-panel flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.12] bg-white/[0.03] text-sky-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="truncate font-display text-base font-medium text-white">
                      {doc.title}
                    </h4>
                    <span className="border border-white/[0.12] bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-300">
                      {doc.docType}
                    </span>
                    {doc.category && (
                      <span className="border border-amber-400/25 bg-amber-400/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber-300">
                        {doc.category}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleApproval(doc)}
                      className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                        doc.isApproved
                          ? 'border-emerald-400/40 bg-emerald-400/[0.1] text-emerald-300'
                          : 'border-zinc-600 bg-zinc-800/60 text-zinc-400 hover:border-emerald-400/40 hover:text-emerald-200'
                      }`}
                    >
                      {doc.isApproved ? (
                        <>
                          <ShieldCheck className="h-2.5 w-2.5" /> Public Approved
                        </>
                      ) : (
                        <>
                          <Lock className="h-2.5 w-2.5" /> Private
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-zinc-500">
                    {doc.originalName} • {formatBytes(doc.sizeBytes)} •{' '}
                    {doc.storageProvider === 'cloud' ? 'Cloud URL' : 'Protected Disk'}
                  </p>
                  {doc.description && (
                    <p className="mt-1.5 text-xs text-zinc-400">{doc.description}</p>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-1.5">
                <button
                  type="button"
                  title="Preview document"
                  onClick={() => openPreview(doc)}
                  className="inline-flex items-center gap-1 border border-white/[0.14] px-2.5 py-1.5 font-mono text-[10px] uppercase text-zinc-200 hover:border-sky-300/60 hover:text-sky-200"
                >
                  <Eye className="h-3 w-3" /> Preview
                </button>
                <button
                  type="button"
                  title="Replace stored file"
                  onClick={() => triggerReplace(doc.id)}
                  className="border border-white/[0.12] p-2 text-zinc-300 hover:border-amber-300/60 hover:text-amber-200"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  title="Edit metadata"
                  onClick={() => {
                    setEditingId(doc.id);
                    setForm({
                      title: doc.title,
                      description: doc.description ?? '',
                      docType: doc.docType,
                      category: doc.category || 'Other',
                      externalUrl: doc.externalUrl ?? '',
                      isApproved: doc.isApproved,
                      sortOrder: doc.sortOrder,
                    });
                  }}
                  className="border border-white/[0.12] p-2 text-zinc-300 hover:border-white/40"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  title="Delete document"
                  onClick={() => handleDelete(doc)}
                  className="border border-white/[0.12] p-2 text-zinc-400 hover:border-red-400/50 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <DocumentPreviewModal
        open={Boolean(previewState)}
        title={previewState?.doc.title || ''}
        subtitle={previewState?.doc.originalName}
        previewUrl={previewState?.blobUrl || null}
        mimeType={previewState?.doc.mimeType || null}
        isPublicApproved={previewState?.doc.isApproved}
        onClose={closePreview}
      />
    </div>
  );
}
