import { certificationList, educationList } from '../data/education';

/**
 * Education & Certifications 섹션
 * - 불필요한 박스 테두리 없이 깔끔한 2열 문서형 리스트로 정리합니다.
 */
export function EducationCertSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Education &amp; Certifications</div>
          <h2 id="education-heading" className="section-title">
            학력 및 자격증
          </h2>
        </div>

        <div className="edu-cert-grid">
          <div className="edu-group">
            <h3 className="group-heading">학력 (Education)</h3>
            <ul className="clean-list">
              {educationList.map((edu) => (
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
            <h3 className="group-heading">자격증 (Certifications)</h3>
            <ul className="clean-list">
              {certificationList.map((cert) => (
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
