export default function SkillFilters({ categories, activeCategory, copy, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filterLabel}>
      {['all', ...categories].map((category) => {
        const active = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            className={`min-h-10 rounded-full border px-3.5 py-2 font-mono text-xs transition-colors focus-visible:outline-none ${active ? 'border-[var(--primary)] bg-[var(--primary-bg)] text-[var(--primary)]' : 'border-[var(--border-neutral)] bg-[var(--surface-main)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]'}`}
            aria-pressed={active}
            onClick={() => onSelect(category)}
          >
            {category === 'all' ? copy.all : copy.categories[category]}
          </button>
        );
      })}
    </div>
  );
}
