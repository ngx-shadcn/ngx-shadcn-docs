# @ngx-shadcn/ui — Documentation & Demo App

The official interactive documentation site and demo showcase for **`@ngx-shadcn/ui`** — an Angular v21 component library inspired by [shadcn/ui](https://ui.shadcn.com/), built with standalone components, Angular Signals, `ControlValueAccessor`, and Tailwind CSS v4.

[![Angular](https://img.shields.io/badge/Angular-21+-dd0031?logo=angular&logoColor=white)](https://angular.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![npm](https://img.shields.io/badge/npm-%40ngx--shadcn%2Fui-cb3837?logo=npm&logoColor=white)](https://www.npmjs.com/package/@ngx-shadcn/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## ✨ Features

- **66 Interactive Component Previews:** Live Preview & copyable Code tabs, CLI/npm install snippets, and auto-generated API Reference tables for every component in `@ngx-shadcn/ui`.
- **5 Full-Screen Demo Applications:**
  - **Dashboard** — KPI cards, Bar/Donut/Area/Line SVG charts, sortable/searchable Data Table, and recent activity.
  - **AI Chat & Agentic UI** — Collapsible sidebar, auto-scrolling message viewport, live agent traces, code blocks, and file attachments.
  - **Tasks / Issue Tracker** — Multi-row selection, bulk actions, search, pagination, and modal task creation.
  - **Settings & Auth Forms** — Full Angular Reactive Forms (`FormGroup`) integration with live JSON state inspection.
  - **Onboarding Questionnaire** — Multi-step wizard with single-choice, multiple-choice, rating, and text prompts.
- **Interactive Theme & RTL Controls:** Live Light/Dark/System theme switcher (`UiThemeService`), global `--radius` playground, and instant LTR/RTL direction toggling (`UiDirectionService`).
- **Global Command Search (`⌘K` / `Ctrl+K`):** Quick-jump modal to search all 66 components and guides.
- **Zoneless Angular v21:** Bootstrapped with `provideZonelessChangeDetection()` and 100% Signal-based state.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** `>= 20.19.0` (or `>= 22.12.0`)
- **npm** `>= 10`

### 1. Install Dependencies

```bash
npm install
```

This installs Angular v21, Tailwind CSS v4, and `@ngx-shadcn/ui` directly from npm.

### 2. Start the Development Server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

---

## 🗺️ Routes & Pages

| Route | Description |
| :--- | :--- |
| `/` | Landing page with hero and live tabbed demo showcase |
| `/docs/introduction` | Architecture overview (Signals, Tailwind v4, CVA, CLI) |
| `/docs/installation` | Step-by-step setup guide for `@ngx-shadcn/ui` |
| `/docs/theming` | Interactive theme mode & `--radius` CSS variable playground |
| `/docs/cli` | Copy-and-own CLI commands and `components.json` reference |
| `/docs/direction` | Dark mode & LTR/RTL direction guide |
| `/docs/forms` | Angular Reactive Forms (`ControlValueAccessor`) guide & live demo |
| `/docs/components` | Searchable, category-filterable directory of all 66 components |
| `/docs/components/:name` | Individual component docs with Preview, Code, and API table |
| `/examples` | Full-screen interactive demo gallery |

---

## 📁 Project Structure

```text
ngx-shadcn-docs/
├── angular.json
├── package.json
├── tsconfig.json
├── .postcssrc.json
└── src/
    ├── index.html
    ├── main.ts                          # Zoneless Angular v21 bootstrap
    ├── styles.css                       # Theme import + Tailwind v4 @source
    ├── theme.css                        # Light/dark, chart, and sidebar CSS tokens
    └── app/
        ├── app.ts                       # Sticky navbar, Cmd+K search, mobile sheet, toaster
        ├── app.routes.ts                # Application routes
        ├── components/
        │   └── component-preview.ts     # Live interactive previews for all 66 components
        ├── data/
        │   └── components-registry.ts   # Metadata, code snippets & API tables
        ├── demos/
        │   ├── dashboard-demo.ts
        │   ├── ai-chat-demo.ts
        │   ├── tasks-demo.ts
        │   ├── forms-demo.ts
        │   └── questionnaire-demo.ts
        └── pages/
            ├── home-page.ts
            ├── docs-layout.ts
            ├── guide-page.ts
            ├── components-index-page.ts
            ├── component-detail-page.ts
            └── examples-page.ts
```

---

## 🎨 Tailwind CSS v4 Configuration

Because `@ngx-shadcn/ui` is consumed as a compiled npm package inside `node_modules/`, `src/styles.css` explicitly instructs Tailwind CSS v4 to scan the package so all utility classes are generated:

```css
@import "./theme.css";
@source "../node_modules/@ngx-shadcn/ui";
@source "./";
```

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Serve the docs app locally at `http://localhost:4200` |
| `npm run build` | Build the production bundle into `dist/ngx-shadcn-docs` |
| `npm run watch` | Build in development mode and watch for file changes |

---

## 🚢 Deployment

Build the static SPA bundle with:

```bash
npm run build
```

Deploy the generated `dist/ngx-shadcn-docs/browser` directory to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with a single-page application (SPA) fallback rewrite to `index.html`.

---

## 📄 License

MIT — inspired by [shadcn/ui](https://github.com/shadcn-ui/ui).