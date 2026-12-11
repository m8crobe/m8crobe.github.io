import { ArrowRight } from 'lucide-react';
import { careerList } from '../data/career';

/**
 * Career 섹션 (2단 클린 타임라인)
 * - 프로젝트별 기간·도메인·담당 역할·수행 범위·업무 수행 흐름·주요 수행 업무·활용 기술을 표시합니다.
 */
export function CareerSection() {
  return (
    <section id="career" className="section" aria-labelledby="career-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Career</div>
          <h2 id="career-heading" className="section-title">
            소프트웨어 개발 경력
          </h2>
          <p className="section-desc">
            2023년 9월부터 Java 기반 SI 개발자로 근무하며 수행한 주요 기업 업무 시스템 개발·개선
            프로젝트입니다.
          </p>
        </div>

        <div className="career-list">
          {careerList.map((item) => (
            <article key={item.id} className="career-row">
              <div className="career-meta-col">
                <div className="career-period">{item.period}</div>
                <div className="career-domain">{item.domain}</div>
              </div>

              <div className="career-content-col">
                <h3 className="career-title">{item.projectName}</h3>
                <p className="career-summary">{item.summary}</p>

                {item.roleDetails && (
                  <div className="career-role-section" aria-label="담당 역할 및 수행 범위">
                    <div className="career-role-header">
                      <span className="career-role-label">담당 역할</span>
                      <strong className="career-role-highlight">{item.roleDetails.role}</strong>
                    </div>

                    <div className="career-role-block">
                      <div className="career-role-sublabel">수행 범위</div>
                      <ul className="bullet-list career-scope-list">
                        {item.roleDetails.scopes.map((scope) => (
                          <li key={scope}>{scope}</li>
                        ))}
                      </ul>
                    </div>

                    {item.roleDetails.workflowSteps && item.roleDetails.workflowSteps.length > 0 && (
                      <div className="career-role-block">
                        <div className="career-role-sublabel">업무 수행 흐름</div>
                        <ol
                          className="flow-diagram flow-diagram--compact"
                          aria-label={`${item.projectName} 업무 수행 흐름`}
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

                {item.roleDetails && <div className="career-tasks-label">주요 개발 내용</div>}
                <ul className="bullet-list" aria-label={`${item.projectName} 주요 개발 내용`}>
                  {item.responsibilities.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>

                <div className="meta-tech-line" aria-label="활용 기술 및 업무 영역">
                  {item.techTags.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
