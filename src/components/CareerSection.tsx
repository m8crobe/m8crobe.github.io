import { careerList } from '../data/career';

/**
 * Career 섹션 (2단 클린 타임라인)
 * - 왼쪽 세로선 장식 없이, 좌측 기간 컬럼과 우측 프로젝트 내용 컬럼으로 정돈된 타임라인을 구성합니다.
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

                <ul className="bullet-list" aria-label={`${item.projectName} 주요 업무`}>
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
