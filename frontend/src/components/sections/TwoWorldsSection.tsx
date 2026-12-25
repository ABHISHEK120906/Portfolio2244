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
import { Code2, BarChart3, Layers, Database, GitBranch, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import type { GitHubSummary, PortfolioAnalytics, Skill } from '../../types/portfolio';

interface TwoWorldsSectionProps {
  skills: Skill[];
  analytics: PortfolioAnalytics;
  github: GitHubSummary | null;
}

const WORLD_LABELS: Record<string, string> = {
  FULL_STACK: 'Full Stack',
  DATA_ANALYTICS: 'Data Analytics',
  HYBRID: 'Hybrid',
};

const PIE_COLORS = ['#7DD3FC', '#F59E0B', '#D4D4D8'];

export function TwoWorldsSection({ skills, analytics, github }: TwoWorldsSectionProps) {
  const [activeDevCategory, setActiveDevCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [chartView, setChartView] = useState<'analytics' | 'projects' | 'github'>('analytics');

  const fullStackSkills = useMemo(
    () => skills.filter((s) => s.world === 'FULL_STACK'),
    [skills]
  );

  const dataAnalyticsSkills = useMemo(
    () => skills.filter((s) => s.world === 'DATA_ANALYTICS'),
    [skills]
  );

  const devCategories = useMemo(() => {
    const unique = Array.from(new Set(fullStackSkills.map((s) => s.category)));
    return ['All', ...unique];
  }, [fullStackSkills]);

  const filteredDevSkills = useMemo(() => {
    if (activeDevCategory === 'All') return fullStackSkills;
    return fullStackSkills.filter((s) => s.category === activeDevCategory);
  }, [fullStackSkills, activeDevCategory]);

  const projectWorldData = useMemo(
    () =>
      analytics.projectsByWorld
        .filter((d) => d.count > 0)
        .map((d) => ({ name: WORLD_LABELS[d.world] || d.world, count: d.count })),
    [analytics.projectsByWorld]
  );

  return (
    <section id="skills" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Two Professional Worlds"
            title="Full Stack Engineering & Data Analytics"
            description="Two distinct disciplines working together — building reliable digital products on one side, and turning structured data into clear decisions on the other."
          />
        </Reveal>

        {/* WORLD 01 — FULL STACK DEVELOPMENT */}
        <Reveal className="mb-20" delay={0.05}>
          <div className="border border-white/[0.08] bg-obsidian-900/70">
            <div className="flex flex-col gap-5 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300">
                  <Code2 className="h-4 w-4" />
                  World 01 — Full Stack Development
                </div>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Application Stack &amp; Engineering Matrix
                </h3>
                <p className="mt-2 max-w-xl text-sm text-zinc-400">
                  Filter by layer or select any technology node to inspect its role in my development workflow.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {devCategories.map((cat) => {
                  const active = activeDevCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveDevCategory(cat);
                        setSelectedSkill(null);
                      }}
                      className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'bg-sky-300 text-obsidian-950'
                          : 'border border-white/[0.1] text-zinc-400 hover:border-sky-300/40 hover:text-zinc-100'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="grid grid-cols-1 divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-y-0 lg:col-span-8">
                {filteredDevSkills.map((skill, idx) => {
                  const isSelected = selectedSkill?.id === skill.id;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`group flex flex-col items-start border-b border-r border-white/[0.06] p-6 text-left transition-colors ${
                        isSelected ? 'bg-sky-300/[0.08]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                          {String(idx + 1).padStart(2, '0')} / {skill.category}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 transition-colors ${
                            isSelected ? 'bg-sky-300' : 'bg-white/20 group-hover:bg-sky-300/70'
                          }`}
                        />
                      </div>
                      <span className="mt-3 font-display text-lg font-medium text-zinc-100 group-hover:text-white">
                        {skill.name}
                      </span>
                      {skill.description && (
                        <span className="mt-1.5 text-xs leading-relaxed text-zinc-500 group-hover:text-zinc-400">
                          {skill.description}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between bg-obsidian-950/60 p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    <Layers className="h-3.5 w-3.5 text-sky-300" />
                    Stack Inspector
                  </div>

                  {selectedSkill ? (
                    <div className="mt-6">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300">
                        {selectedSkill.category}
                      </span>
                      <h4 className="mt-2 font-display text-2xl font-semibold text-white">
                        {selectedSkill.name}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                        {selectedSkill.description ||
                          'Core technology used across full-stack application development.'}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6">
                      <p className="font-display text-xl font-medium text-zinc-200">
                        {fullStackSkills.length} Core Technologies
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        Spanning frontend web interfaces, Python/Django backend systems, Flutter mobile apps, and relational &amp; NoSQL databases.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6">
                  {analytics.fullStackByCategory.map((row) => (
                    <div key={row.category} className="border border-white/[0.06] bg-white/[0.02] p-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        {row.category}
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-zinc-100">
                        {row.count}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* WORLD 02 — DATA ANALYTICS */}
        <Reveal delay={0.1}>
          <div className="border border-white/[0.08] bg-obsidian-900/70">
            <div className="flex flex-col gap-5 border-b border-white/[0.08] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-amber-400">
                  <BarChart3 className="h-4 w-4" />
                  World 02 — Data Analytics
                </div>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Analytical Toolkit &amp; Live Portfolio Metrics
                </h3>
                <p className="mt-2 max-w-xl text-sm text-zinc-400">
                  Visualizations reflect real records stored in PostgreSQL and live public GitHub repository data — never fabricated proficiency scores.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'analytics', label: 'Skills by Category' },
                    { id: 'projects', label: 'Projects by World' },
                    { id: 'github', label: 'GitHub Languages' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setChartView(tab.id)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      chartView === tab.id
                        ? 'bg-amber-400 text-obsidian-950'
                        : 'border border-white/[0.1] text-zinc-400 hover:border-amber-400/50 hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06] border-b border-white/[0.08] md:grid-cols-4 md:divide-y-0">
              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Analytics Capabilities
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-amber-400">
                  {analytics.counts.dataAnalyticsSkills}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Full Stack Tools
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-sky-300">
                  {analytics.counts.fullStackSkills}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Published Projects
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-zinc-100">
                  {analytics.counts.projects}
                </p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Job Simulations
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-zinc-100">
                  {analytics.counts.simulations}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-white/[0.08] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    {chartView === 'analytics' && 'Data Analytics Skills Distribution'}
                    {chartView === 'projects' && 'Portfolio Project Composition'}
                    {chartView === 'github' && 'Live GitHub Repository Languages'}
                  </span>
                  <Database className="h-4 w-4 text-zinc-500" />
                </div>

                <div className="h-[290px] w-full">
                  {chartView === 'analytics' && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={analytics.dataAnalyticsByCategory}
                        margin={{ top: 12, right: 12, left: -18, bottom: 16 }}
                      >
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis
                          dataKey="category"
                          tick={{ fill: '#9BA1AE', fontSize: 11 }}
                          axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                          tickLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{ fill: '#9BA1AE', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(245,158,11,0.08)' }}
                          contentStyle={{
                            backgroundColor: '#0C0E13',
                            border: '1px solid rgba(255,255,255,0.14)',
                            borderRadius: 0,
                            fontSize: 12,
                            color: '#F4F4F6',
                          }}
                        />
                        <Bar dataKey="count" name="Skills" fill="#F59E0B" maxBarSize={52} />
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
                          innerRadius={62}
                          outerRadius={98}
                          paddingAngle={3}
                          stroke="none"
                        >
                          {projectWorldData.map((entry, idx) => (
                            <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0C0E13',
                            border: '1px solid rgba(255,255,255,0.14)',
                            borderRadius: 0,
                            fontSize: 12,
                            color: '#F4F4F6',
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
                          margin={{ top: 12, right: 12, left: -18, bottom: 16 }}
                        >
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis
                            dataKey="name"
                            tick={{ fill: '#9BA1AE', fontSize: 11 }}
                            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                            tickLine={false}
                          />
                          <YAxis
                            allowDecimals={false}
                            tick={{ fill: '#9BA1AE', fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            cursor={{ fill: 'rgba(125,211,252,0.08)' }}
                            contentStyle={{
                              backgroundColor: '#0C0E13',
                              border: '1px solid rgba(255,255,255,0.14)',
                              borderRadius: 0,
                              fontSize: 12,
                              color: '#F4F4F6',
                            }}
                          />
                          <Bar dataKey="count" name="Repositories" fill="#7DD3FC" maxBarSize={52} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center border border-dashed border-white/[0.1] p-6 text-center">
                        <GitBranch className="mb-3 h-7 w-7 text-zinc-600" />
                        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                          GitHub Integration Ready
                        </p>
                        <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-500">
                          {github?.error
                            ? github.error
                            : 'Add your GitHub username in the Admin Dashboard (or GITHUB_USERNAME env variable) to stream live repository language analytics.'}
                        </p>
                      </div>
                    ))}
                </div>

                {chartView === 'projects' && (
                  <div className="mt-2 flex flex-wrap justify-center gap-6">
                    {projectWorldData.map((entry, idx) => (
                      <div key={entry.name} className="flex items-center gap-2 font-mono text-[11px] text-zinc-300">
                        <span
                          className="h-2.5 w-2.5"
                          style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                        />
                        {entry.name}: {entry.count}
                      </div>
                    ))}
                  </div>
                )}

                {chartView === 'github' && github?.profile && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs text-zinc-400">
                    <span>
                      @{github.profile.login} • {github.profile.publicRepos} public repos •{' '}
                      {github.profile.followers} followers
                    </span>
                    <a
                      href={github.profile.htmlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300 hover:underline"
                    >
                      View GitHub <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 lg:col-span-5">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Data Analytics Capabilities
                </p>
                <div className="divide-y divide-white/[0.06]">
                  {dataAnalyticsSkills.map((skill, idx) => (
                    <div key={skill.id} className="group flex items-start justify-between gap-4 py-3.5">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-amber-400/80">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-sm font-medium text-zinc-100 group-hover:text-white">
                            {skill.name}
                          </span>
                        </div>
                        {skill.description && (
                          <p className="mt-1 pl-6 text-xs text-zinc-500">{skill.description}</p>
                        )}
                      </div>
                      <span className="shrink-0 border border-white/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
                        {skill.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
