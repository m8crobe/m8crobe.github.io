import { Download, ExternalLink, Printer } from 'lucide-react';
import { profileConfig } from '../data/profile';

interface ContactSectionProps {
  onPrintPdf: () => void;
}

/**
 * Contact 섹션
 * - 불필요한 꼬릿글(Footer) 없이 등록된 연락처와 웹 전용 PDF 저장 기능만 깔끔하게 표시합니다.
 * - PDF 출력 시에는 실제 등록된 연락처만 표시하며, 웹 전용 버튼은 제외합니다.
 */
export function ContactSection({ onPrintPdf }: ContactSectionProps) {
  const { contact } = profileConfig;
  const hasDirectContact = Boolean(contact.email || contact.githubUrl);

  return (
    <section
      id="contact"
      className={`section section--last ${hasDirectContact ? '' : 'no-print'}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Contact</div>
          <h2 id="contact-heading" className="section-title">
            {hasDirectContact ? '연락처' : '포트폴리오 PDF 저장'}
          </h2>
        </div>

        <div className="contact-grid">
          {contact.email && (
            <div className="contact-col">
              <div className="contact-label">Email</div>
              <div className="contact-value">{contact.email}</div>
              <div className="contact-action no-print">
                <a href={`mailto:${contact.email}`} className="text-link">
                  이메일 보내기 →
                </a>
              </div>
            </div>
          )}

          {contact.githubUrl && (
            <div className="contact-col">
              <div className="contact-label">GitHub</div>
              <div className="contact-value">{contact.githubLabel || contact.githubUrl}</div>
              <div className="contact-action no-print">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  프로필 열기
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* 웹사이트 전용 PDF 저장 및 이력서 다운로드 영역 (PDF 인쇄물에서는 제외) */}
          <div className="contact-col no-print">
            <div className="contact-label">Portfolio PDF</div>
            <div className="contact-value">채용 지원용 A4 PDF 출력</div>
            <div
              className="contact-action"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
            >
              <button type="button" className="btn btn--navy btn--sm" onClick={onPrintPdf}>
                <Printer size={14} aria-hidden="true" />
                PDF 포트폴리오 저장
              </button>
              {contact.resumePdfUrl && (
                <a href={contact.resumePdfUrl} download className="btn btn--outline btn--sm">
                  <Download size={14} aria-hidden="true" />
                  이력서 PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
