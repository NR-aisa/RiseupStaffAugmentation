# Changelog — `stuff-augmentation-v2`

All notable changes to this repository are documented here using semantic versioning and pure UNIX LF line endings.

## v2.1.0

**Date:** 2026-12-13

### Added
- Full GitMap v28 Root SSOT parity (`coding-guideline.json` `v6.88.7`): `01-prompts/` (`435` prompts), `02-spec/01..20/` (`22` modules + `35/35` `17-consolidated-guidelines/`), `02-spec/27-bug-reporting/`, `03-ai-scripts/` (`133`), `.agents/scripts/` (`35`), `.agents/skills/` & `.cursor/skills/` (`211` mirrored skills), `.cursorrules`, and `.ai-memory/coding-guidelines.md` (Thanks to @aukgit).
- Canonical 7-domain `.ai-memory/` workspace with `<!-- gitmap-local -->` shared headers, `01-staff-aug-product-rules.md`, generational completed plans (`01-generation-1-staff-aug-deck-foundation.md`, `02-generation-2-slides-overlays-and-deploy.md`), and root `what-to-read.md` restructuring guide (Thanks to @aukgit).
- Consolidated Staff Augmentation slide architecture in `02-spec/21-app/00-system-architecture.md` and `02-spec/21-app/03-slide-design-concepts/00..03-*.md` (Thanks to @aukgit).

### Changed
- Migrated `.lovable/memories/` (`3` files) to `.ai-memory/learned/`, `public/spec/global/` (`20`) & `riseup-presentation-shell-spec/` (`20`) to `02-spec/24-app-ui-design-system/`, `spec/02-features/` (`13`) & `spec/feedback/` (`11`) to `02-spec/21-app/`, and `20` screenshots to `.ai-memory/screenshots/` (Thanks to @aukgit).
- Cleaned up root `README.md` while keeping `AGENTS.md` and `public/spec/assets/favicon.ico` (`vite.config.ts:22`) strictly intact (Thanks to @aukgit).

### Removed
- Removed `665` legacy generic `spec/01..08` & `src/assets/spec/` files and raw `public/spec/slide-*` markdown bloat after verified backup branches and external ZIP archiving (Thanks to @aukgit).

### Verified
- `05-verify-migration.py --repo ../stuff-augmentation-v2 --gitmap-root ../gitmap --run-build`: `16/16 PASS` (incl. `C11_FAVICON_INVARIANT`), `npm test` (`11/11`) (Thanks to @aukgit).
