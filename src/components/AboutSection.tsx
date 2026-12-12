import { useLanguage } from '../i18n/LanguageContext';

/**
 * About Me 섹션
 */
export function AboutSection() {
  const { ui, data } = useLanguage();

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.about.eyebrow}</div>
          <h2 id="about-heading" className="section-title">
            {ui.about.title}
          </h2>
        </div>

        <div className="about-lead-group">
          <p className="about-lead">{data.about.leadParagraph}</p>
          {data.about.secondaryParagraph && (
            <p className="about-lead about-lead--secondary">{data.about.secondaryParagraph}</p>
          )}
        </div>

        <div className="about-grid">
          {data.about.points.map((point, index) => (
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
