# @ngx-shadcn/ui Docs

Standalone **Angular v21** documentation site and interactive demo showcase consuming **`@ngx-shadcn/ui`** directly from npm.

## Quick Start

```bash
npm install
npm start
```

Open `http://localhost:4200` to browse:

- **Home (`/`):** Hero + live tabbed showcase (Dashboard, AI Chat, Tasks, Forms & Auth, Questionnaire)
- **Guides (`/docs/*`):** Introduction, Installation, Interactive Theme Playground, CLI & Registry, Dark Mode & RTL, Angular Forms (CVA)
- **Components (`/docs/components`):** Searchable directory + individual live Preview / Code / API pages for all 66 components
- **Examples (`/examples`):** Full-screen interactive demos
- **Global Command Search:** Press `⌘K` / `Ctrl+K` anywhere

## Build for Production

```bash
npm run build
```

> **Tailwind CSS v4 Note:** `src/styles.css` includes `@source "../node_modules/@ngx-shadcn/ui";` so Tailwind scans the compiled npm package and generates all utility classes used by `@ngx-shadcn/ui` components.
