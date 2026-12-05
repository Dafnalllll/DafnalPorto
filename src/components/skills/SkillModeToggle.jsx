export default function SkillModeToggle({ mode, onChange, copy }) {
  const options = [
    { id: 'network', label: copy.modeNetwork || 'Jaringan' },
    { id: 'orbit', label: copy.modeOrbit || 'Orbit' },
  ];

  return (
    <div className="inline-flex w-fit rounded-full border border-[var(--border-neutral)] bg-[var(--surface-main)] p-1" role="group" aria-label={copy.modeLabel || 'Skill view mode'}>
      {options.map((option) => (
        <button key={option.id} type="button" aria-pressed={mode === option.id} onClick={() => onChange(option.id)} className={`min-h-9 rounded-full px-4 py-2 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${mode === option.id ? 'bg-[var(--primary-bg)] text-[var(--primary)]' : 'text-[var(--text-muted)] hover:text-[var(--primary)]'}`}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
