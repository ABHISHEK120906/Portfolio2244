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
    accent === 'data'
      ? 'text-accent'
      : accent === 'dev'
      ? 'text-slateEd'
      : 'text-muted';
  const barColor =
    accent === 'data'
      ? 'bg-accent'
      : accent === 'dev'
      ? 'bg-slateEd'
      : 'bg-ink/40';

  if (align === 'left') {
    return (
      <div className="mb-12 max-w-2xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
          <span className={`font-medium ${accentColor}`}>NO. {index}</span>
          <span className={`h-px w-8 ${barColor}`} />
          <span className="text-muted">{eyebrow}</span>
        </div>
        <h2 className="font-display text-4xl font-semibold leading-[1.06] tracking-editorial text-ink sm:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-14 grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
          <span className={`font-medium ${accentColor}`}>NO. {index}</span>
          <span className={`h-px w-10 ${barColor}`} />
          <span className="text-muted">{eyebrow}</span>
        </div>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-editorial text-ink sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-8">
          <p className="text-sm leading-relaxed text-muted sm:text-base">{description}</p>
        </div>
      )}
    </div>
  );
}
