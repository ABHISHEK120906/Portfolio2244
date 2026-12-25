import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GitBranch } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { GitHubSummary, PortfolioAnalytics, Skill } from '../../types/portfolio';

interface TwoWorldsSectionProps {
  skills: Skill[];
  analytics: PortfolioAnalytics;
  github: GitHubSummary | null;
}

const PIE_COLORS = ['#171717', '#666666', '#999999'];

export function TwoWorldsSection({ skills, analytics, github }: TwoWorldsSectionProps) {
  const [chartView, setChartView] = useState<'analytics' | 'projects' | 'github'>('analytics');

  const groups = useMemo(() => {
    const devNames = new Set<string>();
    const dbNames = new Set<string>();
    const dataNames = new Set<string>();
    const toolNames = new Set<string>();

    for (const s of skills) {
      const cat = s.category.toLowerCase();
      if (cat.includes('database') || ['postgresql', 'mysql', 'mongodb'].includes(s.name.toLowerCase())) {
        dbNames.add(s.name);
      } else if (cat.includes('tooling') || s.name.toLowerCase().includes('git')) {
        toolNames.add(s.name);
      } else if (s.world === 'DATA_ANALYTICS') {
        dataNames.add(s.name);
      } else {
        devNames.add(s.name);
      }
    }

    ['REST APIs'].forEach((n) => devNames.add(n));
    ['VS Code', 'AI Development Tools'].forEach((n) => toolNames.add(n));

    return [
      { index: '02.1', title: 'Development', subtitle: 'Web, backend & mobile', items: Array.from(devNames) },
      { index: '02.2', title: 'Database', subtitle: 'Relational & NoSQL modeling', items: Array.from(dbNames) },
      { index: '02.3', title: 'Data Analytics', subtitle: 'BI, querying & insight', items: Array.from(dataNames) },
      { index: '02.4', title: 'Tools', subtitle: 'Version control & workflow', items: Array.from(toolNames) },
    ];
  }, [skills]);

  const projectWorldData = analytics.projectsByWorld
    .filter((p) => p.count > 0)
    .map((p) => ({
      name:
        p.world === 'FULL_STACK'
          ? 'Full Stack'
          : p.world === 'DATA_ANALYTICS'
          ? 'Data Analytics'
          : 'Hybrid / BI',
      count: p.count,
    }));

  return (
    <section id="skills" className="hairline-grid relative border-b border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills & Technologies"
            title="Development & Analytics Stack."
            description="Only skills supported by actual project work, coursework, and verified certificates — no fabricated proficiency bars."
          />
        </Reveal>

        {/* Minimal 4-column B&W Grid Table */}
        <div className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 0.05} className="flex bg-surface">
              <div className="flex w-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    <span>{group.index}</span>
                    <span>{group.items.length}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-subtle">{group.subtitle}</p>

                  <ul className="mt-5 space-y-1.5 border-t border-rule pt-4">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between py-0.5 text-sm text-ink"
                      >
                        <span>{item}</span>
                        <span className="h-1 w-1 bg-ink/40" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Monochrome Live DB Analytics Chart Panel */}
        <Reveal delay={0.14} className="mt-10">
          <div className="border border-rule bg-surface p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  DB-Derived Metrics
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-ink">
                  Portfolio Capability Distribution
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { key: 'analytics', label: 'Analytics' },
                    { key: 'projects', label: 'Projects' },
                    { key: 'github', label: 'GitHub' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setChartView(tab.key)}
                    className={`px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      chartView === tab.key
                        ? 'bg-ink text-surface'
                        : 'border border-rule text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="h-60 w-full lg:col-span-8">
                {chartView === 'analytics' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analytics.dataAnalyticsByCategory}
                      margin={{ top: 8, right: 12, left: -18, bottom: 8 }}
                    >
                      <CartesianGrid stroke="#E5E5E5" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="category"
                        tick={{ fill: '#666666', fontSize: 11 }}
                        axisLine={{ stroke: '#E5E5E5' }}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: '#666666', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(23,23,23,0.05)' }}
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #171717',
                          borderRadius: 0,
                          fontSize: 12,
                          color: '#171717',
                        }}
                      />
                      <Bar dataKey="count" name="Skills" fill="#171717" maxBarSize={48} />
                    </BarChart>
                  </ResponsiveContainer>
                )}

                {chartView === 'projects' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={projectWorldData}
                        dataKey="count"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={88}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {projectWorldData.map((entry, idx) => (
                          <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #171717',
                          borderRadius: 0,
                          fontSize: 12,
                          color: '#171717',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}

                {chartView === 'github' &&
                  (github?.configured && github.languages.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={github.languages}
                        margin={{ top: 8, right: 12, left: -18, bottom: 8 }}
                      >
                        <CartesianGrid stroke="#E5E5E5" strokeDasharray="3 3" vertical={false} />
                        <XAxis
                          dataKey="name"
                          tick={{ fill: '#666666', fontSize: 11 }}
                          axisLine={{ stroke: '#E5E5E5' }}
                          tickLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fill: '#666666', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(23,23,23,0.05)' }}
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #171717',
                            borderRadius: 0,
                            fontSize: 12,
                            color: '#171717',
                          }}
                        />
                        <Bar dataKey="count" name="Repositories" fill="#444444" maxBarSize={48} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center border border-dashed border-rule p-6 text-center">
                      <GitBranch className="mb-2 h-6 w-6 text-subtle" />
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">
                        GitHub Integration Ready
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Connect your GitHub username in Admin to load live language stats.
                      </p>
                    </div>
                  ))}
              </div>

              <div className="grid grid-cols-3 gap-px border border-rule bg-rule lg:col-span-4 lg:grid-cols-1">
                <div className="bg-paper p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    Full Stack
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink">
                    {analytics.counts.fullStackSkills}
                  </p>
                </div>
                <div className="bg-paper p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    Analytics
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink">
                    {analytics.counts.dataAnalyticsSkills}
                  </p>
                </div>
                <div className="bg-paper p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    Credentials
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink">
                    {analytics.counts.certifications}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
