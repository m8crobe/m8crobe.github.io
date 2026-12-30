import { enPortfolioData } from '../locales/en';
import { jaPortfolioData } from '../locales/ja';
import type { PortfolioLocaleData } from '../../i18n/types';
import { uiDictionaries } from '../../i18n/ui';
import type { Language, UiDictionary } from '../../i18n/ui';
import type { ProjectItem, SkillCategory } from '../../types/portfolio';
import { corePortfolioData, coreUi } from './core';

/**
 * 서브 경로(/core/)에서도 public/images/* 정적 자산이 항상 올바르게 로드되도록 경로를 정규화합니다.
 */
const assetBase = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : '/';
const normalizeProjectAssets = (projects: ProjectItem[]): ProjectItem[] =>
  projects.map((project) => ({
    ...project,
    screenshots: project.screenshots.map((shot) => ({
      ...shot,
      src: shot.src.startsWith('./') ? `${assetBase}${shot.src.slice(2)}` : shot.src,
    })),
  }));

/** /core 전용 영어 UI 텍스트 오버라이드 */
const coreEnUi: UiDictionary = {
  ...uiDictionaries.en,
  pageTitle: 'Narae Jo | Java · Spring · Oracle Backend Developer',
  nav: {
    ...uiDictionaries.en.nav,
    manufacturing: 'Prior Experience',
  },
  career: {
    ...uiDictionaries.en.career,
    desc: 'Enterprise business system development and improvement projects delivered with Java, Spring, and Oracle since September 2023.',
    achievementsLabel: 'Key Outcomes',
    problemLabel: 'Problem',
    actionLabel: 'Action',
    resultLabel: 'Result',
    tasksLabel: 'Summary of Responsibilities',
  },
  manufacturing: {
    eyebrow: 'Prior Experience',
    title: 'Prior Experience — Physical & System Data Consistency',
    desc: 'Approximately 3 years of hands-on operational experience prior to transitioning into software development.',
    bridgeHeading: 'Connecting Operational Experience to System Development',
    fieldLabel: 'Operational Experience',
    itLabel: 'System Development Perspective',
  },
};

/** /core 전용 일본어 UI 텍스트 오버라이드 */
const coreJaUi: UiDictionary = {
  ...uiDictionaries.ja,
  pageTitle: 'チョ・ナレ | Java · Spring · Oracle バックエンド開発者',
  nav: {
    ...uiDictionaries.ja.nav,
    manufacturing: '以前の実務経験',
  },
  career: {
    ...uiDictionaries.ja.career,
    desc: '2023年9月より Java · Spring · Oracle ベースで携わった主要な企業業務システム開発・改善プロジェクトです。',
    achievementsLabel: '主な成果',
    problemLabel: '課題',
    actionLabel: '対応',
    resultLabel: '結果',
    tasksLabel: '担当業務の要約',
  },
  manufacturing: {
    eyebrow: 'Prior Experience',
    title: '開発以前の実務経験 — 現物・電算データの整合性理解',
    desc: 'ソフトウェア開発経歴とは別に、開発転向前に約3年間従事した現場での実務経験です。',
    bridgeHeading: '現場実務経験とシステム開発視点のつながり',
    fieldLabel: '現場実務経験',
    itLabel: '業務システム開発視点',
  },
};

/** /core 전용 영어 기술 역량 목록 */
const coreEnSkills: SkillCategory[] = enPortfolioData.skills.map((category) => {
  if (category.id !== 'enterprise-domain') return category;
  return {
    ...category,
    title: 'Enterprise Domain',
    subtitle: 'Enterprise business system development and operational experience',
    skills: [
      { name: 'Specification Rules & Validation', usage: 'work' as const },
      { name: 'Dual-Schema Coexistence', usage: 'work' as const },
      { name: 'SQL Performance Tuning', usage: 'work' as const },
      { name: 'Secure External Integration', usage: 'work' as const },
    ],
  };
});

/** /core 전용 일본어 기술 역량 목록 */
const coreJaSkills: SkillCategory[] = jaPortfolioData.skills.map((category) => {
  if (category.id !== 'enterprise-domain') return category;
  return {
    ...category,
    title: 'Enterprise Domain',
    subtitle: '企業業務システムの開発・運用経験',
    skills: [
      { name: '仕様組合せ・ルール検証', usage: 'work' as const },
      { name: '新旧体系の並行運用', usage: 'work' as const },
      { name: 'SQL性能改善', usage: 'work' as const },
      { name: '外部システムセキュア連携', usage: 'work' as const },
    ],
  };
});

/** /core 전용 영어 포트폴리오 데이터 (기존 / 제조업 문구와 완전 분리) */
const coreEnData: PortfolioLocaleData = {
  profile: {
    ...enPortfolioData.profile,
    roleTitle: 'Java · Spring · Oracle Backend Developer',
    targetDomains: ['Backend Development', 'Enterprise Systems', 'SQL Tuning', 'External Integration'],
    headline:
      'Java · Spring · Oracle backend developer focused on complex business rules and data consistency.',
    subHeadline:
      'Since September 2023, I have built enterprise business systems—improving query performance on large specification-combination and code-generation tables, operating legacy and normalized schemas side by side, and implementing secure external API integrations with transaction control.',
    careerHighlights: [
      {
        label: 'Software Engineering',
        value: '2023.09 ~ Present',
        detail: 'Enterprise business system development with Java · Spring · Oracle',
      },
      {
        label: 'SQL Tuning & Integrity',
        value: '1 min+ → ~10 sec',
        detail: 'Resolved query bottlenecks and maintained large-table performance',
      },
      {
        label: 'Dual-Schema Operation',
        value: 'Composite Code ↔ Normalized',
        detail: 'Operated differing legacy and new structures in a single screen',
      },
      {
        label: 'Personal Projects',
        value: '3 Web Services (HotelFlow AX, etc.)',
        detail: 'Metric separation, automated tests, and cloud deployment',
      },
      {
        label: 'Education & Certs',
        value: 'Info. Processing · SQLD · BI Visualization',
        detail: 'B.A. in Business Admin · B.S. in Computer Science (in progress)',
      },
    ],
    coreTechStack: [
      'Java',
      'Spring',
      'MyBatis',
      'Oracle / PL/SQL',
      'MS SQL Server',
      'JavaScript / Vue.js',
      'REST API / HTTPS',
      'SQL Tuning · Dual-Schema Ops',
    ],
  },
  about: {
    leadParagraph:
      'Since September 2023, I have developed Java · Spring · Oracle enterprise business systems. My work has centered on maintaining query performance on large specification-combination and code-generation tables, running differing legacy and new data schemas in parallel, integrating external systems securely, and implementing shared validation logic.',
    secondaryParagraph:
      'Between client engagements, I planned, built, and deployed personal web services (including HotelFlow AX) with generative AI to expand my hands-on experience with Spring Boot, automated testing, metric-definition separation, and cloud operations.',
    points: [
      {
        id: 'backend-sql-core',
        title: 'Java · Spring · Oracle Business Logic & SQL',
        description:
          'Implemented Java service logic, MyBatis SQL Mappers, Oracle PL/SQL shared validation checks, and query performance improvements for enterprise systems with complex business rules.',
      },
      {
        id: 'coexistence-and-integration',
        title: 'Dual-Schema Coexistence & Secure External Integration',
        description:
          'Operated legacy and new data structures side by side in a single business screen and built HTTPS REST API integrations with SSL/TLS certificate handling and JSON-driven COMMIT/ROLLBACK control.',
      },
      {
        id: 'prior-data-consistency',
        title: 'Operational Data Consistency Background',
        description:
          'Before transitioning into software development, I spent about 3 years in operational roles performing inspection, rework, and MES-based physical-to-system inventory reconciliation—building a practical sense for data integrity and edge-case checks.',
      },
      {
        id: 'ai-projects-and-growth',
        title: 'AI-Assisted Personal Services & Verification',
        description:
          'Planned, built, and deployed three personal web services (HotelFlow AX, Paint Mixer, Fruit Archive) with generative AI, focusing on metric separation, automated tests, and cloud deployment.',
      },
    ],
  },
  career: [
    {
      id: 'automotive-core-system',
      projectName: 'Enterprise Business System Renewal & Enhancement (Major Domestic Automaker H)',
      period: '2024.11 ~ 2026.10',
      domain: 'Master Data · Specification Combinations · External Integration',
      summary:
        'Developed BOM (Bill of Materials)-based master data and work-order enterprise systems, modernized legacy master data and business modules, enhanced Oracle PL/SQL shared validation, and built external ERP interface integrations.',
      roleDetails: {
        role: 'Dedicated Owner of Business Screens & Related Server Logic',
        scopes: [
          'Requirements analysis from screen specs, implementation review & team alignment',
          'BOM-based master data/work-order features, business UI, Java services & SQL Mappers',
          'Legacy master data/system renewal and dual-schema parallel operation',
          'Secure external ERP interface integration and transaction control',
          'Feature testing, defect analysis, and fixes',
          'Applying business-user test feedback and refinements',
        ],
        workflowSteps: [
          'Requirements Analysis',
          'Review & Team Alignment',
          'Develop Features',
          'Test & Fix Defects',
          'Apply User Feedback',
        ],
      },
      architectureDiagram: {
        title: 'Owned Business Logic Flow (Confidential/Internal Network Omitted)',
        entrySteps: [
          { label: 'Business UI', detail: 'Legacy / New Schema Branch' },
          { label: 'Java / Spring Service', detail: 'SQL Mapper · Business Logic', accent: 'primary' },
        ],
        branches: [
          {
            condition: 'Schema Branch',
            bidirectional: true,
            nodes: [
              { label: 'Legacy CHAR Composite Code', detail: 'Existing Structure' },
              { label: 'Normalized ID Table', detail: 'Renewed Structure' },
            ],
          },
          {
            condition: 'Shared Validation',
            nodes: [{ label: 'Oracle PL/SQL Validation', detail: 'Pre-Commit Integrity Checks' }],
          },
          {
            condition: 'External Interface',
            nodes: [
              { label: 'HTTPS · SSL/TLS REST API', detail: 'Certificate-Secured Call' },
              { label: 'External ERP', detail: 'JSON-Driven COMMIT / ROLLBACK', accent: 'secondary' },
            ],
          },
        ],
      },
      achievements: [
        {
          title: 'Outcome 1. Query Performance on Large Specification-Combination Tables',
          problem:
            'Query performance degraded after search filters were loosened and the number of retrieved columns increased.',
          action:
            'Reviewed options with generative AI, applied Oracle Optimizer Hints, and resolved return-length and format differences in aggregate functions (LISTAGG · JSON_ARRAYAGG).',
          result:
            'Preserved the updated business requirements while maintaining query speed comparable to prior performance.',
        },
        {
          title: 'Outcome 2. Parallel Operation of Differing Legacy & New Data Schemas',
          problem:
            'During the transition from a CHAR-based composite code structure to a normalized number-based table schema, both schemas had to run side by side on a single screen.',
          action:
            'Separated query and processing logic to account for differing structures and data types, and branched display fields and work-order creation paths by schema.',
          result:
            'Operated both structurally different schemas without errors inside a single business screen.',
        },
        {
          title: 'Outcome 3. External ERP Interface Stability & Shared Error Validation',
          problem:
            'Failed external ERP calls or missing pre-checks risked leaving inconsistent business data across systems.',
          action:
            'Implemented HTTPS/SSL-TLS REST API calls with JSON-response-driven COMMIT/ROLLBACK transaction control and strengthened shared Oracle PL/SQL validation.',
          result:
            'Ensured consistent rollbacks on interface failure and stronger pre-commit data integrity in operation.',
        },
      ],
      responsibilities: [
        'Developed BOM (Bill of Materials)-based master data, work-order creation, and enterprise business modules',
        'Modernized legacy master data/business systems and supported dual-schema parallel operation',
        'Analyzed screen specifications, tested features, resolved defects, and applied business-user feedback',
        'Improved shared error-validation logic in Oracle PL/SQL',
        'Integrated external ERP APIs over HTTPS/SSL-TLS with JSON-driven DB COMMIT/ROLLBACK control',
      ],
      techTags: [
        'Java',
        'Spring',
        'JavaScript',
        'Oracle',
        'SQL',
        'PL/SQL',
        'SQL Mapper',
        'REST API',
        'JSON',
        'HTTPS',
        'SSL/TLS',
        'CVS',
        'Jira',
        'Confluence',
      ],
    },
    {
      id: 'nonferrous-procurement-conversion',
      projectName: 'Procurement System Conversion (Domestic Non-Ferrous Metal Company L)',
      period: '2024.04 ~ 2024.09',
      domain: 'Procurement & Supplier Management Conversion',
      summary:
        'Converted a legacy procurement system on SMARTsuite, developing approval, unit-price contract, supplier bidding, and bid cost management features.',
      achievements: [
        {
          title: 'Outcome 1. Existing Query Performance Improvement',
          problem:
            'Unused indexes and redundant aggregate calculations caused key queries to take over 1 minute.',
          action: 'Restructured execution conditions and refined existence-check logic.',
          result:
            'Reduced query time from 1 min+ to ~10 seconds and received positive project feedback.',
        },
        {
          title: 'Outcome 2. Pending Approval Count Discrepancy Fix',
          problem:
            'Displayed pending-approval counts did not match actual business workflow states.',
          action: 'Analyzed aggregation conditions by status and corrected the faulty logic.',
          result: 'Restored consistency between workflow states and displayed counts.',
        },
      ],
      responsibilities: [
        'Participated in SMARTsuite-based legacy procurement system conversion',
        'Developed approval, unit-price contract, supplier bidding, and bid cost management features',
        'Implemented business data queries and processing on MS SQL Server',
      ],
      techTags: [
        'Java',
        'MyBatis',
        'JavaScript',
        'MS SQL Server',
        'SQL',
        'SMARTsuite',
        'SVN',
        'Jira',
        'Confluence',
        'Flow',
      ],
    },
    {
      id: 'shipbuilding-ims-system',
      projectName: 'Internal Integrated Management System (Domestic Shipbuilding & Engineering Firm H)',
      period: '2023.11 ~ 2024.03',
      domain: 'Internal Integrated Management System',
      summary:
        'Developed internal calendar scheduling and occupational health management screens and features.',
      responsibilities: [
        'Developed internal calendar scheduling and occupational health management screens and features',
      ],
      techTags: ['Java', 'Spring', 'JavaScript', 'Vue.js', 'SQL', 'PL/SQL', 'Git'],
    },
  ],
  skills: coreEnSkills,
  aiAutomation: enPortfolioData.aiAutomation,
  additionalAi: enPortfolioData.additionalAi,
  projects: normalizeProjectAssets(enPortfolioData.projects),
  manufacturing: {
    badge: 'Prior Operational Experience (~3 Years · Separate from Software Engineering)',
    intro:
      'Before transitioning into software development, I spent approximately 3 years in electronics and semiconductor operations handling inspection, defect rework/re-inspection, and MES-based physical-to-system inventory reconciliation.',
    experiences: [
      'Reconciled physical and system inventory records and conducted monthly physical counts',
      'Checked exception/defect records and logged rework and re-inspection results',
      'Used shop-floor operational systems (MES) daily, gaining empathy for end-user workflows',
    ],
    domainBridges: [
      {
        fieldExperience: 'Physical-to-system inventory reconciliation and monthly physical counts',
        itContext:
          'Applies to data validation logic, checking aggregation rules, and verifying external transaction consistency',
      },
      {
        fieldExperience: 'Exception/defect record checks and re-inspection tracking',
        itContext:
          'Applies to edge-case handling, status-mismatch checks, and error-prevention validation',
      },
      {
        fieldExperience: 'Daily use of operational software (MES)',
        itContext:
          'Guides user-flow considerations when preventing input errors or operating legacy and new schemas together',
      },
    ],
  },
  education: enPortfolioData.education,
  certifications: enPortfolioData.certifications,
};

/** /core 전용 일본어 포트폴리오 데이터 (기존 / 製造業 문구와 완전 분리) */
const coreJaData: PortfolioLocaleData = {
  profile: {
    ...jaPortfolioData.profile,
    roleTitle: 'Java · Spring · Oracle バックエンド開発者',
    targetDomains: ['バックエンド開発', '企業業務システム', 'SQL性能改善', '外部システム連携'],
    headline:
      '複雑な業務ルールとデータ整合性を扱う Java · Spring · Oracle バックエンド開発者です。',
    subHeadline:
      '2023年9月より企業業務システムを開発し、大規模な仕様組合せ・コード生成テーブルの参照性能改善、異なる新旧データ体系の並行運用、外部システムとのセキュア連携およびトランザクション制御を担当しました。',
    careerHighlights: [
      {
        label: 'ソフトウェア開発経歴',
        value: '2023.09 ~ 現在',
        detail: 'Java · Spring · Oracle ベースの企業業務システム開発',
      },
      {
        label: 'SQL性能・整合性',
        value: '1分以上 → 約10秒水準',
        detail: '参照ボトルネック改善・大規模仕様組合せテーブルの性能維持',
      },
      {
        label: '新旧体系の並行運用',
        value: '組合せコード ↔ 正規化構造',
        detail: '構造の異なる体系を単一画面で並行運用',
      },
      {
        label: '個人プロジェクト',
        value: 'HotelFlow AX など3件',
        detail: '集計基準の分離・自動テスト・クラウド公開',
      },
      {
        label: '学歴・資格',
        value: '情報処理技士 · SQLD · 経営情報可視化能力',
        detail: '経営学学士 · コンピュータ科学科 在学中',
      },
    ],
    coreTechStack: [
      'Java',
      'Spring',
      'MyBatis',
      'Oracle / PL/SQL',
      'MS SQL Server',
      'JavaScript / Vue.js',
      'REST API / HTTPS',
      'SQL性能・並行運用',
    ],
  },
  about: {
    leadParagraph:
      '2023年9月より Java · Spring · Oracle ベースの企業業務システムを開発してきました。大規模な仕様組合せ・コード生成テーブルの参照性能維持、異なる新旧データ体系の並行運用、外部システムとのセキュア連携および共通エラー検証を担当しています。',
    secondaryParagraph:
      'プロジェクト終了後の待機期間を活用し、生成AIで個人Webサービス（HotelFlow AX など）を企画・実装・公開しながら、Spring Boot、自動テスト、集計基準の分離、クラウド運用の経験を広げています。',
    points: [
      {
        id: 'backend-sql-core',
        title: 'Java · Spring · Oracle ベースのビジネスロジックとSQL処理',
        description:
          '複雑な業務ルールを扱う企業業務システムで、Javaサービスロジック、MyBatis SQL Mapper、Oracle PL/SQL共通エラー検証および参照性能改善を行いました。',
      },
      {
        id: 'coexistence-and-integration',
        title: '新旧体系の並行運用と外部システムセキュア連携',
        description:
          '構造の異なる新旧データ体系を単一業務画面で並行運用し、HTTPSベースのREST API連携・SSL/TLS証明書処理・JSON応答に基づくCOMMIT/ROLLBACK制御を実装しました。',
      },
      {
        id: 'prior-data-consistency',
        title: '現物・電算データの整合性点検経験',
        description:
          'ソフトウェア開発経歴とは別に、開発転向前の約3年間、現場実務で検査・再作業およびMESベースの現物・電算在庫照合を担当し、データ整合性と例外確認の重要性を身につけました。',
      },
      {
        id: 'ai-projects-and-growth',
        title: '生成AI活用の個人サービス実装・検証',
        description:
          '生成AIを活用して HotelFlow AX、Paint Mixer、Fruit Archive の3件のWebサービスを企画・実装・公開し、集計基準の分離、自動テスト、クラウド公開経験を広げています。',
      },
    ],
  },
  career: [
    {
      id: 'automotive-core-system',
      projectName: '国内大手完成車メーカー（H社）企業業務システム刷新・改善',
      period: '2024.11 ~ 2026.10',
      domain: 'マスタデータ・仕様組合せ・外部連携',
      summary:
        'BOM（Bill of Materials・部品構成表）基盤のマスタデータ・オーダー生成など企業業務システム開発、レガシーマスタ・業務システム刷新、Oracle PL/SQL共通エラー検証および外部ERPインターフェース連携を担当しました。',
      roleDetails: {
        role: '業務画面および関連ビジネスロジック開発の専任',
        scopes: [
          '画面設計書に基づく要件分析・実装方針検討およびチーム内協議',
          'BOM基盤マスタデータ・オーダー生成、業務画面・Javaサービス・SQL Mapper開発',
          'レガシーマスタ・業務システム刷新および新旧体系の並行運用',
          '外部ERPインターフェースのセキュア連携およびトランザクション制御',
          '担当機能のテストおよび不具合分析・修正',
          'ユーザーテストのフィードバック反映・機能改善',
        ],
        workflowSteps: [
          '要件分析',
          '方針検討・協議',
          '機能開発',
          'テスト・不具合修正',
          'フィードバック反映',
        ],
      },
      architectureDiagram: {
        title: '担当領域の業務ロジック概念図（機密・内部網情報を除外）',
        entrySteps: [
          { label: '業務画面', detail: '新旧体系の分岐' },
          { label: 'Java / Spring サービス', detail: 'SQL Mapper・業務処理', accent: 'primary' },
        ],
        branches: [
          {
            condition: '参照・処理分岐',
            bidirectional: true,
            nodes: [
              { label: '既存CHAR組合せコード', detail: 'レガシー構造' },
              { label: '新規正規化番号テーブル', detail: '刷新構造' },
            ],
          },
          {
            condition: '共通エラー検証',
            nodes: [{ label: 'Oracle PL/SQL 検証', detail: '事前整合性チェック' }],
          },
          {
            condition: '外部IF連携',
            nodes: [
              { label: 'HTTPS · SSL/TLS REST API', detail: '証明書セキュア通信' },
              { label: '外部ERP', detail: 'JSON応答基準 COMMIT / ROLLBACK', accent: 'secondary' },
            ],
          },
        ],
      },
      achievements: [
        {
          title: '成果① 大規模な仕様組合せ・コード生成テーブルの参照性能維持',
          problem: '検索条件の緩和および参照対象カラムの増加に伴い、参照性能が低下',
          action:
            '生成AIと改善方針を検討のうえ Oracle Optimizer Hint を適用し、集計関数（LISTAGG · JSON_ARRAYAGG）の返却長・形式差異を補完',
          result: '変更後の業務要件を満たしつつ、従来と同等水準の参照性能を確保',
        },
        {
          title: '成果② 構造の異なる新旧データ体系の並行運用',
          problem:
            'CHARベースの組合せコード体系から正規化を反映した番号ベースの新規テーブル体系へ移行する過渡期において、両体系を単一画面で並行運用する必要があった',
          action:
            'データ構造・型差異を反映した参照・処理ロジックの分離実装、および体系別の表示項目・オーダー生成導線の分岐',
          result: '構造の異なる新旧データ体系を単一業務画面でエラーなく並行運用',
        },
        {
          title: '成果③ 外部ERPインターフェース連携の安定性および共通エラー検証強化',
          problem:
            '外部ERP連携時の応答失敗や事前検証漏れにより、システム間で業務データ不整合が発生するリスク',
          action:
            'HTTPS・SSL/TLSベースのREST API連携およびJSON応答結果に応じたCOMMIT・ROLLBACK制御を実装し、Oracle PL/SQL共通エラー検証ロジックを補完',
          result: '連携失敗時の一貫したロールバックと事前エラー検証によりデータ整合性・運用安定性を確保',
        },
      ],
      responsibilities: [
        'BOM（Bill of Materials・部品構成表）基盤のマスタデータ・オーダー生成など企業業務システム開発',
        'レガシーマスタ・業務システム刷新および新旧データ体系の並行運用実装',
        '画面設計書に基づく要件分析・実装、担当機能テスト・不具合分析修正、現業フィードバック反映',
        'Oracle PL/SQLベースの共通エラー検証ロジック改善',
        '外部ERPインターフェース連携（HTTPS・SSL/TLS REST API、JSON応答基準COMMIT・ROLLBACK）',
      ],
      techTags: [
        'Java',
        'Spring',
        'JavaScript',
        'Oracle',
        'SQL',
        'PL/SQL',
        'SQL Mapper',
        'REST API',
        'JSON',
        'HTTPS',
        'SSL/TLS',
        'CVS',
        'Jira',
        'Confluence',
      ],
    },
    {
      id: 'nonferrous-procurement-conversion',
      projectName: '国内非鉄金属企業（L社）購買システムコンバージョン',
      period: '2024.04 ~ 2024.09',
      domain: '購買・取引先管理システムコンバージョン',
      summary:
        'SMARTsuiteベースのレガシー購買システムコンバージョンで、承認、単価契約、協力会社入札参加および入札原価情報管理機能を開発しました。',
      achievements: [
        {
          title: '成果① 既存参照クエリの性能改善',
          problem: 'インデックス未活用および不要な集計演算により、主要クエリの応答に1分以上を要していた',
          action: '実行条件の再構成および存在確認ロジックの改善',
          result: '参照時間を 1分以上 → 約10秒水準 へ短縮し、好評価を獲得',
        },
        {
          title: '成果② 承認待ち件数の集計エラー改善',
          problem: '業務ステータスと画面上の承認待ち集計件数に不一致が発生',
          action: 'ステータス別の集計条件を分析し、不具合ロジックを修正',
          result: '業務ステータスと集計件数の整合性を確保',
        },
      ],
      responsibilities: [
        'SMARTsuiteベースのレガシー購買システムコンバージョン参画',
        '承認、単価契約、協力会社入札参加および入札原価情報管理機能の開発',
        'MS SQL Serverベースの業務データ参照・処理ロジック実装',
      ],
      techTags: [
        'Java',
        'MyBatis',
        'JavaScript',
        'MS SQL Server',
        'SQL',
        'SMARTsuite',
        'SVN',
        'Jira',
        'Confluence',
        'Flow',
      ],
    },
    {
      id: 'shipbuilding-ims-system',
      projectName: '国内造船・エンジニアリング専門企業（H社）社内統合管理システム開発',
      period: '2023.11 ~ 2024.03',
      domain: '社内統合管理システム',
      summary: '社内カレンダー・日程管理および保健管理の業務画面・機能を開発しました。',
      responsibilities: ['社内カレンダー・日程管理および保健管理の業務画面・機能開発'],
      techTags: ['Java', 'Spring', 'JavaScript', 'Vue.js', 'SQL', 'PL/SQL', 'Git'],
    },
  ],
  skills: coreJaSkills,
  aiAutomation: jaPortfolioData.aiAutomation,
  additionalAi: jaPortfolioData.additionalAi,
  projects: normalizeProjectAssets(jaPortfolioData.projects),
  manufacturing: {
    badge: '開発以前の現場実務経験（約3年・ソフトウェア開発経歴と区分）',
    intro:
      'ソフトウェア開発者として勤務する前の約3年間、電子部品・半導体現場にて検査、不良品の再作業・再検査、およびMESベースの現物・電算在庫照合を担当しました。',
    experiences: [
      '現物在庫と電算在庫の整合性管理および月次棚卸',
      '例外・不良データの点検、再作業・再検査および結果記録',
      '現場システム（MES）の日次利用に基づく運用ユーザー動線の理解',
    ],
    domainBridges: [
      {
        fieldExperience: '現物在庫と電算在庫の照合および月次棚卸',
        itContext: 'データ検証ロジック、集計基準の確認、外部連携トランザクション整合性の点検視点に活用',
      },
      {
        fieldExperience: '例外・不良データの点検および再検査結果管理',
        itContext: '例外ケース処理、ステータス不一致の点検およびエラー防止ロジック検討時の参考に活用',
      },
      {
        fieldExperience: '現場システム（MES）の実利用経験',
        itContext: '入力ミス防止の画面改善や新旧体系並行運用時のユーザー動線設計の参考に活用',
      },
    ],
  },
  education: jaPortfolioData.education,
  certifications: jaPortfolioData.certifications,
};

/** /core 전용 다국어 UI 맵 */
export const coreUiMap: Record<Language, UiDictionary> = {
  ko: coreUi,
  en: coreEnUi,
  ja: coreJaUi,
};

/** /core 전용 다국어 포트폴리오 데이터 맵 */
export const corePortfolioDataMap: Record<Language, PortfolioLocaleData> = {
  ko: corePortfolioData,
  en: coreEnData,
  ja: coreJaData,
};
