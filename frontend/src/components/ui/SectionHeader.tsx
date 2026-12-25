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
  align = 'split',
}: SectionHeaderProps) {
  if (align === 'left') {
    return (
      <div className="mb-12 max-w-3xl">
        <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span className="font-semibold text-ink">{index}</span>
          <span className="h-px w-8 bg-ink/40" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-editorial text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-14 grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span className="font-semibold text-ink">{index}</span>
          <span className="h-px w-8 bg-ink/40" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-editorial text-ink sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-7">
          <p className="text-xs leading-relaxed text-muted sm:text-sm">{description}</p>
        </div>
      )}
    </div>
  );
}
