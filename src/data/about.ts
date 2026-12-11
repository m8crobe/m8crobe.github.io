import type { AboutConfig } from '../types/portfolio';

/**
 * About Me 섹션 데이터
 * - 첫 페이지 Summary와의 중복을 줄이고, 실제 수행 경험과 향후 확장 방향을 사실 중심으로 서술합니다.
 */
export const aboutConfig: AboutConfig = {
  leadParagraph:
    '2023년 9월부터 Java 기반 기업 업무 시스템을 개발해 왔습니다. BOM(Bill of Materials)·기준정보 관리, 구매시스템 컨버전, 외부 ERP 연계 등 제조업 중심의 업무 시스템 개발을 수행했으며, 개발 이전 약 3년간의 제조 현장 실무 경험을 별도로 보유하고 있습니다. 실무 경험과 생성형 AI·자동화 활용 경험을 바탕으로 제조 IT, Engineering, DX·AX, 백엔드 개발 분야로 역량을 확장하고 있습니다.',
  points: [
    {
      id: 'backend-db-work',
      title: 'Java 비즈니스 로직 및 데이터베이스 기반 업무 개발',
      description:
        'Java 서비스 로직, SQL Mapper, Oracle PL/SQL 및 MS SQL Server 기반 데이터 조회·처리 기능을 구현하며 제품정보, 기준정보, 구매·입찰 업무 기능을 개발했습니다.',
    },
    {
      id: 'interface-reliability',
      title: '체계 변경 대응 및 외부 ERP 시스템 연계',
      description:
        '기존·신규 데이터 체계 병행 운영, 상이한 데이터 구조의 통합 조회, HTTPS 기반 REST API 연동 및 JSON 응답 결과에 따른 DB 트랜잭션 커밋·롤백 처리를 구현했습니다.',
    },
    {
      id: 'field-and-system',
      title: '제조 현장 실무와 IT 개발 경험의 구분 및 연계',
      description:
        '소프트웨어 개발 경력과 별개로 카메라 모듈 등 전자부품 및 반도체 제조 현장에서 약 3년간 검사·재작업·MES 기반 실물 및 전산 재고 정합성 관리 업무를 수행했습니다.',
    },
    {
      id: 'ai-and-growth',
      title: '생성형 AI 활용 업무 개선 및 전문성 확장 방향',
      description:
        '업무 인수인계용 HTML 문서 제작 도구를 직접 기획·구현해 실무에 적용하고 뉴스 수집·번역·발송 자동화를 구축했으며, 제조 IT·Engineering·DX·AX 영역으로 전문성을 넓히고 있습니다.',
    },
  ],
};
