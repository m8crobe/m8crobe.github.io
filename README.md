# 경력 개발자 포트폴리오 웹사이트

3년차 Java 기반 제조업 SI 개발자의 경력직 이직·지원을 위해 제작된 정적 포트폴리오 웹사이트입니다.
React, TypeScript, Vite 기반으로 구성되어 있으며, 별도 백엔드 서버 없이 정적 호스팅 및 **GitHub Pages** 배포를 지원합니다.

## 주요 특징

- **미니멀 기업형 디자인**: 과도한 카드 테두리·그림자·장식을 배제하고 화이트·네이비·블루 중심의 타이포그래피와 여백으로 구성
- **보안 및 비밀유지 준수**: 고객사 실명, 실제 내부 프로젝트명, 기밀 업무 규칙, 내부 소스코드·화면·경로 비공개 원칙 적용
- **다크모드 지원**: 헤더 토글 버튼으로 라이트/다크모드 전환 및 브라우저 설정 유지
- **반응형 레이아웃**: PC·태블릿·모바일 환경 최적화
- **PDF 출력 및 저장 최적화**: `@media print` 전용 A4 인쇄 레이아웃 지원
- **데이터 분리 구조**: `src/data/` 설정 파일만 수정하여 개인정보·경력·기술·프로젝트 지속 업데이트 가능

---

## 배포 전 보안 및 공개 범위 검토 체크리스트

외부에 공개되는 웹사이트(GitHub 저장소, GitHub Pages, PDF 첨부물 포함)이므로, 배포 및 제출 전 아래 항목을 반드시 직접 확인하세요.

- [ ] `src/data/profile.ts`: 성함, 이메일, GitHub 주소, 이력서 PDF 링크의 공개 범위를 직접 검토했는가? (비워 둔 항목은 화면과 PDF에 노출되지 않습니다.)
- [ ] `src/data/career.ts`: 고객사 실명·이니셜·내부 프로젝트명·내부 업무 규칙·데이터 구조·시스템 경로가 포함되지 않았는가?
- [ ] 익명화된 정보라도 기간·업종·도메인·개발 환경(예: UI 플랫폼 등)의 조합을 통해 고객사나 내부 프로젝트가 식별될 가능성이 없는지 확인했는가?
- [ ] 익명화만으로 비밀유지 의무(NDA 및 사내 보안 규정)가 충족되지 않을 수 있으므로, 소속 회사의 보안 규정에 따라 공개 가능 범위를 최종 검토했는가?
- [ ] `src/data/projects.ts` 및 `public/images/projects/`: 공개 가능한 개인 프로젝트 자료만 포함되어 있는가? (미등록 시 Projects 섹션은 자동 숨김 처리됩니다.)
- [ ] `index.html`, `README.md`, PDF 출력물에 비공개 개인정보나 API Key·인증정보 등 민감정보가 포함되지 않았는가?

---

## 디렉터리 구조

```text
portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages 자동 배포 워크플로우
├── public/
│   ├── files/                     # 별도 이력서 PDF 파일 보관 폴더
│   └── images/projects/           # 개인 프로젝트 화면·아키텍처 이미지 보관 폴더
├── src/
│   ├── components/                # 섹션별 UI 컴포넌트
│   ├── data/                      # 콘텐츠 데이터 설정 파일
│   │   ├── profile.ts             # 개인정보(공개 범위 선택), 직무, 핵심 소개, 연락처
│   │   ├── about.ts               # About Me 내용
│   │   ├── career.ts              # 소프트웨어 개발 경력 (익명화 적용)
│   │   ├── skills.ts              # 분야별 기술 스택 (실무/AI·자동화/개인 학습 구분)
│   │   ├── aiAutomation.ts        # AI & Automation 사례
│   │   ├── projects.ts            # 향후 개인 프로젝트 추가 설정 파일
│   │   ├── manufacturing.ts       # 개발 이전 제조 현장 경험
│   │   └── education.ts           # 학력 및 자격증
│   ├── hooks/useTheme.ts          # 다크모드 상태 관리 훅
│   ├── styles/
│   │   ├── variables.css          # 색상·타이포그래피 디자인 토큰
│   │   ├── global.css             # 미니멀 레이아웃 및 반응형 스타일
│   │   └── print.css              # PDF 출력·인쇄 전용 최적화 스타일
│   └── types/portfolio.ts         # TypeScript 데이터 타입 정의
├── index.html                     # SEO 메타태그 및 웹폰트 설정
└── vite.config.ts                 # Vite 빌드 설정
```

---

## 1. 로컬 실행 방법

### 사전 준비
- Node.js 18 이상

### 의존성 설치 및 개발 서버 실행
Windows PowerShell에서 스크립트 실행 정책 제한으로 `npm`이 실행되지 않으면 `npm.cmd`를 사용하거나 PowerShell에서 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`를 실행하세요.

```bash
npm install
npm run dev
```

---

## 2. 데이터 수정 및 유지보수 방법

### 개인정보 및 연락처 설정
`src/data/profile.ts`에서 공개할 항목만 선택하여 입력합니다.
- `name` / `englishName`: 성함 (비워 두면 직무 타이틀 중심으로 표시)
- `contact.email`: 이메일 주소
- `contact.githubUrl` / `contact.githubLabel`: GitHub 프로필 링크
- `contact.resumePdfUrl`: `public/files/`에 PDF 저장 후 `'./files/resume.pdf'` 입력

### 경력·기술·개인 프로젝트 추가
- **개발 경력 추가**: `src/data/career.ts`의 `careerList` 배열 상단에 익명화된 프로젝트명·역할·기술 중심으로 추가
- **개인 학습 기술 추가**: `src/data/skills.ts`에 `{ name: '기술명', usage: 'learning' }` (또는 실무 `'work'`, 개인 프로젝트 `'project'`) 형식으로 추가
- **개인 프로젝트 추가**: 이미지를 `public/images/projects/`에 넣고 `src/data/projects.ts`의 `projectsList` 배열에 항목을 추가하면 숨겨져 있던 `Projects` 섹션과 상단 메뉴가 자동으로 활성화됩니다.

### PDF 저장 방법
- 상단 헤더의 **PDF 저장** 또는 본문의 **PDF 포트폴리오 저장** 버튼을 클릭한 뒤, 인쇄 창에서 대상을 **PDF로 저장**으로 선택합니다.

---

## 3. 프로덕션 빌드 및 미리보기

```bash
npm run build
npm run preview
```

---

## 4. GitHub Pages 배포 방법

`.github/workflows/deploy.yml`이 포함되어 있어 `main` 브랜치에 푸시하면 자동 빌드·배포됩니다.

1. GitHub에서 저장소를 생성합니다 (`<아이디>.github.io` 또는 `portfolio` 등).
2. 로컬 프로젝트를 GitHub에 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "feat: 경력 개발자 포트폴리오 웹사이트 구성"
   git branch -M main
   git remote add origin https://github.com/<아이디>/<저장소명>.git
   git push -u origin main
   ```
3. GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 선택합니다.
