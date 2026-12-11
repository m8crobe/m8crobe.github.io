import { ArrowRight } from 'lucide-react';
import { manufacturingConfig } from '../data/manufacturing';

/**
 * Manufacturing Experience 섹션
 * - 개발 이전 제조 현장 실무 경험(약 3년)을 소프트웨어 개발 경력과 구분하여 소개합니다.
 */
export function ManufacturingSection() {
  return (
    <section id="manufacturing" className="section" aria-labelledby="manufacturing-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Manufacturing Experience</div>
          <h2 id="manufacturing-heading" className="section-title">
            제조 현장 실무 경험
          </h2>
          <p className="section-desc">
            소프트웨어 개발 경력과 별개로, 개발 이전 약 3년간 수행한 제조 현장 실무 경험입니다.
          </p>
        </div>

        <div className="manufacturing-layout">
          <div className="manufacturing-col">
            <div className="sub-label">{manufacturingConfig.badge}</div>
            <p className="manufacturing-intro">{manufacturingConfig.intro}</p>
            <ul className="bullet-list" aria-label="제조 현장 수행 업무">
              {manufacturingConfig.experiences.map((exp) => (
                <li key={exp}>{exp}</li>
              ))}
            </ul>
          </div>

          <div className="bridge-list" aria-label="제조 현장 경험과 IT 개발 업무의 연결">
            <div className="sub-label">제조 현장 경험과 IT 업무 이해의 연결</div>
            {manufacturingConfig.domainBridges.map((bridge) => (
              <article key={bridge.fieldExperience} className="bridge-row">
                <div>
                  <span className="bridge-label">제조 현장 경험</span>
                  <p className="bridge-text">{bridge.fieldExperience}</p>
                </div>
                <div className="bridge-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </div>
                <div>
                  <span className="bridge-label bridge-label--it">IT 업무 시스템 이해</span>
                  <p className="bridge-text">{bridge.itContext}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
