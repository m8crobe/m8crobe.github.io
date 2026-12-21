import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Globe, Images, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트 상세 보기 모달 (구현 화면 갤러리 및 전체 6단 구조 확인)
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

        {/* 1. 프로젝트 소개 */}
        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.summaryHeading}</h4>
          {project.tagline && <p className="project-tagline">{project.tagline}</p>}
          <p className="modal-text">{project.summary}</p>
        </div>

        {/* 대표 AI 대화 분석 사례 (선택) */}
        {project.spotlightDialogue && (
          <div className="modal-section project-dialogue-box">
            <div className="project-dialogue-head">
              <h4 className="modal-section-title" style={{ marginBottom: 0 }}>
                {project.spotlightDialogue.title}
              </h4>
              {project.spotlightDialogue.subtitle && (
                <span className="project-dialogue-sub">{project.spotlightDialogue.subtitle}</span>
              )}
            </div>
            <div className="project-dialogue-turns">
              {project.spotlightDialogue.turns.map((turn, idx) => (
                <div key={idx} className="project-dialogue-turn">
                  <div className="project-dialogue-q">
                    <span className="project-dialogue-badge project-dialogue-badge--q">Q{idx + 1}</span>
                    <div className="project-dialogue-q-main">
                      <span>{turn.question}</span>
                      {turn.routeBadge && (
                        <span className="project-dialogue-route">{turn.routeBadge}</span>
                      )}
                    </div>
                  </div>
                  <div className="project-dialogue-a">
                    <span className="project-dialogue-badge project-dialogue-badge--a">AI</span>
                    <span>{turn.answer}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="project-dialogue-takeaway">{project.spotlightDialogue.takeaway}</p>
          </div>
        )}

        {/* 2. 사용자 수행 역할 */}
        <div className="modal-section project-role-surface">
          <h4 className="modal-section-title">{ui.projects.userRoleHeading}</h4>
          <ul className="bullet-list project-two-col-list">
            {project.userRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>

        {/* 3. 주요 구현 기능 */}
        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.featuresHeading}</h4>
          <ul className="bullet-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* 4. 시스템 구성 및 적용 기술 */}
        <div className="modal-section">
          <h4 className="modal-section-title">{ui.projects.systemHeading}</h4>
          <p className="modal-text">{project.system.overview}</p>

          {project.system.architectureSteps && project.system.architectureSteps.length > 0 && (
            <div className="flow-diagram flow-diagram--compact" style={{ marginTop: '12px' }}>
              {project.system.architectureSteps.map((step, idx) => (
                <span key={step} className="flow-step-group">
                  <span className="flow-node flow-node--compact">{step}</span>
                  {idx < project.system.architectureSteps!.length - 1 && (
                    <ArrowRight size={13} className="flow-arrow" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          )}

          {project.system.technicalHighlights && project.system.technicalHighlights.length > 0 && (
            <div style={{ marginTop: '12px' }}>
              <div className="project-mini-label">{ui.projects.appliedFeaturesLabel}</div>
              <ul className="bullet-list">
                {project.system.technicalHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="project-tech-box">
            <div className="project-mini-label">{ui.projects.techHeading}</div>
            <p className="project-tech-list">{project.system.techStack.join(' · ')}</p>
            <p className="project-tech-note">{project.system.techNote}</p>
          </div>
        </div>

        {/* 구현 화면 갤러리 */}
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

        {/* 5. 기술적 문제 및 개선 결과 */}
        {project.troubleshooting.length > 0 && (
          <div className="modal-section">
            <h4 className="modal-section-title">{ui.projects.troubleshootingHeading}</h4>
            {project.troubleshooting.map((item, index) => (
              <div key={index} className="troubleshooting-item">
                <p className="modal-text" style={{ fontWeight: 700, marginBottom: '4px' }}>
                  {ui.projects.issuePrefix}: {item.issue}
                </p>
                <p className="modal-text" style={{ marginBottom: '3px' }}>
                  {ui.projects.aiApproachPrefix}: {item.aiApproach}
                </p>
                <p className="modal-text troubleshooting-result">
                  {ui.projects.resultPrefix}: {item.result}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 6. 서비스 및 GitHub 링크 */}
        <div className="project-actions">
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
        </div>
      </div>
    </div>
  );
}

/**
 * Projects 섹션
 * - 각 프로젝트를 통일된 6단 구조(소개 · 수행 역할 · 주요 기능 · 시스템 구성 및 적용 기술 · 문제 및 개선 결과 · 링크)로 표시합니다.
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
              <article
                key={project.id}
                className={
                  project.spotlightDialogue ? 'project-row project-row--has-dialogue' : 'project-row'
                }
              >
                <div className="project-meta-col">
                  <div className="project-period">{project.period}</div>

                  {coverShot && (
                    <button
                      type="button"
                      className="project-thumb-btn"
                      onClick={() => setSelectedProjectId(project.id)}
                      aria-label={`${project.title} ${ui.projects.screenshotsHeading}`}
                    >
                      <figure className="project-thumb">
                        <img src={coverShot.src} alt={coverShot.alt} loading="lazy" />
                      </figure>
                      {project.screenshots.length > 1 && (
                        <span className="project-thumb-count no-print">
                          <Images size={13} aria-hidden="true" />
                          {ui.projects.screensCountLabel.replace(
                            '{count}',
                            String(project.screenshots.length),
                          )}
                        </span>
                      )}
                    </button>
                  )}

                  {/* 서비스 및 GitHub 링크 (좌측 고정 요약 + PDF 가독성 확보) */}
                  {(project.demoUrl || project.githubUrl) && (
                    <div className="project-links-stack">
                      <div className="project-links-heading">{ui.projects.linksHeading}</div>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-item"
                        >
                          <span className="project-link-label">
                            <Globe size={13} aria-hidden="true" />
                            {ui.projects.demoBtn}
                          </span>
                          <span className="project-link-url">
                            {project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                          </span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-item"
                        >
                          <span className="project-link-label">
                            <ExternalLink size={13} aria-hidden="true" />
                            GitHub
                          </span>
                          <span className="project-link-url">
                            {project.githubUrl.replace(/^https?:\/\//, '')}
                          </span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="project-content-col">
                  <h3 className="project-title">{project.title}</h3>

                  {/* 1. 프로젝트 소개 */}
                  {project.tagline && <p className="project-tagline">{project.tagline}</p>}
                  <p className="project-summary">{project.summary}</p>

                  {/* 대표 AI 대화 분석 사례 (선택: AI 챗봇 프로젝트 핵심 강조) */}
                  {project.spotlightDialogue && (
                    <div className="project-dialogue-box">
                      <div className="project-dialogue-head">
                        <div className="project-sub-heading" style={{ marginBottom: 0 }}>
                          {project.spotlightDialogue.title}
                        </div>
                        {project.spotlightDialogue.subtitle && (
                          <span className="project-dialogue-sub">
                            {project.spotlightDialogue.subtitle}
                          </span>
                        )}
                      </div>
                      <div className="project-dialogue-turns">
                        {project.spotlightDialogue.turns.map((turn, idx) => (
                          <div key={idx} className="project-dialogue-turn">
                            <div className="project-dialogue-q">
                              <span className="project-dialogue-badge project-dialogue-badge--q">
                                Q{idx + 1}
                              </span>
                              <div className="project-dialogue-q-main">
                                <span>{turn.question}</span>
                                {turn.routeBadge && (
                                  <span className="project-dialogue-route">{turn.routeBadge}</span>
                                )}
                              </div>
                            </div>
                            <div className="project-dialogue-a">
                              <span className="project-dialogue-badge project-dialogue-badge--a">
                                AI
                              </span>
                              <span>{turn.answer}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="project-dialogue-takeaway">
                        {project.spotlightDialogue.takeaway}
                      </p>
                    </div>
                  )}

                  {/* 2. 사용자 수행 역할 (적용 기술과 시각적 명확 구분) */}
                  <div className="project-role-surface">
                    <div className="project-sub-heading">{ui.projects.userRoleHeading}</div>
                    <ul className="bullet-list project-two-col-list">
                      {project.userRoles.map((role) => (
                        <li key={role}>{role}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. 주요 구현 기능 */}
                  <div className="project-inline-block">
                    <div className="project-sub-heading">{ui.projects.featuresHeading}</div>
                    <ul className="bullet-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 4. 시스템 구성 및 적용 기술 */}
                  <div className="project-inline-block project-system-block">
                    <div className="project-sub-heading">{ui.projects.systemHeading}</div>
                    <p className="project-sub-text">{project.system.overview}</p>

                    {project.system.architectureSteps &&
                      project.system.architectureSteps.length > 0 && (
                        <div className="flow-diagram flow-diagram--compact project-arch-flow">
                          {project.system.architectureSteps.map((step, idx) => (
                            <span key={step} className="flow-step-group">
                              <span className="flow-node flow-node--compact">{step}</span>
                              {idx < project.system.architectureSteps!.length - 1 && (
                                <ArrowRight
                                  size={13}
                                  className="flow-arrow"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          ))}
                        </div>
                      )}

                    {project.system.technicalHighlights &&
                      project.system.technicalHighlights.length > 0 && (
                        <div className="project-highlights-wrap">
                          <div className="project-mini-label">
                            {ui.projects.appliedFeaturesLabel}
                          </div>
                          <ul className="bullet-list">
                            {project.system.technicalHighlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div className="project-tech-box">
                      <div className="project-mini-label">{ui.projects.techHeading}</div>
                      <p className="project-tech-list">{project.system.techStack.join(' · ')}</p>
                      <p className="project-tech-note">{project.system.techNote}</p>
                    </div>
                  </div>

                  {/* 5. 기술적 문제 및 개선 결과 (인쇄 시 전체 표시 + 웹에서는 간결 요약 및 모달 연동) */}
                  {project.troubleshooting.length > 0 && (
                    <div className="project-inline-block">
                      <div className="project-sub-heading">
                        {ui.projects.troubleshootingHeading}
                      </div>
                      <ul className="project-trouble-list">
                        {project.troubleshooting.map((item, idx) => (
                          <li key={idx} className="project-trouble-item">
                            <div className="project-trouble-issue">
                              <strong>{ui.projects.issuePrefix}:</strong> {item.issue}
                            </div>
                            <div className="project-trouble-detail">
                              <span>
                                <strong>{ui.projects.aiApproachPrefix}:</strong> {item.aiApproach}
                              </span>
                              <span className="project-trouble-sep"> · </span>
                              <span className="project-trouble-res">
                                <strong>{ui.projects.resultPrefix}:</strong> {item.result}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 6. 액션 버튼 (웹 전용: 구현 화면 갤러리 및 상세 모달 / 외부 링크) */}
                  <div className="project-actions no-print">
                    <button
                      type="button"
                      className="btn btn--navy btn--sm"
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      <Images size={14} aria-hidden="true" />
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
