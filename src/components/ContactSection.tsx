import { Download, ExternalLink, Printer } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactSectionProps {
  onPrintPdf: () => void;
}

/**
 * Contact 섹션
 */
export function ContactSection({ onPrintPdf }: ContactSectionProps) {
  const { ui, data } = useLanguage();
  const { contact } = data.profile;
  const hasDirectContact = Boolean(contact.email || contact.githubUrl);

  return (
    <section
      id="contact"
      className={`section section--last ${hasDirectContact ? '' : 'no-print'}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.contact.eyebrow}</div>
          <h2 id="contact-heading" className="section-title">
            {hasDirectContact ? ui.contact.titleContact : ui.contact.titlePdfOnly}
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

          <div className="contact-col no-print">
            <div className="contact-label">Portfolio PDF</div>
            <div className="contact-value">{ui.contact.pdfValue}</div>
            <div
              className="contact-action"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
            >
              <button type="button" className="btn btn--navy btn--sm" onClick={onPrintPdf}>
                <Printer size={14} aria-hidden="true" />
                {ui.contact.savePdfBtn}
              </button>
              {contact.resumePdfUrl && (
                <a href={contact.resumePdfUrl} download className="btn btn--outline btn--sm">
                  <Download size={14} aria-hidden="true" />
                  {ui.contact.resumePdfBtn}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
