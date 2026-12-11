import { useEffect, useState } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트 상세 보기 모달
 */
function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const { ui } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-period">{project.period}</span>
            <h3 id="project-modal-title" className="project-title" style={{ marginTop: '4px' }}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="btn btn--ghost-icon"
            onClick={onClose}
            aria-label={ui.projects.closeModalAria}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.summaryHeading}</h4>
          <p className="modal-text">{project.summary}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.problemHeading}</h4>
          <p className="modal-text">{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.featuresHeading}</h4>
          <ul className="bullet-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.techHeading}</h4>
          <p className="meta-tech-line" style={{ marginTop: 0 }}>
            {project.techStack.join(' · ')}
          </p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.architectureHeading}</h4>
          <p className="modal-text">{project.architecture.description}</p>
          {project.architecture.diagramImage && (
            <figure className="screenshot-figure" style={{ marginTop: '12px' }}>
              <img
                src={project.architecture.diagramImage}
                alt={`${project.title} ${ui.projects.architectureHeading}`}
              />
            </figure>
          )}
        </div>

        {project.screenshots.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">{ui.projects.screenshotsHeading}</h4>
            <div className="screenshot-grid">
              {project.screenshots.map((shot) => (
                <figure key={shot.src} className="screenshot-figure">
                  <img src={shot.src} alt={shot.alt} />
                  {shot.caption && <figcaption>{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        )}

        {project.troubleshooting.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">{ui.projects.troubleshootingHeading}</h4>
            {project.troubleshooting.map((item, index) => (
              <div key={index} className="troubleshooting-item">
                <p className="modal-text" style={{ fontWeight: 700, marginBottom: '4px' }}>
                  {ui.projects.issuePrefix}: {item.issue}
                </p>
                <p className="modal-text">
                  {ui.projects.resolutionPrefix}: {item.resolution}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="project-actions">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
            >
              {ui.projects.githubModalBtn}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--navy btn--sm"
            >
              <Globe size={14} aria-hidden="true" />
              {ui.projects.demoModalBtn}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Projects 섹션
 */
export function ProjectsSection() {
  const { ui, data } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  if (data.projects.length === 0) {
    return null;
  }

  const selectedProject = selectedProjectId
    ? data.projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{ui.projects.eyebrow}</div>
          <h2 id="projects-heading" className="section-title">
            {ui.projects.title}
          </h2>
          <p className="section-desc">{ui.projects.desc}</p>
        </div>

        <div className="projects-list">
          {data.projects.map((project) => {
            const coverShot = project.screenshots[0];
            return (
              <article key={project.id} className="project-row">
                <div className="project-meta-col">
                  <div className="project-period">{project.period}</div>
                  {coverShot && (
                    <figure className="project-thumb">
                      <img src={coverShot.src} alt={coverShot.alt} loading="lazy" />
                    </figure>
                  )}
                  {(project.githubUrl || project.demoUrl) && (
                    <div className="project-print-links print-only-block">
                      {project.demoUrl && <div>Demo: {project.demoUrl}</div>}
                      {project.githubUrl && <div>GitHub: {project.githubUrl}</div>}
                    </div>
                  )}
                </div>

                <div className="project-content-col">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-inline-block">
                    <div className="project-sub-heading">{ui.projects.problemHeading}</div>
                    <p className="project-sub-text">{project.problem}</p>
                  </div>

                  <div className="project-inline-block">
                    <div className="project-sub-heading">{ui.projects.featuresHeading}</div>
                    <ul className="bullet-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-inline-block print-only-block">
                    <div className="project-sub-heading">{ui.projects.architectureHeading}</div>
                    <p className="project-sub-text">{project.architecture.description}</p>
                  </div>

                  {project.troubleshooting.length > 0 && (
                    <div className="project-inline-block print-only-block">
                      <div className="project-sub-heading">{ui.projects.troubleshootingHeading}</div>
                      <ul className="bullet-list">
                        {project.troubleshooting.map((item, idx) => (
                          <li key={idx}>
                            <strong>{item.issue}</strong> — {item.resolution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="meta-tech-line">{project.techStack.join(' · ')}</div>

                  <div className="project-actions no-print">
                    <button
                      type="button"
                      className="btn btn--navy btn--sm"
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      {ui.projects.viewDetailBtn}
                    </button>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <Globe size={14} aria-hidden="true" />
                        {ui.projects.demoBtn}
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        GitHub
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
        />
      )}
    </section>
  );
}
