<p align="center">
  <img src="https://zep.us/images/light/layout/logo_zep.svg" alt="ZEP Logo" width="80" />
</p>

<h1 align="center">ZEP App Template</h1>

<p align="center">
  Monorepo boilerplate for ZEP Script app development
  <br />
  <b>English</b> · <a href="./README.md">한국어</a>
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

- **Monorepo** — Manage multiple apps with pnpm workspace + Turborepo
- **Widget DX** — Widget development with Preact + CSS Modules + Zustand, powered by Vite HMR
- **Dev Mock Panel** — Simulate ZEP backend messages locally
- **Typed PostMessage** — Type-safe communication between widgets and backend
- **Self-contained Build** — Inline widgets into a single HTML file (vite-plugin-singlefile)
- **Code Quality** — ESLint (built-in ZEP constraint rules) + Prettier + husky + lint-staged

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/<your-org>/zep-app-template.git
cd zep-app-template

# 2. Install dependencies
pnpm install

# 3. Widget dev server
pnpm dev:widgets

# 4. Full build
pnpm build
```

---

## Commands

| Command | Description |
|---------|-------------|
| `pnpm build` | Build all apps (Webpack → `.zepapp.zip`) |
| `pnpm build:widgets` | Production widget build → auto-copied to `apps/*/res/widgets/` |
| `pnpm dev:widgets` | Vite dev server (`localhost:5174`) + HMR + Mock Panel |
| `pnpm lint:fix` | ESLint auto-fix |
| `pnpm format` | Prettier formatting |

---

## Project Structure

```
zep-app-template/
├── apps/                          # ZEP Script apps (workspace packages)
│   └── app-example/
│       ├── main.ts                  Entry point
│       ├── res/widgets/             Built widget HTML (auto-generated)
│       └── zep-script.json          ZEP app config
├── libs/
│   ├── types/                     # Shared type definitions
│   └── utils/                     # Shared utility functions
├── widgets/                       # Widget development environment
│   ├── src/
│   │   ├── shared/                  Common modules
│   │   │   ├── types.ts               postMessage type definitions
│   │   │   ├── use-widget.ts          Zustand store + message handling
│   │   │   ├── widget-utils.ts        Font loading utilities
│   │   │   └── components/
│   │   │       └── DevPanel.tsx       Dev Mock Panel
│   │   └── example-widget/          Example widget
│   │       ├── index.html             HTML entry
│   │       ├── main.tsx               App mount
│   │       ├── App.tsx                Preact component
│   │       └── style.module.css       CSS Modules styles
│   ├── dev/index.html               Dev server landing page
│   ├── vite.config.ts               Vite config
│   └── tsconfig.json                TypeScript config (Preact JSX)
├── types/zep-script/              # zep-script extension type definitions
└── scripts/                       # Build/deploy scripts
```

---

## Adding a New App

1. Create a new directory under `apps/`
2. Copy files from `apps/app-example/`
3. Update the `name` field in `package.json` and `zep-script.json`
4. Run `pnpm install`

## Adding a New Widget

1. Create a new directory under `widgets/src/` (e.g., `my-widget/`)
2. Create `index.html`, `main.tsx`, `App.tsx`, `style.module.css` (refer to `example-widget`)
3. Add a link in `widgets/dev/index.html`
4. Develop with `pnpm dev:widgets` → test messages in Mock Panel
5. Build with `pnpm build:widgets` → `apps/*/res/widgets/my-widget.html` auto-generated

---

## Widget Communication

Widgets (HTML) and ZEP backend (Script) communicate via `postMessage`.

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

Type definitions are managed in `widgets/src/shared/types.ts`.

---

## ZEP Script Constraints

> These apply only to backend scripts (`apps/`, `libs/`). Widgets (HTML) run in the browser and are not affected.

| Restricted API | Alternative |
|---------------|-------------|
| `console` | ZEP logging mechanisms |
| `window`, `document` | Not available |
| `fetch`, `XMLHttpRequest` | `ScriptApp.httpGet()`, `ScriptApp.httpPost()` |
| `localStorage`, `sessionStorage` | `player.tag` (session), `player.storage` (persistent) |
| `Map` | `Record<string, T>` |

---

## License

[MIT](./LICENSE)
