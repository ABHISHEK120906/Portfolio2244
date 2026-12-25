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

  const degree = profile?.degree || education[0]?.degree || 'Bachelor of Computer Applications (BCA)';
  const university =
    profile?.college || education[0]?.institution || 'G. H. Raisoni SkillTech University';
  const currentSgpa = profile?.sgpa || '9.96';
  const overallCgpa = profile?.cgpa || '9.50';

  const chartData = useMemo(() => {
    const semPoints = academicRecords
      .filter((r) => r.sgpa && !Number.isNaN(Number(r.sgpa)))
      .map((r) => ({
        label: r.semesterLabel.replace('Semester ', 'Sem '),
        value: Number(r.sgpa),
        kind: 'semester' as const,
      }));

    if (semPoints.length > 0) {
      return [
        ...semPoints,
        {
          label: 'CGPA',
          value: Number(overallCgpa),
          kind: 'cgpa' as const,
        },
      ];
    }

    return [
      { label: 'Current SGPA', value: Number(currentSgpa), kind: 'sgpa' as const },
      { label: 'Overall CGPA', value: Number(overallCgpa), kind: 'cgpa' as const },
    ];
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
    <section id="academics" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Academic Records"
            title="Academic Performance Dashboard"
            description="Verified university standing at G. H. Raisoni SkillTech University. Private identifiers such as roll numbers, registration numbers, and dates of birth remain hidden."
            accent="data"
          />
        </Reveal>

        {/* Top Verified KPI Cards */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="editorial-card p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slateEd">
                <GraduationCap className="h-3.5 w-3.5" />
                Degree
              </div>
              <p className="mt-3 font-display text-2xl font-semibold text-ink">
                {degree.toUpperCase().includes('BCA') ? 'BCA' : degree}
              </p>
              <p className="mt-1 text-xs text-muted">Bachelor of Computer Applications</p>
            </div>

            <div className="editorial-card p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <BookOpen className="h-3.5 w-3.5" />
                University
              </div>
              <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                {university}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                Verified Program
              </p>
            </div>

            <div className="editorial-card border-slateEd/40 bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slateEd">
                <TrendingUp className="h-3.5 w-3.5" />
                Current SGPA
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                  {currentSgpa}
                </span>
                <span className="font-mono text-xs text-muted">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slateEd">
                Latest Semester
              </p>
            </div>

            <div className="editorial-card border-accent/45 bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <Award className="h-3.5 w-3.5" />
                Overall CGPA
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-ink">
                  {overallCgpa}
                </span>
                <span className="font-mono text-xs text-muted">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                Cumulative Standing
              </p>
            </div>
          </div>
        </Reveal>

        {/* Chart + Achievements & Privacy */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="editorial-card flex h-full flex-col p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Semester SGPA Progression
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    Verified scores plotted on a 10-point university scale
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 border border-emerald-300/35 bg-emerald-300/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 12, left: -16, bottom: 4 }}>
                    <CartesianGrid stroke="#D8D1C8" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="label"
                      stroke="#77716B"
                      fontSize={11}
                      tickLine={false}
                      axisLine={{ stroke: '#D8D1C8' }}
                    />
                    <YAxis
                      domain={[8, 10]}
                      ticks={[8, 8.5, 9, 9.5, 10]}
                      stroke="#77716B"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(82,109,130,0.08)' }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #D8D1C8',
                        borderRadius: 0,
                        fontSize: '12px',
                        color: '#252525',
                      }}
                      formatter={(val: number) => [`${val.toFixed(2)} / 10`, 'Score']}
                    />
                    <Bar dataKey="value" maxBarSize={56} radius={[2, 2, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={`${entry.label}-${idx}`}
                          fill={entry.kind === 'cgpa' ? '#E8794F' : '#526D82'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <div className="editorial-card p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                <Award className="h-4 w-4" />
                Academic Highlights
              </div>

              {achievements.length === 0 && eduHighlights.length === 0 ? (
                <p className="text-sm text-muted">
                  Additional verified honors can be added through the Admin Dashboard.
                </p>
              ) : (
                <ul className="space-y-3">
                  {achievements.map((ach) => (
                    <li
                      key={ach.id}
                      className="border-l-2 border-accent bg-paper px-4 py-3"
                    >
                      <p className="font-display text-sm font-semibold text-ink">{ach.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-muted">{ach.organization}</p>
                    </li>
                  ))}
                  {eduHighlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 border border-rule bg-paper px-3.5 py-2.5 font-mono text-xs text-ink"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slateEd" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="editorial-card border-emerald-300/35 bg-surface p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
                    Privacy Protected
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    Roll numbers, registration numbers, dates of birth, and unapproved raw
                    grade card scans are hidden from all public API endpoints and previews.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Semester-wise Accordion Records */}
        <Reveal delay={0.14} className="mt-8">
          <div className="editorial-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper px-6 py-4">
              <h3 className="font-display text-xl font-semibold text-ink">
                Semester-wise Academic Records
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {academicRecords.length} verified{' '}
                {academicRecords.length === 1 ? 'semester' : 'semesters'}
              </span>
            </div>

            {academicRecords.length === 0 ? (
              <div className="p-8 text-center">
                <FileText className="mx-auto h-7 w-7 text-muted" />
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-ink">
                  No Detailed Semester Records Published Yet
                </p>
              </div>
            ) : (
              <div className="divide-y divide-rule">
                {academicRecords.map((rec) => {
                  const isExpanded = expandedSemId === rec.id;
                  const hasSubjects = rec.showMarksPublic && rec.subjects.length > 0;

                  return (
                    <div key={rec.id} className="bg-surface">
                      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="flex h-10 w-10 items-center justify-center border border-slateEd bg-slateEd/10 font-mono text-xs font-semibold text-slateEd">
                            S{rec.semesterNumber}
                          </span>
                          <div>
                            <h4 className="font-display text-lg font-semibold text-ink">
                              {rec.semesterLabel}
                            </h4>
                            <p className="mt-0.5 font-mono text-[11px] text-muted">
                              {[rec.academicYear, rec.resultStatus].filter(Boolean).join(' • ') ||
                                'Approved Academic Record'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {rec.sgpa && (
                            <span className="border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                              SGPA: {rec.sgpa}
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
                              className="inline-flex items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper hover:bg-accent hover:border-accent"
                            >
                              <Eye className="h-3 w-3" />
                              Marksheet
                            </button>
                          )}
                          {hasSubjects && (
                            <button
                              type="button"
                              onClick={() => setExpandedSemId(isExpanded ? null : rec.id)}
                              className="inline-flex items-center gap-1 border border-rule bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink hover:border-ink"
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
                        <div className="overflow-x-auto border-t border-rule bg-paper px-6 py-4">
                          <table className="w-full min-w-[540px] text-left text-xs">
                            <thead>
                              <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                                <th className="py-2.5 pr-4">Course Code</th>
                                <th className="py-2.5 pr-4">Subject</th>
                                <th className="py-2.5 pr-4">Credits</th>
                                <th className="py-2.5">Grade</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-rule/70">
                              {rec.subjects.map((sub, idx) => (
                                <tr key={sub.id ?? `${sub.subjectName}-${idx}`}>
                                  <td className="py-2.5 pr-4 font-mono text-muted">
                                    {sub.subjectCode || '—'}
                                  </td>
                                  <td className="py-2.5 pr-4 font-medium text-ink">
                                    {sub.subjectName}
                                  </td>
                                  <td className="py-2.5 pr-4 font-mono text-muted">
                                    {sub.credits || '—'}
                                  </td>
                                  <td className="py-2.5 font-mono font-semibold text-slateEd">
                                    {sub.grade || '—'}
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

        {approvedMarksheets.length > 0 && (
          <Reveal delay={0.18} className="mt-8">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Approved Uploaded Marksheets
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {approvedMarksheets.map(({ record, doc }) => (
                <div
                  key={doc.id}
                  className="editorial-card flex items-center justify-between gap-4 p-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/35 bg-accent/10 text-accent">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-ink">
                        {doc.title}
                      </p>
                      <p className="truncate font-mono text-[10px] text-muted">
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
                    className="btn-editorial-secondary shrink-0 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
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
