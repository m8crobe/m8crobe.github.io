import type { PortfolioLocaleData } from '../../i18n/types';

/**
 * 日本語ポートフォリオデータ
 * - 秘密保持ポリシーを遵守し、顧客実名・内部プロジェクト名・未確認の数値は一切記載していません。
 * - BOM（Bill of Materials）表記および担当範囲の正確な記述を維持しています。
 */
export const jaPortfolioData: PortfolioLocaleData = {
  profile: {
    name: 'チョ・ナレ',
    englishName: 'Narae Jo',
    roleTitle: 'Java バックエンド・製造IT開発者',
    targetDomains: ['製造IT', 'Engineeringシステム', 'DX・AX', 'バックエンド開発'],
    headline:
      '製造現場と業務システムの両面を理解し、Javaベースの開発経験と生成AI活用力を活かして実務の課題を解決する開発者です。',
    careerHighlights: [
      {
        label: 'ソフトウェア開発経歴',
        value: '2023.09 ～ 現在',
        detail: 'Javaベースの企業業務システム開発（SI）',
      },
      {
        label: '主な開発領域',
        value: 'BOM・マスタデータ・購買・ERP連携',
        detail: 'Javaビジネスロジック、SQL/PL/SQL、HTTPS REST API連携',
      },
      {
        label: '開発転向前の現場経験',
        value: '製造現場実務 約3年',
        detail: 'カメラモジュール等電子部品・半導体製造検査、MES在庫管理',
      },
      {
        label: 'AI活用・業務自動化',
        value: '業務ツールの企画実装および自動化',
        detail: '引き継ぎ用HTML作成ツール、RSSニュース収集・自動配信',
      },
      {
        label: 'クラウド・サービス公開',
        value: '生成AI活用Webサービスの構築・公開',
        detail: 'AWS EC2 · AWS Amplify · GitHub Pages · GitHub Actions',
      },
    ],
    coreTechStack: [
      'Java',
      'Spring',
      'MyBatis',
      'Oracle / PL/SQL',
      'MS SQL Server',
      'JavaScript',
      'REST API / HTTPS',
      'BOM・ERP連携',
    ],
    contact: {
      email: 'm8crobe@gmail.com',
      githubUrl: 'https://github.com/m8crobe',
      githubLabel: 'github.com/m8crobe',
      resumePdfUrl: '',
    },
  },
  about: {
    leadParagraph:
      '2023年9月よりJavaベースの企業業務システムを開発してきました。BOM（Bill of Materials）・マスタデータ管理、購買システムコンバージョン、外部ERP連携など製造業を中心とした業務システム開発経験に加え、開発転向前に約3年間の製造現場実務経験を有しています。',
    secondaryParagraph:
      '生成AIを活用した業務ツール開発や自動化にとどまらず、AI業務分析チャットボットなどの個人Webサービスの企画・実装・公開を経験し、AWS EC2・AWS Amplify・GitHub Pagesを活用しながら技術領域を広げています。',
    points: [
      {
        id: 'backend-db-work',
        title: 'JavaビジネスロジックおよびDB処理を中心とした業務開発',
        description:
          'Javaサービスロジック、SQL Mapper、Oracle PL/SQL、MS SQL Serverを用いたデータ参照・処理機能を実装し、製品情報・マスタデータ・購買入札業務の機能を開発しました。',
      },
      {
        id: 'interface-reliability',
        title: '業務体系変更への対応と外部ERPシステム連携',
        description:
          '旧・新データ体系の並行運用機能、構造が異なるデータの統合参照、HTTPSベースのREST API連携、JSONレスポンスに応じたDBトランザクションのコミット・ロールバック処理を実装しました。',
      },
      {
        id: 'field-and-system',
        title: '開発経歴と区分した製造現場での実務経験',
        description:
          'ソフトウェア開発経歴とは別に、カメラモジュールなど電子部品および半導体の製造現場で約3年間、検査・再作業・MESによる実物在庫とシステム在庫の整合性管理に従事しました。',
      },
      {
        id: 'ai-and-growth',
        title: '生成AIを活用した業務改善およびクラウド公開経験',
        description:
          '引き継ぎ用HTMLツールやニュース収集自動化に加え、生成AIを活用したAI業務分析チャットボットなど個人Webサービスの企画・実装とAWS EC2／AWS Amplify／GitHub Pagesでの公開を経験し、製造IT・Engineering・DX/AX領域へ専門性を広げています。',
      },
    ],
  },
  career: [
    {
      id: 'automotive-bom-system',
      projectName: '国内大手自動車メーカー 製品情報およびマスタデータシステム改善',
      period: '2024.11 ~ 2026.10',
      domain: 'BOM（Bill of Materials）・マスタデータ・ERP連携',
      summary:
        '製品情報およびマスタデータ体系の変更に伴い、BOM・マスタデータ管理領域および関連システムを改善し、外部ERP連携および旧・新体系の並行運用機能を開発しました。',
      roleDetails: {
        role: '業務画面および関連ビジネスロジック開発専任',
        scopes: [
          '既存ソースコードの分析および影響範囲の把握',
          '画面設計書に基づく開発方針の検討およびPLとの実装方式協議',
          '業務画面、JavaサービスロジックおよびSQL Mapper開発',
          'データ処理および外部ERPシステム連携の実装',
          '担当機能のテストおよび不具合の原因分析・修正',
          '業務部門テストからのフィードバック反映および機能改善',
        ],
        workflowSteps: [
          '既存システム分析',
          '実装方針検討・協議',
          '機能開発',
          'テスト・不具合修正',
          'フィードバック反映',
        ],
      },
      responsibilities: [
        'BOM（Bill of Materials）およびマスタデータ管理領域の開発と体系変更に伴う関連システム改善',
        '業務オーダーの作成・参照・状況管理機能の開発および製造関連業務システム画面の開発参画',
        '旧・新データ体系の並行運用機能の開発および処理ミス防止のための画面・業務プロセス改善',
        'Javaサービスロジックの実装およびデータ構造変更に対応するSQL Mapper・SQL作成',
        'カラム構造およびデータ型が異なるデータのUNION ALLベース統合参照の実装',
        'Oracle PL/SQLベースの共通エラー検証ロジック改善',
        '業務データ加工および外部ERPシステムとのHTTPSベースREST API連携、SSL/TLS証明書処理の実装',
        'JSONレスポンスのパースおよび処理結果に応じたDBトランザクションのコミット・ロールバック実装',
      ],
      techTags: [
        'Java',
        'Spring',
        'Oracle',
        'PL/SQL',
        'SQL Mapper',
        'REST API',
        'HTTPS',
        'SSL/TLS',
        'JSON',
        'BOM',
        'ERP連携',
      ],
    },
    {
      id: 'nonferrous-procurement-conversion',
      projectName: '国内非鉄金属製錬企業 購買システムコンバージョン',
      period: '2024.04 ~ 2024.09',
      domain: '購買・取引先管理システムコンバージョン',
      summary:
        '購買および取引先管理システムのコンバージョンプロジェクトに参画し、承認・単価契約・協力会社入札・入札原価情報管理の画面およびデータ処理ロジックを開発しました。',
      responsibilities: [
        '購買および取引先管理システムのコンバージョンプロジェクトに参画',
        '承認、単価契約、協力会社入札に関する機能開発',
        '入札原価情報管理機能の開発',
        'MS SQL Serverベースのデータ参照および処理ロジック開発',
        '業務画面および連携データ処理ロジックの開発',
      ],
      techTags: ['Java', 'JavaScript', 'MS SQL Server', 'SQL', '購買システム'],
    },
    {
      id: 'shipbuilding-ims-system',
      projectName: '国内造船・重工業エンジニアリング企業 統合管理システム開発',
      period: '2023.11 ~ 2024.03',
      domain: '社内統合管理システム',
      summary:
        '社内統合管理システム開発プロジェクトに参画し、カレンダー機能および社内保健管理機能を開発しました。',
      responsibilities: [
        '社内統合管理システム開発プロジェクトに参画',
        'カレンダーおよび社内保健管理機能の開発',
      ],
      techTags: ['Java', 'Spring', 'JavaScript', 'SQL'],
    },
  ],
  skills: [
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Javaビジネスロジック、サーバー実装、ビルド・WAS運用環境',
      skills: [
        { name: 'Java', usage: 'work' },
        { name: 'Spring', usage: 'work' },
        { name: 'MyBatis', usage: 'work' },
        { name: 'PHP', usage: 'work' },
        { name: 'Maven', usage: 'work' },
        { name: 'Apache Tomcat', usage: 'work' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      subtitle: 'データ参照・処理、エラー検証およびプロシージャ実装',
      skills: [
        { name: 'Oracle', usage: 'work' },
        { name: 'MS SQL Server', usage: 'work' },
        { name: 'SQL', usage: 'work' },
        { name: 'PL/SQL', usage: 'work' },
        { name: 'SQL Mapper', usage: 'work' },
      ],
    },
    {
      id: 'frontend-env',
      title: 'Frontend・業務システム開発環境',
      subtitle: '企業業務画面の開発およびUIプラットフォーム活用',
      skills: [
        { name: 'JavaScript', usage: 'work' },
        { name: 'Vue.js', usage: 'work' },
        { name: 'jQuery', usage: 'work' },
        { name: 'JSP', usage: 'work' },
        { name: 'MiPlatform320', usage: 'work' },
        { name: 'FSP', usage: 'work' },
        { name: 'XPlatform', usage: 'work' },
      ],
    },
    {
      id: 'integration',
      title: 'Integration',
      subtitle: '外部システム連携およびセキュア通信処理',
      skills: [
        { name: 'REST API', usage: 'work' },
        { name: 'JSON', usage: 'work' },
        { name: 'HTTPS', usage: 'work' },
        { name: 'SSL/TLS', usage: 'work' },
      ],
    },
    {
      id: 'vcs',
      title: 'Version Control & Collaboration',
      subtitle: 'ソースコード構成管理およびプロジェクト協業ツール',
      skills: [
        { name: 'CVS', usage: 'work' },
        { name: 'SVN', usage: 'work' },
        { name: 'Git', usage: 'work' },
        { name: 'Jira', usage: 'work' },
        { name: 'Confluence', usage: 'work' },
        { name: 'Flow', usage: 'work' },
        { name: 'Slack', usage: 'work' },
      ],
    },
    {
      id: 'enterprise-domain',
      title: 'Enterprise Domain',
      subtitle: '製造・購買業務ドメインのシステム開発経験',
      skills: [
        { name: 'BOM', usage: 'work' },
        { name: 'マスタデータ', usage: 'work' },
        { name: '購買システム', usage: 'work' },
        { name: 'ERP連携', usage: 'work' },
      ],
    },
    {
      id: 'ai-tools',
      title: 'AI Tools',
      subtitle: '生成AIを活用した実装・コード修正およびCLI開発環境活用',
      skills: [
        { name: 'Claude', usage: 'work' },
        { name: 'AI CLI', usage: 'work' },
        { name: 'ChatGPT', usage: 'project' },
        { name: 'Gemini', usage: 'project' },
        { name: 'Antigravity', usage: 'project' },
        { name: 'Codex', usage: 'project' },
      ],
    },
    {
      id: 'automation',
      title: 'Automation',
      subtitle: '定期実行および情報収集の自動化構成',
      skills: [
        { name: 'GitHub Actions', usage: 'project' },
        { name: 'RSS', usage: 'project' },
      ],
    },
    {
      id: 'cloud-deployment',
      title: 'Cloud & Deployment',
      subtitle: '個人Webサービスの公開・クラウドホスティング活用（アカウント連携・AI活用設定）',
      skills: [
        { name: 'AWS EC2', usage: 'project' },
        { name: 'AWS Amplify', usage: 'project' },
        { name: 'GitHub Pages', usage: 'project' },
        { name: 'GitHub Actions', usage: 'project' },
      ],
    },
    {
      id: 'personal-learning',
      title: '個人学習・実習',
      subtitle: '教育および大学講義に基づく実習・学習技術',
      skills: [
        { name: 'Python', usage: 'learning' },
        { name: 'Microsoft Azure', usage: 'learning' },
      ],
    },
    {
      id: 'bi-visualization',
      title: 'BI・可視化',
      subtitle: '経営情報可視化能力 資格取得',
      skills: [{ name: 'Tableau', usage: 'certified' }],
    },
  ],
  aiAutomation: [
    {
      id: 'handover-html-tool',
      title: '引き継ぎ用HTMLドキュメント作成ツール',
      category: '業務改善ツールの企画・実装・実務活用',
      problem:
        '業務引き継ぎの際に画面キャプチャ、説明、コード、参考リンク、ファイルパスなどを整理・共有する作業に手間がかかっていました。一貫した構造の単一HTMLファイルで引き継ぎ資料を作成できるよう、要件と機能を自ら企画しました。',
      solution: [
        '引き継ぎ作業の課題を整理し、必要な入力項目とドキュメント構造を自ら設計',
        '生成AIを活用して機能を実装し、実際の利用フローに合わせて反復改善',
      ],
      features: [
        '大分類および画面セクションの追加、項目の並び替え',
        '画像、説明、コード、リンク、パス情報の項目別登録',
        'クリップボードからの画像貼り付け対応',
        '作成内容のプレビューおよび単一HTMLファイルとしての保存',
      ],
      techStack: ['生成AI', 'JavaScript', 'HTML'],
      result:
        '自ら企画し生成AIを活用して実装・改善したツールを、実際の業務引き継ぎ資料の作成に活用しました。',
    },
    {
      id: 'overseas-news-automation',
      title: '海外ニュース収集・翻訳・自動配信パイプライン',
      category: 'ワークフロー自動化構築',
      problem:
        '海外ニュースを定期的に確認・韓国語翻訳して受け取る作業を、常時稼働サーバー費用や過度なLLMトークン費用なしで自動化しました。',
      solution: [
        'Codexを活用して収集・翻訳・メッセージ配信の自動化ロジックを開発',
        'GitHub Actionsによる定期実行で常時稼働サーバー費用なしの運用を実現',
        'LLMトークン使用量と運用コストを考慮し、翻訳サービスを組み合わせた処理構造で設計',
      ],
      flowSteps: [
        'GitHub Actions定期実行',
        'RSSニュース収集',
        '翻訳サービス',
        'KakaoTalkメッセージ配信',
      ],
      features: [
        'GitHub Actionsベースの定期実行スケジューリング',
        'RSSフィードからの海外ニュース自動収集',
        '翻訳サービスを用いた韓国語翻訳処理',
        'KakaoTalkメッセージ自動配信',
      ],
      techStack: ['Codex', 'GitHub Actions', 'RSS', 'REST API'],
      result:
        'LLMトークン使用量および運用コストを考慮した構成で、海外ニュースの収集・翻訳・KakaoTalk自動配信フローを構築しました。',
    },
  ],
  additionalAi: {
    title: 'その他のAI活用経験',
    items: [
      'AI CLI開発環境の構築',
      '生成AIを活用したソースコード修正および開発業務への適用',
    ],
  },
  projects: [
    {
      id: 'hotelflow-ax',
      title: 'HotelFlow AX — リアルタイムデータ基盤AI運営分析チャットボット',
      period: '2026.12',
      tagline:
        '「なぜ昨日より売上が下がったのか？」— ひとことの質問から始まるリアルタイム業務データ照会・比較・要因分析',
      summary:
        '予約・客室・決済・売上・清掃などランダム性を付与した仮想の変動運営データを自然言語で照会・比較・分析するAIチャットボットです。25室のリアルタイム仮想ホテル環境を構築し、AI（自然言語理解・ツール選択・解説）とバックエンド（業務ルール・金額計算・権限・コスト制限）の責任を分離して生成AIで実装し、AWS EC2へ公開しました。',
      spotlightDialogue: {
        title: '初期テスト時のAIチャットボットマルチターン分析事例 — クリスマスイブ売上減少の要因追跡',
        subtitle:
          '初期テスト時の実検証ログに基づく構成（現行指標名・サーバー検証済み増減額反映・最新キャプチャの客室売上 -48.1%とは集計時点・基準を区分）',
        turns: [
          {
            question: '12月24日の売上',
            answer:
              '12月24日の純収納額は2,481,600ウォンです（総決済額3,035,600ウォン − 返金額554,000ウォン）。',
            routeBadge: '期間統計の直接照会 · 104ms',
          },
          {
            question: '前日と比較して',
            answer:
              '前日12月23日（4,743,000ウォン）より2,261,400ウォン（47.7%）減少しました。',
            routeBadge: 'Gemini API · 文脈引き継ぎ',
          },
          {
            question: 'なぜ？クリスマスイブなのに。',
            answer:
              '12月24日の客室稼働率は88%で前日（76%）より上昇しました。ただし宿泊日と決済日が異なるため、稼働率が高くても当日決済額は低く表れることがあります。',
            routeBadge: 'Gemini API · 要因分析',
          },
        ],
        takeaway:
          '改善インサイト：実テストを通じて集計基準の違いが分析精度に直結することを発見し、宿泊日基準の客室売上と取引日基準の純収納額を分離してAIが両指標を区別し分析できるよう改善しました。',
      },
      userRoles: [
        '業務システムの照会・分析課題の定義およびAXサービス企画',
        'AIチャットボットとバックエンド業務ロジックの役割分担設定',
        '実対話テストによる制約・指標定義課題の発見と改善依頼',
        'APIコスト上限・フォールバック切替およびデータ隔離要件定義',
        '生成AIを活用した反復実装・検証およびAWS EC2公開',
      ],
      features: [
        'Spring AI Tool Callingによる12種の読み取り専用業務ツールで稼働率・予約・売上・清掃ボトルネック・チェックイン遅延リスク・Policy RAGをリアルタイム照会',
        '文脈を引き継ぐマルチターン対話およびAI（意図把握・ツール選択・説明）とバックエンド（業務ルール・金額計算・権限制御）の役割分離',
        '単純照会はサーバー直接応答（外部呼出0円）、複合分析はGemini API利用、並列リクエスト時の予算先取り精算と無料API・ルールフォールバック自動切替',
        'ユーザー別独立サンドボックス隔離、プロンプトインジェクション・機密情報防御、ツール呼出監査ログおよび利用回数制限',
        '7商品・25室・1年分の初期統計を備えた離散事象シミュレーション（DES）およびSSEによるリアルタイム画面更新',
      ],
      system: {
        overview:
          'Spring AI 1.1、Gemini API、Java 21・Spring Boot、React・TypeScript、PostgreSQL（Flyway）、AWS EC2・Docker Compose・Caddy基盤で生成AIを活用して実装・公開しました。バックエンド自動テスト176件、読み取り専用ツール12種、過去統計3,620件照合（不一致0件）、セキュリティ・隔離・コスト切替検証を通過しています。',
        architectureSteps: [
          '自然言語質問',
          'サーバー直接 / Spring AI·Gemini',
          '12種 Tool Calling',
          '計算・権限・コスト制御',
          'PostgreSQL・DES/SSE・EC2',
        ],
        architectureDiagram: {
          title: '全体システム構成図（ルーティング・分岐・ガードレール）',
          entrySteps: [
            { label: 'ブラウザ', detail: 'React · TypeScript' },
            { label: 'Caddy / AWS EC2', detail: 'Docker Compose' },
            { label: 'Spring Boot バックエンド', detail: 'ルーティング・業務計算', accent: 'primary' },
          ],
          branches: [
            {
              condition: '単純照会',
              nodes: [{ label: 'PostgreSQL DB直接参照', detail: '外部API呼出 0円', accent: 'secondary' }],
            },
            {
              condition: '複合分析',
              bidirectional: true,
              nodes: [
                { label: 'Spring AI · Gemini API', detail: '意図解釈・ツール選択' },
                { label: '読み取り専用 Tool Calling 12種', detail: '権限強制・Policy RAG' },
                { label: 'PostgreSQL', detail: 'DES 25室仮想環境・SSE' },
              ],
            },
          ],
          guardrail: {
            label: '共通ガードレール',
            items: ['ユーザー別サンドボックス隔離', '予算先取り・精算', '無料/ルールフォールバック自動切替'],
          },
          decisionsTitle: '主な設計判断',
          decisions: [
            '単純・複合経路の分離：明確な数値照会はDB直接応答（0円）とし、複合要因分析のみLLMへ委任して応答速度とAPIコストを両立しました。',
            '宿泊日売上と取引日純収納額の分離：初期テストで集計基準の差が分析混乱を招くことを確認し、両指標を分離してAIが区別説明できるよう改善しました。',
            'サンドボックス隔離と予算先取り：公開体験環境でユーザー別仮想ホテルデータを分離し、並列リクエスト時の予算先取り精算と多段フォールバックで超過課金を防止しました。',
          ],
        },
        technicalHighlights: [
          'AI（自然言語理解・ツール選択・解説）とバックエンド（金額計算・統計集計・権限強制）の明確な責任分離',
          'モデル別トークン・推定費用リアルタイム記録、予算超過防止の先取り精算、有料→無料API→ルールフォールバック多段切替',
          '読み取り専用業務ツール12種、ユーザー別サンドボックス隔離、プロンプトインジェクション防御および監査ログ',
          '検証結果：バックエンド自動テスト176件通過、過去仮想統計3,620件照合で不一致0件、ブラウザ統合テスト通過',
        ],
        techStack: [
          'Spring AI 1.1',
          'Gemini API',
          'Java 21',
          'Spring Boot',
          'Spring Security',
          'MyBatis',
          'React',
          'TypeScript',
          'PostgreSQL',
          'Flyway',
          'SSE',
          'AWS EC2',
          'Docker Compose',
          'Caddy',
        ],
        techNote:
          '生成AIにより選定・実装された技術が含まれており、実務保有技術スタックとは明確に区分して表記しています。',
      },
      screenshots: [
        {
          src: './images/projects/hotelflow-chatbot.png',
          alt: 'HotelFlow AX AI分析チャットボットのマルチターン対話画面',
          caption: 'AI分析チャットボット — 売上比較（リアルタイム参照・0円・29〜33 ms）→ 要因分析（有料API・トークン/費用・根拠範囲の明示）',
        },
        {
          src: './images/projects/hotelflow-dashboard.png',
          alt: 'HotelFlow AX リアルタイム運営ダッシュボード',
          caption: 'リアルタイム運営ダッシュボード — 25室稼働率・客室状態・DES制御',
        },
        {
          src: './images/projects/hotelflow-usage.png',
          alt: 'HotelFlow AX AI API状況およびコスト・フォールバック制御画面',
          caption: 'AI API状況 — 月間予算切替基準、モデル単価同期、フォールバック制御および呼出履歴ログ',
        },
      ],
      troubleshooting: [
        {
          issue:
            '初期の厳格なサーバー側キーワード検査・出力形式制限により自然な後続質問が遮断され、表記揺れで結果が変わったり形式検証失敗で有料応答が破棄される課題',
          aiApproach:
            '生成AIを活用して明確な単純照会のみサーバー直接処理とし、多様な表現・複合質問はAIへ委任する一方、アクセス権限・金額計算・費用制限はサーバー強制へ再設計',
          result:
            '自然なマルチターン後続質問の応答性を改善し、不要なレポート生成や有料応答の破棄を抑えつつデータ信頼性と対話柔軟性を両立',
        },
        {
          issue:
            '初期テスト時のクリスマスイブ（12月24日）に稼働率が88%へ上昇（前日76%）したにもかかわらず当日純収納額が47.7%減少し、売上解釈に混乱が生じた課題',
          aiApproach:
            '実テストで発見した集計基準の差異を定義し、生成AIを活用して宿泊日基準の客室売上と取引日基準の純収納額を分離（過去統計3,620件を照合検証）',
          result:
            'AIが両指標の違いを踏まえて要因説明できるよう改善し、実務AI適用には業務ドメインとデータ構造理解が不可欠であることを実証',
        },
        {
          issue:
            '外部公開体験時の並列リクエストによるAI API予算超過、プロンプトインジェクションおよびユーザー間データ混在のリスク',
          aiApproach:
            '生成AIを活用して予算先取り精算、有料→無料API→ルールフォールバック自動切替、ユーザー別サンドボックス・12種読み取り専用ツール・監査ログを適用',
          result:
            'セキュリティ・隔離・コスト切替検証およびバックエンド自動テスト176件を通過し、AWS EC2上で公開体験サービスを運用',
        },
      ],
      demoUrl: 'https://hotelflow-ax.duckdns.org',
      githubUrl: 'https://github.com/m8crobe/hotel-flow',
    },
    {
      id: 'paint-mixer',
      title: 'Paint Mixer — 絵の具調合シミュレーター',
      period: '2026.12',
      tagline: 'ボトルネック計測に基づく部分更新最適化および自動テスト適用',
      summary:
        'ブラウザ上で絵の具の配合プロセスと色変化を視覚的に探索できるWebアプリケーションです。サービスの機能範囲と視覚表現の方向性を定義し、Codexを活用して実装および反復改善を進め、GitHub Pagesを通じて公開しました。',
      userRoles: [
        'サービスアイデアおよび機能企画',
        '絵の具の混合方式と視覚表現の方向性設定',
        '生成AIを活用した機能実装',
        '実装結果の確認および改善依頼',
        '静的Web公開環境の活用',
      ],
      features: [
        '重量単位（0.1 g〜100.0 g）での顔料投入（Dropper・Paint）',
        'パレットナイフによる局所混合および全体撹拌（Mix all）',
        '絵の具の上層・下層分離モデルによる層別混合表現',
        '表面色の採取およびHEX・RGBカラー情報の確認・コピー',
        '配合比率および予想調合色の確認（Mix recipe）',
        'デスクトップポインタおよびモバイルタッチ操作対応',
      ],
      system: {
        overview:
          'バックエンドサーバーやDBを用いずブラウザ上で完結する静的SPA構成で、Codexを活用して実装・改善し、GitHub ActionsおよびGitHub Pagesで公開しました。WebGL 2、Canvas 2D描画、混色アルゴリズム、Playwrightテストは生成AIを活用して適用された技術です。',
        architectureSteps: [
          'ユーザー入力（ポインタ・タッチ）',
          '層別顔料モデル',
          'WebGL 2 / Canvas 2D描画',
          '単体・Playwrightテスト',
          'GitHub Actions → GitHub Pages',
        ],
        technicalHighlights: [
          'WebGL 2シェーダーおよびCanvas 2Dデュアルレンダラー（非対応環境での自動切替）',
          '上層・下層分離モデルおよび重量加重の混色近似（Kubelka–Munk・Oklab）',
          '単体テスト21件およびPlaywright Chromium E2E 14シナリオの自動検証',
          'GitHub Actions手動リリースワークフローによるGitHub Pages静的公開',
        ],
        techStack: [
          'React',
          'TypeScript',
          'Vite',
          'WebGL 2',
          'Canvas 2D',
          'Playwright',
          'GitHub Actions',
          'GitHub Pages',
          'Codex',
        ],
        techNote:
          '生成AI（Codex）により選定・実装された技術が含まれており、保有技術スタックとは明確に区分して表記しています。',
      },
      screenshots: [
        {
          src: './images/projects/paint-mixer-workspace.png',
          alt: 'Paint Mixer メイン作業室画面',
          caption: 'WebGL 2シェーダーによるメイン作業室 — 顔料配置と質感表現',
        },
        {
          src: './images/projects/paint-mixer-interaction.jpg',
          alt: 'Paint Mixer 配置・局所混合・全体撹拌の段階別変化',
          caption: '顔料配置 → パレットナイフ局所混合 → Mix all全体撹拌の変化プロセス',
        },
        {
          src: './images/projects/paint-mixer-dropper.png',
          alt: 'Paint Mixer Dropperおよび調合分析パネル',
          caption: 'Dropper 0.1 g配置、Color picker表面色採取、Mix recipe重量比パネル',
        },
      ],
      troubleshooting: [
        {
          issue: 'ナイフ移動時にパレット全体を毎フレーム再描画していたことによる処理遅延',
          aiApproach:
            '生成AI（Codex）を活用し、変更領域のみを部分更新する描画最適化方式を適用',
          result:
            '同一測定環境での中央処理時間をCanvas 2D 48.1 ms → 5.9 ms、WebGL 2 69.1 ms → 16.8 msへ短縮し、全体再描画との一致を確認',
        },
        {
          issue: '新規配置直後に下層と平均化される現象および全体撹拌初フレームでの一括統合',
          aiApproach:
            '生成AIを活用して顔料場を上層・下層に分離し、全体撹拌を22段階へ分割する処理へ改善',
          result:
            '配置直後の表面色を維持しつつ、撹拌時に下層顔料が段階的に浮かび上がる視覚表現を実現',
        },
        {
          issue: '高輝度領域での反射帯の暗転およびE2Eテストにおけるスクロール座標の誤判定',
          aiApproach:
            '生成AIを活用して輝度エンコード範囲を拡張し、クリック直前の座標再取得へテストを修正',
          result:
            '反射帯の途切れを解消し、単体テスト21件およびPlaywright E2E 14シナリオすべてを通過',
        },
      ],
      demoUrl: 'https://m8crobe.github.io/paint-mixer/',
      githubUrl: 'https://github.com/m8crobe/paint-mixer',
    },
    {
      id: 'fruit-archive',
      title: 'Fruit Archive — 定期データ収集基盤フルーツアーカイブ',
      period: '2026.12',
      tagline: '定期的な公共・外部API自動収集パイプラインおよび相場・品種データ整合性管理',
      summary:
        '定期的な公共・外部API自動収集パイプラインを基盤に、韓国内で流通する果物の種類・詳細品種・市場相場・検索人気度を探索できるデータ基盤Webサービスです。サービスの目的と要件を定義し、生成AIを活用してWebサービス実装、自動収集構成およびAWS Amplifyでの公開を行いました。',
      userRoles: [
        'サービス企画および要件定義',
        '主要機能とユーザー体験の方向性設定',
        '生成AIを活用した機能実装および反復改善',
        '実装結果の確認および改善依頼',
        '運用コストを考慮したサービス構成方針の設定',
        'AWSアカウント作成およびサービス連携',
        '生成AIを活用したサービス公開',
      ],
      features: [
        '公共API（aT/KAMIS・国立種子院）および外部APIベースの定期自動収集パイプライン運用',
        '国内流通果物（50種）および詳細品種（175種）情報・検証済み実物写真（110種、AI参考2種を別途明記）の提供',
        '品種ごとの特徴・育種系譜および市場相場情報の照会',
        'Naver Search Ad APIベースの外部検索人気度並び替え（175種）',
        '代表包装規格基準の価格表示、100g・1kg・1個あたり換算および90日相場推移グラフ',
        '同一果物内の詳細品種比較および月別の旬カレンダー',
        'リアルタイムのデータ収集状況および自動化履歴確認（Data Lab）',
      ],
      system: {
        overview:
          'Next.js、Serverless PostgreSQL 17、AWS Amplify Gen 3（Basic無料プラン、eu-north-1）基盤で生成AIを活用して実装・公開したWebサービスです。現在の利用条件および使用量範囲（DB 1 GB・転送量100 GB/月・超過課金デフォルト無効）内で追加インフラ費用なく運用しており（恒久無料保証ではありません）、下記の構成・技術は生成AIを通じて適用されました。',
        architectureSteps: [
          '公共・外部API',
          'Python収集器・AI Agent',
          'POST /api/ingest',
          'PostgreSQL 17 (RLS)',
          'Next.js・AWS Amplify Gen 3',
        ],
        architectureDiagram: {
          title: '定期データ収集パイプライン構成図',
          entrySteps: [
            { label: '公共・外部API', detail: 'aT/KAMIS・国立種子院・検索API' },
            { label: 'Python収集器・AI Agent', detail: '定期自動収集' },
            { label: 'POST /api/ingest', detail: 'Bearer・JSON Schema検証' },
            {
              label: 'Serverless PostgreSQL 17',
              detail: '27テーブルRLS・観測日基準冪等UPSERT',
              accent: 'primary',
            },
          ],
          consumerNode: {
            relation: '読み取り専用参照（anon SELECT）',
            node: {
              label: 'Next.js・AWS Amplify Gen 3',
              detail: '品種図鑑・90日相場推移・Data Lab',
              accent: 'secondary',
            },
          },
          decisionsTitle: '主な設計判断',
          decisions: [
            '書込境界とRLS分離：公開WebはRLSでanon SELECT専用に制限し、収集データの登録はBearer認証・JSON Schema検証を通す/api/ingest単一経路に集約しました。',
            '価格種別分離と冪等UPSERT：公共平均価格と実販売価格を分離し、観測日基準のUPSERTで定期再実行時の時系列重複を防止しました。',
          ],
        },
        technicalHighlights: [
          '27テーブル規模のリレーショナルデータベーススキーマ（Serverless PostgreSQL 17）',
          '全テーブルRLS（anon SELECT専用）によるデータアクセス権限制御',
          'Bearer認証およびJSON Schema検証を備えた制限書き込みAPI（/api/ingest）',
          'データ重複を防ぐ冪等UPSERTおよびSQLマイグレーション（14種）によるデータ移行',
          '外部APIデータ収集・加工、定期的なAntigravity Cloud Automations連携およびPreview／Production環境構成',
        ],
        techStack: [
          'Next.js',
          'React',
          'TypeScript',
          'PostgreSQL',
          'Python',
          'AWS Amplify',
          '公共API',
          'Naver Search Ad API',
          'Antigravity',
        ],
        techNote:
          '生成AIにより選定・実装された技術が含まれており、保有技術スタックとは明確に区分して表記しています。',
      },
      screenshots: [
        {
          src: './images/projects/fruit-archive-home.png',
          alt: 'Fruit Archive メイン画面',
          caption: 'メイン画面 — スポットライト、175品種の図鑑および直近相場の果物',
        },
        {
          src: './images/projects/fruit-archive-price.png',
          alt: 'Fruit Archive 品種相場推移グラフ画面',
          caption: '品種詳細の相場推移 — 90日グラフおよび100g・1kg・1個あたり価格換算',
        },
        {
          src: './images/projects/fruit-archive-datalab.png',
          alt: 'Fruit Archive Data Lab リアルタイム運用状況',
          caption: 'Data Lab — PostgreSQL 17リアルタイム集計および定期収集履歴',
        },
      ],
      troubleshooting: [
        {
          issue:
            '初期加工品フィルタで地名（「山清」）を誤検知し、一般果物名やブランド同音異義語が人気順位を汚染していた課題',
          aiApproach:
            '生成AIを活用して接尾辞文脈正規表現・品種保護リストを適用し、上位検索キーワードを詳細品種名へ整理して再収集を実施',
          result:
            '加工品フィルタ検証18/18の精度を確認し、全175品種の検索量データを精製基準で確保',
        },
        {
          issue:
            '公共平均小売価格（aT/KAMIS）と実販売価格の混在リスクおよび複数日付の時系列登録時の重複・上書き課題',
          aiApproach:
            '生成AIを活用して価格種別をスキーマレベルで分離し、観測日基準の冪等UPSERT方式へ取り込みロジックを拡張',
          result:
            '相場記録27品種・累計755件（aT/KAMIS公共調査722件含む）を重複なく蓄積し、90日推移グラフを実装',
        },
        {
          issue:
            '韓国固有品種の著作権・実物一致写真の確保およびPreview環境からProduction環境へのデータ移行課題',
          aiApproach:
            '生成AIを活用して公共ヌリ第1類型・Wikimedia Commonsメタデータ照合と14種のSQLマイグレーション移行手順を構成',
          result:
            '要確認28種の公開を保留し、検証済み実物写真110種（63%）と明記済みAI参考2種を公開、PreviewとProduction間のデータ一致状態で本番公開を完了',
        },
      ],
      demoUrl: 'https://fruit-archive.amplify.app/',
      githubUrl: 'https://github.com/m8crobe/fruit-archive',
    },
  ],
  manufacturing: {
    badge: '開発転向前の製造現場実務経験（約3年・ソフトウェア開発経歴と区分）',
    intro:
      'ソフトウェア開発者へ転向する前、約3年間にわたりカメラモジュールなどの電子部品製造現場を中心に半導体製造現場まで、生産・検査および不良品在庫管理業務に従事しました。現場でMESや在庫整合性管理プロセスを実体験した背景を、製造業務システムのデータフロー理解に活かしています。',
    experiences: [
      'カメラモジュール等電子部品および半導体の製造・検査業務',
      '所属作業班内におけるカメラモジュール不良品在庫管理の専任担当',
      'MESベースの在庫管理および月次実物棚卸業務',
      '実物在庫とシステム在庫の整合性管理',
      '不良品の再作業・再検査および検査結果の管理',
    ],
    domainBridges: [
      {
        fieldExperience: 'カメラモジュール等電子部品・半導体の製造検査および再作業・再検査業務',
        itContext: 'BOM（Bill of Materials）・マスタデータ・業務オーダーなど製造業務システムの用語と処理フロー理解',
      },
      {
        fieldExperience: 'MESベースの不良品在庫管理、月次実物棚卸および実物・システム在庫の整合性管理',
        itContext: 'データ検証ロジック、例外処理、外部ERP連携時のトランザクション整合性確認の観点に活用',
      },
      {
        fieldExperience: '製造現場システム（MES）の実ユーザーとしての操作経験',
        itContext: '業務ミス防止のための画面改善および旧・新体系並行運用環境実装時のユーザー動線配慮',
      },
    ],
  },
  education: [
    {
      id: 'knou-cs',
      school: '韓国放送通信大学校',
      major: 'コンピュータ科学科',
      status: '在学中',
    },
    {
      id: 'knou-biz',
      school: '韓国放送通信大学校',
      major: '経営学科',
      status: '卒業',
    },
  ],
  certifications: [
    {
      id: 'eip',
      name: '情報処理技師（韓国国家資格）',
      category: 'IT・ソフトウェア',
    },
    {
      id: 'sqld',
      name: 'SQL開発者（SQLD）',
      category: 'データベース',
    },
    {
      id: 'bis',
      name: '経営情報視覚化能力（BIスペシャリスト）',
      category: 'BI・データ可視化',
    },
    {
      id: 'com1',
      name: 'コンピュータ活用能力 1級',
      category: 'OA・データ活用',
    },
    {
      id: 'history1',
      name: '韓国史能力検定試験 1級',
      category: '教養・歴史',
    },
  ],
};
