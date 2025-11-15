# 코칭 연습 매칭 플랫폼

한국 코치들을 위한 코칭 연습 파트너 매칭 플랫폼입니다.

## 주요 기능

- **전문 분야별 코치 찾기**: 관심 있는 전문 분야로 코치 필터링
- **캘린더 기반 예약**: 날짜와 시간을 선택하여 연습 세션 예약
- **방명록 시스템**: 코치들의 방명록을 통해 연습 파트너로서의 인상 확인
- **자격증 우선순위**: 
  - 한국 자격증: KCA > KSC > KPC
  - ICF 자격증: MCC > PCC > ACC

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **배포**: GitHub Pages (정적 사이트)

## 시작하기

### 로컬 개발

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

빌드 결과물은 `out` 디렉토리에 생성됩니다.

## GitHub Pages 배포

### 자동 배포 (GitHub Actions)

1. GitHub 리포지토리 생성
2. 코드 푸시
3. 리포지토리 Settings > Pages에서 Source를 "GitHub Actions"로 설정
4. `main` 브랜치에 푸시하면 자동으로 배포됩니다

### 수동 배포

1. 빌드 실행: `npm run build`
2. `out` 디렉토리의 내용을 GitHub Pages에 업로드

### 리포지토리 이름이 있는 경우

`next.config.mjs`에서 `basePath`와 `assetPrefix` 주석을 해제하고 리포지토리 이름을 입력하세요:

```javascript
basePath: '/리포지토리이름',
assetPrefix: '/리포지토리이름',
```

## 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 페이지
│   ├── coaches/           # 코치 목록 페이지
│   └── coach/[id]/        # 코치 상세 페이지
├── components/            # React 컴포넌트
│   ├── ui/               # 재사용 가능한 UI 컴포넌트
│   ├── coach/            # 코치 관련 컴포넌트
│   ├── calendar/         # 캘린더 컴포넌트
│   ├── specialty/        # 전문 분야 관련 컴포넌트
│   └── guestbook/        # 방명록 컴포넌트
├── lib/                  # 유틸리티 및 로직
│   ├── specialties.ts    # 전문 분야 정의
│   ├── certifications.ts # 자격증 우선순위
│   └── ai-match.ts       # 필터링 로직
├── types/                # TypeScript 타입 정의
└── data/                 # 예시 데이터 (JSON)
```

## 라이선스

MIT
