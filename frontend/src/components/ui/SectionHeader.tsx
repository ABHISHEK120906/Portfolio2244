interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  accent?: 'dev' | 'data' | 'neutral';
  align?: 'left' | 'split';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  accent = 'neutral',
  align = 'split',
}: SectionHeaderProps) {
  const accentColor =
    accent === 'dev' ? 'text-sky-300' : accent === 'data' ? 'text-amber-400' : 'text-zinc-400';
  const barColor =
    accent === 'dev' ? 'bg-sky-300' : accent === 'data' ? 'bg-amber-400' : 'bg-zinc-400';

  if (align === 'left') {
    return (
      <div className="mb-12 max-w-2xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
          <span className={accentColor}>{index}</span>
          <span className={`h-px w-8 ${barColor} opacity-60`} />
          <span className="text-zinc-400">{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && <p className="mt-4 text-base leading-relaxed text-zinc-400">{description}</p>}
      </div>
    );
  }

  return (
    <div className="mb-14 grid grid-cols-1 gap-6 border-b border-white/[0.08] pb-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]">
          <span className={accentColor}>{index}</span>
          <span className={`h-px w-8 ${barColor} opacity-60`} />
          <span className="text-zinc-400">{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5 lg:pl-8">
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{description}</p>
        </div>
      )}
    </div>
  );
}
