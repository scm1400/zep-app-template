# zep-app-template

ZEP Script 앱 개발을 위한 모노레포 보일러플레이트.

## Prerequisites

- Node.js 18+
- pnpm 10+
- Bun (위젯 빌드용)

## Setup

```bash
pnpm install
```

## Build

```bash
pnpm build               # 모든 앱 빌드 (Webpack)
pnpm build:widgets        # 위젯 빌드 (Bun → self-contained HTML)
pnpm build:widgets:watch  # 위젯 빌드 (watch mode)
```

## Lint & Format

```bash
pnpm lint:fix             # ESLint 자동 수정
pnpm format               # Prettier 포맷팅
```

## Project Structure

```
apps/                     각 ZEP Script 앱 (워크스페이스 패키지)
libs/types/               공유 타입 정의
libs/utils/               공유 유틸리티 함수
types/                    zep-script 확장 타입 정의
widgets/
  src/shared/             위젯 공통 유틸리티
  src/<widget-name>/      개별 위젯 (HTML + TS + CSS)
  build.ts                Bun 위젯 빌드 스크립트
scripts/                  빌드/배포 스크립트
```

## Adding a New App

1. `apps/` 아래 새 디렉토리 생성
2. `apps/app-example/`의 파일을 복사
3. `package.json`의 name 필드와 `zep-script.json` 수정
4. `pnpm install` 실행

## Adding a New Widget

1. `widgets/src/` 아래 새 디렉토리 생성
2. `index.html`, `script.ts`, `style.css` 작성
3. `<script src="./script.ts">`, `<link rel="stylesheet" href="./style.css">` 로 연결
4. `pnpm build:widgets` 실행 → `apps/*/res/widgets/` 에 self-contained HTML 생성

## ZEP Script Constraints

- `console`, `window`, `document`, `fetch`, `Map` 등 사용 불가 (백엔드 스크립트)
- 데이터 저장: `player.tag` (세션), `player.storage` (영구), `ScriptApp.storage`
- HTTP 요청: `ScriptApp.httpGet()`, `ScriptApp.httpPost()`
- 라이프사이클 이벤트: `LifecycleManager.ts`에서만 등록

> 위젯(HTML)은 브라우저에서 실행되므로 위 제약이 적용되지 않습니다.
