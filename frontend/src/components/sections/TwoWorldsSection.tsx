import { useMemo, useState } from 'react';
import { BarChart3, Code2, Database, GitBranch, Wrench } from 'lucide-react';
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
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { GitHubSummary, PortfolioAnalytics, Skill } from '../../types/portfolio';

interface TwoWorldsSectionProps {
  skills: Skill[];
  analytics: PortfolioAnalytics;
  github: GitHubSummary | null;
}

const PIE_COLORS = ['#526D82', '#E8794F', '#A39B93'];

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

    // Verified core items from project files
    ['REST APIs'].forEach((n) => devNames.add(n));
    ['VS Code', 'AI Development Tools'].forEach((n) => toolNames.add(n));

    return [
      {
        index: '01',
        title: 'Development',
        subtitle: 'Web, backend & mobile engineering',
        icon: Code2,
        accent: 'text-slateEd',
        borderAccent: 'hover:border-slateEd',
        items: Array.from(devNames),
      },
      {
        index: '02',
        title: 'Database',
        subtitle: 'Relational & document data modeling',
        icon: Database,
        accent: 'text-accent',
        borderAccent: 'hover:border-accent',
        items: Array.from(dbNames),
      },
      {
        index: '03',
        title: 'Data Analytics',
        subtitle: 'BI dashboards, querying & insight',
        icon: BarChart3,
        accent: 'text-accent',
        borderAccent: 'hover:border-accent',
        items: Array.from(dataNames),
      },
      {
        index: '04',
        title: 'Tools',
        subtitle: 'Version control & daily workflow',
        icon: Wrench,
        accent: 'text-slateEd',
        borderAccent: 'hover:border-slateEd',
        items: Array.from(toolNames),
      },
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
    <section id="skills" className="relative border-b border-rule py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills & Technologies"
            title="Two Disciplines, One Cohesive Craft"
            description="Only skills verified in my project work, coursework, and certificates — organized across software development, databases, analytics, and tooling."
            accent="data"
          />
        </Reveal>

        {/* 4-Column Editorial Skill Taxonomy */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={idx * 0.06} className="flex">
                <div
                  className={`editorial-card flex w-full flex-col justify-between p-6 ${group.borderAccent}`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-rule pb-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {group.index}
                      </span>
                      <Icon className={`h-4 w-4 ${group.accent}`} />
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted">{group.subtitle}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="border border-rule bg-paper px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {group.items.length} verified skills
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Editorial Data Breakdown Panel (DB-Derived, No Fake Percentages) */}
        <Reveal delay={0.14} className="mt-10">
          <div className="editorial-card p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  Live Database Metrics
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  Portfolio Capability Distribution
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'analytics', label: 'Analytics Skills' },
                    { key: 'projects', label: 'Projects Mix' },
                    { key: 'github', label: 'GitHub' },
                  ] as const
                ).map((tab) => {
                  const active = chartView === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setChartView(tab.key)}
                      className={`px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'bg-ink text-paper'
                          : 'border border-rule bg-paper text-muted hover:border-ink hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="h-64 w-full lg:col-span-8">
                {chartView === 'analytics' && (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analytics.dataAnalyticsByCategory}
                      margin={{ top: 10, right: 12, left: -18, bottom: 10 }}
                    >
                      <CartesianGrid stroke="#D8D1C8" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="category"
                        tick={{ fill: '#77716B', fontSize: 11 }}
                        axisLine={{ stroke: '#D8D1C8' }}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: '#77716B', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(232,121,79,0.08)' }}
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #D8D1C8',
                          borderRadius: 0,
                          fontSize: 12,
                          color: '#252525',
                        }}
                      />
                      <Bar dataKey="count" name="Skills" fill="#E8794F" maxBarSize={52} />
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
                        innerRadius={58}
                        outerRadius={92}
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
                          border: '1px solid #D8D1C8',
                          borderRadius: 0,
                          fontSize: 12,
                          color: '#252525',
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
                        margin={{ top: 10, right: 12, left: -18, bottom: 10 }}
                      >
                        <CartesianGrid stroke="#D8D1C8" strokeDasharray="3 3" vertical={false} />
                        <XAxis
                          dataKey="name"
                          tick={{ fill: '#77716B', fontSize: 11 }}
                          axisLine={{ stroke: '#D8D1C8' }}
                          tickLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fill: '#77716B', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(82,109,130,0.08)' }}
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #D8D1C8',
                            borderRadius: 0,
                            fontSize: 12,
                            color: '#252525',
                          }}
                        />
                        <Bar dataKey="count" name="Repositories" fill="#526D82" maxBarSize={52} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center border border-dashed border-rule bg-paper p-6 text-center">
                      <GitBranch className="mb-3 h-7 w-7 text-muted" />
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                        GitHub Integration Ready
                      </p>
                      <p className="mt-1.5 max-w-sm text-xs text-muted">
                        Connect your GitHub username in Admin Dashboard to display live repository
                        language statistics.
                      </p>
                    </div>
                  ))}
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
                <div className="border border-rule bg-paper p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Full Stack Skills
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-ink">
                    {analytics.counts.fullStackSkills}
                  </p>
                </div>
                <div className="border border-rule bg-paper p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Data Analytics Skills
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-ink">
                    {analytics.counts.dataAnalyticsSkills}
                  </p>
                </div>
                <div className="col-span-2 border border-rule bg-paper p-4 lg:col-span-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Verified Credentials
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-accent">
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
