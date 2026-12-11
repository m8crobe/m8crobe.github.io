import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * AI & Automation 섹션
 */
export function AiAutomationSection() {
  const { ui, data } = useLanguage();

  return (
    <section id="ai-automation" className="section" aria-labelledby="ai-automation-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.ai.eyebrow}</div>
          <h2 id="ai-automation-heading" className="section-title">
            {ui.ai.title}
          </h2>
          <p className="section-desc">{ui.ai.desc}</p>
        </div>

        <div className="ai-list">
          {data.aiAutomation.map((item, idx) => (
            <article key={item.id} className="ai-entry">
              <div className="ai-entry-header">
                <span className="ai-entry-index">CASE {String(idx + 1).padStart(2, '0')}</span>
                <h3 className="ai-entry-title">{item.title}</h3>
                <span className="ai-entry-category">{item.category}</span>
              </div>

              <dl className="ai-spec-list">
                <div className="ai-spec-row">
                  <dt className="ai-spec-label">{ui.ai.problemLabel}</dt>
                  <dd className="ai-spec-value">
                    <p>{item.problem}</p>
                  </dd>
                </div>

                <div className="ai-spec-row">
                  <dt className="ai-spec-label">{ui.ai.solutionLabel}</dt>
                  <dd className="ai-spec-value">
                    <ul className="bullet-list">
                      {item.solution.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </dd>
                </div>

                {item.flowSteps && item.flowSteps.length > 0 && (
                  <div className="ai-spec-row">
                    <dt className="ai-spec-label">{ui.ai.flowLabel}</dt>
                    <dd className="ai-spec-value">
                      <ol className="flow-diagram" aria-label={ui.ai.flowLabel}>
                        {item.flowSteps.map((step, stepIdx) => (
                          <li key={step} className="flow-step-group">
                            <span className="flow-node">{step}</span>
                            {stepIdx < item.flowSteps!.length - 1 && (
                              <ArrowRight
                                size={14}
                                className="flow-arrow"
                                aria-hidden="true"
                              />
                            )}
                          </li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                )}

                <div className="ai-spec-row">
                  <dt className="ai-spec-label">{ui.ai.featuresLabel}</dt>
                  <dd className="ai-spec-value">
                    <ul className="bullet-list">
                      {item.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </dd>
                </div>

                <div className="ai-spec-row">
                  <dt className="ai-spec-label">{ui.ai.techLabel}</dt>
                  <dd className="ai-spec-value">
                    <span className="ai-tech-inline">{item.techStack.join(' · ')}</span>
                  </dd>
                </div>

                <div className="ai-spec-row ai-spec-row--result">
                  <dt className="ai-spec-label">{ui.ai.resultLabel}</dt>
                  <dd className="ai-spec-value">
                    <p className="ai-result-text">{item.result}</p>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="ai-extra-block">
          <h3 className="ai-extra-title">{data.additionalAi.title}</h3>
          <ul className="bullet-list">
            {data.additionalAi.items.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
