import { ExternalLink, Mail, Printer } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  onPrintPdf: () => void;
}

/**
 * Home(Hero) 섹션
 */
export function HeroSection({ onPrintPdf }: HeroSectionProps) {
  const { ui, data } = useLanguage();
  const {
    name,
    englishName,
    roleTitle,
    targetDomains,
    headline,
    careerHighlights,
    coreTechStack,
    contact,
  } = data.profile;

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-domains">{targetDomains.join('  ·  ')}</p>

            {name ? (
              <>
                <div className="hero-name-row">
                  <h1 id="hero-heading" className="hero-name">
                    {name}
                  </h1>
                  {englishName && <span className="hero-english-name">{englishName}</span>}
                </div>
                <p className="hero-role">{roleTitle}</p>
              </>
            ) : (
              <h1 id="hero-heading" className="hero-name" style={{ marginBottom: '18px' }}>
                {roleTitle}
              </h1>
            )}

            {(contact.email || contact.githubUrl) && (
              <p className="hero-contact-inline print-only-inline">
                {[contact.email, contact.githubLabel || contact.githubUrl]
                  .filter(Boolean)
                  .join('  ·  ')}
              </p>
            )}

            <p className="hero-headline">{headline}</p>

            <div className="hero-stack-block">
              <div className="hero-stack-label">{ui.hero.coreTechLabel}</div>
              <p className="hero-stack-inline">{coreTechStack.join('  /  ')}</p>
            </div>

            <div className="hero-actions no-print">
              <button type="button" className="btn btn--navy" onClick={onPrintPdf}>
                <Printer size={15} aria-hidden="true" />
                {ui.hero.savePdfBtn}
              </button>

              <a href="#career" className="btn btn--outline">
                {ui.hero.viewCareerBtn}
              </a>

              {contact.githubUrl && (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  GitHub
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}

              {contact.email && (
                <a href={`mailto:${contact.email}`} className="btn btn--outline">
                  <Mail size={14} aria-hidden="true" />
                  {ui.hero.emailBtn}
                </a>
              )}
            </div>
          </div>

          <aside className="summary-panel" aria-label={ui.hero.summarySub}>
            <div className="summary-panel-title">
              <span>{ui.hero.summaryTitle}</span>
              <span className="summary-panel-sub">{ui.hero.summarySub}</span>
            </div>

            <dl className="summary-list">
              {careerHighlights.map((item) => (
                <div key={item.label} className="summary-item">
                  <dt className="summary-label">{item.label}</dt>
                  <dd className="summary-body">
                    <strong className="summary-value">{item.value}</strong>
                    {item.detail && <span className="summary-detail">{item.detail}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
