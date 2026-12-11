import { useState } from 'react';
import { skillCategories, skillUsageMeta } from '../data/skills';
import type { SkillUsage } from '../types/portfolio';

type FilterOption = 'all' | SkillUsage;

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'work', label: '실무 활용' },
  { value: 'project', label: '개인 프로젝트 활용' },
  { value: 'learning', label: '개인 학습' },
];

/**
 * Skills 섹션
 * - 숙련도 퍼센트나 별점 없이 실무 활용, 개인 프로젝트 활용, 개인 학습 기술로 구분하여 표시합니다.
 */
export function SkillsSection() {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredCategories = skillCategories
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
          <div className="section-eyebrow">Skills</div>
          <h2 id="skills-heading" className="section-title">
            기술 역량 및 개발 환경
          </h2>
          <p className="section-desc">
            실무 프로젝트 활용 기술, 개인 프로젝트 활용 기술, 개인 학습 기술로 구분하여 정리했습니다.
          </p>
        </div>

        <div className="skills-toolbar">
          <div className="tab-group no-print" role="tablist" aria-label="기술 활용 구분 필터">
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

          <div className="skill-legend" aria-label="기술 구분 범례">
            <span className="legend-item">
              <span className="legend-dot legend-dot--work" aria-hidden="true" />
              실무 활용
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot--project" aria-hidden="true" />
              개인 프로젝트 활용
            </span>
            <span className="legend-item">
              <span className="legend-dot legend-dot--learning" aria-hidden="true" />
              개인 학습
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
                      title={skillUsageMeta[skill.usage].description}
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
