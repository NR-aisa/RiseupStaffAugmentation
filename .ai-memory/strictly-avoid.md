# Strictly Avoid Guidelines

> Master gateway to all project-wide non-negotiable rules, operational bans, and architectural invariants.

## Core Non-Negotiable Invariants (`00-default.md`)

1. **Windows CRLF (`\r\n`) Line Endings — TOTAL BAN:** Always use UNIX LF (`\n`) everywhere. Never introduce `\r\n`.
2. **Anti-Gravity IDE Settings Deletion — TOTAL BAN:** Never touch, reset, or delete IDE configuration files or settings.
3. **Generic Email Privacy Invariant (RCA-85):** Never hardcode or log real personal or corporate email addresses in code, memory, or ban notices.
4. **No Push = Not Done:** Every commit must be pushed immediately to upstream remotes before marking work complete.
5. **Native GitMap Search & Tools First:** Never wrap direct tools in `gitmap ps`/`gitmap pwsh` or run ad-hoc inline Python search scripts.
6. **Disabling Linters / CI/CD Checks — TOTAL BAN:** Fix violations surgically; never comment out or disable quality gates.
7. **UI Contrast & Motion Bans:** Dark-on-dark, light-on-light, button lift/scale on hover, `.shine-sweep`, and wide light-surface glow are banned.

<!-- gitmap-local -->

## Repository-Specific Bans — `stuff-augmentation-v2`

- Follow all modular rules in `.ai-memory/avoid/00-default.md` through `06-design-system-avoid.md`.
- **NEVER delete or move `public/spec/assets/favicon.ico`:** Referenced by `vite.config.ts:22` and `AGENTS.md:6`.
- **Never auto-darken amber highlights:** Always mark natively dark and use `pres-dark-safe-accent`.
- **Never randomize Slide 1 cover rotation:** Always alternate deterministically via `coverRotation`.
- **Never place Features Comparison in the linear slide sequence:** Open only as an overlay from Pricing Tiers.
- **Keep problem slide dimming timing exact:** Initial `~0.65s` zoom travel must remain 100% bright (`blur(14px) brightness(1.2) -> blur(6px) brightness(1.1) -> blur(0px) brightness(0.68) contrast(1.15)`).
- **NO Tiny Writing / Micro-Labels on Presentation Slides — TOTAL BAN:** Presentation means fewer words and explain more verbally. Never add tiny uppercase eyebrows, filler micro-captions, or redundant small sub-copy beneath bold card headlines, and never place bottom trust banners where they collide with the floating bottom navigation dot pill.
