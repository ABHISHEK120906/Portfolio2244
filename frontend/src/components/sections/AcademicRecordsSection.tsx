import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, FileText, Lock, ShieldCheck } from 'lucide-react';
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
      return [...semPoints, { label: 'CGPA', value: Number(overallCgpa), kind: 'cgpa' as const }];
    }

    return [
      { label: 'Current SGPA', value: Number(currentSgpa), kind: 'sgpa' as const },
      { label: 'Overall CGPA', value: Number(overallCgpa), kind: 'cgpa' as const },
    ];
  }, [academicRecords, currentSgpa, overallCgpa]);

  const eduHighlights = useMemo(() => education.flatMap((e) => e.highlights), [education]);

  return (
    <section id="academics" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Academic Records"
            title="Academic Performance Dashboard."
            description="Verified BCA standing at G. H. Raisoni SkillTech University. Private identifiers remain strictly hidden."
          />
        </Reveal>

        {/* Minimal 4-Column B&W KPI Band */}
        <Reveal delay={0.04}>
          <div className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-surface p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">Degree</p>
              <p className="mt-3 font-display text-3xl font-bold text-ink">
                {degree.toUpperCase().includes('BCA') ? 'BCA' : degree}
              </p>
              <p className="mt-1 text-xs text-muted">Bachelor of Computer Applications</p>
            </div>
            <div className="bg-surface p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                University
              </p>
              <p className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                {university}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Verified Program
              </p>
            </div>
            <div className="bg-ink p-6 text-surface sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                Current SGPA
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-surface">{currentSgpa}</span>
                <span className="font-mono text-xs text-neutral-400">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                Latest Semester
              </p>
            </div>
            <div className="bg-surface p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Overall CGPA
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold text-ink">{overallCgpa}</span>
                <span className="font-mono text-xs text-subtle">/ 10.0</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Cumulative Standing
              </p>
            </div>
          </div>
        </Reveal>

        {/* Chart + Highlights */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-rule bg-surface p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Semester SGPA Progression
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    10-Point University Scale
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>

              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                    <CartesianGrid stroke="#E5E5E5" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="label"
                      stroke="#666666"
                      fontSize={11}
                      tickLine={false}
                      axisLine={{ stroke: '#E5E5E5' }}
                    />
                    <YAxis
                      domain={[8, 10]}
                      ticks={[8, 8.5, 9, 9.5, 10]}
                      stroke="#666666"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(23,23,23,0.05)' }}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #171717',
                        borderRadius: 0,
                        fontSize: '12px',
                        color: '#171717',
                      }}
                      formatter={(val: number) => [`${val.toFixed(2)} / 10`, 'Score']}
                    />
                    <Bar dataKey="value" maxBarSize={54}>
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={`${entry.label}-${idx}`}
                          fill={entry.kind === 'cgpa' ? '#171717' : '#666666'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <div className="border border-rule bg-surface p-6 sm:p-7">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Academic Highlights
              </p>
              <ul className="space-y-2.5">
                {achievements.map((ach) => (
                  <li key={ach.id} className="border-l-2 border-ink bg-paper px-4 py-3">
                    <p className="font-display text-sm font-bold text-ink">{ach.title}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-subtle">{ach.organization}</p>
                  </li>
                ))}
                {eduHighlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 border border-rule bg-paper px-3.5 py-2.5 font-mono text-[11px] text-ink"
                  >
                    <span className="h-1 w-1 shrink-0 bg-ink" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-surface p-5">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink">
                    Privacy &amp; Data Protection
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    Roll numbers, registration numbers, dates of birth, and unapproved raw
                    marksheet scans are strictly hidden from all public API responses.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Semester-wise Table Accordion */}
        <Reveal delay={0.14} className="mt-8">
          <div className="border border-rule bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-paper px-6 py-4">
              <h3 className="font-display text-lg font-bold text-ink">
                Semester-wise Records
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                {academicRecords.length} verified semesters
              </span>
            </div>

            {academicRecords.length === 0 ? (
              <div className="p-8 text-center">
                <FileText className="mx-auto h-6 w-6 text-subtle" />
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  No detailed semester records published yet.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-rule">
                {academicRecords.map((rec) => {
                  const isExpanded = expandedSemId === rec.id;
                  const hasSubjects = rec.showMarksPublic && rec.subjects.length > 0;

                  return (
                    <div key={rec.id}>
                      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                        <div className="flex flex-wrap items-center gap-4">
                          <span className="flex h-10 w-10 items-center justify-center bg-ink font-mono text-xs font-semibold text-surface">
                            S{rec.semesterNumber}
                          </span>
                          <div>
                            <h4 className="font-display text-base font-bold text-ink">
                              {rec.semesterLabel}
                            </h4>
                            <p className="mt-0.5 font-mono text-[10px] text-subtle">
                              {[rec.academicYear, rec.resultStatus].filter(Boolean).join(' • ') ||
                                'Verified Record'}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {rec.sgpa && (
                            <span className="border border-ink px-3 py-1 font-mono text-xs font-medium text-ink">
                              SGPA {rec.sgpa}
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
                              className="btn-editorial-primary inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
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
                              <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                                <th className="py-2.5 pr-4">Course Code</th>
                                <th className="py-2.5 pr-4">Subject</th>
                                <th className="py-2.5 pr-4">Credits</th>
                                <th className="py-2.5">Grade</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-rule/70">
                              {rec.subjects.map((sub, idx) => (
                                <tr key={sub.id ?? `${sub.subjectName}-${idx}`}>
                                  <td className="py-2.5 pr-4 font-mono text-subtle">
                                    {sub.subjectCode || '—'}
                                  </td>
                                  <td className="py-2.5 pr-4 font-medium text-ink">
                                    {sub.subjectName}
                                  </td>
                                  <td className="py-2.5 pr-4 font-mono text-muted">
                                    {sub.credits || '—'}
                                  </td>
                                  <td className="py-2.5 font-mono font-bold text-ink">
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
