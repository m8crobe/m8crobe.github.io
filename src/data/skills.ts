import type { SkillCategory, SkillUsage } from '../types/portfolio';

/**
 * 기술 활용 구분 메타데이터
 * - 숙련도 퍼센트, 별점, 임의 등급은 사용하지 않습니다.
 * - 실무 활용 / 개인 프로젝트 활용 / 개인 학습으로 명확히 구분합니다.
 */
export const skillUsageMeta: Record<
  SkillUsage,
  { label: string; description: string }
> = {
  work: {
    label: '실무 활용',
    description: '기업 업무 시스템 개발 실무 프로젝트에서 사용한 기술',
  },
  project: {
    label: '개인 프로젝트 활용',
    description: '업무 개선 도구 제작 및 개인 자동화 프로젝트에 활용한 기술',
  },
  certified: {
    label: '자격 취득',
    description: '공인 자격 취득을 통해 검증한 도구 및 기술',
  },
  learning: {
    label: '개인 학습',
    description: '역량 확장을 위해 개인 학습 및 실습을 진행 중인 기술',
  },
};

/**
 * 분야별 기술 역량 및 개발 환경 데이터
 * - 데이터베이스 설계 경험 등 확인되지 않은 표현을 배제하고,
 *   데이터 조회·처리 및 비즈니스 로직 구현 경험 중심으로 기술합니다.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Java 비즈니스 로직, 서버 서비스, 빌드 및 WAS 운영 환경',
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
    subtitle: '데이터 조회·처리, 오류 검증 및 비즈니스 로직 구현',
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
    title: 'Frontend 및 업무 시스템 개발 환경',
    subtitle: '기업 업무 화면 개발 및 UI 플랫폼 활용',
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
    subtitle: '외부 시스템 연계 및 보안 통신 처리',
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
    subtitle: '소스코드 형상 관리 및 프로젝트 협업 도구',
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
    subtitle: '제조·구매 업무 도메인 시스템 개발 경험',
    skills: [
      { name: 'BOM', usage: 'work' },
      { name: '기준정보', usage: 'work' },
      { name: '구매시스템', usage: 'work' },
      { name: 'ERP 연계', usage: 'work' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    subtitle: '생성형 AI 기반 구현, 코드 수정 및 개발 환경 활용',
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
    subtitle: '정기 실행 및 정보 수집 자동화 구성',
    skills: [
      { name: 'GitHub Actions', usage: 'project' },
      { name: 'RSS', usage: 'project' },
    ],
  },
  {
    id: 'cloud-deployment',
    title: 'Cloud & Deployment',
    subtitle: '개인 웹서비스 배포 및 클라우드 호스팅 활용 (계정 연결 및 AI 활용 환경 구성)',
    skills: [
      { name: 'AWS EC2', usage: 'project' },
      { name: 'AWS Amplify', usage: 'project' },
      { name: 'GitHub Pages', usage: 'project' },
      { name: 'GitHub Actions', usage: 'project' },
    ],
  },
  {
    id: 'personal-learning',
    title: '개인 학습 및 실습',
    subtitle: '교육 및 대학 강의 기반 실습·학습 기술',
    skills: [
      { name: 'Python', usage: 'learning' },
      { name: 'Microsoft Azure', usage: 'learning' },
    ],
  },
  {
    id: 'bi-visualization',
    title: 'BI · 시각화',
    subtitle: '경영정보시각화능력 자격 취득',
    skills: [{ name: 'Tableau', usage: 'certified' }],
  },
];
