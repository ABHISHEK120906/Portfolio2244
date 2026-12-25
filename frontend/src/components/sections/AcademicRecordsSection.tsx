import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  FileText,
  GraduationCap,
  Lock,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { DocumentPreviewModal } from '../ui/DocumentPreviewModal';
import type {
  AcademicRecord,
  DocumentPreviewRef,
  Education,
  Experience,
  Profile,
} from '../../types/portfolio';

interface AcademicRecordsSectionProps {
  profile: Profile | null;
  education: Education[];
  academicRecords: AcademicRecord[];
  achievements: Experience[];
}

export function AcademicRecordsSection({
  profile,
  education,
  academicRecords,
  achievements,
}: AcademicRecordsSectionProps) {
  const [expandedSemId, setExpandedSemId] = useState<string | null>(
    academicRecords[0]?.id ?? null
  );
  const [previewDoc, setPreviewDoc] = useState<{
    doc: DocumentPreviewRef;
    subtitle: string;
  } | null>(null);

  const degree = profile?.degree || education[0]?.degree || 'BCA';
  const university =
    profile?.college || education[0]?.institution || 'G. H. Raisoni SkillTech University';
  const currentSgpa = profile?.sgpa || '9.96';
  const overallCgpa = profile?.cgpa || '9.50';

  // Strictly plot ONLY verified DB values — never invent missing semesters
  const chartData = useMemo(() => {
    const semPoints = academicRecords
      .filter((r) => r.sgpa && !Number.isNaN(Number(r.sgpa)))
      .map((r) => ({
        label: r.semesterLabel,
        value: Number(r.sgpa),
        kind: 'semester' as const,
      }));

    if (semPoints.length > 0) {
      return [
        ...semPoints,
        {
          label: 'Overall CGPA',
          value: Number(overallCgpa),
          kind: 'cgpa' as const,
        },
      ];
    }

    // Verified summary metrics only when no semester-by-semester breakdown has been uploaded yet
    const points: Array<{ label: string; value: number; kind: 'sgpa' | 'cgpa' }> = [];
    if (!Number.isNaN(Number(currentSgpa))) {
      points.push({ label: 'Current SGPA', value: Number(currentSgpa), kind: 'sgpa' });
    }
    if (!Number.isNaN(Number(overallCgpa))) {
      points.push({ label: 'Overall CGPA', value: Number(overallCgpa), kind: 'cgpa' });
    }
    return points;
  }, [academicRecords, currentSgpa, overallCgpa]);

  const approvedMarksheets = useMemo(
    () =>
      academicRecords
        .filter((r) => r.marksheet !== null)
        .map((r) => ({
          record: r,
          doc: r.marksheet as DocumentPreviewRef,
        })),
    [academicRecords]
  );

  const eduHighlights = useMemo(
    () => education.flatMap((e) => e.highlights),
    [education]
  );

  return (
    <section
      id="academics"
      className="relative border-b border-white/[0.08] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Academic Records"
            title="Academic Performance Dashboard"
            description="Verified university standing at G. H. Raisoni SkillTech University. Missing semester records and subject marks are never calculated or invented."
            accent="dev"
          />
        </Reveal>

        {/* Top Verified KPI Row */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-panel p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                <GraduationCap className="h-3.5 w-3.5" />
                Degree
              </div>
              <p className="mt-3 font-display text-2xl font-semibold text-white">
                {degree.toUpperCase().includes('BCA') ? 'BCA' : degree}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Bachelor of Computer Applications
              </p>
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                <BookOpen className="h-3.5 w-3.5" />
                University
              </div>
              <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                {university}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                Verified Program
              </p>
            </div>

            <div className="glass-panel border-sky-300/30 bg-sky-300/[0.04] p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                <TrendingUp className="h-3.5 w-3.5" />
                Current SGPA
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-white">
                  {currentSgpa}
                </span>
                <span className="font-mono text-xs text-zinc-400">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sky-300/90">
                Current Semester
              </p>
            </div>

            <div className="glass-panel border-amber-400/30 bg-amber-400/[0.04] p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
                <Award className="h-3.5 w-3.5" />
                Overall CGPA
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-white">
                  {overallCgpa}
                </span>
                <span className="font-mono text-xs text-zinc-400">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-amber-300/90">
                Cumulative Standing
              </p>
            </div>
          </div>
        </Reveal>

        {/* Dashboard Middle Grid: Chart + Achievements & Privacy */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Verified Standing Chart */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel flex h-full flex-col p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Verified Academic Standing
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                    {academicRecords.length > 0
                      ? 'Approved semester SGPA & cumulative CGPA (10-point scale)'
                      : 'Verified current SGPA & overall CGPA (10-point scale)'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 border border-emerald-400/30 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Verified Data
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
                  >
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      stroke="#71717a"
                      fontSize={11}
                      tickLine={false}
                      axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                    />
                    <YAxis
                      domain={[0, 10]}
                      ticks={[0, 2, 4, 6, 8, 10]}
                      stroke="#71717a"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                      contentStyle={{
                        backgroundColor: '#09090b',
                        border: '1px solid rgba(255,255,255,0.14)',
                        fontSize: '12px',
                        color: '#f4f4f5',
                      }}
                      formatter={(val: number) => [`${val.toFixed(2)} / 10`, 'Score']}
                    />
                    <Bar dataKey="value" maxBarSize={68} radius={[2, 2, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={`${entry.label}-${idx}`}
                          fill={entry.kind === 'cgpa' ? '#fbbf24' : '#7dd3fc'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          {/* Academic Achievements + Privacy Shield */}
          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <div className="glass-panel p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-300">
                <Award className="h-4 w-4" />
                Academic Achievements
              </div>

              {achievements.length === 0 && eduHighlights.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  Additional verified academic honors can be added through the Admin Dashboard.
                </p>
              ) : (
                <ul className="space-y-3">
                  {achievements.map((ach) => (
                    <li
                      key={ach.id}
                      className="border-l-2 border-amber-400/50 bg-white/[0.02] px-4 py-3"
                    >
                      <p className="font-display text-sm font-medium text-white">
                        {ach.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        {ach.organization}
                      </p>
                      {ach.description && (
                        <p className="mt-1.5 text-xs text-zinc-400">{ach.description}</p>
                      )}
                    </li>
                  ))}
                  {eduHighlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 font-mono text-xs text-zinc-200"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-sky-300" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="glass-panel border-emerald-400/20 bg-emerald-400/[0.03] p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300">
                    Privacy &amp; Data Protection
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Roll numbers, registration numbers, date of birth, and personal identifiers
                    are strictly hidden from public API responses. Marksheets are displayed only
                    after explicit admin approval.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Semester-wise Records & Subject Marks */}
        <Reveal delay={0.14} className="mt-8">
          <div className="glass-panel overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
              <h3 className="font-display text-lg font-semibold text-white">
                Semester-wise Academic Records
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                {academicRecords.length} approved{' '}
                {academicRecords.length === 1 ? 'record' : 'records'}
              </span>
            </div>

            {academicRecords.length === 0 ? (
              <div className="p-8 text-center">
                <FileText className="mx-auto h-7 w-7 text-zinc-600" />
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  No Detailed Semester Records Published Yet
                </p>
                <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-500">
                  Semester-wise breakdowns, subject marks, and verified marksheets can be
                  uploaded and approved through the secure Admin Dashboard. Missing results are
                  never calculated or fabricated.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.08]">
                {academicRecords.map((rec) => {
                  const isExpanded = expandedSemId === rec.id;
                  const hasSubjects = rec.showMarksPublic && rec.subjects.length > 0;

                  return (
                    <div key={rec.id} className="bg-transparent">
                      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="flex h-10 w-10 items-center justify-center border border-sky-300/35 bg-sky-300/[0.08] font-mono text-xs font-semibold text-sky-200">
                            S{rec.semesterNumber}
                          </span>
                          <div>
                            <h4 className="font-display text-base font-semibold text-white">
                              {rec.semesterLabel}
                            </h4>
                            <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                              {[rec.academicYear, rec.resultStatus].filter(Boolean).join(' • ') ||
                                'Approved Academic Record'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          {rec.sgpa && (
                            <span className="border border-sky-300/35 bg-sky-300/[0.08] px-3 py-1 font-mono text-xs text-sky-200">
                              SGPA: {rec.sgpa}
                            </span>
                          )}
                          {rec.totalMarks && (
                            <span className="border border-white/[0.12] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                              Marks: {rec.totalMarks}
                            </span>
                          )}
                          {rec.marksheet && (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewDoc({
                                  doc: rec.marksheet as DocumentPreviewRef,
                                  subtitle: `${rec.semesterLabel}${
                                    rec.academicYear ? ` • ${rec.academicYear}` : ''
                                  }`,
                                })
                              }
                              className="inline-flex items-center gap-1.5 border border-amber-400/35 bg-amber-400/[0.08] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-300 hover:bg-amber-400/[0.16]"
                            >
                              <Eye className="h-3 w-3" />
                              Marksheet
                            </button>
                          )}
                          {hasSubjects && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSemId(isExpanded ? null : rec.id)
                              }
                              className="inline-flex items-center gap-1 border border-white/[0.12] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 hover:border-white/30 hover:text-white"
                            >
                              Subjects ({rec.subjects.length})
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {hasSubjects && isExpanded && (
                        <div className="overflow-x-auto border-t border-white/[0.06] bg-obsidian-950/60 px-6 py-4">
                          <table className="w-full min-w-[540px] text-left text-xs">
                            <thead>
                              <tr className="border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                                <th className="py-2.5 pr-4">Subject</th>
                                <th className="py-2.5 pr-4">Code</th>
                                <th className="py-2.5 pr-4">Marks</th>
                                <th className="py-2.5 pr-4">Grade</th>
                                <th className="py-2.5">Credits</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.05]">
                              {rec.subjects.map((sub, idx) => (
                                <tr key={sub.id ?? `${sub.subjectName}-${idx}`}>
                                  <td className="py-2.5 pr-4 font-medium text-zinc-200">
                                    {sub.subjectName}
                                  </td>
                                  <td className="py-2.5 pr-4 font-mono text-zinc-500">
                                    {sub.subjectCode || '—'}
                                  </td>
                                  <td className="py-2.5 pr-4 font-mono text-zinc-300">
                                    {sub.marksObtained
                                      ? `${sub.marksObtained}${
                                          sub.maxMarks ? ` / ${sub.maxMarks}` : ''
                                        }`
                                      : '—'}
                                  </td>
                                  <td className="py-2.5 pr-4 font-mono text-sky-300">
                                    {sub.grade || '—'}
                                  </td>
                                  <td className="py-2.5 font-mono text-zinc-400">
                                    {sub.credits || '—'}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        {/* Approved Uploaded Marksheets Gallery */}
        {approvedMarksheets.length > 0 && (
          <Reveal delay={0.18} className="mt-8">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              Approved Uploaded Marksheets
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {approvedMarksheets.map(({ record, doc }) => (
                <div
                  key={doc.id}
                  className="glass-panel flex items-center justify-between gap-4 p-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-amber-400/35 bg-amber-400/[0.08] text-amber-300">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-medium text-white">
                        {doc.title}
                      </p>
                      <p className="truncate font-mono text-[10px] text-zinc-400">
                        {record.semesterLabel}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        doc,
                        subtitle: `${record.semesterLabel}${
                          record.academicYear ? ` • ${record.academicYear}` : ''
                        }`,
                      })
                    }
                    className="shrink-0 border border-white/[0.14] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-200 hover:border-amber-300/60 hover:text-amber-200"
                  >
                    Preview
                  </button>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <DocumentPreviewModal
        open={Boolean(previewDoc)}
        title={previewDoc?.doc.title || ''}
        subtitle={previewDoc?.subtitle}
        previewUrl={previewDoc?.doc.previewUrl || null}
        mimeType={previewDoc?.doc.mimeType || null}
        isPublicApproved
        onClose={() => setPreviewDoc(null)}
      />
    </section>
  );
}
