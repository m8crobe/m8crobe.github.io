import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트(Projects) 데이터 설정 파일
 * - 등록된 프로젝트가 1건 이상 있으면 Projects 섹션과 상단 메뉴가 자동으로 표시됩니다.
 * - 사용자 수행 역할과 생성형 AI를 활용해 적용된 시스템·기술을 명확히 구분하여 작성합니다.
 */
export const projectsList: ProjectItem[] = [
  {
    id: 'hotelflow-ax',
    title: 'HotelFlow AX — 실시간 데이터 기반 AI 운영 분석 챗봇',
    period: '2026.12',
    tagline:
      '“왜 어제보다 매출이 줄었을까?” — 한 문장의 질문으로 시작하는 실시간 업무 데이터 조회·비교·원인 분석',
    summary:
      '예약·객실·결제·매출·청소 등 랜덤성을 부여한 가상의 변화하는 운영 데이터를 자연어로 조회·비교·분석하는 AI 챗봇입니다. 실시간 25실 가상 호텔 환경을 구축하고, AI(자연어 이해·도구 선택·설명)와 백엔드(업무 규칙·금액 계산·권한·비용 제한)의 책임을 분리해 생성형 AI로 구현한 뒤 AWS EC2에 배포했습니다.',
    spotlightDialogue: {
      title: '초기 테스트 당시 AI 챗봇 멀티턴 분석 사례 — 크리스마스이브 매출 하락 원인 추적',
      subtitle:
        '초기 테스트 당시 실서비스 기록 기반 (현재 지표 명칭·서버 검증 증감액 반영 · 신규 캡쳐의 객실 매출 -48.1%와 집계 시점·기준 구분)',
      turns: [
        {
          question: '12월 24일 매출',
          answer:
            '12월 24일 순수납액은 2,481,600원입니다. 총결제액 3,035,600원, 환불액 554,000원입니다.',
          routeBadge: '기간 통계 직접 조회 · 104ms',
        },
        {
          question: '이전 날짜와 비교',
          answer:
            '전날인 12월 23일(4,743,000원) 대비 2,261,400원(47.7%) 감소했습니다.',
          routeBadge: 'Gemini API · 멀티턴 맥락 유지',
        },
        {
          question: '왜 그렇지? 크리스마스이브잖아.',
          answer:
            '12월 24일은 객실 점유율이 88%로 전날(76%)보다 높았습니다. 다만 숙박일과 결제일이 다르기 때문에 객실 이용률이 높더라도 당일 결제액은 낮게 나타날 수 있습니다.',
          routeBadge: 'Gemini API · 원인 분석',
        },
      ],
      takeaway:
        '개선 인사이트: 이 테스트에서 집계 기준의 차이가 분석 정확도에 영향을 준다는 점을 발견해, 이후 숙박일 기준 객실 매출과 거래일 기준 순수납액을 분리하고 AI가 두 지표의 의미를 구분해 분석하도록 개선했습니다.',
    },
    userRoles: [
      '업무 시스템 조회·분석 불편 정의 및 AX 서비스 기획',
      'AI 챗봇과 백엔드 간 역할 분리 및 시나리오 설정',
      '실제 대화 테스트로 챗봇 한계·집계 기준 오류 발견 및 개선 요청',
      'AI API 비용 제한·무료 폴백 및 사용자별 데이터 격리 요구사항 정의',
      '생성형 AI 활용 반복 구현·검증 및 AWS EC2 배포 진행',
    ],
    features: [
      'Spring AI Tool Calling 기반 12종 읽기 전용 업무 도구로 객실·예약·매출·청소 병목·입실 지연 위험·운영 정책(Policy RAG) 실시간 조회',
      '대화 맥락을 이어받는 멀티턴 질의 및 AI(의도 파악·도구 선택·설명)와 백엔드(업무 규칙·금액 계산·권한 검증)의 역할 분리',
      '단순 조회 서버 직접 응답(외부 호출 0원), 복합 분석 Gemini API 호출, 비용 선점·정산 및 예산 소진 시 무료 API·규칙 폴백 자동 전환',
      '사용자별 독립 가상 호텔 샌드박스 격리, 프롬프트 인젝션·민감정보 노출 방어, 도구 호출 감사 로그 및 호출량 제한',
      '7종 상품·25실·1년치 가상 통계 기반 이산사건 시뮬레이션(DES) 및 SSE 실시간 운영 화면 갱신',
    ],
    system: {
      overview:
        'Spring AI 1.1, Gemini API, Java 21·Spring Boot, React·TypeScript, PostgreSQL(Flyway), AWS EC2·Docker Compose·Caddy 기반으로 생성형 AI를 활용해 구현·배포했습니다. 백엔드 자동화 테스트 176건, 12종 읽기 전용 도구, 과거 가상 통계 3,620건 대조(불일치 0건), 보안·격리·비용 전환 검증을 통과했습니다.',
      architectureSteps: [
        '자연어 질문 (멀티턴)',
        '서버 직접 조회 / Spring AI·Gemini',
        '12종 읽기 전용 Tool Calling',
        '백엔드 계산·권한·비용 검증',
        'PostgreSQL · DES/SSE · AWS EC2',
      ],
      architectureDiagram: {
        title: '전체 시스템 구성도 (요청 라우팅 · 분기 · 가드레일)',
        entrySteps: [
          { label: '브라우저', detail: 'React · TypeScript' },
          { label: 'Caddy / AWS EC2', detail: 'Docker Compose' },
          { label: 'Spring Boot 백엔드', detail: '요청 라우팅 · 규칙·금액 계산', accent: 'primary' },
        ],
        branches: [
          {
            condition: '단순 조회',
            nodes: [{ label: 'PostgreSQL DB 직접 조회', detail: '외부 API 호출 0원', accent: 'secondary' }],
          },
          {
            condition: '복합 분석',
            bidirectional: true,
            nodes: [
              { label: 'Spring AI · Gemini API', detail: '자연어 해석 · 도구 선택' },
              { label: '읽기 전용 Tool Calling 12종', detail: '권한 강제 · 정책 RAG' },
              { label: 'PostgreSQL', detail: 'DES 25실 가상 환경 · SSE' },
            ],
          },
        ],
        guardrail: {
          label: '공통 가드레일',
          items: ['사용자별 샌드박스 격리', '비용 선점·정산', '무료/규칙 폴백 자동 전환'],
        },
        decisionsTitle: '핵심 설계 결정',
        decisions: [
          '단순·복합 경로 분리: 명확한 기간·수치 조회는 DB 직접 응답(0원)으로 처리하고, 복합 원인 분석만 LLM에 위임해 응답 속도와 API 비용을 함께 제어했습니다.',
          '숙박일 매출 vs 거래일 순수납액 분리: 초기 테스트에서 집계 기준 차이가 분석 혼선으로 이어지는 점을 확인해 두 지표를 분리하고 AI가 구분 설명하도록 보완했습니다.',
          '샌드박스 격리 및 비용 선점: 공개 체험 환경에서 사용자별 가상 호텔 데이터를 분리하고, 동시 요청 예산 선점·정산과 무료/규칙 폴백으로 초과 과금을 차단했습니다.',
        ],
      },
      technicalHighlights: [
        'AI(자연어 이해·도구 선택·해석)와 백엔드(업무 규칙·금액 계산·통계 집계·권한 강제)의 명확한 책임 분리',
        '모델별 토큰·예상 비용 실시간 기록, 동시 요청 예산 초과 방지 선점·정산 및 무료 API/규칙 폴백 다단계 전환',
        '읽기 전용 업무 도구 12종, 사용자별 샌드박스 데이터 격리, 프롬프트 인젝션 방어 및 보안 감사 로그',
        '검증 실적: 백엔드 자동화 테스트 176건 통과, 과거 가상 통계 3,620건 대조 불일치 0건, 브라우저 통합 테스트 통과',
      ],
      techStack: [
        'Spring AI 1.1',
        'Gemini API',
        'Java 21',
        'Spring Boot',
        'Spring Security',
        'MyBatis',
        'React',
        'TypeScript',
        'PostgreSQL',
        'Flyway',
        'SSE',
        'AWS EC2',
        'Docker Compose',
        'Caddy',
      ],
      techNote:
        '생성형 AI를 통해 선정·구현된 기술이 포함되어 있으며, 실무 보유 기술 스택과 구분하여 표기합니다.',
    },
    screenshots: [
      {
        src: './images/projects/hotelflow-chatbot.png',
        alt: 'HotelFlow AX AI 분석 챗봇 멀티턴 대화 화면',
        caption: 'AI 분석 챗봇 — 멀티턴 매출 비교(실시간 조회·0원·29~33 ms) → 원인 분석(유료 API·토큰/비용 표시 및 근거 한계 안내)',
      },
      {
        src: './images/projects/hotelflow-dashboard.png',
        alt: 'HotelFlow AX 실시간 운영 대시보드',
        caption: '실시간 운영 대시보드 — 25실 점유율·객실 상태·DES 제어',
      },
      {
        src: './images/projects/hotelflow-usage.png',
        alt: 'HotelFlow AX AI API 현황 및 비용·폴백 제어 화면',
        caption: 'AI API 현황 — 월간 예산 전환 기준, 모델 단가 동기화, 폴백/무료 전환 제어 및 호출 이력 추적',
      },
    ],
    troubleshooting: [
      {
        issue:
          '초기 엄격한 서버 키워드 검사·응답 형식 제한으로 “얼마냐고” 같은 자연스러운 후속 질문이 차단되고, 띄어쓰기·표현 차이에 따라 결과가 달라지거나 응답 검증 실패로 유료 답변이 폐기되던 문제',
        aiApproach:
          '생성형 AI를 활용해 명확한 단순 조회만 서버에서 직접 처리하고 복합·다양한 표현 해석은 AI에 위임하되, 데이터 접근 권한·금액 계산·비용 제한은 서버가 강제하도록 역할을 재정립',
        result:
          '자연스러운 멀티턴 후속 질의 응답률을 개선하고 불필요한 보고서 생성·유료 답변 폐기를 줄이며 데이터 신뢰성과 대화 유연성의 균형을 확보',
      },
      {
        issue:
          '초기 테스트 당시 크리스마스이브(12월 24일) 점유율이 88%로 전날(76%)보다 높았는데도 당일 순수납액이 47.7% 감소해 매출 해석에 혼선이 발생하던 문제',
        aiApproach:
          '실제 테스트에서 발견한 집계 기준 문제를 정의하고 생성형 AI를 활용해 숙박일 기준 객실 매출과 거래일 기준 순수납액을 분리·보완(과거 통계 3,620건 대조)',
        result:
          'AI가 두 지표의 차이를 구분해 원인을 설명하도록 개선했으며, 도메인 업무 규칙과 데이터 구조 이해가 AI 분석 품질의 핵심임을 검증',
      },
      {
        issue:
          '외부 체험 공개 시 동시 요청에 의한 AI API 예산 초과, 프롬프트 인젝션 및 사용자 간 가상 운영 데이터 혼선 위험',
        aiApproach:
          '생성형 AI를 활용해 비용 선점·정산, 유료→무료 API→규칙 폴백 자동 전환, 사용자별 독립 샌드박스·읽기 전용 도구 12종·감사 로그 구조를 적용',
        result:
          'AI 보안·격리·비용 전환 자동화 테스트와 백엔드 테스트 176건을 모두 통과한 상태로 AWS EC2 공개 체험 서비스 운영',
      },
    ],
    demoUrl: 'https://hotelflow-ax.duckdns.org',
    githubUrl: 'https://github.com/m8crobe/hotel-flow',
  },
  {
    id: 'paint-mixer',
    title: 'Paint Mixer — 물감 혼합 시뮬레이터',
    period: '2026.12',
    tagline: '병목 계측 기반 부분 갱신 최적화 및 자동화 테스트 적용',
    summary:
      '브라우저에서 물감의 배합 과정과 색상 변화를 시각적으로 탐색할 수 있는 웹 애플리케이션입니다. 서비스의 기능 범위와 시각적 표현 방향을 정의하고 Codex를 활용하여 구현 및 반복 개선을 진행했으며, GitHub Pages를 통해 서비스를 공개했습니다.',
    userRoles: [
      '서비스 아이디어 및 기능 기획',
      '물감 혼합 방식과 시각적 표현 방향 설정',
      '생성형 AI를 활용한 기능 구현',
      '구현 결과 확인 및 개선 요청',
      '서비스 배포 환경 활용',
    ],
    features: [
      '중량 단위(0.1 g~100.0 g) 안료 투입(Dropper · Paint)',
      '스파출라 국소 혼합 및 전체 교반(Mix all)',
      '물감 위층·아래층 분리 모델 기반 층별 혼합 표현',
      '표면색 추출 및 HEX·RGB 색상 정보 확인·복사',
      '배합 비율 및 예상 혼합색 확인(Mix recipe)',
      '데스크톱 포인터 및 모바일 터치 입력 지원',
    ],
    system: {
      overview:
        '별도의 백엔드 서버나 DB 없이 브라우저에서 실행되는 정적 SPA 구조로, Codex를 활용해 구현·개선하고 GitHub Actions 및 GitHub Pages를 통해 배포했습니다. WebGL 2, Canvas 2D 렌더링, 색상 혼합 알고리즘 및 Playwright 테스트는 생성형 AI를 활용해 프로젝트에 적용된 기술입니다.',
      architectureSteps: [
        '사용자 입력 (포인터·터치)',
        '층별 안료장 모델',
        'WebGL 2 / Canvas 2D 렌더링',
        '단위·Playwright 테스트',
        'GitHub Actions → GitHub Pages',
      ],
      technicalHighlights: [
        'WebGL 2 셰이더 및 Canvas 2D 듀얼 렌더러(미지원 환경 자동 전환)',
        '물감 위층·아래층 분리 모델 및 중량 가중 색상 혼합 근사(Kubelka–Munk · Oklab)',
        '단위 테스트 21개 및 Playwright Chromium E2E 14개 시나리오 검증',
        'GitHub Actions 수동 릴리즈 워크플로우 기반 GitHub Pages 정적 배포',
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
      techNote:
        '생성형 AI(Codex)를 통해 선정·구현된 기술이 포함되어 있으며, 보유 기술 스택과 구분하여 표기합니다.',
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
        issue: '칼날 이동 시 팔레트 전체를 매 프레임 재렌더링하여 프레임 처리 시간이 길어지던 문제',
        aiApproach:
          '생성형 AI(Codex)를 활용해 변경된 영역만 부분 갱신하는 렌더링 최적화 방식을 적용',
        result:
          '동일 측정 환경 기준 중앙 처리 시간이 Canvas 2D 48.1 ms → 5.9 ms, WebGL 2 69.1 ms → 16.8 ms로 단축되었으며 전체 재렌더링 결과와의 일치 여부를 확인',
      },
      {
        issue:
          '새 물감을 놓는 즉시 아래층과 평균되거나 전체 교반 시 첫 프레임에서 두 층이 한꺼번에 합쳐지던 문제',
        aiApproach:
          '생성형 AI를 활용해 안료장을 위층·아래층으로 분리하고 전체 교반 과정을 22단계로 분할하도록 개선',
        result:
          '배치 직후 표면색이 유지되고 교반 시 아래층 안료가 점진적으로 섞여 올라오는 시각적 표현을 구현',
      },
      {
        issue: '고휘도 구간에서 반사 띠가 어둡게 표현되던 문제 및 E2E 테스트의 스크롤 좌표 오판정',
        aiApproach:
          '생성형 AI를 활용해 휘도 인코딩 범위를 확장하고 클릭 직전 좌표를 재조회하도록 테스트를 보완',
        result:
          '반사 띠 끊김 현상을 해소하고 단위 테스트 21개 및 Playwright E2E 14개 시나리오를 모두 통과',
      },
    ],
    demoUrl: 'https://m8crobe.github.io/paint-mixer/',
    githubUrl: 'https://github.com/m8crobe/paint-mixer',
  },
  {
    id: 'fruit-archive',
    title: 'Fruit Archive — 주기적 데이터 수집 기반 과일 아카이브',
    period: '2026.12',
    tagline: '주기적 공공·외부 API 자동 수집 파이프라인 및 시세·품종 데이터 정합성 관리',
    summary:
      '주기적 공공·외부 API 자동 수집 파이프라인을 기반으로 국내 유통 과일의 종류·세부 품종·시장 시세·검색 인기도를 탐색할 수 있는 데이터 기반 웹서비스입니다. 서비스의 목적과 요구사항을 정의하고 생성형 AI를 활용해 웹서비스 구현, 자동 수집 구조 구성 및 AWS Amplify 기반 배포를 진행했습니다.',
    userRoles: [
      '서비스 기획 및 요구사항 정의',
      '주요 기능과 사용자 경험 방향 설정',
      '생성형 AI를 활용한 기능 구현 및 반복 개선',
      '구현 결과 확인 및 개선 요청',
      '운영 비용을 고려한 서비스 구성 방향 설정',
      'AWS 계정 생성 및 서비스 연결',
      '생성형 AI를 활용한 서비스 배포',
    ],
    features: [
      '공공 API(aT/KAMIS·국립종자원) 및 외부 API 기반 주기적 자동 수집 파이프라인 운영',
      '국내 유통 과일(50종) 및 세부 품종(175종) 정보·검증 실물 사진(110종, AI 참고 2종 별도 표기) 제공',
      '품종별 특징·계보 및 시장 시세 정보 조회',
      '네이버 검색광고 API 기반 외부 검색 인기도 정렬(175종)',
      '과일 가격 단위 환산(대표 규격·100g·1kg·개당) 및 90일 시세 변동 그래프',
      '동일 과일 내 세부 품종 비교 및 월별 제철 과일 캘린더',
      '실시간 데이터 수집 현황 및 자동화 이력 확인(Data Lab)',
    ],
    system: {
      overview:
        'Next.js, Serverless PostgreSQL 17, AWS Amplify Gen 3(Basic 무료 플랜, eu-north-1) 기반으로 생성형 AI를 활용하여 구현·배포한 웹서비스입니다. 현재 이용 조건 및 사용량 범위(DB 1 GB·트래픽 100 GB/월·초과 과금 기본 차단) 내에서 추가 인프라 비용 없이 운영 중이며, 아래 시스템 구성과 기술은 생성형 AI를 활용해 적용되었습니다.',
      architectureSteps: [
        '공공·외부 API',
        'Python 수집기 · AI Agent',
        'POST /api/ingest',
        'PostgreSQL 17 (RLS)',
        'Next.js · AWS Amplify Gen 3',
      ],
      architectureDiagram: {
        title: '주기적 데이터 수집 파이프라인 구성도',
        entrySteps: [
          { label: '공공·외부 API', detail: 'aT/KAMIS · 국립종자원 · 검색 API' },
          { label: 'Python 수집기 · AI Agent', detail: '주기적 자동 수집' },
          { label: 'POST /api/ingest', detail: 'Bearer · JSON Schema 검증' },
          {
            label: 'Serverless PostgreSQL 17',
            detail: '27개 테이블 RLS · 관측일 기준 멱등성 UPSERT',
            accent: 'primary',
          },
        ],
        consumerNode: {
          relation: '읽기 전용 조회 (anon SELECT)',
          node: {
            label: 'Next.js · AWS Amplify Gen 3',
            detail: '도감 · 90일 시세 추이 · Data Lab',
            accent: 'secondary',
          },
        },
        decisionsTitle: '핵심 설계 결정',
        decisions: [
          '쓰기 경계 및 RLS 분리: 공개 웹은 anon SELECT 전용으로 제한하고, 수집 적재는 Bearer 인증·JSON Schema 검증을 거치는 /api/ingest 단일 경로로 통제했습니다.',
          '가격 유형 분리 및 멱등성 UPSERT: 공공 평균가와 실판매가를 분리하고 관측일 기준 UPSERT를 적용해 주기적 재수집 시에도 시계열 데이터 중복을 방지했습니다.',
        ],
      },
      technicalHighlights: [
        '27개 테이블 규모의 관계형 데이터베이스 스키마(Serverless PostgreSQL 17)',
        '전 테이블 RLS(anon SELECT 전용) 기반 데이터 접근 권한 제한',
        'Bearer 인증 및 JSON Schema 검증을 거치는 제한 쓰기 API(/api/ingest)',
        '데이터 중복 방지를 위한 멱등성 UPSERT 및 SQL 마이그레이션(14종) 기반 데이터 이관',
        '외부 API 데이터 수집·가공, 주기적 Antigravity Cloud Automation 연동 및 Preview·Production 환경 구성',
      ],
      techStack: [
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'Python',
        'AWS Amplify',
        '공공 API',
        'Naver Search Ad API',
        'Antigravity',
      ],
      techNote:
        '생성형 AI를 통해 선정·구현된 기술이 포함되어 있으며, 보유 기술 스택과 구분하여 표기합니다.',
    },
    screenshots: [
      {
        src: './images/projects/fruit-archive-home.png',
        alt: 'Fruit Archive 메인 화면',
        caption: '메인 화면 — 아카이브 스포트라이트, 175개 품종 도감 및 최근 시세 과일',
      },
      {
        src: './images/projects/fruit-archive-price.png',
        alt: 'Fruit Archive 품종 시세 변동 추이 그래프',
        caption: '품종 상세 시세 변동 추이 — 90일 그래프 및 100g·1kg·개당 가격 단위 환산',
      },
      {
        src: './images/projects/fruit-archive-datalab.png',
        alt: 'Fruit Archive Data Lab 실시간 운영 현황',
        caption: 'Data Lab — PostgreSQL 17 실시간 집계 및 주기적 수집 이력',
      },
    ],
    troubleshooting: [
      {
        issue:
          '초기 가공품 필터에서 지명("산청")이 과일청으로 오탐되고, 일반 과일명·브랜드 동명이의어가 검색 인기도 순위를 오염시키던 문제',
        aiApproach:
          '생성형 AI를 활용해 접미사 문맥 정규식과 품종 보호 목록을 적용하고, 상위 검색 키워드를 세부 품종명 기준으로 정비해 재수집하도록 보완',
        result:
          '가공품 필터 검증 18/18 정확도를 확인하고 175종 전체 품종의 검색량 데이터를 정제된 기준으로 확보',
      },
      {
        issue:
          '공공 평균 소매가(aT/KAMIS)와 소비자 실판매가 혼재 우려 및 다중 날짜 시계열 적재 시 데이터 중복·덮어쓰기 문제',
        aiApproach:
          '생성형 AI를 활용해 가격 유형(공공 평균가·실판매가)을 분리하고 관측일 기준 멱등성 UPSERT 방식으로 적재 로직을 확장',
        result:
          '시세 기록 품종 27종·누적 가격/상태 기록 755건(aT/KAMIS 공공 조사 722건 포함)을 중복 없이 축적하고 90일 시세 변동 그래프 구현',
      },
      {
        issue:
          '국내 고유 품종의 저작권·실물 일치 사진 확보 및 Preview에서 Production 환경으로의 데이터 이관 문제',
        aiApproach:
          '생성형 AI를 활용해 공공누리 제1유형·Wikimedia Commons 메타데이터 교차 검증과 SQL 마이그레이션(14종) 기반 이관 절차를 구성',
        result:
          '의심 사진 28종을 보류하고 검증 실물 사진 110종(63%)과 투명 표기 AI 참고 2종을 공개, Preview와 Production 간 데이터 일치 상태로 배포',
      },
    ],
    demoUrl: 'https://fruit-archive.amplify.app/',
    githubUrl: 'https://github.com/m8crobe/fruit-archive',
  },
];
