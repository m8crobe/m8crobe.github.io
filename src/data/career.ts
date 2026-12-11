import type { CareerItem } from '../types/portfolio';

/**
 * 소프트웨어 개발 경력(Career) 데이터
 * - 고객사 실명, 내부 프로젝트명, 내부 업무 규칙, 소스코드 및 시스템 경로는 기재하지 않습니다.
 * - BOM(Bill of Materials) 표기를 유지합니다.
 */
export const careerList: CareerItem[] = [
  {
    id: 'automotive-bom-system',
    projectName: '국내 대형 자동차 제조사 제품정보 및 기준정보 시스템 개선',
    period: '2024.11 ~ 2026.10',
    domain: 'BOM(Bill of Materials) · 기준정보 · ERP 연계',
    summary:
      '제품정보 및 기준정보 체계 변경에 따라 BOM·기준정보 관리 영역과 연관 시스템을 개선하고, 외부 ERP 연동 및 기존·신규 체계 병행 운영 기능을 개발했습니다.',
    roleDetails: {
      role: '업무 화면 및 관련 비즈니스 로직 개발 전담',
      scopes: [
        '기존 소스코드 분석 및 영향도 파악',
        '화면설계서 기반 개발 방향 검토 및 PL과 구현 방식 협의',
        '업무 화면, Java 서비스 로직 및 SQL Mapper 개발',
        '데이터 처리 및 외부 ERP 시스템 연동',
        '담당 기능 테스트 및 오류 분석·수정',
        '현업 테스트 피드백 반영 및 기능 개선',
      ],
      workflowSteps: [
        '기존 시스템 분석',
        '구현 방향 검토 및 협의',
        '기능 개발',
        '테스트 및 오류 수정',
        '피드백 반영',
      ],
    },
    responsibilities: [
      'BOM(Bill of Materials) 및 기준정보 관리 영역 개발과 체계 변경에 따른 연관 시스템 개선',
      '업무 오더 생성, 조회 및 현황 관리 기능 개발 및 제조 관련 업무 시스템 화면 개발 참여',
      '기존·신규 데이터 체계의 병행 운영 기능 개발 및 업무 처리 오류 방지를 위한 화면·업무 프로세스 개선',
      'Java 서비스 로직 구현 및 데이터 구조 변경에 대응하는 SQL Mapper·SQL 작성',
      '컬럼 구조 및 데이터 자료형이 상이한 데이터의 UNION ALL 기반 통합 조회 구현',
      'Oracle PL/SQL 기반 공통 오류 검증 로직 개선',
      '업무 데이터 가공 및 외부 ERP 시스템과 HTTPS 기반 REST API 연동, SSL/TLS 인증서 처리 로직 구현',
      'JSON 응답 파싱 및 처리 결과에 따른 DB 트랜잭션 커밋·롤백 구현',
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
      'ERP 연계',
    ],
  },
  {
    id: 'nonferrous-procurement-conversion',
    projectName: '국내 비철금속 제련기업 구매시스템 컨버전',
    period: '2024.04 ~ 2024.09',
    domain: '구매 · 협력사 관리 시스템 컨버전',
    summary:
      '구매 및 협력사 관리 시스템 컨버전 프로젝트에 참여하여 결재·단가계약·협력사 입찰·원가정보 관리 화면 및 데이터 처리 로직을 개발했습니다.',
    responsibilities: [
      '구매 및 협력사 관리 시스템 컨버전 프로젝트 참여',
      '결재, 단가계약, 협력사 입찰 관련 기능 개발',
      '입찰 원가정보 관리 기능 개발',
      'MS SQL Server 기반 데이터 조회 및 처리 로직 개발',
      '업무 화면 및 연계 데이터 처리 로직 개발',
    ],
    techTags: ['Java', 'JavaScript', 'MS SQL Server', 'SQL', '구매시스템'],
  },
  {
    id: 'shipbuilding-ims-system',
    projectName: '국내 조선·중공업 엔지니어링 기업 통합관리시스템 개발',
    period: '2023.11 ~ 2024.03',
    domain: '사내 통합관리시스템',
    summary:
      '사내 통합관리시스템 개발 프로젝트에 참여하여 캘린더 및 사내보건관리 기능을 개발했습니다.',
    responsibilities: [
      '사내 통합관리시스템 개발 프로젝트 참여',
      '캘린더 및 사내보건관리 기능 개발',
    ],
    techTags: ['Java', 'Spring', 'JavaScript', 'SQL'],
  },
];
