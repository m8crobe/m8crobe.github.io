import { aboutConfig } from '../data/about';

/**
 * About Me 섹션
 * - 첫 페이지 Summary와의 중복을 줄이고 실제 경험과 확장 방향을 간결하게 전달합니다.
 */
export function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">About</div>
          <h2 id="about-heading" className="section-title">
            경력 개요 및 핵심 역량
          </h2>
        </div>

        <p className="about-lead">{aboutConfig.leadParagraph}</p>

        <div className="about-grid">
          {aboutConfig.points.map((point, index) => (
            <article key={point.id} className="about-item">
              <div className="about-item-num">{String(index + 1).padStart(2, '0')}</div>
              <h3 className="about-item-title">{point.title}</h3>
              <p className="about-item-desc">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
