import { ArrowRight } from 'lucide-react';
import { additionalAiExperience, aiAutomationList } from '../data/aiAutomation';

/**
 * AI & Automation 섹션
 * - 각 사례를 문제 정의 -> 해결 방법 -> 구현 기능 -> 사용 기술 -> 결과 순서로 구성합니다.
 * - 자동화 파이프라인 처리 흐름 다이어그램 및 추가 AI 활용 경험을 포함합니다.
 */
export function AiAutomationSection() {
  return (
    <section id="ai-automation" className="section" aria-labelledby="ai-automation-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">AI &amp; Automation</div>
          <h2 id="ai-automation-heading" className="section-title">
            생성형 AI 활용 및 업무 자동화
          </h2>
          <p className="section-desc">
            업무 과정의 불편함을 직접 정의하고 생성형 AI 도구 및 자동화 환경을 활용해 구현·개선한
            경험입니다.
          </p>
        </div>

        <div className="ai-list">
          {aiAutomationList.map((item, idx) => (
            <article key={item.id} className="ai-entry">
              <div className="ai-entry-header">
                <span className="ai-entry-index">CASE {String(idx + 1).padStart(2, '0')}</span>
                <h3 className="ai-entry-title">{item.title}</h3>
                <span className="ai-entry-category">{item.category}</span>
              </div>

              <dl className="ai-spec-list">
                <div className="ai-spec-row">
                  <dt className="ai-spec-label">문제 정의</dt>
                  <dd className="ai-spec-value">
                    <p>{item.problem}</p>
                  </dd>
                </div>

                <div className="ai-spec-row">
                  <dt className="ai-spec-label">해결 방법</dt>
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
                    <dt className="ai-spec-label">처리 흐름</dt>
                    <dd className="ai-spec-value">
                      <ol className="flow-diagram" aria-label={`${item.title} 처리 흐름`}>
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
                  <dt className="ai-spec-label">구현 기능</dt>
                  <dd className="ai-spec-value">
                    <ul className="bullet-list">
                      {item.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </dd>
                </div>

                <div className="ai-spec-row">
                  <dt className="ai-spec-label">사용 기술</dt>
                  <dd className="ai-spec-value">
                    <span className="ai-tech-inline">{item.techStack.join(' · ')}</span>
                  </dd>
                </div>

                <div className="ai-spec-row ai-spec-row--result">
                  <dt className="ai-spec-label">결과</dt>
                  <dd className="ai-spec-value">
                    <p className="ai-result-text">{item.result}</p>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* 추가 AI 활용 경험 */}
        <div className="ai-extra-block">
          <h3 className="ai-extra-title">{additionalAiExperience.title}</h3>
          <ul className="bullet-list">
            {additionalAiExperience.items.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
