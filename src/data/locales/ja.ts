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
      '2023年9月よりJavaベースの企業業務システム開発に従事しています。BOM（Bill of Materials）・マスタデータ管理、購買システムコンバージョン、外部ERP連携など製造業を中心とした業務システム開発を担当してきました。また、ソフトウェア開発経歴とは別に、開発転向前に約3年間の製造現場実務経験を有しています。これらの実務経験と生成AI・自動化活用の取り組みを土台に、製造IT・Engineering・DX/AX・バックエンド開発分野へと専門性を広げています。',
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
        title: '生成AIを活用した業務改善と専門性の拡張方向',
        description:
          '業務引き継ぎ用HTMLドキュメント作成ツールを自ら企画・実装して実務に活用し、海外ニュース収集・翻訳・自動配信を構築しました。製造IT・Engineering・DX/AX領域への拡張を目指しています。',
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
      id: 'personal-learning',
      title: '個人学習・実習',
      subtitle: '大学講義での実習およびクラウド基礎学習',
      skills: [{ name: 'Microsoft Azure', usage: 'learning' }],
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
      title: '海外ニュース自動収集・配信パイプライン',
      category: 'ワークフロー自動化構築',
      problem:
        '海外ニュースを定期的に確認・翻訳して受け取る作業を自動化するにあたり、LLMトークン消費量および運用コストを抑えた構成が必要でした。',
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
      id: 'fruit-archive',
      title: 'Fruit Archive — 果物アーカイブ',
      period: '2026.12',
      summary:
        '韓国国内で流通する50種の果物・175品種の育種系統、代表販売規格に基づく市場相場、外部検索人気度、関連ニュースを自動蓄積するデータ基盤の果物アーカイブWebサービスです。要件定義・DBスキーマ・最小権限の書き込み境界・維持費0円クラウド構成を自ら設計し、公共API・Naver検索広告API・Google Antigravity AI Research Agentを組み合わせてAWS Amplify Gen 3 Production環境へ公開しました。',
      problem:
        '広告色の強い最安値比較サイトではなく、消費者が珍しい品種を発見し特徴や90日間の価格推移をログイン不要ですぐ探索でき、かつ仮想データを使わず月額0円で自動運用できるアーカイブの構築を目指しました。',
      features: [
        '50種・175品種の果物図鑑（外部月間検索数による人気順・旬順・価格順ソート、検証済み実物写真・相場フィルタ）',
        '実際の購入規格（1パック・1kg等）を主軸とした非広告型の匿名相場表示および100g/1kg/個単価切替・90日SVG推移グラフ',
        'aT/KAMIS 90日間公式小売平均価格（649件）・Naver検索広告月間検索数（全175品種100%）・国立種子院品種コード（55,493件）API連携',
        '同一果物内の品種比較（/compare）、新着・新発売アーカイブ（/new）、月別収穫・販売シーズンカレンダー（/calendar）',
        'AWS PostgreSQL 17の実蓄積指標・収集方式比率・自動化実行履歴を公開するData Lab（/data-lab）',
      ],
      techStack: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'PostgreSQL 17',
        'AWS Amplify Gen 3',
        'Python',
        'aT/KAMIS Open API',
        'Naver Search Ad API',
        'Antigravity',
      ],
      architecture: {
        description:
          'AWS Amplify Gen 3 Basic無料プラン（月額0円・eu-north-1）上でNext.js 16フルスタックアプリと27テーブル構成の正規化PostgreSQL 17を運用しています。全テーブルにRLS（anon SELECT専用）を適用し、運用エージェント・収集モジュールにはDB直接接続や削除・DDL権限を付与せず、Bearer認証・JSON Schema検証・加工品遮断・冪等UPSERTを備えた単一のPOST /api/ingest経路のみを許可しました。公共API収集・単位換算・代表規格選定は決定論的なPython/TypeScriptコードで処理し、非定型な品種マッチング・新品種探索・初回写真キュレーションのみAIに分離委任しています。無料枠内でPreviewとProductionの2環境を併存させ、12件のSQLマイグレーションと13バッチの実測データを無損失で移行しました。',
      },
      screenshots: [
        {
          src: './images/projects/fruit-archive-catalog.png',
          alt: 'Fruit Archive 果物図鑑の人気順一覧画面',
          caption: '果物図鑑 — Naver月間検索数による人気順ソートと検証済み実物写真カード（全175品種）',
        },
        {
          src: './images/projects/fruit-archive-price-chart.png',
          alt: 'Fruit Archive 紅露リンゴの90日間相場推移グラフ画面',
          caption: '品種詳細 — aT/KAMIS 90日間公共小売平均価格のSVG推移グラフおよび単位・期間切替',
        },
        {
          src: './images/projects/fruit-archive-datalab.png',
          alt: 'Fruit Archive Data Lab リアルタイム運用状況画面',
          caption: 'Data Lab — AWS PostgreSQL 17のリアルタイム蓄積指標および自動化運用ステータス',
        },
      ],
      troubleshooting: [
        {
          issue: '韓国語加工品フィルタの地名誤検知（「山清」→果物シロップ）および一般果物名・同音異義語による検索人気順位の汚染',
          resolution:
            '接尾辞の文脈正規表現と品種保護リストを導入して加工品判別18/18精度を達成し、上位45品種の検索キーワードを全数監査して汚染5件を品種固有キーワードへ浄化・全175品種を再収集しました。',
        },
        {
          issue: 'aT/KAMIS 90日分過去データの登録時に単一日付へ上書きされる問題および公共平均価格と小売実売価格の混在リスク',
          resolution:
            'スキーマ上でprice_typeとデータ系列を分離し、/api/ingestが観測日（observed_date_kst）昇順に冪等登録するよう拡張して20品種649件の時系列を重複ゼロで反映しました。',
        },
        {
          issue: '韓国育成品種（甘紅・ルビーS・甘黄・黄金梨・秋姫等）のオープンライセンス実物写真不足および他品種誤登録リスク',
          resolution:
            '農村振興庁・政策ブリーフィング公共ヌリ第1類型HWPX内部XMLの元ファイル名・キャプションを直接解析して交差検証（甘豊→太秋の誤紐付け遮断等）し、4:3カードクロップ全数目視検収を経て137品種（人気TOP 10は100%）を確保しました。',
        },
      ],
      githubUrl: 'https://github.com/m8crobe/fruit-archive',
      demoUrl: 'https://fruit-archive.amplify.app/',
    },
    {
      id: 'paint-mixer',
      title: 'Paint Mixer',
      period: '2026.12',
      summary:
        '絵の具の質感と調合プロセスをブラウザ上で探索できる静的Webアプリケーションです。0.1 g単位で顔料を配置し、パレットナイフで局所混合または全体撹拌を行いながら色変化を確認・カラーコードを抽出できます。機能範囲・ビジュアル方針・改善基準・公開フローを自ら定義し、OpenAI Codexを活用して実装・ブラウザテスト・ドキュメント化を反復しました。',
      problem:
        '単純なRGB平均混合ではなく、実際の絵の具のように上層・下層が分かれて重なり、ナイフが触れた箇所から徐々に混ざり合い、重量比に基づく予想調合色と表面色を1画面で探索できるブラウザツールを目指しました。',
      features: [
        'Dropper（0.1 g単位配置）およびPaint（0.1～100.0 g座標指定配置）による顔料配置',
        '絵の具の上層・下層分離モデルに基づくSpatula局所混合およびMix all全体撹拌',
        'カラーホイール・彩度/明度調整・HEX/RGB入力、直近使用色およびユーザー保存色のローカル保持',
        'Color pickerによる表面顔料色の採取、Mix recipeでの全体予想色・重量比確認およびコードコピー',
        'デスクトップポインタ・モバイルタッチ操作、WebGL 2 / Canvas 2Dデュアルレンダラー自動切替',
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
      architecture: {
        description:
          'バックエンド・DBを用いず、すべての物理・色彩計算と描画をブラウザ側で完結する静的SPA構成です。WebGL 2シェーダー（厚み・法線に基づく反射計算）とCanvas 2Dが同一の顔料場データを共有し、WebGL非対応環境ではCanvas 2Dへ自動フォールバックします。上層・下層ごとの顔料質量分率を保持し、重量加重Kubelka–Munk近似で調合色を算出、Oklab距離で独自色見本から近似色名を検索します。GitHub Actionsの手動リリースワークフローでGitHub Pagesへ公開（維持費0円）し、ESLint、単体テスト21件、Playwright Chromium E2E 14シナリオで検証しました。',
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
          resolution:
            '変更領域のみを部分更新する方式へ改善し、同一実験環境における中央処理時間をCanvas 2Dで48.1 ms → 5.9 ms、WebGL 2で69.1 ms → 16.8 msへ短縮し、全体再描画との画面一致を検証しました。',
        },
        {
          issue: '新規配置直後に下層と平均化される現象および撹拌開始フレームでの急激な層統合',
          resolution:
            '顔料場を上層・下層に分離して各層の質量分率を保持するモデルへ刷新し、撹拌処理を22段階に分割して下層顔料が段階的に混ざる挙動を実装しました。',
        },
        {
          issue: '高輝度領域でのハイライト帯の暗転およびE2Eテストにおける採取座標の誤判定',
          resolution:
            '輝度エンコード範囲を拡張して反射帯の途切れを解消し、スクロール前座標を参照していたE2Eテストをクリック直前の座標取得へ修正して全14シナリオを通過させました。',
        },
      ],
      githubUrl: 'https://github.com/m8crobe/paint-mixer',
      demoUrl: 'https://m8crobe.github.io/paint-mixer/',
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
