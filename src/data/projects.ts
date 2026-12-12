import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트(Projects) 데이터 설정 파일
 * - 등록된 프로젝트가 1건 이상 있으면 Projects 섹션과 상단 메뉴가 자동으로 표시됩니다.
 */
export const projectsList: ProjectItem[] = [
  {
    id: 'fruit-archive',
    title: 'Fruit Archive — 과일 아카이브',
    period: '2026.12',
    summary:
      '국내에서 유통되는 50개 과일 종류·175개 세부 품종의 육종 계보, 대표 포장 규격 기준 시장 시세, 외부 검색 인기도, 관련 뉴스를 자동 축적하는 데이터 기반 과일 아카이브 웹 서비스입니다. 서비스 요구사항·DB 스키마·보안 경계·비용 제로 운영 전략을 직접 설계하고, 공공 API·네이버 검색광고 API·Google Antigravity AI Research Agent를 결합해 AWS Amplify Gen 3 Production 환경에 배포했습니다.',
    problem:
      '단순 최저가 비교 사이트가 아니라 소비자가 생소한 품종을 발견하고 품종별 특징과 장기 시세 추이를 탐색할 수 있으면서도, 회원가입 없이 접속 즉시 충분한 실데이터를 제공하고 월 운영비 0원으로 유지되는 자동화 아카이브를 구축하고자 했습니다.',
    features: [
      '50종·175품종 과일 도감 (외부 월간 검색량 인기순·제철순·가나다순·가격순 정렬, 실물 사진·시세 필터)',
      '대표 판매 규격(1팩·1kg 등) 중심 비광고성 익명 시세 표시 및 100g/1kg/개당 단위 전환·90일 SVG 시세 변동 그래프',
      'aT/KAMIS 90일 공식 평균 소매가(649건)·네이버 검색광고 월간 검색량(175종 100%)·국립종자원 품종코드(55,493건) 공공/외부 API 연동',
      '동일 과일 내 세부 품종 비교(/compare), 신상 과일(/new), 월별 수확·판매 시즌 캘린더(/calendar)',
      '실제 AWS PostgreSQL 17 축적 지표·수집 방식 비율·자동화 실행 이력을 투명하게 공개하는 Data Lab(/data-lab)',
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
        'AWS Amplify Gen 3 Basic 무료 플랜(월 0원, eu-north-1) 위에서 Next.js 16 풀스택 앱과 27개 테이블 규모의 정규화 PostgreSQL 17 DB를 운영합니다. 전 테이블에 RLS(anon SELECT 전용)를 적용하고, 운영 에이전트·수집 모듈에는 DB 직접 접속·삭제·DDL 권한 대신 Bearer 인증·JSON Schema 검증·가공품 차단·멱등성 UPSERT가 내장된 단일 POST /api/ingest 경로만 허용했습니다. 공공 API 수집·단위 환산·대표 규격 선정은 결정론적 Python/TypeScript 코드로 처리하고, 비정형 품종 매칭·신규 품종 탐색·최초 실사 큐레이션에만 AI를 분리 투입합니다. Preview와 Production 두 환경을 무료 범위 내에서 병행 유지하며 12개 SQL 마이그레이션과 13개 실측 배치를 무손실 이관했습니다.',
    },
    screenshots: [
      {
        src: './images/projects/fruit-archive-catalog.png',
        alt: 'Fruit Archive 과일 도감 인기순 목록 화면',
        caption: '과일 도감 — 네이버 월간 검색량 기준 인기순 정렬 및 검증 실물 사진 카드(총 175품종)',
      },
      {
        src: './images/projects/fruit-archive-price-chart.png',
        alt: 'Fruit Archive 홍로 사과 90일 시세 변동 그래프 화면',
        caption: '품종 상세 — aT/KAMIS 90일 공공 평균 소매가 추이 SVG 그래프 및 단위·기간 전환',
      },
      {
        src: './images/projects/fruit-archive-datalab.png',
        alt: 'Fruit Archive Data Lab 실시간 운영 현황 화면',
        caption: 'Data Lab — AWS PostgreSQL 17 실시간 데이터 축적 지표 및 자동화 운영 현황',
      },
    ],
    troubleshooting: [
      {
        issue: '한국어 가공품 필터의 지명 오탐("산청" → 과일청) 및 일반 과일명·동명이의어로 인한 검색량 인기 순위 오염',
        resolution:
          '접미사 문맥 정규식과 품종 보호 리스트를 적용해 가공품 판별 18/18 정확도를 확보했으며, 상위 45종 검색 키워드 전수 감사를 통해 오염 키워드 5건("바나나", "블랙베리" 등)을 세부 품종 검색어로 정화해 175종 전량을 재수집했습니다.',
      },
      {
        issue: 'aT/KAMIS 90일 과거 시계열 적재 시 단일 관측일 덮어쓰기 및 공공 평균가와 소비자 실판매가 혼합 위험',
        resolution:
          'price_type과 데이터 계열을 스키마 수준에서 분리하고 /api/ingest가 관측치별 observed_date_kst 오름차순으로 멱등 적재하도록 확장해 20개 품종 649건 시계열을 무중복 반영했습니다.',
      },
      {
        issue: '국내 고유 품종(감홍·루비에스·감황·황금배·추희 등)의 저작권 검증 실사 부족 및 타 품종 오매칭 위험',
        resolution:
          '농촌진흥청·정책브리핑 공공누리 제1유형 .hwpx 내부 XML 원본 파일명·캡션을 직접 파싱해 교차 검증(단감 감풍→태추 오매칭 차단 등)하고, 4:3 카드 크롭 전수 육안 검수를 거쳐 137종(인기 TOP 10 100%)을 확보했습니다.',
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
      '물감의 질감과 배합 과정을 브라우저에서 직접 탐색하는 정적 웹 애플리케이션입니다. 0.1 g 단위로 안료를 투입해 스파출라로 국소 혼합하거나 전체 교반하며 색 변화를 확인하고 색상 코드를 추출할 수 있습니다. 기능 범위·시각 방향·개선 기준·배포 방식을 직접 정의하고 OpenAI Codex를 활용해 구현·테스트·문서화를 반복했습니다.',
    problem:
      '단순 RGB 평균 혼합이 아니라 실제 물감처럼 윗층·아랫층이 나뉘어 쌓이고, 스파출라가 닿은 위치부터 점진적으로 섞이며, 중량 비율에 따른 예상 배합색과 표면색을 한 화면에서 탐색할 수 있는 브라우저 기반 도구를 구현하고자 했습니다.',
    features: [
      'Dropper(0.1 g 단위 투입) 및 Paint(0.1~100.0 g 좌표 지정 투입) 안료 배치',
      '물감 위층·아래층 분리 모델 기반 Spatula 국소 혼합 및 Mix all 전체 교반',
      '색상환·채도/밝기 조절·HEX/RGB 입력, 최근 투입색 및 사용자 저장 색 로컬 유지',
      'Color picker 표면 안료색 추출, Mix recipe 전체 배합 예상색·중량 비율 확인 및 코드 복사',
      '데스크톱 포인터·모바일 터치 입력 및 WebGL 2 / Canvas 2D 듀얼 렌더러 자동 전환',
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
        '백엔드와 DB 없이 모든 물리·색상 계산과 화면 렌더링을 브라우저에서 처리하는 정적 SPA 구조입니다. WebGL 2 셰이더(두께·법선 기반 반사 계산)와 Canvas 2D가 동일한 안료장 데이터를 공유하며 WebGL 미지원 시 Canvas 2D로 자동 전환됩니다. 위층·아래층별 안료 질량분율을 보존해 중량 가중 Kubelka–Munk 근사로 배합색을 산출하고 Oklab 거리로 자체 색 표본에서 근접 색명을 조회합니다. GitHub Actions 수동 릴리즈 워크플로우로 GitHub Pages에 정적 배포(호스팅 비용 0원)하며 ESLint, 단위 테스트 21개, Playwright Chromium E2E 14개 시나리오로 검증했습니다.',
    },
    screenshots: [
      {
        src: './images/projects/paint-mixer-workspace.png',
        alt: 'Paint Mixer 메인 작업실 화면',
        caption: 'WebGL 2 셰이더 기반 메인 작업실 — 안료 배치 및 질감 표현',
      },
      {
        src: './images/projects/paint-mixer-interaction.jpg',
        alt: 'Paint Mixer 투입·국소 혼합·전체 교반 단계별 변화',
        caption: '안료 투입 → 스파출라 국소 혼합 → Mix all 전체 교반 변화 과정',
      },
      {
        src: './images/projects/paint-mixer-dropper.png',
        alt: 'Paint Mixer Dropper 및 배합 분석 패널',
        caption: 'Dropper 0.1 g 투입, Color picker 표면색 추출 및 Mix recipe 배합 정보',
      },
    ],
    troubleshooting: [
      {
        issue: '칼날 이동 시 팔레트 전체를 매 프레임 재렌더링하여 처리 시간이 길어지던 문제',
        resolution:
          '변경된 영역만 부분 갱신하도록 구조를 개선해 동일 실험 환경 기준 중앙 처리 시간을 Canvas 2D 48.1 ms → 5.9 ms, WebGL 2 69.1 ms → 16.8 ms로 단축하고 전체 재구성 결과와의 화면 일치 여부를 검증했습니다.',
      },
      {
        issue: '새 물감을 놓는 즉시 아래 물감과 평균되거나 교반 시작 프레임에서 두 층이 한꺼번에 합쳐지던 문제',
        resolution:
          '안료장을 위층·아래층으로 분리해 각 층의 질량분율을 보존하도록 변경하고, 교반 과정을 22단계로 분할해 아래층 안료가 점진적으로 섞여 올라오도록 구현했습니다.',
      },
      {
        issue: '높은 휘도 구간에서 반사 띠가 어둡게 표현되던 문제 및 E2E 테스트 좌표 오판정',
        resolution:
          '휘도 인코딩 범위를 확장해 반사 띠 끊김 현상을 해결했으며, 스크롤 이전 좌표로 색을 채취하던 브라우저 테스트는 클릭 직전 좌표를 다시 읽도록 수정해 14개 시나리오를 통과시켰습니다.',
      },
    ],
    githubUrl: 'https://github.com/m8crobe/paint-mixer',
    demoUrl: 'https://m8crobe.github.io/paint-mixer/',
  },
];
