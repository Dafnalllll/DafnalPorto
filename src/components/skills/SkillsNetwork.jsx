const GROUP_LAYOUT = {
  frontend: { className: 'col-start-1', x: 100 },
  backend: { className: 'col-start-2', x: 300 },
  ai: { className: 'col-start-3', x: 500 },
  iot: { className: 'col-start-4', x: 700 },
  motion: { className: 'col-start-5', x: 900 },
};

export default function SkillsNetwork({ skills, categories, isFiltered, copy, selectedSkill, selected, isInteracting, onSelect, onInteractionChange }) {
  const visibleSkills = skills.filter((skill) => categories.includes(skill.group));
  const relatedCategories = categories.filter((category) => category !== selectedSkill.group && visibleSkills.some((skill) => skill.group === category && selectedSkill.projects.some((project) => skill.projects.includes(project))));

  return (
    <div className={`skills-map relative isolate grid items-start overflow-hidden max-[700px]:min-h-0 max-[700px]:grid-cols-1 max-[700px]:grid-rows-none max-[700px]:gap-3 max-[700px]:overflow-visible max-[700px]:pt-0 ${isFiltered ? 'min-h-[28rem] grid-cols-1 gap-3 p-2' : 'min-h-[35rem] grid-cols-5 gap-3 px-2 pt-28'}`} data-interacting={isInteracting} aria-label={copy.mapLabel} onMouseLeave={() => onInteractionChange(false)} onFocusCapture={() => onInteractionChange(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) onInteractionChange(false); }}>
      {!isFiltered && <svg className="skills-map__links" viewBox="0 0 1000 560" role="img" aria-label="Connections from the selected category to related categories" preserveAspectRatio="none">
        <defs>
          <marker id="skill-link-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L8,4 L0,8 z" fill="var(--primary)" />
          </marker>
        </defs>
        {relatedCategories.map((category, index) => {
          const destination = GROUP_LAYOUT[category];
          const relatedSkills = visibleSkills.filter((skill) => skill.group === category && selectedSkill.projects.some((project) => skill.projects.includes(project)));
          const source = GROUP_LAYOUT[selectedSkill.group];
          const laneY = 18 + index * 20;
          const path = `M ${source.x} 112 C ${source.x} ${laneY}, ${destination.x} ${laneY}, ${destination.x} 108`;
          const active = isInteracting && relatedCategories.includes(category);
          return <path key={category} d={path} pathLength="1" className="skills-link" data-related={active} markerEnd={active ? 'url(#skill-link-arrow)' : undefined}><title>{`${selectedSkill.name} connects to ${relatedSkills.map((skill) => skill.name).join(', ')}`}</title></path>;
        })}
      </svg>}
      {categories.map((category) => (
        <section key={category} className={`relative z-10 min-w-0 rounded-2xl border border-[var(--primary-border)] bg-[var(--surface-main)] shadow-[0_0_1rem_var(--primary-bg)] ${isFiltered ? 'p-5 sm:p-6' : `${GROUP_LAYOUT[category].className} p-3 max-[700px]:col-start-auto`}`}>
          <h3 className={`mb-3 font-mono font-semibold uppercase tracking-[0.08em] text-[var(--primary)] ${isFiltered ? 'min-h-0 text-sm sm:text-base' : 'min-h-9 text-[0.67rem]'} max-[700px]:min-h-0`}>{copy.categories[category]}</h3>
          <div className={`grid items-stretch gap-2 ${isFiltered ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1'} max-[700px]:grid-cols-2`}>
            {skills.filter((skill) => skill.group === category).map((skill) => {
              const related = selectedSkill.projects.some((project) => skill.projects.includes(project));
              const selectedNode = isInteracting && selected === skill.name;
              return (
                <button key={skill.name} type="button" className={`inline-flex min-h-9 items-center justify-start gap-2 rounded-full border font-mono font-medium text-[var(--text-muted)] transition-colors touch-manipulation focus-visible:border-[var(--primary)] focus-visible:text-[var(--primary)] focus-visible:outline-none ${isFiltered ? 'min-h-12 px-4 py-2 text-sm sm:min-h-14 sm:text-base' : 'px-2.5 py-1.5 text-[0.67rem]'} ${selectedNode ? 'border-[var(--primary)] bg-[var(--primary-bg)] text-[var(--primary)] shadow-[0_0_1rem_var(--primary-bg)]' : 'border-[var(--border-neutral)] bg-[var(--surface-raised)] hover:border-[var(--primary)] hover:text-[var(--primary)]'} ${isInteracting && related && !selectedNode ? 'border-[var(--primary-border)] text-[var(--text-main)]' : ''}`} aria-pressed={selected === skill.name} onMouseEnter={() => { onSelect(skill.name); onInteractionChange(true); }} onFocus={() => { onSelect(skill.name); onInteractionChange(true); }} onTouchStart={() => { onSelect(skill.name); onInteractionChange(true); }} onClick={() => { onSelect(skill.name); onInteractionChange(true); }}>
                  <span className={`${isFiltered ? 'h-2 w-2' : 'h-1.5 w-1.5'} shrink-0 rounded-full bg-[var(--primary)] shadow-[0_0_0.65rem_var(--primary-glow)]`} aria-hidden="true" />{skill.name}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
