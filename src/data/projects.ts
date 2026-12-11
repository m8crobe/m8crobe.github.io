import type { ProjectItem } from '../types/portfolio';

/**
 * 개인 프로젝트(Projects) 데이터 설정 파일
 * - 등록된 프로젝트가 1건 이상 있으면 Projects 섹션과 상단 메뉴가 자동으로 표시됩니다.
 */
export const projectsList: ProjectItem[] = [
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
