# What to Read — `stuff-augmentation-v2`

> **Primary Documentation:** [readme.md](readme.md)
> **Autonomous Agent Memory:** [.ai-memory/what-to-read.md](.ai-memory/what-to-read.md)
> **Canonical Version:** [version.json](version.json)
> **Coding Guidelines Manifest:** [coding-guideline.json](coding-guideline.json)

## Recommended Reading Order

1. **[.ai-memory/what-to-read.md](.ai-memory/what-to-read.md)** — Shared Global Contract + repo-specific context and invariants.
2. **[.ai-memory/strictly-avoid.md](.ai-memory/strictly-avoid.md)** & **[.ai-memory/avoid/](.ai-memory/avoid/)** — Non-negotiable bans.
3. **[.ai-memory/learned/default-memory.md](.ai-memory/learned/default-memory.md)** — Live architecture and institutional memory.
4. **[02-spec/02-coding-guidelines/](02-spec/02-coding-guidelines/)** & **[02-spec/17-consolidated-guidelines/34-compiled-simple-coding-guidelines.md](02-spec/17-consolidated-guidelines/34-compiled-simple-coding-guidelines.md)** — Binding coding standards (mirrored in `.cursorrules` and `.ai-memory/coding-guidelines.md`).
5. **[02-spec/21-app/readme.md](02-spec/21-app/readme.md)** & **[02-spec/24-app-ui-design-system/readme.md](02-spec/24-app-ui-design-system/readme.md)** — Repo-specific application and UI design specifications.
6. **[01-prompts/](01-prompts/)** & **[03-ai-scripts/](03-ai-scripts/)** — Canonical GitMap prompts and automation toolchain.

## Non-Negotiable Hygiene

- **Pure UNIX LF (`\n`) only** — CRLF (`\r\n`) is permanently banned.
- **Repo-relative paths only** — never embed machine-specific drive letters or `file:///` URIs.
