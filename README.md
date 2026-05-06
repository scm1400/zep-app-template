<p align="center">
  <img src="https://zep.us/images/light/layout/logo_zep.svg" alt="ZEP Logo" width="80" />
</p>

<h1 align="center">ZEP App Template</h1>

<p align="center">
  ZEP Script 앱 개발을 위한 모노레포 보일러플레이트
  <br />
  <a href="./README.en.md">English</a> · <b>한국어</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Preact-673AB8?logo=preact&logoColor=white" alt="Preact" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Webpack-8DD6F9?logo=webpack&logoColor=black" alt="Webpack" />
  <img src="https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/Turborepo-EF4444?logo=turborepo&logoColor=white" alt="Turborepo" />
</p>

---

## Features

- **Monorepo** — pnpm workspace + Turborepo로 다중 앱 관리
- **Widget DX** — Preact + CSS Modules + Zustand 기반 위젯 개발, Vite HMR
- **Dev Mock Panel** — ZEP 백엔드 메시지를 로컬에서 시뮬레이션
- **Typed PostMessage** — 위젯 ↔ 백엔드 간 타입 안전한 통신
- **Self-contained Build** — 위젯을 단일 HTML로 인라인 빌드 (vite-plugin-singlefile)
- **Code Quality** — ESLint (ZEP 제약 룰 내장) + Prettier + husky + lint-staged

---

## Quick Start

```bash
# 1. 클론
git clone https://github.com/<your-org>/zep-app-template.git
cd zep-app-template

# 2. 의존성 설치
pnpm install

# 3. 위젯 개발 서버
pnpm dev:widgets

# 4. 전체 빌드
pnpm build
```

---

## Commands

| 명령어 | 설명 |
|--------|------|
| `pnpm build` | 모든 앱 빌드 (Webpack → `.zepapp.zip`) |
| `pnpm build:widgets` | 위젯 프로덕션 빌드 → `apps/*/res/widgets/`에 자동 복사 |
| `pnpm dev:widgets` | Vite dev server (`localhost:5174`) + HMR + Mock Panel |
| `pnpm lint:fix` | ESLint 자동 수정 |
| `pnpm format` | Prettier 포맷팅 |

---

## Project Structure

```
zep-app-template/
├── apps/                          # ZEP Script 앱 (워크스페이스 패키지)
│   └── app-example/
│       ├── main.ts                  엔트리포인트
│       ├── res/widgets/             빌드된 위젯 HTML (자동 생성)
│       └── zep-script.json          ZEP 앱 설정
├── libs/
│   ├── types/                     # 공유 타입 정의
│   └── utils/                     # 공유 유틸리티 함수
├── widgets/                       # 위젯 개발 환경
│   ├── src/
│   │   ├── shared/                  공통 모듈
│   │   │   ├── types.ts               postMessage 타입 정의
│   │   │   ├── use-widget.ts          Zustand store + 메시지 핸들링
│   │   │   ├── widget-utils.ts        폰트 로딩 유틸리티
│   │   │   └── components/
│   │   │       └── DevPanel.tsx       Dev Mock Panel
│   │   └── example-widget/          예제 위젯
│   │       ├── index.html             HTML 엔트리
│   │       ├── main.tsx               앱 마운트
│   │       ├── App.tsx                Preact 컴포넌트
│   │       └── style.module.css       CSS Modules 스타일
│   ├── dev/index.html               Dev server 랜딩 페이지
│   ├── vite.config.ts               Vite 설정
│   └── tsconfig.json                TypeScript 설정 (Preact JSX)
├── types/zep-script/              # zep-script 확장 타입 정의
└── scripts/                       # 빌드/배포 스크립트
```

---

## Adding a New App

1. `apps/` 아래 새 디렉토리 생성
2. `apps/app-example/`의 파일을 복사
3. `package.json`의 `name`과 `zep-script.json` 수정
4. `pnpm install` 실행

## Adding a New Widget

1. `widgets/src/` 아래 새 디렉토리 생성 (예: `my-widget/`)
2. `example-widget`을 참고하여 `index.html`, `main.tsx`, `App.tsx`, `style.module.css` 작성
3. `widgets/dev/index.html`에 링크 추가
4. `pnpm dev:widgets`로 개발 → Mock Panel에서 메시지 테스트
5. `pnpm build:widgets`로 빌드 → `apps/*/res/widgets/my-widget.html` 자동 생성

---

## Widget Communication

위젯(HTML)과 ZEP 백엔드(Script)는 `postMessage`로 통신합니다.

```
┌──────────────┐    postMessage     ┌──────────────┐
│  ZEP Backend │  ───────────────▶  │    Widget     │
│  (Script)    │    init / show     │   (iframe)    │
│              │    hide / update   │              │
│              │  ◀───────────────  │              │
│              │   confirm / close  │              │
│              │   WidgetRearrange  │              │
└──────────────┘                    └──────────────┘
```

타입 정의는 `widgets/src/shared/types.ts`에서 관리됩니다.

---

## ZEP Script Constraints

> 백엔드 스크립트(`apps/`, `libs/`)에만 적용됩니다. 위젯(HTML)은 브라우저에서 실행되므로 해당되지 않습니다.

| 금지된 API | 대안 |
|-----------|------|
| `console` | ZEP 로깅 메커니즘 |
| `window`, `document` | 사용 불가 |
| `fetch`, `XMLHttpRequest` | `ScriptApp.httpGet()`, `ScriptApp.httpPost()` |
| `localStorage`, `sessionStorage` | `player.tag` (세션), `player.storage` (영구) |
| `Map` | `Record<string, T>` |

---

## License

[MIT](./LICENSE)
