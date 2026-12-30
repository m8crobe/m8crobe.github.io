import { additionalAiExperience, aiAutomationList } from '../aiAutomation';
import { certificationList, educationList } from '../education';
import { profileConfig } from '../profile';
import { projectsList } from '../projects';
import { skillCategories } from '../skills';
import type { PortfolioLocaleData } from '../../i18n/types';
import { uiDictionaries } from '../../i18n/ui';
import type { UiDictionary } from '../../i18n/ui';
import type { ProjectItem, SkillCategory } from '../../types/portfolio';

/**
 * 서브 경로(/core/)에서도 public/images/* 정적 자산이 항상 올바르게 로드되도록 경로를 정규화합니다.
 * - 로컬 프리뷰(BASE_URL='./') 및 GitHub Pages 사용자 도메인(BASE_URL='/'): '/images/...'
 * - 저장소 서브 경로 배포(BASE_URL='/repo/'): '/repo/images/...'
 */
const assetBase = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : '/';
const resolveAssetPath = (src: string): string =>
  src.startsWith('./') ? `${assetBase}${src.slice(2)}` : src;

/** 핵심 업무 시스템(/core) 분기 전용 UI 텍스트 오버라이드 */
export const coreUi: UiDictionary = {
  ...uiDictionaries.ko,
  pageTitle: '조나래 | Java · Spring · Oracle 백엔드 개발자',
  nav: {
    ...uiDictionaries.ko.nav,
    manufacturing: '이전 실무 경험',
  },
  career: {
    ...uiDictionaries.ko.career,
    desc: '2023년 9월부터 Java · Spring · Oracle 기반으로 수행한 주요 기업 업무 시스템 개발·개선 프로젝트입니다.',
    achievementsLabel: '핵심 성과',
    problemLabel: '문제',
    actionLabel: '조치',
    resultLabel: '결과',
    tasksLabel: '담당 업무 요약',
  },
  manufacturing: {
    eyebrow: 'Prior Experience',
    title: '개발 이전 실무 경험 — 실물·전산 데이터 정합성 이해',
    desc: '소프트웨어 개발 경력과 별개로, 개발 이전 약 3년간 수행한 현장 실무 경험입니다.',
    bridgeHeading: '현장 실무 경험과 시스템 개발 관점의 연결',
    fieldLabel: '현장 실무 경험',
    itLabel: '업무 시스템 개발 관점',
  },
};

/** /core 전용 프로젝트 목록 (순서: HotelFlow AX → Paint Mixer → Fruit Archive, 경로 정규화) */
const coreProjects: ProjectItem[] = projectsList.map((project) => ({
  ...project,
  screenshots: project.screenshots.map((shot) => ({
    ...shot,
    src: resolveAssetPath(shot.src),
  })),
}));

/** /core 전용 기술 역량 목록 (Enterprise Domain 교체) */
const coreSkills: SkillCategory[] = skillCategories.map((category) => {
  if (category.id !== 'enterprise-domain') return category;
  return {
    ...category,
    title: 'Enterprise Domain',
    subtitle: '기업 업무 시스템 개발 및 운영 경험',
    skills: [
      { name: '사양 조합 · 규칙 검증', usage: 'work' as const },
      { name: '신·구 체계 병행 운영', usage: 'work' as const },
      { name: 'SQL 성능 개선', usage: 'work' as const },
      { name: '외부 시스템 보안 연계', usage: 'work' as const },
    ],
  };
});

/**
 * 핵심 업무 시스템 지원용(/core) 포트폴리오 데이터 오버라이드
 * - 기존 src/data/* 원본 및 메인 경로(/)는 전혀 수정하지 않습니다.
 * - 정식 흑백 PDF(이력서·경력기술서·자기소개서)와 동일한 기준·수치·톤으로 구성합니다.
 */
export const corePortfolioData: PortfolioLocaleData = {
  profile: {
    ...profileConfig,
    roleTitle: 'Java · Spring · Oracle 백엔드 개발자',
    targetDomains: ['Backend 개발', '기업 업무 시스템', 'SQL 성능 개선', '외부 시스템 연계'],
    headline:
      '복잡한 업무 규칙과 데이터 정합성을 다루는 Java · Spring · Oracle 백엔드 개발자입니다.',
    subHeadline:
      '2023년 9월부터 기업 업무 시스템을 개발하며 대규모 사양 조합·코드 생성 테이블의 조회 성능 개선, 상이한 신·구 데이터 체계 병행 운영, 외부 시스템 보안 연계 및 트랜잭션 제어를 수행했습니다.',
    careerHighlights: [
      {
        label: '소프트웨어 개발 경력',
        value: '2023.09 ~ 현재',
        detail: 'Java · Spring · Oracle 기반 기업 업무 시스템 개발',
      },
      {
        label: 'SQL 성능 · 정합성',
        value: '1분+ → 약 10초 수준',
        detail: '조회 병목 개선, 대규모 사양 조합 테이블 성능 유지',
      },
      {
        label: '신·구 체계 병행 운영',
        value: '조합식 코드 ↔ 정규화 구조',
        detail: '상이한 체계를 단일 화면에서 병행 운영',
      },
      {
        label: '개인 프로젝트',
        value: 'HotelFlow AX 등 3건',
        detail: '집계 기준 분리, 테스트 자동화, 클라우드 배포',
      },
      {
        label: '학력 · 자격',
        value: '정보처리기사 · SQLD · 경영정보시각화능력',
        detail: '경영학 학사 · 컴퓨터과학과 재학',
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
      'SQL 성능 · 병행 운영',
    ],
  },
  about: {
    leadParagraph:
      '2023년 9월부터 Java·Spring·Oracle 기반 기업 업무 시스템을 개발해 왔습니다. 대규모 사양 조합·코드 생성 테이블의 조회 성능 유지, 상이한 신·구 데이터 체계 병행 운영, 외부 시스템 보안 연계 및 공통 오류 검증 업무를 수행했습니다.',
    secondaryParagraph:
      '프로젝트 종료 후 대기 기간 동안 생성형 AI를 활용해 개인 웹서비스(HotelFlow AX 등)를 기획·구현·배포하며 Spring Boot, 테스트 자동화, 집계 기준 분리, 클라우드 운영 경험을 넓히고 있습니다.',
    points: [
      {
        id: 'backend-sql-core',
        title: 'Java · Spring · Oracle 기반 비즈니스 로직 및 SQL 처리',
        description:
          '복잡한 업무 규칙을 다루는 기업 업무 시스템에서 Java 서비스 로직, MyBatis SQL Mapper, Oracle PL/SQL 공통 오류 검증 및 조회 성능 개선을 수행했습니다.',
      },
      {
        id: 'coexistence-and-integration',
        title: '신·구 체계 병행 운영 및 외부 시스템 보안 연계',
        description:
          '상이한 구조의 신·구 데이터 체계를 단일 업무 화면에서 병행 운영하고, HTTPS 기반 REST API 연동·SSL/TLS 인증서 처리·JSON 응답 기반 COMMIT/ROLLBACK 제어를 구현했습니다.',
      },
      {
        id: 'prior-data-consistency',
        title: '실물·전산 데이터 정합성 점검 경험',
        description:
          '소프트웨어 개발 경력과 별개로 개발 이전 약 3년간 현장 실무에서 검사·재작업 및 MES 기반 실물·전산 재고 대조 업무를 수행하며 데이터 정합성과 예외 점검의 중요성을 체득했습니다.',
      },
      {
        id: 'ai-projects-and-growth',
        title: '생성형 AI 활용 개인 서비스 구현 및 검증',
        description:
          '생성형 AI를 활용해 HotelFlow AX, Paint Mixer, Fruit Archive 3건의 웹서비스를 기획·구현·배포하며 집계 기준 분리, 자동화 테스트, 클라우드 배포 경험을 확장하고 있습니다.',
      },
    ],
  },
  career: [
    {
      id: 'automotive-core-system',
      projectName: '국내 대형 완성차 제조기업(H사) 기업 업무 시스템 개편 및 개선',
      period: '2024.11 ~ 2026.10',
      domain: '기준정보 · 사양 조합 · 외부 연계',
      summary:
        'BOM(Bill of Materials, 자재명세서) 기반 기준정보·오더 생성 등 기업 업무시스템 개발, 레거시 기준정보·업무 시스템 개편, Oracle PL/SQL 공통 오류 검증 및 외부 ERP 인터페이스 연계를 수행했습니다.',
      roleDetails: {
        role: '업무 화면 및 관련 비즈니스 로직 개발 전담',
        scopes: [
          '화면설계서 기반 요구사항 분석·구현 방향 검토 및 팀 내 협의',
          'BOM 기반 기준정보·오더 생성, 업무 화면·Java 서비스·SQL Mapper 개발',
          '레거시 기준정보·업무 시스템 개편 및 신·구 체계 병행 운영',
          '외부 ERP 인터페이스 보안 연계 및 트랜잭션 제어',
          '담당 기능 테스트 및 결함 분석·수정',
          '현업 테스트 피드백 반영 및 기능 개선',
        ],
        workflowSteps: [
          '요구사항 분석',
          '구현 방향 검토·협의',
          '기능 개발',
          '테스트·결함 수정',
          '현업 피드백 반영',
        ],
      },
      architectureDiagram: {
        title: '담당 영역 업무 로직 개념도 (기밀·내부망 정보 제외)',
        entrySteps: [
          { label: '업무 화면', detail: '신·구 체계 분기' },
          { label: 'Java / Spring 서비스 로직', detail: 'SQL Mapper · 비즈니스 처리', accent: 'primary' },
        ],
        branches: [
          {
            condition: '조회·처리 분기',
            nodes: [
              { label: '기존 CHAR 조합식 코드', detail: '레거시 구조' },
              { label: '신규 정규화 번호 테이블', detail: '개편 구조' },
            ],
            bidirectional: true,
          },
          {
            condition: '공통 오류 검증',
            nodes: [{ label: 'Oracle PL/SQL 검증', detail: '사전 정합성 체크' }],
          },
          {
            condition: '외부 인터페이스 연계',
            nodes: [
              { label: 'HTTPS · SSL/TLS REST API', detail: '인증서 보안 통신' },
              { label: '외부 ERP', detail: 'JSON 응답 기준 COMMIT / ROLLBACK', accent: 'secondary' },
            ],
          },
        ],
      },
      achievements: [
        {
          title: '성과 ① 대규모 사양 조합·코드 생성 테이블 조회 성능 유지',
          problem: '조회 조건 완화 및 조회 대상 컬럼 증가에 따라 조회 성능 저하',
          action:
            '생성형 AI와 개선 방안 검토 후 Oracle Optimizer Hint 적용, 집계 함수(LISTAGG · JSON_ARRAYAGG) 반환 길이·형식 차이 보완',
          result: '변경된 업무 요구사항을 유지하며 기존과 유사한 조회 성능 확보',
        },
        {
          title: '성과 ② 상이한 신·구 데이터 체계 병행 운영',
          problem:
            'CHAR 기반 조합식 코드 체계에서 정규화를 반영한 번호 기반 신규 테이블 체계로 전환되는 과도기 동안 두 체계를 단일 화면에서 병행 운영해야 함',
          action:
            '상이한 데이터 구조 및 자료형 차이를 반영한 조회·처리 로직 분리 구현, 체계별 표시 항목 및 오더 생성 진입 경로 분기',
          result: '구조가 다른 신·구 데이터 체계를 단일 업무 화면에서 오류 없이 병행 운영',
        },
        {
          title: '성과 ③ 외부 ERP 인터페이스 연계 안정성 및 공통 오류 검증 강화',
          problem:
            '외부 ERP 인터페이스 연계 시 응답 실패나 사전 검증 누락으로 인해 업무 데이터 불일치가 발생할 위험',
          action:
            'HTTPS·SSL/TLS 기반 REST API 연동 및 JSON 응답 결과에 따른 COMMIT·ROLLBACK 트랜잭션 제어 구현, Oracle PL/SQL 공통 오류 검증 로직 보완',
          result: '연계 처리 실패 시 일관된 롤백과 사전 오류 검증으로 데이터 정합성 및 운영 안정성 확보',
        },
      ],
      responsibilities: [
        'BOM(Bill of Materials, 자재명세서) 기반 기준정보, 오더 생성 등 기업 업무시스템 개발',
        '레거시 기준정보·업무 시스템 개편 및 신·구 데이터 체계 병행 운영 기능 구현',
        '화면설계서 기반 요구사항 분석·구현, 담당 기능 테스트 및 결함 분석·수정, 현업 피드백 반영',
        'Oracle PL/SQL 기반 공통 오류 검증 로직 개선',
        '외부 ERP 인터페이스 연계(HTTPS·SSL/TLS REST API, JSON 응답 기반 COMMIT·ROLLBACK)',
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
      projectName: '국내 비철금속 제조기업(L사) 구매시스템 컨버전',
      period: '2024.04 ~ 2024.09',
      domain: '구매 · 협력사 관리 시스템 컨버전',
      summary:
        'SMARTsuite 기반 레거시 구매시스템 컨버전 프로젝트에서 결재, 단가계약, 협력사 입찰 참여 및 입찰 원가정보 관리 기능을 개발했습니다.',
      achievements: [
        {
          title: '성과 ① 기존 조회 쿼리 성능 개선',
          problem: '인덱스 미활용 및 불필요한 집계 연산으로 주요 조회 쿼리 응답에 1분 이상 소요',
          action: '실행 조건 재구성 및 존재 여부 확인 로직 개선',
          result: '조회 시간 1분 이상 → 약 10초 수준 단축 및 긍정적 피드백 확보',
        },
        {
          title: '성과 ② 결재 대기 건수 집계 오류 개선',
          problem: '업무 상태와 화면에 표시되는 결재 대기 집계 건수 간 불일치 발생',
          action: '업무 상태별 집계 조건을 분석하고 오류 로직 수정',
          result: '업무 상태와 집계 건수 간 정합성 확보',
        },
      ],
      responsibilities: [
        'SMARTsuite 기반 레거시 구매시스템 컨버전 프로젝트 참여',
        '결재, 단가계약, 협력사 입찰 참여 및 입찰 원가정보 관리 기능 개발',
        'MS SQL Server 기반 업무 데이터 조회 및 처리 로직 구현',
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
      projectName: '국내 조선·엔지니어링 전문기업(H사) 사내 통합관리시스템 개발',
      period: '2023.11 ~ 2024.03',
      domain: '사내 통합관리시스템',
      summary: '사내 캘린더·일정관리 및 보건관리 업무 화면·기능을 개발했습니다.',
      responsibilities: ['사내 캘린더·일정관리 및 보건관리 업무 화면·기능 개발'],
      techTags: ['Java', 'Spring', 'JavaScript', 'Vue.js', 'SQL', 'PL/SQL', 'Git'],
    },
  ],
  skills: coreSkills,
  aiAutomation: aiAutomationList,
  additionalAi: additionalAiExperience,
  projects: coreProjects,
  manufacturing: {
    badge: '개발 이전 현장 실무 경력 (약 3년 · 소프트웨어 개발 경력과 구분)',
    intro:
      '소프트웨어 개발자로 근무하기 전 약 3년간 전자부품·반도체 현장에서 검사, 불량품 재작업·재검사 및 MES 기반 실물·전산 재고 대조 업무를 수행했습니다.',
    experiences: [
      '실물 재고와 전산 재고의 정합성 관리 및 월별 실물 재고조사',
      '예외·불량 데이터 점검, 재작업·재검사 및 결과 기록',
      '현장 업무 시스템(MES) 실사용 기반 현업 사용자 흐름 이해',
    ],
    domainBridges: [
      {
        fieldExperience: '실물 재고와 전산 재고 대조 및 월별 실물 재고조사',
        itContext: '데이터 검증 로직, 집계 기준 확인 및 외부 연계 트랜잭션 정합성 점검 관점에 참고',
      },
      {
        fieldExperience: '예외·불량 데이터 점검 및 재검사 결과 관리',
        itContext: '예외 케이스 처리, 상태값 불일치 점검 및 오류 방지 로직 검토 시 참고',
      },
      {
        fieldExperience: '현장 업무 시스템(MES) 실사용 경험',
        itContext: '업무 오류 방지를 위한 화면 개선 및 신·구 체계 병행 운영 시 현업 사용자 흐름 고려',
      },
    ],
  },
  education: educationList,
  certifications: certificationList,
};
