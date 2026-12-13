# What to Read — `stuff-augmentation-v2`

> **Primary Documentation:** [README.md](README.md)
> **Autonomous Agent Memory:** [.ai-memory/what-to-read.md](.ai-memory/what-to-read.md)
> **Canonical Version:** [version.json](version.json) (`v2.1.0`)
> **Coding Guidelines Manifest:** [coding-guideline.json](coding-guideline.json) (`v6.88.7`, anchored to `alimtvnetwork/gitmap-v28`)
> **Release History:** [CHANGELOG.md](CHANGELOG.md)

## Recommended Reading Order

1. **[.ai-memory/what-to-read.md](.ai-memory/what-to-read.md)** — Shared Global Contract (`<!-- gitmap-local -->` header) + Staff Augmentation deck context and invariants.
2. **[.ai-memory/strictly-avoid.md](.ai-memory/strictly-avoid.md)** & **[.ai-memory/avoid/](.ai-memory/avoid/)** — Non-negotiable bans (`00`–`06`) + `public/spec/assets/favicon.ico` runtime lock.
3. **[.ai-memory/learned/default-memory.md](.ai-memory/learned/default-memory.md)** & **[.ai-memory/learned/01-staff-aug-product-rules.md](.ai-memory/learned/01-staff-aug-product-rules.md)** — Live 13-slide deck rules, ICP strategy, pricing tiers, and `AGENTS.md` product invariants.
4. **[02-spec/02-coding-guidelines/](02-spec/02-coding-guidelines/)** & **[02-spec/17-consolidated-guidelines/34-compiled-simple-coding-guidelines.md](02-spec/17-consolidated-guidelines/34-compiled-simple-coding-guidelines.md)** — Binding coding standards (mirrored in `.cursorrules` and `.ai-memory/coding-guidelines.md`).
5. **[02-spec/21-app/readme.md](02-spec/21-app/readme.md)** & **[02-spec/24-app-ui-design-system/readme.md](02-spec/24-app-ui-design-system/readme.md)** — Staff Augmentation system architecture, slide system, consolidated slide design concepts, audits, global tokens, and Riseup shell spec.
6. **[01-prompts/](01-prompts/)** & **[03-ai-scripts/](03-ai-scripts/)** — Canonical GitMap prompt library (`435` prompts) and Python automation toolchain (`133` scripts).

---

## How This Repository Was Restructured (GitMap v28 Architecture)

This repository was upgraded from legacy embedded `spec/`, `public/spec/`, `src/assets/spec/`, and `.lovable/` folders into the canonical **GitMap v28 7-Domain AI Operating Architecture** with zero loss of Staff Augmentation product design history:

1. **Safety Backup & Runtime Asset Lock:** Created and pushed pre-migration git backup branches (`backup/pre-gitmap-migration-*`, `backup/pre-plan002-sync-*`, `backup/pre-release-*`) plus an external ZIP archive, and automatically locked `public/spec/assets/favicon.ico` (referenced in `vite.config.ts:22` & `AGENTS.md:6`) as `AUTO_PRESERVE_RUNTIME_ASSET`.
2. **SHA-256 Classification & Compact AI Comparison:** Scanned `964` legacy candidates (`6.75 MB`, `943` CRLF files), removed `665` old generic `spec/01..08` & `src/assets/spec/` files, and reviewed `291` Staff Augmentation files via `15` compact (`<= 11 KB`) AI comparison packets.
3. **Full GitMap Root SSOT Sync (`boundary.go` 1:1 Parity):** Synced all `22` `02-spec/01..20/` folders (incl. `35/35` `17-consolidated-guidelines/`), `02-spec/27-bug-reporting/`, `01-prompts/` (`435`), `03-ai-scripts/` (`133`), `.agents/scripts/` (`35`), `.agents/skills/` & `.cursor/skills/` (`211` mirrored skills), `.ai-memory/avoid/`, `.ai-memory/templates/`, `.cursorrules`, and identity-only `coding-guideline.json`.
4. **Zero-Loss Product Spec & `.lovable/` Migration:**
   - Migrated `.lovable/memories/` (`3` files) → `.ai-memory/learned/10-lovable-*.md`.
   - Folded all `35` historical `.lovable/plan/*.md` files into `2` generational milestones in `.ai-memory/plans/completed/` (`01-generation-1-staff-aug-deck-foundation.md` & `02-generation-2-slides-overlays-and-deploy.md`).
   - Preserved `AGENTS.md` in place and mirrored all `11` rules into `.ai-memory/learned/01-staff-aug-product-rules.md`.
   - Migrated `public/spec/global/` (`20` files) + `riseup-presentation-shell-spec/` (`20` files) → `02-spec/24-app-ui-design-system/`.
   - Migrated `spec/02-features/` (`13` files) + `spec/feedback/` docs (`11` files) → `02-spec/21-app/`, `20` screenshots → `.ai-memory/screenshots/`, and consolidated `171` `public/spec/slide-01..16` files into `02-spec/21-app/03-slide-design-concepts/00..03-*.md` (removing raw markdown bloat from `public/` while keeping `public/spec/assets/favicon.ico` intact).

---

## Executed Migration & Release Steps Summary

- **Plan `001` (`S156`–`S225`, `V25`–`V33` `DONE`):** Backed up repo, locked `public/spec/assets/favicon.ico`, migrated `.lovable/` & Staff Aug specs, consolidated `public/spec/slide-*`, removed `src/assets/spec/` & generic `spec/01..08`, verified Vite build & Vitest (`11/11` passed).
- **Plan `002` (`P061`–`P080`, `G14`–`G19` `DONE`):** Completed full GitMap `boundary.go` parity (`+649` files: `02-spec/01..20/`, `35/35` `17-consolidated-guidelines/`, `27-bug-reporting/`, `133` `03-ai-scripts/`, `35` `.agents/scripts/`, root `what-to-read.md`), passing `05-verify-migration.py --run-build` `16/16 PASS` (incl. `C11_FAVICON_INVARIANT`).
- **Release Ceremony (`v2.1.0`):** Pushed all backup branches, updated `version.json`, `CHANGELOG.md`, `README.md`, and `what-to-read.md`, created `release/v2.1.0` branch + `v2.1.0` tag + `.gitmap/release/` metadata, and pushed to `origin`.

## Non-Negotiable Hygiene

- **Pure UNIX LF (`\n`) only** — CRLF (`\r\n`) is permanently banned.
- **Repo-relative paths only** — never embed machine-specific drive letters or `file:///` URIs.
- **Favicon Runtime Lock:** NEVER delete or move `public/spec/assets/favicon.ico` or `public/favicon.ico`.
