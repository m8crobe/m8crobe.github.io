import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SkillUsage } from '../types/portfolio';

type FilterOption = 'all' | SkillUsage;

/**
 * Skills 섹션
 */
export function SkillsSection() {
  const { ui, data } = useLanguage();
  const [filter, setFilter] = useState<FilterOption>('all');

  const filterOptions: { value: FilterOption; label: string }[] = [
    { value: 'all', label: ui.skills.filterAll },
    { value: 'work', label: ui.skills.filterWork },
    { value: 'project', label: ui.skills.filterProject },
    { value: 'certified', label: ui.skills.filterCertified },
    { value: 'learning', label: ui.skills.filterLearning },
  ];

  const filteredCategories = data.skills
    .map((category) => ({
      ...category,
      skills:
        filter === 'all'
          ? category.skills
          : category.skills.filter((skill) => skill.usage === filter),
    }))
    .filter((category) => category.skills.length > 0);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.skills.eyebrow}</div>
          <h2 id="skills-heading" className="section-title">
            {ui.skills.title}
          </h2>
          <p className="section-desc">{ui.skills.desc}</p>
        </div>

        <div className="skills-toolbar">
          <div className="tab-group no-print" role="tablist" aria-label={ui.skills.title}>
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={filter === opt.value}
                className={`tab-btn ${filter === opt.value ? 'is-active' : ''}`}
                onClick={() => setFilter(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="skill-legend">
            <span className="legend-item">
              <span className="legend-dot legend-dot--work" aria-hidden="true" />
              {ui.skills.filterWork}
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot--project" aria-hidden="true" />
              {ui.skills.filterProject}
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot--certified" aria-hidden="true" />
              {ui.skills.filterCertified}
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot--learning" aria-hidden="true" />
              {ui.skills.filterLearning}
            </span>
          </div>
        </div>

        {filteredCategories.length > 0 && (
          <div className="skills-table">
            {filteredCategories.map((category) => (
              <div key={category.id} className="skill-row">
                <div className="skill-row-head">
                  <h3 className="skill-row-title">{category.title}</h3>
                  <p className="skill-row-sub">{category.subtitle}</p>
                </div>

                <div className="skill-row-items">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`skill-chip skill-chip--${skill.usage}`}
                      title={ui.skills.usageDesc[skill.usage]}
                    >
                      <span
                        className={`legend-dot legend-dot--${skill.usage}`}
                        aria-hidden="true"
                      />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
