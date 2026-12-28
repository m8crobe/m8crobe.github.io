import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/ui';

interface ProjectsPrintSheetProps {
  /** 하단 '상세 웹 포트폴리오' 안내에 표시할 현재 경로 URL */
  portfolioUrl: string;
}

interface PrintSheetCopy {
  docTitle: string;
  projectPeriodSuffix: string;
  hotelflowSubtitle: string;
  overviewHeading: string;
  overviewBullets: string[];
  resultsHeading: string;
  problemLabel: string;
  actionLabel: string;
  resultLabel: string;
  hotelflowCases: {
    title: string;
    problem: string;
    action: string;
    result: string;
  }[];
  techPrefix: string;
  hotelflowTech: string;
  paintHighlights: { label: string; text: string }[];
  fruitHighlights: { label: string; text: string }[];
  fruitTech: string;
  automationHeading: string;
  purposeLabel: string;
  pipelineLabel: string;
  pipelineDesc: string;
  webPortfolioHeading: string;
  webPortfolioDesc: string;
  portfolioLabel: string;
}

const PRINT_SHEET_COPY: Record<Language, PrintSheetCopy> = {
  ko: {
    docTitle: '포 트 폴 리 오',
    projectPeriodSuffix: ' · 개인 프로젝트 (AI 활용 구현)',
    hotelflowSubtitle: '실시간으로 변화하는 운영 데이터를 자연어로 조회·분석하는 챗봇 서비스',
    overviewHeading: '개요 및 본인 역할',
    overviewBullets: [
      '예약·객실·결제·매출·청소 등 랜덤성을 부여한 가상의 변화하는 운영 데이터를 자연어로 조회·비교·분석하는 AI 챗봇 기획·검증',
      'AI(자연어 이해·도구 선택·설명)와 백엔드(업무 규칙·금액 계산·권한·비용 제한)의 책임을 분리하고, 대화 테스트 기반 집계 기준 개선 및 비용 제어·샌드박스 격리 요구사항 정의 후 AWS EC2 배포',
    ],
    resultsHeading: '주요 구현 및 검증 결과',
    problemLabel: '문제',
    actionLabel: '조치',
    resultLabel: '결과',
    hotelflowCases: [
      {
        title: '① 실시간 데이터 조회 연동 및 집계 기준 검증',
        problem:
          'DES 기반 25실 가상 환경에서 점유율·예약·결제가 실시간으로 변동하는 가운데, 초기 테스트 당시 크리스마스이브(12/24) 점유율이 88%로 전날(76%)보다 높았음에도 당일 순수납액이 47.7% 감소해 매출 해석 혼선 발생.',
        action:
          'Spring AI 읽기 전용 Tool Calling 12종으로 실시간 운영 데이터와 정책을 직접 조회하도록 연동하고, 숙박일 기준 객실 매출과 거래일 기준 순수납액을 분리해 AI가 두 지표의 차이를 구분 설명하도록 보완.',
        result:
          '과거 가상 통계 3,620건 대조 불일치 0건 확인. 실시간 데이터 기반 챗봇의 정확도는 업무 규칙과 집계 기준 분리에 있음을 검증.',
      },
      {
        title: '② 멀티턴 질의 안정성, 비용 제어 및 보안',
        problem:
          '초기 키워드 검사로 후속 질문이 차단되던 문제와, 공개 체험 시 동시 요청에 의한 API 예산 초과·프롬프트 인젝션·데이터 혼선 위험.',
        action:
          '단순 조회 서버 직접 응답 + 복합 분석 Gemini 호출, 사용자별 샌드박스 격리, 비용 선점·정산 및 무료/규칙 폴백 자동 전환 적용.',
        result:
          '백엔드 자동화 테스트 176건 통과 및 보안·격리·비용 전환 검증 완료 후 공개 체험 서비스 운영.',
      },
    ],
    techPrefix: '구성 기술',
    hotelflowTech:
      'Java 21, Spring Boot, Spring Security, Spring AI 1.1, MyBatis, PostgreSQL(Flyway), React, TypeScript, SSE, AWS EC2, Docker Compose, Caddy',
    paintHighlights: [
      {
        label: '렌더링 최적화',
        text: '변경 영역만 부분 갱신하도록 개선해 동일 측정 환경 기준 중앙 처리 시간 Canvas 2D 48.1 ms → 5.9 ms, WebGL 2 69.1 ms → 16.8 ms 단축',
      },
      {
        label: '모델·품질 검증',
        text: '안료 위층·아래층 분리 및 22단계 교반 구현, 단위 테스트 21개 및 Playwright E2E 14개 시나리오 통과',
      },
    ],
    fruitHighlights: [
      {
        label: '주기적 수집·정합성',
        text: '공공 API(aT/KAMIS·국립종자원) 및 외부 검색 API를 주기적으로 자동 수집해 적재. 평균가·실판매가 유형 분리 및 관측일 기준 멱등성 UPSERT 적용',
      },
      {
        label: '접근 제어·품질·이관',
        text: '27개 테이블 RLS(anon SELECT 전용), Bearer/JSON Schema 검증 쓰기 API(/api/ingest), 가공품 필터 검증 18/18 정확도, SQL 마이그레이션 14종 기반 Preview → Production 이관',
      },
    ],
    fruitTech:
      'Next.js, React, TypeScript, Serverless PostgreSQL 17, Python, AWS Amplify Gen 3, 공공 API(aT/KAMIS·국립종자원)',
    automationHeading: '업무 자동화 파이프라인',
    purposeLabel: '목적',
    pipelineLabel: '구성',
    pipelineDesc:
      'GitHub Actions 정기 실행 → RSS 뉴스 수집 → 번역 서비스 기반 한국어 번역 → 카카오톡 메시지 자동 발송 흐름으로 설계·구현.',
    webPortfolioHeading: '상세 웹 포트폴리오',
    webPortfolioDesc:
      '각 프로젝트의 추가 화면, 트러블슈팅 세부 기록, 실시간 데모 링크는 아래 웹 포트폴리오 및 GitHub에서 확인하실 수 있습니다.',
    portfolioLabel: '포트폴리오',
  },
  en: {
    docTitle: 'P O R T F O L I O',
    projectPeriodSuffix: ' · Personal Project (AI-Assisted)',
    hotelflowSubtitle: 'Natural-language chatbot service querying and analyzing live operational data',
    overviewHeading: 'Overview & Direct Role',
    overviewBullets: [
      'Planned and verified an AI chatbot that queries, compares, and analyzes live virtual operational data (reservations, rooms, payments, revenue, housekeeping) with randomized events via natural language',
      'Separated AI responsibilities (intent, tool selection, explanation) from backend responsibilities (business rules, monetary math, permissions, budget caps); refined metric definitions via dialogue testing and deployed on AWS EC2',
    ],
    resultsHeading: 'Key Implementation & Verification',
    problemLabel: 'Problem',
    actionLabel: 'Action',
    resultLabel: 'Result',
    hotelflowCases: [
      {
        title: '1. Live Operational Tool Calling & Metric Separation',
        problem:
          'In a live 25-room DES simulator, Dec 24 occupancy rose to 88% (vs. 76% prior day) while same-day net collection fell 47.7%, creating ambiguity in revenue analysis.',
        action:
          'Connected 12 read-only Spring AI Tool Calling functions to live data/policies and separated stay-date room revenue from payment-date net collection so the AI explains both metrics clearly.',
        result:
          'Verified 3,620 historical statistics records with 0 mismatches, confirming that domain rules and aggregation boundaries anchor live chatbot accuracy.',
      },
      {
        title: '2. Multi-Turn Stability, Budget Control & Security',
        problem:
          'Early strict keyword filters blocked natural follow-ups, while public demo traffic posed budget overrun, prompt-injection, and cross-user data leakage risks.',
        action:
          'Routed simple lookups directly on the server and complex reasoning to Gemini, with per-user sandboxes, concurrency-safe budget settlement, and automatic free/rule fallback.',
        result:
          'Passed 176 backend automated tests and security/isolation/fallback verification; running live on AWS EC2.',
      },
    ],
    techPrefix: 'Tech Stack',
    hotelflowTech:
      'Java 21, Spring Boot, Spring Security, Spring AI 1.1, MyBatis, PostgreSQL(Flyway), React, TypeScript, SSE, AWS EC2, Docker Compose, Caddy',
    paintHighlights: [
      {
        label: 'Rendering Optimization',
        text: 'Applied dirty-region partial updates, cutting median frame time from Canvas 2D 48.1 ms → 5.9 ms and WebGL 2 69.1 ms → 16.8 ms under matched test conditions',
      },
      {
        label: 'Model & QA Verification',
        text: 'Implemented top/bottom pigment layers and 22-step agitation; passed 21 unit tests and 14 Playwright E2E scenarios',
      },
    ],
    fruitHighlights: [
      {
        label: 'Scheduled Ingestion & Integrity',
        text: 'Automated scheduled collection from public APIs (aT/KAMIS, KSVS) and external search APIs; separated average vs. retail price types with date-keyed idempotent UPSERT',
      },
      {
        label: 'Access Control, Quality & Transfer',
        text: '27-table RLS (anon SELECT only), Bearer/JSON Schema write API (/api/ingest), 18/18 processed-product filter accuracy, and 14 SQL migrations from Preview to Production',
      },
    ],
    fruitTech:
      'Next.js, React, TypeScript, Serverless PostgreSQL 17, Python, AWS Amplify Gen 3, Public APIs (aT/KAMIS · KSVS)',
    automationHeading: 'Workflow Automation Pipeline',
    purposeLabel: 'Purpose',
    pipelineLabel: 'Flow',
    pipelineDesc:
      'GitHub Actions Schedule → RSS News Collection → Translation Service (Korean) → Automated KakaoTalk Delivery.',
    webPortfolioHeading: 'Detailed Web Portfolio',
    webPortfolioDesc:
      'Additional screens, detailed troubleshooting notes, and live demos are available on the web portfolio and GitHub below.',
    portfolioLabel: 'Portfolio',
  },
  ja: {
    docTitle: 'ポートフォリオ',
    projectPeriodSuffix: ' · 個人プロジェクト（AI活用実装）',
    hotelflowSubtitle: 'リアルタイムに変動する運営データを自然言語で照会・分析するチャットボットサービス',
    overviewHeading: '概要および担当役割',
    overviewBullets: [
      '予約・客室・決済・売上・清掃などランダム性を付与した仮想の変動運営データを自然言語で照会・比較・分析するAIチャットボットを企画・検証',
      'AI（自然言語理解・ツール選択・解説）とバックエンド（業務ルール・金額計算・権限・コスト制限）の責任を分離し、対話テストによる集計基準改善およびコスト制御・サンドボックス隔離要件を定義のうえAWS EC2へ公開',
    ],
    resultsHeading: '主な実装および検証結果',
    problemLabel: '課題',
    actionLabel: '対応',
    resultLabel: '結果',
    hotelflowCases: [
      {
        title: '① リアルタイムデータ照会連携および集計基準検証',
        problem:
          'DES基盤25室仮想環境で稼働率・予約・決済が変動する中、初期テスト時に12/24稼働率が88%（前日76%）へ上昇したにもかかわらず当日純収納額が47.7%減少し、売上解釈に混乱が発生。',
        action:
          'Spring AI読み取り専用Tool Calling 12種で運営データ・規程を直接照会するよう連携し、宿泊日基準の客室売上と取引日基準の純収納額を分離してAIが区別説明できるよう改善。',
        result:
          '過去仮想統計3,620件の照合で不一致0件を確認。リアルタイム対話AIの精度は業務ルールと集計基準の分離にあることを実証。',
      },
      {
        title: '② マルチターン応答安定性・コスト制御・セキュリティ',
        problem:
          '初期キーワード検査による後続質問の遮断課題および、公開体験時の並列リクエストによるAPI予算超過・プロンプトインジェクション・データ混在リスク。',
        action:
          '単純照会のサーバー直接応答＋複合分析のGemini呼出、ユーザー別サンドボックス隔離、予算先取り精算および無料/ルールフォールバック自動切替を適用。',
        result:
          'バックエンド自動テスト176件通過およびセキュリティ・隔離・コスト切替検証を完了し公開体験サービスを運用。',
      },
    ],
    techPrefix: '構成技術',
    hotelflowTech:
      'Java 21, Spring Boot, Spring Security, Spring AI 1.1, MyBatis, PostgreSQL(Flyway), React, TypeScript, SSE, AWS EC2, Docker Compose, Caddy',
    paintHighlights: [
      {
        label: '描画最適化',
        text: '変更領域のみ部分更新する方式へ改善し、同一測定環境での中央処理時間をCanvas 2D 48.1 ms → 5.9 ms、WebGL 2 69.1 ms → 16.8 msへ短縮',
      },
      {
        label: 'モデル・品質検証',
        text: '顔料の上層・下層分離および22段階撹拌を実装、単体テスト21件およびPlaywright E2E 14シナリオ通過',
      },
    ],
    fruitHighlights: [
      {
        label: '定期収集・整合性',
        text: '公共API（aT/KAMIS・国立種子院）および外部検索APIを定期的に自動収集・登録。平均価格・実販売価格の種別分離および観測日基準の冪等UPSERTを適用',
      },
      {
        label: 'アクセス制御・品質・移行',
        text: '27テーブルRLS（anon SELECT専用）、Bearer/JSON Schema検証書込API（/api/ingest）、加工品フィルタ18/18精度、SQLマイグレーション14種によるPreview → Production移行',
      },
    ],
    fruitTech:
      'Next.js, React, TypeScript, Serverless PostgreSQL 17, Python, AWS Amplify Gen 3, 公共API（aT/KAMIS・国立種子院）',
    automationHeading: '業務自動化パイプライン',
    purposeLabel: '目的',
    pipelineLabel: '構成',
    pipelineDesc:
      'GitHub Actions定期実行 → RSSニュース収集 → 翻訳サービスによる韓国語翻訳 → KakaoTalkメッセージ自動配信フローを設計・実装。',
    webPortfolioHeading: '詳細Webポートフォリオ',
    webPortfolioDesc:
      '各プロジェクトの追加画面、トラブルシューティング詳細記録、ライブデモリンクは下記WebポートフォリオおよびGitHubにてご確認いただけます。',
    portfolioLabel: 'ポートフォリオ',
  },
};

/**
 * '포트폴리오만 PDF 저장' 전용 2페이지 압축 인쇄 시트
 * - 화면 및 전체 PDF 인쇄에서는 display: none 처리되며,
 *   html[data-print-mode="projects"] 상태의 @media print에서만 표시됩니다.
 * - HotelFlow AX만 대화 가독성을 위해 상단 큰 캡쳐 1장 + 하단 2장 구성을 사용하고,
 *   Paint Mixer · Fruit Archive는 2열 균등 캡쳐 구성으로 2페이지 A4에 정갈하게 맞춥니다.
 */
export function ProjectsPrintSheet({ portfolioUrl }: ProjectsPrintSheetProps) {
  const { lang, data } = useLanguage();
  const copy = PRINT_SHEET_COPY[lang];

  const hotelFlow = data.projects.find((p) => p.id === 'hotelflow-ax') ?? data.projects[0];
  const paintMixer = data.projects.find((p) => p.id === 'paint-mixer') ?? data.projects[1];
  const fruitArchive = data.projects.find((p) => p.id === 'fruit-archive') ?? data.projects[2];
  const newsPipeline =
    data.aiAutomation.find((a) => a.id === 'overseas-news-automation') ?? data.aiAutomation[1];

  if (!hotelFlow) return null;

  return (
    <div className="projects-print-sheet" aria-hidden="true">
      {/* ==================== PAGE 1: 01 HotelFlow AX ==================== */}
      <div className="pps-page pps-page--1">
        <header className="pps-doc-header">
          <h1 className="pps-doc-title">{copy.docTitle}</h1>
        </header>

        <section className="pps-section">
          <div className="pps-bar">
            <span>01 {hotelFlow.title}</span>
          </div>
          <div className="pps-subrow">
            <span className="pps-subtitle">{copy.hotelflowSubtitle}</span>
            <span className="pps-period">
              {hotelFlow.period}
              {copy.projectPeriodSuffix}
            </span>
          </div>

          {/* HotelFlow AX 전용: 텍스트 가독성을 위한 상단 대형 캡쳐 1장 + 하단 2장 */}
          <div className="pps-shots-hero">
            {hotelFlow.screenshots[0] && (
              <figure className="pps-shot pps-shot--hero">
                <img
                  src={hotelFlow.screenshots[0].src}
                  alt={hotelFlow.screenshots[0].alt}
                  loading="eager"
                />
                {hotelFlow.screenshots[0].caption && (
                  <figcaption>{hotelFlow.screenshots[0].caption}</figcaption>
                )}
              </figure>
            )}
            <div className="pps-shots-pair pps-shots-pair--sub">
              {hotelFlow.screenshots.slice(1, 3).map((shot) => (
                <figure key={shot.src} className="pps-shot pps-shot--sub">
                  <img src={shot.src} alt={shot.alt} loading="eager" />
                  {shot.caption && <figcaption>{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>

          <div className="pps-block">
            <h2 className="pps-block-title">{copy.overviewHeading}</h2>
            <ul className="pps-bullets">
              {copy.overviewBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pps-block">
            <h2 className="pps-block-title">{copy.resultsHeading}</h2>
            <div className="pps-cases">
              {copy.hotelflowCases.map((c) => (
                <div key={c.title} className="pps-case">
                  <div className="pps-case-title">{c.title}</div>
                  <div className="pps-case-rows">
                    <div className="pps-case-row">
                      <span className="pps-case-label">{copy.problemLabel}</span>
                      <span>{c.problem}</span>
                    </div>
                    <div className="pps-case-row">
                      <span className="pps-case-label">{copy.actionLabel}</span>
                      <span>{c.action}</span>
                    </div>
                    <div className="pps-case-row">
                      <span className="pps-case-label">{copy.resultLabel}</span>
                      <span className="pps-case-result">{c.result}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pps-meta-footer">
            <p className="pps-tech-line">
              <strong>{copy.techPrefix}</strong>
              <span className="pps-sep">|</span>
              {copy.hotelflowTech}
            </p>
            <p className="pps-links-line">
              {hotelFlow.demoUrl && (
                <>
                  <strong>Live:</strong> <span className="pps-url">{hotelFlow.demoUrl}</span>
                </>
              )}
              {hotelFlow.demoUrl && hotelFlow.githubUrl && <span className="pps-sep">|</span>}
              {hotelFlow.githubUrl && (
                <>
                  <strong>GitHub:</strong> <span className="pps-url">{hotelFlow.githubUrl}</span>
                </>
              )}
            </p>
          </div>
        </section>
      </div>

      {/* ==================== PAGE 2: 02 Paint Mixer · 03 Fruit Archive · 04 Automation · 05 Links ==================== */}
      <div className="pps-page pps-page--2">
        {paintMixer && (
          <section className="pps-section pps-section--compact">
            <div className="pps-bar">
              <span>02 {paintMixer.title}</span>
            </div>
            <div className="pps-subrow">
              <span className="pps-subtitle">{paintMixer.tagline}</span>
              <span className="pps-period">
                {paintMixer.period}
                {copy.projectPeriodSuffix}
              </span>
            </div>

            <div className="pps-shots-pair">
              {paintMixer.screenshots.slice(0, 2).map((shot) => (
                <figure key={shot.src} className="pps-shot pps-shot--pair">
                  <img src={shot.src} alt={shot.alt} loading="eager" />
                  {shot.caption && <figcaption>{shot.caption}</figcaption>}
                </figure>
              ))}
            </div>

            <ul className="pps-bullets pps-bullets--compact">
              {copy.paintHighlights.map((h) => (
                <li key={h.label}>
                  <strong>{h.label}:</strong> {h.text}
                </li>
              ))}
            </ul>

            <p className="pps-links-line pps-links-line--tight">
              {paintMixer.demoUrl && (
                <>
                  <strong>Live:</strong> <span className="pps-url">{paintMixer.demoUrl}</span>
                </>
              )}
              {paintMixer.demoUrl && paintMixer.githubUrl && <span className="pps-sep">|</span>}
              {paintMixer.githubUrl && (
                <>
                  <strong>GitHub:</strong> <span className="pps-url">{paintMixer.githubUrl}</span>
                </>
              )}
            </p>
          </section>
        )}

        {fruitArchive && (
          <section className="pps-section pps-section--compact">
            <div className="pps-bar">
              <span>03 {fruitArchive.title}</span>
            </div>
            <div className="pps-subrow">
              <span className="pps-subtitle">{fruitArchive.tagline}</span>
              <span className="pps-period">
                {fruitArchive.period}
                {copy.projectPeriodSuffix}
              </span>
            </div>

            <div className="pps-shots-pair">
              {[fruitArchive.screenshots[0], fruitArchive.screenshots[2]]
                .filter(Boolean)
                .map((shot) => (
                  <figure key={shot.src} className="pps-shot pps-shot--pair">
                    <img src={shot.src} alt={shot.alt} loading="eager" />
                    {shot.caption && <figcaption>{shot.caption}</figcaption>}
                  </figure>
                ))}
            </div>

            <ul className="pps-bullets pps-bullets--compact">
              {copy.fruitHighlights.map((h) => (
                <li key={h.label}>
                  <strong>{h.label}:</strong> {h.text}
                </li>
              ))}
            </ul>

            <div className="pps-meta-footer pps-meta-footer--tight">
              <p className="pps-tech-line">
                <strong>{copy.techPrefix}</strong>
                <span className="pps-sep">|</span>
                {copy.fruitTech}
              </p>
              <p className="pps-links-line">
                {fruitArchive.demoUrl && (
                  <>
                    <strong>Live:</strong> <span className="pps-url">{fruitArchive.demoUrl}</span>
                  </>
                )}
                {fruitArchive.demoUrl && fruitArchive.githubUrl && (
                  <span className="pps-sep">|</span>
                )}
                {fruitArchive.githubUrl && (
                  <>
                    <strong>GitHub:</strong>{' '}
                    <span className="pps-url">{fruitArchive.githubUrl}</span>
                  </>
                )}
              </p>
            </div>
          </section>
        )}

        {newsPipeline && (
          <section className="pps-section pps-section--compact">
            <div className="pps-bar">
              <span>04 {copy.automationHeading}</span>
            </div>
            <div className="pps-auto-box">
              <div className="pps-auto-title">
                {newsPipeline.title} ({newsPipeline.techStack.join(' · ')})
              </div>
              <div className="pps-case-rows">
                <div className="pps-case-row">
                  <span className="pps-case-label">{copy.purposeLabel}</span>
                  <span>{newsPipeline.problem}</span>
                </div>
                <div className="pps-case-row">
                  <span className="pps-case-label">{copy.pipelineLabel}</span>
                  <span>{copy.pipelineDesc}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="pps-section pps-section--last">
          <div className="pps-bar">
            <span>05 {copy.webPortfolioHeading}</span>
          </div>
          <p className="pps-web-desc">{copy.webPortfolioDesc}</p>
          <ul className="pps-bullets pps-bullets--compact">
            <li>
              <strong>{copy.portfolioLabel}:</strong>{' '}
              <span className="pps-url">{portfolioUrl}</span>
            </li>
            {data.profile.contact.githubUrl && (
              <li>
                <strong>GitHub:</strong>{' '}
                <span className="pps-url">{data.profile.contact.githubUrl}</span>
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
