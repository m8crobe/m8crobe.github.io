import { useEffect, useState } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { projectsList } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트 상세 보기 모달
 * - 11개 표준 항목 전체를 상세히 표시합니다.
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
 * - 웹에서는 썸네일 + 핵심 요약 + 상세 모달을, PDF 인쇄 시에는 상세 항목 전체를 출력합니다.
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
          <p className="section-desc">
            직접 요구사항과 구현 방향을 설계하고 테스트·배포까지 완료한 개인 프로젝트입니다.
          </p>
        </div>

        <div className="projects-list">
          {projectsList.map((project) => {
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
                    <div className="project-sub-heading">해결하고자 한 문제</div>
                    <p className="project-sub-text">{project.problem}</p>
                  </div>

                  <div className="project-inline-block">
                    <div className="project-sub-heading">주요 기능</div>
                    <ul className="bullet-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  {/* PDF 인쇄 시 모달을 열 수 없으므로 아키텍처 및 트러블슈팅을 본문에 함께 출력 */}
                  <div className="project-inline-block print-only-block">
                    <div className="project-sub-heading">시스템 아키텍처</div>
                    <p className="project-sub-text">{project.architecture.description}</p>
                  </div>

                  {project.troubleshooting.length > 0 && (
                    <div className="project-inline-block print-only-block">
                      <div className="project-sub-heading">기술적 문제 및 해결 과정</div>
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
                      onClick={() => setSelectedProject(project)}
                    >
                      상세 보기 (아키텍처 · 화면 · 문제해결)
                    </button>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <Globe size={14} aria-hidden="true" />
                        서비스 시연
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
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
