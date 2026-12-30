import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ArchitectureDiagram } from './ArchitectureDiagram';

/**
 * Career 섹션 (2단 클린 타임라인)
 */
export function CareerSection() {
  const { ui, data } = useLanguage();

  return (
    <section id="career" className="section" aria-labelledby="career-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.career.eyebrow}</div>
          <h2 id="career-heading" className="section-title">
            {ui.career.title}
          </h2>
          <p className="section-desc">{ui.career.desc}</p>
        </div>

        <div className="career-list">
          {data.career.map((item) => (
            <article
              key={item.id}
              className={
                item.architectureDiagram ? 'career-row career-row--has-arch' : 'career-row'
              }
            >
              <div className="career-meta-col">
                <div className="career-period">{item.period}</div>
                <div className="career-domain">{item.domain}</div>
              </div>

              <div className="career-content-col">
                <h3 className="career-title">{item.projectName}</h3>
                <p className="career-summary">{item.summary}</p>

                {item.roleDetails && (
                  <div className="career-role-section" aria-label={ui.career.roleLabel}>
                    <div className="career-role-header">
                      <span className="career-role-label">{ui.career.roleLabel}</span>
                      <strong className="career-role-highlight">{item.roleDetails.role}</strong>
                    </div>

                    <div className="career-role-block">
                      <div className="career-role-sublabel">{ui.career.scopeLabel}</div>
                      <ul className="bullet-list career-scope-list">
                        {item.roleDetails.scopes.map((scope) => (
                          <li key={scope}>{scope}</li>
                        ))}
                      </ul>
                    </div>

                    {item.roleDetails.workflowSteps && item.roleDetails.workflowSteps.length > 0 && (
                      <div className="career-role-block">
                        <div className="career-role-sublabel">{ui.career.workflowLabel}</div>
                        <ol
                          className="flow-diagram flow-diagram--compact"
                          aria-label={ui.career.workflowLabel}
                        >
                          {item.roleDetails.workflowSteps.map((step, idx) => (
                            <li key={step} className="flow-step-group">
                              <span className="flow-node flow-node--compact">{step}</span>
                              {idx < item.roleDetails!.workflowSteps!.length - 1 && (
                                <ArrowRight
                                  size={13}
                                  className="flow-arrow"
                                  aria-hidden="true"
                                />
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                )}

                {item.architectureDiagram && (
                  <div className="career-arch-wrap">
                    <ArchitectureDiagram diagram={item.architectureDiagram} compact />
                  </div>
                )}

                {item.achievements && item.achievements.length > 0 && (
                  <div className="career-achievements">
                    <div className="career-tasks-label">
                      {ui.career.achievementsLabel || '핵심 성과'}
                    </div>
                    <div className="career-ach-list">
                      {item.achievements.map((ach) => (
                        <div key={ach.title} className="career-ach-item">
                          <div className="career-ach-title">{ach.title}</div>
                          <dl className="career-ach-grid">
                            <div className="career-ach-row">
                              <dt className="career-ach-label">
                                {ui.career.problemLabel || '문제'}
                              </dt>
                              <dd className="career-ach-text">{ach.problem}</dd>
                            </div>
                            <div className="career-ach-row">
                              <dt className="career-ach-label">
                                {ui.career.actionLabel || '조치'}
                              </dt>
                              <dd className="career-ach-text">{ach.action}</dd>
                            </div>
                            <div className="career-ach-row">
                              <dt className="career-ach-label career-ach-label--result">
                                {ui.career.resultLabel || '결과'}
                              </dt>
                              <dd className="career-ach-text career-ach-text--result">
                                {ach.result}
                              </dd>
                            </div>
                          </dl>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {item.roleDetails && <div className="career-tasks-label">{ui.career.tasksLabel}</div>}
                <ul className="bullet-list">
                  {item.responsibilities.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>

                <div className="meta-tech-line">{item.techTags.join(' · ')}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
