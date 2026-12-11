import { ExternalLink, Mail, Printer } from 'lucide-react';
import { profileConfig } from '../data/profile';

interface HeroSectionProps {
  onPrintPdf: () => void;
}

/**
 * Home(Hero) 섹션
 * - 지원자 이름이 설정되어 있으면 첫 페이지에 표시하며, 등록된 연락처만 노출합니다.
 */
export function HeroSection({ onPrintPdf }: HeroSectionProps) {
  const {
    name,
    englishName,
    roleTitle,
    targetDomains,
    headline,
    careerHighlights,
    coreTechStack,
    contact,
  } = profileConfig;

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-domains" aria-label="관심 및 확장 분야">
              {targetDomains.join('  ·  ')}
            </p>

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
              <div className="hero-stack-label">주요 기술 스택</div>
              <p className="hero-stack-inline">{coreTechStack.join('  /  ')}</p>
            </div>

            <div className="hero-actions no-print">
              <button type="button" className="btn btn--navy" onClick={onPrintPdf}>
                <Printer size={15} aria-hidden="true" />
                PDF 포트폴리오 저장
              </button>

              <a href="#career" className="btn btn--outline">
                주요 개발 경력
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
                  이메일
                </a>
              )}
            </div>
          </div>

          <aside className="summary-panel" aria-label="경력 요약">
            <div className="summary-panel-title">
              <span>Summary</span>
              <span className="summary-panel-sub">핵심 요약</span>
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
