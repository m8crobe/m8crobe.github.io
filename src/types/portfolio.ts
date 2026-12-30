/**
 * 포트폴리오 전체 데이터 스키마 정의
 * - 개인정보, 경력, 기술, AI/자동화, 프로젝트, 제조 현장 경험, 학력/자격증의 타입을 관리합니다.
 */

/** 연락처 및 외부 링크 정보 (미입력 항목은 화면 및 PDF에 표시하지 않음) */
export interface ContactConfig {
  /** 이메일 주소 (예: 'example@domain.com') */
  email: string;
  /** GitHub 프로필 URL (예: 'https://github.com/username') */
  githubUrl: string;
  /** GitHub 표시용 텍스트 (예: 'github.com/username') */
  githubLabel: string;
  /** 별도 제작된 이력서 PDF 파일 경로 (없으면 빈 문자열) */
  resumePdfUrl: string;
}

/** 메인 프로필 및 요약 정보 */
export interface ProfileConfig {
  /** 지원자 성함 (설정 시 헤더, 첫 페이지 및 PDF 상단에 자동 표시) */
  name: string;
  /** 영문 성함 (선택) */
  englishName: string;
  /** 대표 직무 타이틀 */
  roleTitle: string;
  /** 관심 및 확장 분야 키워드 */
  targetDomains: string[];
  /** 핵심 소개 문구 */
  headline: string;
  /** 핵심 소개 보조 문구 (선택) */
  subHeadline?: string;
  /** 첫 페이지 핵심 경력 요약 항목 */
  careerHighlights: {
    label: string;
    value: string;
    detail?: string;
  }[];
  /** Hero 영역 주요 기술 스택 */
  coreTechStack: string[];
  /** 연락처 정보 */
  contact: ContactConfig;
}

/** About Me 핵심 포인트 */
export interface AboutPoint {
  id: string;
  title: string;
  description: string;
}

/** About Me 전체 데이터 */
export interface AboutConfig {
  leadParagraph: string;
  secondaryParagraph?: string;
  points: AboutPoint[];
}

/** 경력 항목 내 담당 역할 상세 (선택) */
export interface CareerRoleDetails {
  /** 담당 역할 */
  role: string;
  /** 수행 범위 목록 */
  scopes: string[];
  /** 업무 수행 흐름 다이어그램 단계 */
  workflowSteps?: string[];
}

/** 아키텍처 구성도 단일 노드 */
export interface ArchNode {
  label: string;
  detail?: string;
  accent?: 'primary' | 'secondary' | 'neutral';
}

/** 아키텍처 구성도 분기 경로 */
export interface ArchBranch {
  condition: string;
  nodes: ArchNode[];
  bidirectional?: boolean;
}

/** 계층·분기형 시스템 아키텍처 구성도 데이터 (반응형·인쇄 대응) */
export interface ArchitectureDiagramConfig {
  /** 구성도 제목 (선택) */
  title?: string;
  /** 상단 진입 계층(좌→우 흐름) */
  entrySteps: ArchNode[];
  /** 분기 처리 경로 (선택) */
  branches?: ArchBranch[];
  /** 역방향 조회/소비 계층 (예: 읽기 전용 웹 프론트엔드) */
  consumerNode?: {
    relation: string;
    node: ArchNode;
  };
  /** 하단 공통 가드레일/제어 영역 (선택) */
  guardrail?: {
    label: string;
    items: string[];
  };
  /** 설계 결정 소제목 및 2~3줄 요약 (선택) */
  decisionsTitle?: string;
  decisions?: string[];
}

/** 경력 항목 내 핵심 성과 (문제 → 조치 → 결과 3줄 구조, 선택) */
export interface CareerAchievement {
  title: string;
  problem: string;
  action: string;
  result: string;
}

/** 소프트웨어 개발 경력(Career) 항목 */
export interface CareerItem {
  id: string;
  projectName: string;
  period: string;
  domain: string;
  summary: string;
  roleDetails?: CareerRoleDetails;
  /** 담당 영역 로직 개념도 (선택: 보안상 기밀 정보 제외) */
  architectureDiagram?: ArchitectureDiagramConfig;
  /** 핵심 성과 목록 (문제 → 조치 → 결과, 선택) */
  achievements?: CareerAchievement[];
  responsibilities: string[];
  techTags: string[];
}

/** 기술 활용 구분: 실무 활용 / 개인 프로젝트 활용 / 자격 취득 / 개인 학습 */
export type SkillUsage = 'work' | 'project' | 'certified' | 'learning';

/** 개별 기술 항목 */
export interface SkillItem {
  name: string;
  usage: SkillUsage;
}

/** 분야별 기술 카테고리 */
export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

/** AI & Automation 프로젝트 항목 */
export interface AiAutomationItem {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string[];
  /** 선택적 처리 흐름 다이어그램 단계 */
  flowSteps?: string[];
  features: string[];
  techStack: string[];
  result: string;
}

/** 추가 AI 활용 경험 항목 */
export interface AdditionalAiExperience {
  title: string;
  items: string[];
}

/** 프로젝트 구현 화면 이미지 정보 */
export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

/** 프로젝트 기술적 문제 및 개선 과정 (문제 -> AI 활용 개선 방식 -> 개선 결과) */
export interface ProjectTroubleshooting {
  /** 프로젝트에서 발생한 문제 */
  issue: string;
  /** 생성형 AI를 활용하여 적용한 개선 방식 */
  aiApproach: string;
  /** 개선 결과 */
  result: string;
}

/** 프로젝트 시스템 구성 및 적용 기술 */
export interface ProjectSystemConfig {
  /** 시스템 구성 요약 (생성형 AI 활용 구현 명시) */
  overview: string;
  /** 실제 시스템 구성 기반 간결한 1줄 아키텍처 흐름 단계 */
  architectureSteps?: string[];
  /** 계층·분기형 전체 시스템 구성도 (설정 시 1줄 흐름도 대신 표시) */
  architectureDiagram?: ArchitectureDiagramConfig;
  /** 프로젝트에 적용된 기술적 특징 */
  technicalHighlights?: string[];
  /** 프로젝트 적용 기술 목록 */
  techStack: string[];
  /** 프로젝트 적용 기술 성격 안내 (생성형 AI 선정·구현 포함 명시) */
  techNote: string;
}

/** 프로젝트 내 AI 챗봇 멀티턴 대화 사례 항목 */
export interface ProjectDialogueTurn {
  question: string;
  answer: string;
  routeBadge?: string;
}

/** 프로젝트 대표 AI 대화 분석 사례 블록 (선택) */
export interface ProjectDialogueCase {
  title: string;
  subtitle?: string;
  turns: ProjectDialogueTurn[];
  takeaway: string;
}

/** 개인 프로젝트 항목 (데이터 추가 시 Projects 섹션 자동 표시) */
export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  /** 대표 핵심 문구 (선택) */
  tagline?: string;
  /** 1. 프로젝트 소개 */
  summary: string;
  /** 대표 AI 챗봇 대화 분석 사례 (선택) */
  spotlightDialogue?: ProjectDialogueCase;
  /** 2. 사용자 수행 역할 */
  userRoles: string[];
  /** 3. 주요 구현 기능 */
  features: string[];
  /** 4. 시스템 구성 및 적용 기술 */
  system: ProjectSystemConfig;
  /** 실제 서비스 구현 화면 */
  screenshots: ProjectScreenshot[];
  /** 5. 기술적 문제 및 개선 결과 */
  troubleshooting: ProjectTroubleshooting[];
  /** 6. 서비스 및 GitHub 링크 */
  githubUrl?: string;
  demoUrl?: string;
}

/** 제조 현장 경험과 IT 시스템 이해의 연결 항목 */
export interface DomainBridgeItem {
  fieldExperience: string;
  itContext: string;
}

/** 개발 이전 제조 현장 실무 경험 데이터 */
export interface ManufacturingConfig {
  badge: string;
  intro: string;
  experiences: string[];
  domainBridges: DomainBridgeItem[];
}

/** 학력 항목 */
export interface EducationItem {
  id: string;
  school: string;
  major: string;
  status: string;
  period?: string;
}

/** 자격증 항목 */
export interface CertificationItem {
  id: string;
  name: string;
  category: string;
  acquiredDate?: string;
}
