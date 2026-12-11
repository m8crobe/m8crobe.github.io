import { useLanguage } from '../i18n/LanguageContext';

/**
 * Education & Certifications 섹션
 */
export function EducationCertSection() {
  const { ui, data } = useLanguage();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.education.eyebrow}</div>
          <h2 id="education-heading" className="section-title">
            {ui.education.title}
          </h2>
        </div>

        <div className="edu-cert-grid">
          <div className="edu-group">
            <h3 className="group-heading">{ui.education.eduHeading}</h3>
            <ul className="clean-list">
              {data.education.map((edu) => (
                <li key={edu.id} className="clean-list-row">
                  <div>
                    <div className="clean-row-primary">{edu.school}</div>
                    <div className="clean-row-secondary">{edu.major}</div>
                  </div>
                  <span className="status-text">{edu.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="edu-group">
            <h3 className="group-heading">{ui.education.certHeading}</h3>
            <ul className="clean-list">
              {data.certifications.map((cert) => (
                <li key={cert.id} className="clean-list-row">
                  <span className="clean-row-primary">{cert.name}</span>
                  <span className="clean-row-meta">{cert.category}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
