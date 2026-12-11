import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Manufacturing Experience 섹션
 */
export function ManufacturingSection() {
  const { ui, data } = useLanguage();
  const { badge, intro, experiences, domainBridges } = data.manufacturing;

  return (
    <section id="manufacturing" className="section" aria-labelledby="manufacturing-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.manufacturing.eyebrow}</div>
          <h2 id="manufacturing-heading" className="section-title">
            {ui.manufacturing.title}
          </h2>
          <p className="section-desc">{ui.manufacturing.desc}</p>
        </div>

        <div className="manufacturing-layout">
          <div className="manufacturing-col">
            <div className="sub-label">{badge}</div>
            <p className="manufacturing-intro">{intro}</p>
            <ul className="bullet-list">
              {experiences.map((exp) => (
                <li key={exp}>{exp}</li>
              ))}
            </ul>
          </div>

          <div className="bridge-list">
            <div className="sub-label">{ui.manufacturing.bridgeHeading}</div>
            {domainBridges.map((bridge) => (
              <article key={bridge.fieldExperience} className="bridge-row">
                <div>
                  <span className="bridge-label">{ui.manufacturing.fieldLabel}</span>
                  <p className="bridge-text">{bridge.fieldExperience}</p>
                </div>
                <div className="bridge-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </div>
                <div>
                  <span className="bridge-label bridge-label--it">{ui.manufacturing.itLabel}</span>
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
