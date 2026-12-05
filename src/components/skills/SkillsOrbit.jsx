import { useMemo } from 'react';

export default function SkillsOrbit({ projects, skills, categories, selectedProjectId, selectedSkill, copy, onProjectSelect, onSkillSelect, onInteractionChange }) {
  const project = projects.find((item) => item.id === selectedProjectId) || projects[0];
  const satellites = useMemo(() => skills.filter((skill) => categories.includes(skill.group) && skill.projects.includes(project?.id)), [skills, categories, project?.id]);
  const radius = satellites.length > 8 ? 42 : 37;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center" aria-label={copy.orbitLabel || copy.mapLabel} onMouseLeave={() => onInteractionChange(false)} onFocusCapture={() => onInteractionChange(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) onInteractionChange(false); }}>
      <div className="relative mx-auto aspect-square w-full max-w-[36rem] overflow-hidden rounded-full border border-[var(--primary-border)] bg-[radial-gradient(circle,var(--primary-bg),transparent_68%)]">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--primary-border)" strokeDasharray="1.2 1.6" vectorEffect="non-scaling-stroke" />
          {satellites.map((skill, index) => {
            const angle = (index / Math.max(satellites.length, 1)) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            return <line key={skill.name} x1="50" y1="50" x2={x} y2={y} stroke="var(--primary-border)" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--primary)] bg-[var(--surface-main)] p-3 text-center shadow-[0_0_2rem_var(--primary-bg)] sm:h-36 sm:w-36">
          <span className="mb-1 font-mono text-[0.6rem] uppercase tracking-widest text-[var(--primary)]">{copy.projectCenter || 'PROJECT'}</span>
          <span className="line-clamp-2 text-sm font-semibold text-[var(--text-main)] sm:text-base">{project?.title}</span>
        </div>
        {satellites.map((skill, index) => {
          const angle = (index / Math.max(satellites.length, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * radius;
          const y = 50 + Math.sin(angle) * radius;
          const active = selectedSkill?.name === skill.name;
          return (
            <button key={skill.name} type="button" aria-pressed={active} onMouseEnter={() => onSkillSelect(skill.name)} onFocus={() => onSkillSelect(skill.name)} onTouchStart={() => onSkillSelect(skill.name)} onClick={() => onSkillSelect(skill.name)} className={`absolute z-20 max-w-[36%] -translate-x-1/2 -translate-y-1/2 truncate rounded-full border px-2.5 py-2 font-mono text-[0.65rem] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] sm:px-3 sm:text-xs ${active ? 'border-[var(--primary)] bg-[var(--primary-bg)] text-[var(--primary)]' : 'border-[var(--border-neutral)] bg-[var(--surface-main)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]'}`} style={{ left: `${x}%`, top: `${y}%` }}>
              {skill.name}
            </button>
          );
        })}
        {satellites.length === 0 && <p className="absolute bottom-5 left-1/2 w-4/5 -translate-x-1/2 text-center font-mono text-xs text-[var(--text-muted)]">{copy.noOrbitSkills || 'No related skills in this category.'}</p>}
      </div>

      <div className="grid gap-2 lg:content-center">
        <p className="mb-1 font-mono text-[0.67rem] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">{copy.projectPicker || 'SELECT PROJECT'}</p>
        {projects.map((item) => {
          const active = item.id === project?.id;
          return <button key={item.id} type="button" aria-pressed={active} onMouseEnter={() => onProjectSelect(item.id)} onFocus={() => onProjectSelect(item.id)} onTouchStart={() => onProjectSelect(item.id)} onClick={() => onProjectSelect(item.id)} className={`min-h-11 rounded-xl border px-4 py-2 text-left font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] ${active ? 'border-[var(--primary)] bg-[var(--primary-bg)] text-[var(--primary)]' : 'border-[var(--border-neutral)] bg-[var(--surface-main)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]'}`}>
            <span className="mr-2 text-xs opacity-60">{item.id}</span>{item.title}
          </button>;
        })}
      </div>
    </div>
  );
}
