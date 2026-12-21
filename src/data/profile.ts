import type { ProfileConfig } from '../types/portfolio';

/**
 * 지원자 프로필 및 연락처 설정 파일
 * - 성함(name), 이메일(contact.email), GitHub 정보 등을 이 파일에서 수정할 수 있습니다.
 * - 빈 문자열로 비워 둔 연락처 항목은 웹사이트와 PDF 출력물에 노출되지 않습니다.
 */
export const profileConfig: ProfileConfig = {
  // 지원자 성함 (입력 시 첫 화면, 헤더 및 PDF 첫 페이지 상단에 자동 표시)
  name: '조나래',
  // 영문 성함 (선택)
  englishName: 'Narae Jo',
  roleTitle: 'Java 백엔드 · 제조 IT 개발자',
  targetDomains: ['제조 IT', 'Engineering 시스템', 'DX · AX', 'Backend 개발'],
  headline:
    '제조 현장과 업무 시스템을 이해하고, Java 기반 개발 경험과 생성형 AI 활용 역량을 바탕으로 업무 문제를 해결하는 개발자입니다.',
  careerHighlights: [
    {
      label: '소프트웨어 개발 경력',
      value: '2023.09 ~ 현재',
      detail: 'Java 기반 기업 업무 시스템 개발 (SI)',
    },
    {
      label: '주요 개발 영역',
      value: 'BOM · 기준정보 · 구매 · ERP 연계',
      detail: 'Java 비즈니스 로직, SQL/PL/SQL, HTTPS REST API 연동',
    },
    {
      label: '개발 이전 현장 경력',
      value: '제조 현장 실무 약 3년',
      detail: '카메라 모듈·전자부품 및 반도체 제조·검사, MES 기반 재고관리',
    },
    {
      label: 'AI 활용 및 자동화',
      value: '업무 도구 기획·구현 및 자동화',
      detail: '인수인계 HTML 문서 도구, RSS 뉴스 수집·발송 파이프라인',
    },
    {
      label: '클라우드 및 서비스 배포',
      value: '생성형 AI 활용 웹서비스 구축·배포',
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
    'BOM · ERP 연계',
  ],
  contact: {
    // 이메일 주소 (공개할 경우 입력)
    email: 'm8crobe@gmail.com',
    // GitHub 프로필 URL (공개할 경우 입력)
    githubUrl: 'https://github.com/m8crobe',
    // GitHub 표시 텍스트 (선택, 미입력 시 URL 표시)
    githubLabel: 'github.com/m8crobe',
    // 별도 이력서 PDF 경로 (선택)
    resumePdfUrl: '',
  },
};
