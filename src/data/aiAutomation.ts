import type { AdditionalAiExperience, AiAutomationItem } from '../types/portfolio';

/**
 * AI & Automation 섹션 데이터
 * - 문제 정의 -> 해결 방법 -> 구현 기능 -> 사용 기술 -> 결과 순서로 구성합니다.
 * - AI 모델 개발이나 기업용 AI 시스템 구축으로 과장하지 않고,
 *   생성형 AI 활용 및 업무 자동화 경험을 사실 기반으로 서술합니다.
 */
export const aiAutomationList: AiAutomationItem[] = [
  {
    id: 'handover-html-tool',
    title: '인수인계용 HTML 문서 제작 도구',
    category: '업무 도구 기획·구현 · 실무 활용',
    problem:
      '업무 인수인계 과정에서 화면 이미지, 설명, 코드, 참고 링크, 경로 정보를 정리하고 공유하는 데 불편함이 있었습니다. 인수인계 문서를 일관된 구조의 단일 HTML 파일로 작성할 수 있도록 요구사항과 기능을 직접 기획했습니다.',
    solution: [
      '인수인계 과정의 불편함을 정리해 필요한 입력 항목과 문서 구조를 직접 기획',
      '생성형 AI를 활용해 기능을 구현하고, 실제 사용 흐름에 맞춰 반복적으로 개선',
    ],
    features: [
      '대분류 및 화면 추가, 항목 순서 변경',
      '이미지, 설명, 코드, 링크, 경로 등록',
      '클립보드 이미지 붙여넣기',
      '작성 내용 미리보기 및 최종 인수인계용 HTML 파일 저장',
    ],
    techStack: ['생성형 AI', 'JavaScript', 'HTML'],
    result:
      '직접 기획하고 생성형 AI를 활용해 구현·개선한 도구를 실제 업무 인수인계 문서 작성에 활용했습니다.',
  },
  {
    id: 'overseas-news-automation',
    title: '해외 뉴스 수집 · 번역 · 자동 발송 파이프라인',
    category: '자동화 파이프라인 구축',
    problem:
      '해외 뉴스를 정기적으로 확인하고 한국어로 번역해 받아보는 작업을 상시 서버 비용 및 과도한 LLM 토큰 비용 없이 자동화했습니다.',
    solution: [
      'Codex를 활용하여 수집·번역·메시지 발송 자동화 시스템 개발',
      'GitHub Actions 기반 정기 실행으로 상시 서버 비용 없이 자동 동작 구성',
      'LLM 토큰 사용량과 운영 비용을 고려하여 번역 서비스를 활용한 처리 구조로 설계',
    ],
    flowSteps: [
      'GitHub Actions 정기 실행',
      'RSS 뉴스 수집',
      '번역 서비스',
      '카카오톡 메시지 전송',
    ],
    features: [
      'GitHub Actions 기반 정기 실행 스케줄링',
      'RSS 기반 해외 뉴스 수집',
      '번역 서비스를 활용한 한국어 번역',
      '카카오톡 메시지 자동 발송',
    ],
    techStack: ['Codex', 'GitHub Actions', 'RSS', 'REST API'],
    result:
      'LLM 토큰 사용량 및 운영 비용을 고려한 구조로 해외 뉴스 수집·번역·카카오톡 자동 발송 흐름을 구현했습니다.',
  },
];

/**
 * 추가 AI 활용 경험
 */
export const additionalAiExperience: AdditionalAiExperience = {
  title: '추가 AI 활용 경험',
  items: [
    'AI CLI 개발 환경 구성',
    '생성형 AI를 활용한 소스코드 수정 및 개발 업무 활용',
  ],
};
