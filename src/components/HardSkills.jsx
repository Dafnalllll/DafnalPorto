import { useState } from 'react';
import { categories, skills } from './skills/skillsData';
import { projectsData } from '../data/projectsData';
import SkillDetail from './skills/SkillDetail';
import SkillFilters from './skills/SkillFilters';
import SkillsNetwork from './skills/SkillsNetwork';
import SkillsOrbit from './skills/SkillsOrbit';
import SkillModeToggle from './skills/SkillModeToggle';

export default function HardSkills({ t, lang }) {
  const [selected, setSelected] = useState('React');
  const [selectedOrbitSkill, setSelectedOrbitSkill] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(projectsData[0]?.id);
  const [mode, setMode] = useState('network');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isInteracting, setIsInteracting] = useState(false);
  const copy = t.skills;
  const selectedSkill = mode === 'network'
    ? skills.find((skill) => skill.name === selected) || skills[0]
    : skills.find((skill) => skill.name === selectedOrbitSkill);
  const visibleCategories = activeCategory === 'all' ? categories : [activeCategory];

  const chooseCategory = (category) => {
    setActiveCategory(category);
    if (category !== 'all') setSelected(skills.find((skill) => skill.group === category)?.name || selected);
    const nextCategories = category === 'all' ? categories : [category];
    setSelectedOrbitSkill(skills.find((skill) => nextCategories.includes(skill.group) && skill.projects.includes(selectedProjectId))?.name || null);
    setIsInteracting(false);
  };

  return (
    <section id="skills" className="relative bg-[radial-gradient(ellipse_at_50%_45%,var(--primary-bg),transparent_62%)] px-6 py-24 text-[var(--text-main)]" aria-labelledby="skills-title">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <header className="space-y-3">
          <div className="section-heading__top">
            <span className="section-heading__eyebrow"><span className="section-heading__marker" aria-hidden="true" />// SEC.03 — {copy.eyebrow}</span>
            <span className="section-heading__meta">{skills.length} {copy.nodes}</span>
          </div>
          <h2 id="skills-title" className="section-heading__title">{copy.title}</h2>
          <p className="section-heading__description">{copy.description}</p>
        </header>

        <div className={`grid gap-4 ${activeCategory === 'all' ? '' : 'lg:grid-cols-[minmax(0,1.5fr)_minmax(20rem,1fr)] lg:items-center'}`}>
          <div className={`flex flex-col gap-4 ${activeCategory === 'all' ? '' : 'lg:col-span-2'} sm:flex-row sm:items-center sm:justify-between`}>
            <SkillFilters categories={categories} activeCategory={activeCategory} copy={copy} onSelect={chooseCategory} />
            <SkillModeToggle mode={mode} onChange={setMode} copy={copy} />
          </div>
          <div className={activeCategory === 'all' ? '' : 'lg:col-start-1 lg:row-start-2'}>
            {mode === 'network' ? <SkillsNetwork skills={skills} categories={visibleCategories} isFiltered={activeCategory !== 'all'} copy={copy} selectedSkill={selectedSkill} selected={selected} isInteracting={isInteracting} onSelect={setSelected} onInteractionChange={setIsInteracting} /> : <SkillsOrbit projects={projectsData} skills={skills} categories={visibleCategories} selectedProjectId={selectedProjectId} selectedSkill={selectedSkill} copy={copy} onProjectSelect={(id) => { setSelectedProjectId(id); setSelectedOrbitSkill(skills.find((skill) => visibleCategories.includes(skill.group) && skill.projects.includes(id))?.name || null); }} onSkillSelect={(name) => { setSelectedOrbitSkill(name); setIsInteracting(true); }} onInteractionChange={setIsInteracting} />}
          </div>
          {isInteracting && selectedSkill && <div className={activeCategory === 'all' ? '' : 'lg:col-start-2 lg:row-start-2'}><SkillDetail skill={selectedSkill} lang={lang} copy={copy} /></div>}
        </div>
      </div>
    </section>
  );
}
