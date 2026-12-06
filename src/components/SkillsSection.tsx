import { useState } from 'react';
import { Code2, Database, Figma, GitBranch } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  TECHNICAL_SKILLS,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';
import { filterSkillsByCategory } from '../utils/validation';

function SkillMark({ skill }: { skill: SkillItem }) {
  const [imgError, setImgError] = useState(false);

  if (skill.logoSrc && !imgError) {
    return (
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${
          skill.logoDarkBg
            ? 'border-zinc-900 bg-black p-0.5'
            : 'border-zinc-200 bg-white p-1.5'
        }`}
      >
        <img
          src={skill.logoSrc}
          alt={skill.logoAlt ?? `${skill.name} logo`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const iconClass = 'h-5 w-5 text-[#1E3A8A]';
  let icon = <Code2 className={iconClass} aria-hidden="true" />;
  if (skill.id === 'mysql') icon = <Database className={iconClass} aria-hidden="true" />;
  if (skill.id === 'github') icon = <GitBranch className={iconClass} aria-hidden="true" />;
  if (skill.id === 'figma') icon = <Figma className={iconClass} aria-hidden="true" />;

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-[#F8FAFC]">
      {icon}
    </div>
  );
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const visibleSkills = filterSkillsByCategory(TECHNICAL_SKILLS, selectedCategory);

  return (
    <section id="skills" className="border-b border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#1E3A8A]">
              02. Technical Skills
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 text-balance sm:text-3xl">
              Languages, web fundamentals, and tools.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600">
              Technologies and development tools actively used across academic coursework and
              application building.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="grid w-full grid-cols-2 gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-center text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="skills-grid"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex items-start gap-4 rounded-xl border border-zinc-200/90 bg-white p-5 transition-colors duration-150 hover:border-zinc-300"
            >
              <SkillMark skill={skill} />
              <div className="min-w-0">
                <p className="text-xs text-zinc-500">{skill.categoryLabel}</p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-zinc-950">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{skill.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
