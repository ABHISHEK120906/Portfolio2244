import { useState, type FormEvent } from 'react';
import { Lock, Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { apiFetch } from '../../api/client';
import type {
  AdminAcademicRecord,
  ManagedDocument,
  Profile,
  SubjectMark,
} from '../../types/portfolio';

const inputCls =
  'w-full border border-white/[0.12] bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-sky-300/70';
const labelCls = 'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400';

interface AcademicRecordsManagerProps {
  profile: Profile | null;
  records: AdminAcademicRecord[];
  documents: ManagedDocument[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
  onSuccess: (msg: string) => void;
}

export function AcademicRecordsManager({
  profile,
  records,
  documents,
  onChange,
  onError,
  onSuccess,
}: AcademicRecordsManagerProps) {
  const [summary, setSummary] = useState({
    degree: profile?.degree || 'Bachelor of Computer Applications (BCA)',
    college: profile?.college || 'G. H. Raisoni SkillTech University',
    sgpa: profile?.sgpa || '9.96',
    cgpa: profile?.cgpa || '9.50',
  });
  const [savingSummary, setSavingSummary] = useState(false);

  const emptyForm = {
    semesterLabel: '',
    semesterNumber: 1,
    academicYear: '',
    sgpa: '',
    totalMarks: '',
    resultStatus: '',
    rollNumber: '',
    registrationNo: '',
    dateOfBirth: '',
    privateNotes: '',
    isApproved: false,
    showMarksPublic: false,
    marksheetDocId: '',
    sortOrder: 0,
  };

  const [form, setForm] = useState(emptyForm);
  const [subjects, setSubjects] = useState<SubjectMark[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const marksheetDocs = documents.filter((d) => d.docType === 'MARKSHEET' || d.docType === 'OTHER');

  const saveSummary = async (e: FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSavingSummary(true);
    try {
      await apiFetch('/api/admin/profile', {
        method: 'PUT',
        body: JSON.stringify({
          ...profile,
          degree: summary.degree,
          college: summary.college,
          sgpa: summary.sgpa,
          cgpa: summary.cgpa,
        }),
      });
      onSuccess('Verified academic summary updated.');
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to update academic summary.');
    } finally {
      setSavingSummary(false);
    }
  };

  const addSubjectRow = () => {
    setSubjects((prev) => [
      ...prev,
      {
        subjectName: '',
        subjectCode: '',
        marksObtained: '',
        maxMarks: '',
        grade: '',
        credits: '',
        sortOrder: prev.length,
      },
    ]);
  };

  const updateSubject = (idx: number, field: keyof SubjectMark, value: string) => {
    setSubjects((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const removeSubject = (idx: number) => {
    setSubjects((prev) => prev.filter((_, i) => i !== idx));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSubjects([]);
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        semesterNumber: Number(form.semesterNumber),
        sortOrder: Number(form.sortOrder),
        marksheetDocId: form.marksheetDocId || null,
        subjects: subjects
          .filter((s) => s.subjectName.trim().length > 0)
          .map((s, idx) => ({ ...s, sortOrder: idx })),
      };

      if (editingId) {
        await apiFetch(`/api/admin/academic-records/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onSuccess('Academic record updated.');
      } else {
        await apiFetch('/api/admin/academic-records', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        onSuccess('Academic record created.');
      }
      resetForm();
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save academic record.');
    }
  };

  const startEdit = (r: AdminAcademicRecord) => {
    setEditingId(r.id);
    setForm({
      semesterLabel: r.semesterLabel,
      semesterNumber: r.semesterNumber,
      academicYear: r.academicYear ?? '',
      sgpa: r.sgpa ?? '',
      totalMarks: r.totalMarks ?? '',
      resultStatus: r.resultStatus ?? '',
      rollNumber: r.rollNumber ?? '',
      registrationNo: r.registrationNo ?? '',
      dateOfBirth: r.dateOfBirth ?? '',
      privateNotes: r.privateNotes ?? '',
      isApproved: r.isApproved,
      showMarksPublic: r.showMarksPublic,
      marksheetDocId: r.marksheetDocId ?? '',
      sortOrder: r.sortOrder,
    });
    setSubjects(r.subjects ?? []);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-white">
          Academic Records &amp; Privacy Controls
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          Manage verified degree standing, semester results, subject marks, and attached
          marksheets. Sensitive identifiers are stripped from all public API endpoints.
        </p>
      </div>

      {/* Verified Summary Card */}
      <form
        onSubmit={saveSummary}
        className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-amber-300">
            Verified Academic Summary (Displayed on Dashboard)
          </h3>
        </div>
        <div>
          <label className={labelCls}>Degree</label>
          <input
            className={inputCls}
            value={summary.degree}
            onChange={(e) => setSummary({ ...summary, degree: e.target.value })}
            required
          />
        </div>
        <div>
          <label className={labelCls}>University</label>
          <input
            className={inputCls}
            value={summary.college}
            onChange={(e) => setSummary({ ...summary, college: e.target.value })}
            required
          />
        </div>
        <div>
          <label className={labelCls}>Current Semester SGPA</label>
          <input
            className={inputCls}
            value={summary.sgpa}
            onChange={(e) => setSummary({ ...summary, sgpa: e.target.value })}
            placeholder="9.96"
          />
        </div>
        <div>
          <label className={labelCls}>Overall CGPA</label>
          <input
            className={inputCls}
            value={summary.cgpa}
            onChange={(e) => setSummary({ ...summary, cgpa: e.target.value })}
            placeholder="9.50"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={savingSummary}
            className="bg-zinc-100 px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-obsidian-950 hover:bg-amber-300 disabled:opacity-60"
          >
            {savingSummary ? 'Saving...' : 'Update Academic Summary'}
          </button>
        </div>
      </form>

      {/* Semester Record Form */}
      <form
        onSubmit={handleSubmit}
        className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
            {editingId ? 'Edit Semester Record' : 'Add Semester Record'}
          </h3>
        </div>

        <div>
          <label className={labelCls}>Semester Label</label>
          <input
            className={inputCls}
            value={form.semesterLabel}
            onChange={(e) => setForm({ ...form, semesterLabel: e.target.value })}
            placeholder="e.g. Semester 1"
            required
          />
        </div>
        <div>
          <label className={labelCls}>Semester Number</label>
          <input
            type="number"
            min={1}
            max={20}
            className={inputCls}
            value={form.semesterNumber}
            onChange={(e) => setForm({ ...form, semesterNumber: Number(e.target.value) })}
            required
          />
        </div>
        <div>
          <label className={labelCls}>Academic Year (optional)</label>
          <input
            className={inputCls}
            value={form.academicYear}
            onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
            placeholder="2025-26"
          />
        </div>
        <div>
          <label className={labelCls}>Semester SGPA (optional)</label>
          <input
            className={inputCls}
            value={form.sgpa}
            onChange={(e) => setForm({ ...form, sgpa: e.target.value })}
            placeholder="Leave blank if not yet declared"
          />
        </div>
        <div>
          <label className={labelCls}>Total Marks (optional)</label>
          <input
            className={inputCls}
            value={form.totalMarks}
            onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Result Status (optional)</label>
          <input
            className={inputCls}
            value={form.resultStatus}
            onChange={(e) => setForm({ ...form, resultStatus: e.target.value })}
            placeholder="Declared / Distinction"
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls}>Attach Uploaded Marksheet (from Documents Vault)</label>
          <select
            className={inputCls}
            value={form.marksheetDocId}
            onChange={(e) => setForm({ ...form, marksheetDocId: e.target.value })}
          >
            <option value="">— No marksheet attached —</option>
            {marksheetDocs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.isApproved ? 'Approved' : 'Private'})
              </option>
            ))}
          </select>
        </div>

        {/* Private Admin-Only Fields */}
        <div className="border border-emerald-400/20 bg-emerald-400/[0.03] p-4 sm:col-span-2">
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
            <Lock className="h-3.5 w-3.5" />
            Private Identifiers (Admin-Only — Never Exposed Publicly)
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Roll Number</label>
              <input
                className={inputCls}
                value={form.rollNumber}
                onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Registration No.</label>
              <input
                className={inputCls}
                value={form.registrationNo}
                onChange={(e) => setForm({ ...form, registrationNo: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Date of Birth</label>
              <input
                className={inputCls}
                value={form.dateOfBirth}
                onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
              />
            </div>
            <div className="sm:col-span-3">
              <label className={labelCls}>Private Admin Notes</label>
              <input
                className={inputCls}
                value={form.privateNotes}
                onChange={(e) => setForm({ ...form, privateNotes: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Subject-wise Marks Builder */}
        <div className="border border-white/[0.08] bg-obsidian-950/40 p-4 sm:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
              Subject-wise Marks (optional — only add verified marks)
            </span>
            <button
              type="button"
              onClick={addSubjectRow}
              className="inline-flex items-center gap-1 border border-white/[0.14] px-2.5 py-1 font-mono text-[10px] uppercase text-sky-300 hover:border-sky-300/60"
            >
              <Plus className="h-3 w-3" /> Add Subject
            </button>
          </div>

          {subjects.length === 0 ? (
            <p className="text-xs text-zinc-500">No subjects added for this semester yet.</p>
          ) : (
            <div className="space-y-2.5">
              {subjects.map((sub, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-2 gap-2 border border-white/[0.06] bg-white/[0.02] p-2.5 sm:grid-cols-12"
                >
                  <input
                    className={`${inputCls} col-span-2 sm:col-span-4`}
                    placeholder="Subject name"
                    value={sub.subjectName}
                    onChange={(e) => updateSubject(idx, 'subjectName', e.target.value)}
                  />
                  <input
                    className={`${inputCls} sm:col-span-2`}
                    placeholder="Code"
                    value={sub.subjectCode ?? ''}
                    onChange={(e) => updateSubject(idx, 'subjectCode', e.target.value)}
                  />
                  <input
                    className={`${inputCls} sm:col-span-2`}
                    placeholder="Obtained"
                    value={sub.marksObtained ?? ''}
                    onChange={(e) => updateSubject(idx, 'marksObtained', e.target.value)}
                  />
                  <input
                    className={`${inputCls} sm:col-span-1`}
                    placeholder="Max"
                    value={sub.maxMarks ?? ''}
                    onChange={(e) => updateSubject(idx, 'maxMarks', e.target.value)}
                  />
                  <input
                    className={`${inputCls} sm:col-span-2`}
                    placeholder="Grade"
                    value={sub.grade ?? ''}
                    onChange={(e) => updateSubject(idx, 'grade', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeSubject(idx)}
                    className="flex items-center justify-center border border-white/[0.12] p-2 text-zinc-400 hover:text-red-300 sm:col-span-1"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Public Approval Flags */}
        <div className="flex flex-col gap-2 sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={form.isApproved}
              onChange={(e) => setForm({ ...form, isApproved: e.target.checked })}
              className="h-4 w-4 accent-emerald-400"
            />
            Approve Semester Record for Public Display
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={form.showMarksPublic}
              onChange={(e) => setForm({ ...form, showMarksPublic: e.target.checked })}
              className="h-4 w-4 accent-sky-400"
            />
            Allow Public Display of Subject-wise Marks (requires approval above)
          </label>
        </div>

        <div className="flex gap-2 sm:col-span-2">
          <button
            type="submit"
            className="bg-zinc-100 px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200"
          >
            {editingId ? 'Update Semester Record' : 'Add Semester Record'}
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

      {/* Records List */}
      <div className="space-y-3">
        {records.length === 0 ? (
          <div className="glass-panel p-6 text-sm text-zinc-500">
            No semester records added yet.
          </div>
        ) : (
          records.map((r) => (
            <div
              key={r.id}
              className="glass-panel flex flex-wrap items-center justify-between gap-4 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-sky-300">S{r.semesterNumber}</span>
                  <h4 className="font-display text-base font-medium text-white">
                    {r.semesterLabel}
                  </h4>
                  {r.sgpa && (
                    <span className="border border-sky-300/30 bg-sky-300/[0.08] px-2 py-0.5 font-mono text-[10px] text-sky-200">
                      SGPA {r.sgpa}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[9px] uppercase ${
                      r.isApproved
                        ? 'border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-300'
                        : 'border-zinc-600 bg-zinc-800/60 text-zinc-400'
                    }`}
                  >
                    {r.isApproved ? (
                      <>
                        <ShieldCheck className="h-2.5 w-2.5" /> Public
                      </>
                    ) : (
                      <>
                        <Lock className="h-2.5 w-2.5" /> Private
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] text-zinc-500">
                  {r.subjects.length} subjects •{' '}
                  {r.marksheetDoc ? `Marksheet: ${r.marksheetDoc.title}` : 'No marksheet attached'}
                  {r.rollNumber ? ' • Private Roll # stored' : ''}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(r)}
                  className="border border-white/[0.12] p-2 text-zinc-300 hover:border-white/40"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (confirm(`Delete "${r.semesterLabel}"?`)) {
                      await apiFetch(`/api/admin/academic-records/${r.id}`, { method: 'DELETE' });
                      onSuccess('Academic record deleted.');
                      await onChange();
                    }
                  }}
                  className="border border-white/[0.12] p-2 text-zinc-400 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
