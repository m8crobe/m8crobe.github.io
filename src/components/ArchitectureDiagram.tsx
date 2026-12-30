import { ArrowDown, ArrowLeftRight, ArrowRight, ShieldCheck } from 'lucide-react';
import type { ArchitectureDiagramConfig } from '../types/portfolio';

interface ArchitectureDiagramProps {
  diagram: ArchitectureDiagramConfig;
  /** 경력 섹션 내 콤팩트 표시 여부 */
  compact?: boolean;
}

/**
 * 계층·분기형 시스템 아키텍처 구성도 컴포넌트
 * - 순수 시맨틱 HTML/CSS로 구성해 데스크톱·모바일 반응형, 다크모드 및 A4 PDF 인쇄 시 선명한 가독성을 유지합니다.
 */
export function ArchitectureDiagram({ diagram, compact = false }: ArchitectureDiagramProps) {
  return (
    <div className={compact ? 'arch-diagram arch-diagram--compact' : 'arch-diagram'}>
      {diagram.title && <div className="arch-diagram-title">{diagram.title}</div>}

      {/* 1. 진입 계층 (좌 → 우 선형 흐름) */}
      <div className="arch-entry-row" role="list" aria-label={diagram.title || 'Architecture flow'}>
        {diagram.entrySteps.map((step, idx) => (
          <div key={step.label} className="arch-entry-step" role="listitem">
            <div className={`arch-node arch-node--${step.accent || 'neutral'}`}>
              <span className="arch-node-label">{step.label}</span>
              {step.detail && <span className="arch-node-detail">{step.detail}</span>}
            </div>
            {idx < diagram.entrySteps.length - 1 && (
              <ArrowRight size={14} className="arch-arrow" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {/* 2. 분기 경로 (단순 조회 vs 복합 분석 / 신·구 체계 분기 등) */}
      {diagram.branches && diagram.branches.length > 0 && (
        <div className="arch-branches-wrap">
          <div className="arch-branch-connector" aria-hidden="true">
            <ArrowDown size={13} />
          </div>
          <div className="arch-branches">
            {diagram.branches.map((branch) => (
              <div key={branch.condition} className="arch-branch-row">
                <span className="arch-branch-cond">{branch.condition}</span>
                <ArrowRight size={13} className="arch-arrow arch-arrow--branch" aria-hidden="true" />
                <div className="arch-branch-nodes">
                  {branch.nodes.map((node, nodeIdx) => (
                    <div key={node.label} className="arch-branch-node-wrap">
                      <div className={`arch-node arch-node--sm arch-node--${node.accent || 'neutral'}`}>
                        <span className="arch-node-label">{node.label}</span>
                        {node.detail && <span className="arch-node-detail">{node.detail}</span>}
                      </div>
                      {nodeIdx < branch.nodes.length - 1 &&
                        (branch.bidirectional ? (
                          <ArrowLeftRight size={13} className="arch-arrow" aria-hidden="true" />
                        ) : (
                          <ArrowRight size={13} className="arch-arrow" aria-hidden="true" />
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. 역방향/읽기 전용 소비 계층 (예: Next.js · Amplify ← PostgreSQL) */}
      {diagram.consumerNode && (
        <div className="arch-consumer-row">
          <span className="arch-consumer-rel">{diagram.consumerNode.relation}</span>
          <ArrowLeftRight size={13} className="arch-arrow" aria-hidden="true" />
          <div className={`arch-node arch-node--sm arch-node--${diagram.consumerNode.node.accent || 'secondary'}`}>
            <span className="arch-node-label">{diagram.consumerNode.node.label}</span>
            {diagram.consumerNode.node.detail && (
              <span className="arch-node-detail">{diagram.consumerNode.node.detail}</span>
            )}
          </div>
        </div>
      )}

      {/* 4. 하단 공통 가드레일 바 */}
      {diagram.guardrail && (
        <div className="arch-guardrail">
          <span className="arch-guardrail-label">
            <ShieldCheck size={13} aria-hidden="true" />
            {diagram.guardrail.label}
          </span>
          <span className="arch-guardrail-items">{diagram.guardrail.items.join(' · ')}</span>
        </div>
      )}

      {/* 5. 핵심 설계 결정 2~3줄 요약 */}
      {diagram.decisions && diagram.decisions.length > 0 && (
        <div className="arch-decisions">
          {diagram.decisionsTitle && (
            <div className="arch-decisions-title">{diagram.decisionsTitle}</div>
          )}
          <ul className="bullet-list arch-decisions-list">
            {diagram.decisions.map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
