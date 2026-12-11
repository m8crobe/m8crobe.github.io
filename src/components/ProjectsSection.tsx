import { useEffect, useState } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { projectsList } from '../data/projects';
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
            aria-label="프로젝트 상세 창 닫기"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">프로젝트 소개</h4>
          <p className="modal-text">{project.summary}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">해결하고자 한 문제</h4>
          <p className="modal-text">{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">주요 기능</h4>
          <ul className="bullet-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">기술 스택</h4>
          <p className="meta-tech-line" style={{ marginTop: 0 }}>
            {project.techStack.join(' · ')}
          </p>
        </div>

        <div className="modal-section">
          <h4 className="modal-section-title">시스템 아키텍처</h4>
          <p className="modal-text">{project.architecture.description}</p>
          {project.architecture.diagramImage && (
            <figure className="screenshot-figure" style={{ marginTop: '12px' }}>
              <img
                src={project.architecture.diagramImage}
                alt={`${project.title} 시스템 아키텍처`}
              />
            </figure>
          )}
        </div>

        {project.screenshots.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">구현 화면</h4>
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
            <h4 className="modal-section-title">기술적 문제 및 해결 과정</h4>
            {project.troubleshooting.map((item, index) => (
              <div key={index} className="troubleshooting-item">
                <p className="modal-text" style={{ fontWeight: 700, marginBottom: '4px' }}>
                  문제: {item.issue}
                </p>
                <p className="modal-text">해결: {item.resolution}</p>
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
              GitHub 저장소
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
              서비스 시연 링크
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Projects 섹션
 * - 등록된 개인 프로젝트가 없으면 섹션 전체를 렌더링하지 않습니다.
 * - 프로젝트 데이터를 추가하면 자동으로 섹션과 상세 보기가 표시됩니다.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  if (projectsList.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Projects</div>
          <h2 id="projects-heading" className="section-title">
            개인 프로젝트
          </h2>
        </div>

        <div className="projects-list">
          {projectsList.map((project) => (
            <article key={project.id} className="project-row">
              <div className="project-meta-col">
                <div className="project-period">{project.period}</div>
              </div>

              <div className="project-content-col">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="meta-tech-line">{project.techStack.join(' · ')}</div>

                <div className="project-actions no-print">
                  <button
                    type="button"
                    className="btn btn--navy btn--sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    상세 내용 보기
                  </button>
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
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline btn--sm"
                    >
                      시연 링크
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
