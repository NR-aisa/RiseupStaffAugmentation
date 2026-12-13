# Riseup Asia — Staff Augmentation & Engineering Pricing Deck (`stuff-augmentation-v2`)

Interactive 13-slide sales & pricing presentation deck for **Riseup Asia LLC Staff Augmentation & Engineering** (React 18, Vite 5, TypeScript, Tailwind CSS, Framer Motion, VitePWA, Vitest).

**Current Release:** `v2.1.0` ([version.json](./version.json) | [CHANGELOG.md](./CHANGELOG.md))
**Live Lovable App:** https://stuff-aug-v2.lovable.app

## Documentation & AI Memory (GitMap v28)

- **Root Onboarding & Restructuring Guide:** [what-to-read.md](./what-to-read.md)
- **AI Memory & Rules:** [.ai-memory/what-to-read.md](./.ai-memory/what-to-read.md) | [.ai-memory/strictly-avoid.md](./.ai-memory/strictly-avoid.md) | [AGENTS.md](./AGENTS.md)
- **Prompts & Automation:** [01-prompts/](./01-prompts/) (`435` prompts) | [03-ai-scripts/](./03-ai-scripts/) (`133` scripts) | [.agents/skills/](./.agents/skills/) (`211` skills)
- **Canonical Specs:** [02-spec/readme.md](./02-spec/readme.md) (`01..20`, `27-bug-reporting`, `21-app`, `24-app-ui-design-system`)
- **App Specs & Slide Concepts:** [02-spec/21-app/readme.md](./02-spec/21-app/readme.md)
- **UI & Shell Design System:** [02-spec/24-app-ui-design-system/readme.md](./02-spec/24-app-ui-design-system/readme.md)

## How This Repository Was Restructured

- Replaced `665` legacy generic `spec/01..08` and `src/assets/spec/` files with full GitMap v28 Root SSOT parity (`01-prompts/`, `02-spec/01..20/`, `02-spec/27-bug-reporting/`, `03-ai-scripts/`, `.agents/scripts/`, `.agents/skills/`, `.cursor/skills/`, `.cursorrules`, `coding-guideline.json`, and 7-domain `.ai-memory/`).
- Preserved 100% of Staff Augmentation product history: migrated `.lovable/memories/` (`3` files), folded `35` `.lovable/plan/` records into `2` generational milestones in `.ai-memory/plans/completed/`, preserved `AGENTS.md` + `public/spec/assets/favicon.ico` (`vite.config.ts:22`), moved `public/spec/global/` + `riseup-presentation-shell-spec/` to `02-spec/24-app-ui-design-system/`, and consolidated `public/spec/slide-01..16` into `02-spec/21-app/03-slide-design-concepts/`.
- Full executed steps summary and methodology live in [what-to-read.md](./what-to-read.md).

## Development

```bash
npm install
npm run dev     # Local Vite dev server (port 3000)
npm run build   # Production Vite + PWA build
npm test        # Vitest unit tests (11/11)
```

## Changelog

### v2.1.0 (2026-12-13)
- Adopted full GitMap v28 7-domain `.ai-memory/` architecture, `01-prompts/` (`435`), `02-spec/01..20/` (`22` modules + `35/35` consolidated guidelines), `02-spec/27-bug-reporting/`, `03-ai-scripts/` (`133`), `.agents/scripts/` (`35`), and `211` 1:1 mirrored skills (Thanks to @aukgit).
- Migrated `.lovable/` memories & `35` plans, `AGENTS.md` rules, `public/spec/global/`, `riseup-presentation-shell-spec/`, `spec/02-features/`, and `spec/feedback/` into canonical `02-spec/` and `.ai-memory/` while locking `public/spec/assets/favicon.ico` intact (Thanks to @aukgit).
- Verified Vite production build, Vitest suite (`11/11`), `C11_FAVICON_INVARIANT`, and `16/16` automated GitMap migration gates (Thanks to @aukgit).
