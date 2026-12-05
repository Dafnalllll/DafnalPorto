import { projectsData } from '../../data/projectsData';

export default function SkillDetail({ skill, lang, copy }) {
  const scrollToProjects = (event) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('projects')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    window.history.pushState(null, '', '#projects');
  };

  return (
    <article className="grid gap-4 rounded-2xl border border-[var(--primary-border)] bg-[var(--surface-main)] p-5 font-mono shadow-[0_0_1.5rem_var(--primary-bg)] sm:grid-cols-[1.5fr_1fr] sm:gap-8 sm:p-6" aria-live="polite">
      <div>
        <p className="mb-3 font-mono text-[0.67rem] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">{copy.selected}</p>
        <h3 className="mb-2 text-xl font-bold text-[var(--text-main)]">{skill.name}</h3>
        <p className="max-w-2xl text-sm leading-7 text-[var(--text-muted)]">{skill.detail[lang] || skill.detail.en}</p>
      </div>
      <div className="flex flex-col items-start gap-2">
        <p className="mb-1 font-mono text-[0.67rem] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">{copy.relatedProjects}</p>
        {skill.projects.length ? skill.projects.map((id) => {
          const project = projectsData.find((item) => item.id === id);
          return <a key={id} href="#projects" onClick={scrollToProjects} className="text-sm text-[var(--primary)] hover:underline">{project?.title}<span aria-hidden="true"> ↗</span></a>;
        }) : <span className="text-sm text-[var(--primary)]">{copy.profileSource}</span>}
      </div>
    </article>
  );
}
