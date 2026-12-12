import { Download, ExternalLink } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Contact 섹션
 * - 등록된 이메일, GitHub, 별도 이력서 PDF 링크가 있을 때만 표시합니다.
 */
export function ContactSection() {
  const { ui, data } = useLanguage();
  const { contact } = data.profile;
  const hasDirectContact = Boolean(contact.email || contact.githubUrl || contact.resumePdfUrl);

  if (!hasDirectContact) {
    return null;
  }

  return (
    <section id="contact" className="section section--last" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.contact.eyebrow}</div>
          <h2 id="contact-heading" className="section-title">
            {ui.contact.titleContact}
          </h2>
        </div>

        <div className="contact-grid">
          {contact.email && (
            <div className="contact-col">
              <div className="contact-label">Email</div>
              <div className="contact-value">{contact.email}</div>
              <div className="contact-action no-print">
                <a href={`mailto:${contact.email}`} className="text-link">
                  {ui.contact.sendEmail}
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
                  {ui.contact.openProfile}
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {contact.resumePdfUrl && (
            <div className="contact-col no-print">
              <div className="contact-label">Resume PDF</div>
              <div className="contact-action">
                <a href={contact.resumePdfUrl} download className="btn btn--outline btn--sm">
                  <Download size={14} aria-hidden="true" />
                  {ui.contact.resumePdfBtn}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
