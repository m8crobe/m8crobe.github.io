export type Language = 'ko' | 'en' | 'ja';

export interface UiDictionary {
  pageTitle: string;
  skipToMain: string;
  brandSub: string;
  nav: {
    about: string;
    career: string;
    skills: string;
    aiAutomation: string;
    projects: string;
    manufacturing: string;
    education: string;
    contact: string;
  };
  header: {
    homeAria: string;
    navAria: string;
    savePdf: string;
    savePdfAria: string;
    toLightMode: string;
    toDarkMode: string;
    openMenu: string;
    closeMenu: string;
    languageAria: string;
  };
  hero: {
    coreTechLabel: string;
    savePdfBtn: string;
    viewCareerBtn: string;
    emailBtn: string;
    summaryTitle: string;
    summarySub: string;
  };
  about: {
    eyebrow: string;
    title: string;
  };
  career: {
    eyebrow: string;
    title: string;
    desc: string;
    roleLabel: string;
    scopeLabel: string;
    workflowLabel: string;
    tasksLabel: string;
    achievementsLabel?: string;
    problemLabel?: string;
    actionLabel?: string;
    resultLabel?: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    desc: string;
    filterAll: string;
    filterWork: string;
    filterProject: string;
    filterLearning: string;
    projectTechNotice: string;
    usageDesc: {
      work: string;
      project: string;
      learning: string;
    };
  };
  ai: {
    eyebrow: string;
    title: string;
    desc: string;
    problemLabel: string;
    solutionLabel: string;
    flowLabel: string;
    featuresLabel: string;
    techLabel: string;
    resultLabel: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    desc: string;
    summaryHeading: string;
    userRoleHeading: string;
    featuresHeading: string;
    systemHeading: string;
    appliedFeaturesLabel: string;
    techHeading: string;
    screenshotsHeading: string;
    troubleshootingHeading: string;
    issuePrefix: string;
    aiApproachPrefix: string;
    resultPrefix: string;
    linksHeading: string;
    screensCountLabel: string;
    viewDetailBtn: string;
    demoBtn: string;
    demoModalBtn: string;
    githubModalBtn: string;
    closeModalAria: string;
    clickToEnlarge: string;
    enlargeImageAria: string;
    closeLightboxAria: string;
    prevScreenAria: string;
    nextScreenAria: string;
    zoomInLabel: string;
    zoomOutLabel: string;
  };
  manufacturing: {
    eyebrow: string;
    title: string;
    desc: string;
    bridgeHeading: string;
    fieldLabel: string;
    itLabel: string;
  };
  education: {
    eyebrow: string;
    title: string;
    eduHeading: string;
    certHeading: string;
  };
  contact: {
    eyebrow: string;
    titleContact: string;
    titlePdfOnly: string;
    sendEmail: string;
    openProfile: string;
    pdfValue: string;
    savePdfBtn: string;
    resumePdfBtn: string;
  };
}

export const uiDictionaries: Record<Language, UiDictionary> = {
  ko: {
    pageTitle: '조나래 | Java 백엔드 · 제조 IT 개발자',
    skipToMain: '본문으로 바로가기',
    brandSub: '· Portfolio',
    nav: {
      about: '소개',
      career: '개발 경력',
      skills: '기술 역량',
      aiAutomation: 'AI · 자동화',
      projects: '프로젝트',
      manufacturing: '제조 현장 경험',
      education: '학력 · 자격증',
      contact: '연락처',
    },
    header: {
      homeAria: '홈으로 이동',
      navAria: '주요 섹션 메뉴',
      savePdf: 'PDF 저장',
      savePdfAria: '포트폴리오 PDF 저장 및 인쇄',
      toLightMode: '라이트 모드로 전환',
      toDarkMode: '다크 모드로 전환',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
      languageAria: '언어 선택',
    },
    hero: {
      coreTechLabel: '주요 기술 스택',
      savePdfBtn: 'PDF 포트폴리오 저장',
      viewCareerBtn: '주요 개발 경력',
      emailBtn: '이메일',
      summaryTitle: 'Summary',
      summarySub: '핵심 요약',
    },
    about: {
      eyebrow: 'About',
      title: '경력 개요 및 핵심 역량',
    },
    career: {
      eyebrow: 'Career',
      title: '소프트웨어 개발 경력',
      desc: '2023년 9월부터 Java 기반 SI 개발자로 근무하며 수행한 주요 기업 업무 시스템 개발·개선 프로젝트입니다.',
      roleLabel: '담당 역할',
      scopeLabel: '수행 범위',
      workflowLabel: '업무 수행 흐름',
      tasksLabel: '주요 개발 내용',
    },
    skills: {
      eyebrow: 'Skills',
      title: '기술 역량 및 개발 환경',
      desc: '실무 프로젝트 활용 기술, 개인 프로젝트·배포 활용 기술, 개인 학습 기술로 구분하여 정리했습니다.',
      filterAll: '전체',
      filterWork: '실무 활용',
      filterProject: '개인 프로젝트 활용',
      filterLearning: '개인 학습',
      projectTechNotice:
        '※ 개인 프로젝트에 적용된 Spring AI, Spring Boot, Next.js, React, TypeScript, PostgreSQL, Python, Docker Compose, WebGL 2, Playwright 등의 기술은 보유 기술 목록에 일괄 포함하지 않고, 아래 각 개인 프로젝트 항목의 ‘프로젝트 적용 기술(생성형 AI 활용 구현 포함)’에 구분 표기했습니다.',
      usageDesc: {
        work: '기업 업무 시스템 개발 실무 프로젝트에서 사용한 기술',
        project: '업무 개선 도구 제작, 개인 프로젝트 및 클라우드 배포에 활용한 기술',
        learning: '대학 강의 실습 및 역량 확장을 위해 학습 중인 기술',
      },
    },
    ai: {
      eyebrow: 'AI & Automation',
      title: '생성형 AI 활용 및 업무 자동화',
      desc: '업무 과정의 불편함을 직접 정의하고 생성형 AI 도구 및 자동화 환경을 활용해 구현·개선한 경험입니다.',
      problemLabel: '문제 정의',
      solutionLabel: '해결 방법',
      flowLabel: '처리 흐름',
      featuresLabel: '구현 기능',
      techLabel: '사용 기술',
      resultLabel: '결과',
    },
    projects: {
      eyebrow: 'Projects',
      title: '개인 프로젝트',
      desc: '서비스 기획과 요구사항을 정의하고 생성형 AI를 활용해 구현·개선·배포한 개인 웹서비스입니다. 지원자가 수행한 역할과 프로젝트 적용 기술을 구분해 정리했습니다.',
      summaryHeading: '프로젝트 소개',
      userRoleHeading: '사용자 수행 역할',
      featuresHeading: '주요 구현 기능',
      systemHeading: '시스템 구성 및 적용 기술',
      appliedFeaturesLabel: '프로젝트에 적용된 주요 구성',
      techHeading: '프로젝트 적용 기술',
      screenshotsHeading: '실제 서비스 화면',
      troubleshootingHeading: '기술적 문제 및 개선 결과',
      issuePrefix: '발생 문제',
      aiApproachPrefix: 'AI 활용 개선 방식',
      resultPrefix: '개선 결과',
      linksHeading: '서비스 및 저장소 링크',
      screensCountLabel: '실제 화면 {count}장 보기',
      viewDetailBtn: '화면 갤러리 · 전체 상세 보기',
      demoBtn: '서비스 바로가기',
      demoModalBtn: '라이브 서비스 열기',
      githubModalBtn: 'GitHub 저장소',
      closeModalAria: '프로젝트 상세 창 닫기',
      clickToEnlarge: '클릭하여 확대 보기',
      enlargeImageAria: '화면 확대 보기',
      closeLightboxAria: '확대 화면 닫기',
      prevScreenAria: '이전 화면',
      nextScreenAria: '다음 화면',
      zoomInLabel: '원본 크기',
      zoomOutLabel: '화면에 맞춤',
    },
    manufacturing: {
      eyebrow: 'Manufacturing Experience',
      title: '제조 현장 실무 경험',
      desc: '소프트웨어 개발 경력과 별개로, 개발 이전 약 3년간 수행한 제조 현장 실무 경험입니다.',
      bridgeHeading: '제조 현장 경험과 IT 업무 이해의 연결',
      fieldLabel: '제조 현장 경험',
      itLabel: 'IT 업무 시스템 이해',
    },
    education: {
      eyebrow: 'Education & Certifications',
      title: '학력 및 자격증',
      eduHeading: '학력 (Education)',
      certHeading: '자격증 (Certifications)',
    },
    contact: {
      eyebrow: 'Contact',
      titleContact: '연락처',
      titlePdfOnly: '포트폴리오 PDF 저장',
      sendEmail: '이메일 보내기 →',
      openProfile: '프로필 열기',
      pdfValue: '채용 지원용 A4 PDF 출력',
      savePdfBtn: 'PDF 포트폴리오 저장',
      resumePdfBtn: '이력서 PDF',
    },
  },
  en: {
    pageTitle: 'Narae Jo | Java Backend & Manufacturing IT Developer',
    skipToMain: 'Skip to main content',
    brandSub: '· Portfolio',
    nav: {
      about: 'About',
      career: 'Career',
      skills: 'Skills',
      aiAutomation: 'AI & Automation',
      projects: 'Projects',
      manufacturing: 'Manufacturing',
      education: 'Education',
      contact: 'Contact',
    },
    header: {
      homeAria: 'Go to top',
      navAria: 'Primary navigation',
      savePdf: 'Save PDF',
      savePdfAria: 'Save or print portfolio as PDF',
      toLightMode: 'Switch to light mode',
      toDarkMode: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageAria: 'Select language',
    },
    hero: {
      coreTechLabel: 'Core Tech Stack',
      savePdfBtn: 'Save PDF Portfolio',
      viewCareerBtn: 'Career Experience',
      emailBtn: 'Email',
      summaryTitle: 'Summary',
      summarySub: 'At a Glance',
    },
    about: {
      eyebrow: 'About',
      title: 'Career Overview & Core Capabilities',
    },
    career: {
      eyebrow: 'Career',
      title: 'Software Development Experience',
      desc: 'Enterprise business system development and enhancement projects delivered as a Java-based SI developer since September 2023.',
      roleLabel: 'Role',
      scopeLabel: 'Scope of Work',
      workflowLabel: 'Development Workflow',
      tasksLabel: 'Key Deliverables',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Technical Skills & Environments',
      desc: 'Categorized by production work experience, personal project & deployment usage, and ongoing learning—without arbitrary percentage ratings.',
      filterAll: 'All',
      filterWork: 'Production Work',
      filterProject: 'Personal Projects',
      filterLearning: 'Learning',
      projectTechNotice:
        'Note: Technologies applied in personal projects (Spring AI, Spring Boot, Next.js, React, TypeScript, PostgreSQL, Python, Docker Compose, WebGL 2, Playwright, etc.) are separated from core skills above and listed under each project’s "Applied Project Technologies" (including AI-assisted components).',
      usageDesc: {
        work: 'Used in production enterprise SI projects',
        project: 'Used in productivity tools, personal projects, and cloud deployment',
        learning: 'Studied through university coursework and hands-on lab practice',
      },
    },
    ai: {
      eyebrow: 'AI & Automation',
      title: 'Generative AI Utilization & Automation',
      desc: 'Practical initiatives defining workflow bottlenecks and building tools or automated pipelines with generative AI and CI tooling.',
      problemLabel: 'Problem',
      solutionLabel: 'Approach',
      flowLabel: 'Pipeline Flow',
      featuresLabel: 'Features',
      techLabel: 'Tech Stack',
      resultLabel: 'Outcome',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Personal Projects',
      desc: 'Personal web services planned with clear requirements and built, refined, and deployed using generative AI. Direct contributions are clearly separated from applied project technologies.',
      summaryHeading: 'Overview',
      userRoleHeading: 'My Direct Role',
      featuresHeading: 'Key Features',
      systemHeading: 'System Architecture & Applied Technologies',
      appliedFeaturesLabel: 'Applied System Components',
      techHeading: 'Applied Project Technologies',
      screenshotsHeading: 'Live Service Screens',
      troubleshootingHeading: 'Technical Issues & AI-Assisted Improvements',
      issuePrefix: 'Issue',
      aiApproachPrefix: 'AI-Assisted Approach',
      resultPrefix: 'Outcome',
      linksHeading: 'Service & Repository',
      screensCountLabel: 'View {count} Screens',
      viewDetailBtn: 'View Screens & Full Details',
      demoBtn: 'Live Service',
      demoModalBtn: 'Open Live Service',
      githubModalBtn: 'GitHub Repository',
      closeModalAria: 'Close project details',
      clickToEnlarge: 'Click to enlarge',
      enlargeImageAria: 'Enlarge screenshot',
      closeLightboxAria: 'Close enlarged image',
      prevScreenAria: 'Previous screen',
      nextScreenAria: 'Next screen',
      zoomInLabel: 'Actual Size',
      zoomOutLabel: 'Fit Screen',
    },
    manufacturing: {
      eyebrow: 'Manufacturing Experience',
      title: 'Prior Manufacturing Shop-Floor Experience',
      desc: 'Approximately 3 years of hands-on manufacturing operations experience prior to transitioning into software development.',
      bridgeHeading: 'Connecting Shop-Floor Experience to Enterprise IT',
      fieldLabel: 'Shop-Floor Experience',
      itLabel: 'Enterprise IT Perspective',
    },
    education: {
      eyebrow: 'Education & Certifications',
      title: 'Education & Certifications',
      eduHeading: 'Education',
      certHeading: 'Certifications',
    },
    contact: {
      eyebrow: 'Contact',
      titleContact: 'Contact',
      titlePdfOnly: 'Save PDF Portfolio',
      sendEmail: 'Send Email →',
      openProfile: 'Open Profile',
      pdfValue: 'A4 Print-Optimized PDF Export',
      savePdfBtn: 'Save PDF Portfolio',
      resumePdfBtn: 'Resume PDF',
    },
  },
  ja: {
    pageTitle: 'チョ・ナレ | Java バックエンド・製造IT開発者',
    skipToMain: '本文へ移動',
    brandSub: '· Portfolio',
    nav: {
      about: '概要',
      career: '経歴',
      skills: 'スキル',
      aiAutomation: 'AI・自動化',
      projects: '個人開発',
      manufacturing: '製造現場',
      education: '学歴・資格',
      contact: '連絡先',
    },
    header: {
      homeAria: 'トップへ移動',
      navAria: '主要セクションメニュー',
      savePdf: 'PDF保存',
      savePdfAria: 'ポートフォリオをPDFとして保存・印刷',
      toLightMode: 'ライトモードに切替',
      toDarkMode: 'ダークモードに切替',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      languageAria: '言語選択',
    },
    hero: {
      coreTechLabel: '主要技術スタック',
      savePdfBtn: 'PDFポートフォリオ保存',
      viewCareerBtn: '主な開発経歴',
      emailBtn: 'メール',
      summaryTitle: 'Summary',
      summarySub: '経歴サマリー',
    },
    about: {
      eyebrow: 'About',
      title: '経歴概要およびコア強み',
    },
    career: {
      eyebrow: 'Career',
      title: 'ソフトウェア開発経歴',
      desc: '2023年9月よりJavaベースのSI開発者として携わった主要な企業業務システム開発・改善プロジェクトです。',
      roleLabel: '担当役割',
      scopeLabel: '担当範囲',
      workflowLabel: '業務遂行フロー',
      tasksLabel: '主な開発内容',
    },
    skills: {
      eyebrow: 'Skills',
      title: '技術スタック・開発環境',
      desc: '実務活用、個人プロジェクト・公開活用、個人学習の3区分で整理しています（主観的な熟練度表記は使用していません）。',
      filterAll: 'すべて',
      filterWork: '実務活用',
      filterProject: '個人開発活用',
      filterLearning: '個人学習',
      projectTechNotice:
        '※ 個人プロジェクトに適用された Spring AI、Spring Boot、Next.js、React、TypeScript、PostgreSQL、Python、Docker Compose、WebGL 2、Playwright 等の技術は保有スキル一覧へ一括計上せず、各プロジェクト内の「プロジェクト適用技術（生成AIによる選定・実装を含む）」として区分表記しています。',
      usageDesc: {
        work: '企業向けSI実務プロジェクトで使用した技術',
        project: '業務改善ツール・個人Webサービスおよび公開環境で活用した技術',
        learning: '大学講義の実習や自己研鑽で学習中の技術',
      },
    },
    ai: {
      eyebrow: 'AI & Automation',
      title: '生成AI活用・業務自動化',
      desc: '業務上の課題を自ら定義し、生成AIツールおよび自動化基盤を用いて実装・改善した取り組みです。',
      problemLabel: '課題定義',
      solutionLabel: '解決アプローチ',
      flowLabel: '処理フロー',
      featuresLabel: '実装機能',
      techLabel: '使用技術',
      resultLabel: '結果',
    },
    projects: {
      eyebrow: 'Projects',
      title: '個人開発プロジェクト',
      desc: 'サービスの企画・要件定義を行い、生成AIを活用して実装・反復改善・公開した個人Webサービスです。自身の担当役割とプロジェクト適用技術を明確に区分しています。',
      summaryHeading: 'プロジェクト概要',
      userRoleHeading: '自身の担当役割',
      featuresHeading: '主な実装機能',
      systemHeading: 'システム構成・適用技術',
      appliedFeaturesLabel: '適用された主な構成要素',
      techHeading: 'プロジェクト適用技術',
      screenshotsHeading: '実サービス画面',
      troubleshootingHeading: '技術的な課題と改善結果',
      issuePrefix: '発生課題',
      aiApproachPrefix: '生成AIを活用した改善方法',
      resultPrefix: '改善結果',
      linksHeading: 'サービス・リポジトリ',
      screensCountLabel: '画面 {count}枚を見る',
      viewDetailBtn: '画面ギャラリー・詳細を見る',
      demoBtn: 'サービスを開く',
      demoModalBtn: 'ライブサービスを開く',
      githubModalBtn: 'GitHubリポジトリ',
      closeModalAria: 'プロジェクト詳細を閉じる',
      clickToEnlarge: 'クリックで拡大表示',
      enlargeImageAria: '画面を拡大表示',
      closeLightboxAria: '拡大表示を閉じる',
      prevScreenAria: '前の画面',
      nextScreenAria: '次の画面',
      zoomInLabel: '原寸表示',
      zoomOutLabel: '画面に合わせる',
    },
    manufacturing: {
      eyebrow: 'Manufacturing Experience',
      title: '製造現場での実務経験',
      desc: 'ソフトウェア開発経歴とは別に、開発転向前に約3年間従事した製造現場での実務経験です。',
      bridgeHeading: '製造現場経験とIT業務理解のつながり',
      fieldLabel: '製造現場での経験',
      itLabel: 'IT業務システムへの理解',
    },
    education: {
      eyebrow: 'Education & Certifications',
      title: '学歴・保有資格',
      eduHeading: '学歴 (Education)',
      certHeading: '資格 (Certifications)',
    },
    contact: {
      eyebrow: 'Contact',
      titleContact: '連絡先',
      titlePdfOnly: 'PDFポートフォリオ保存',
      sendEmail: 'メールを送る →',
      openProfile: 'プロフィールを開く',
      pdfValue: '採用応募向けA4 PDF出力対応',
      savePdfBtn: 'PDFポートフォリオ保存',
      resumePdfBtn: '履歴書PDF',
    },
  },
};
