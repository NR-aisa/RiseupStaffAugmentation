# Default Institutional Memory — `stuff-augmentation-v2`

## 1. Product & Stack Summary

- **Product:** Riseup Asia LLC **Staff Augmentation & Engineering Pricing Deck** (13 live slides in `src/lib/slideRegistry.ts`).
- **Stack:** React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Vitest, `vite-plugin-pwa`.
- **Favicon Invariant:** `public/spec/assets/favicon.ico` (referenced in `vite.config.ts:22` and `AGENTS.md:6`) and `public/favicon.ico` must NEVER be deleted or moved.

## 2. Live 13-Slide Deck & Key Rules

- `Cover` -> `Outage Panic` -> `Fragile AI Code` -> `Hiring Sinkhole` -> `The True Cost` -> `The Solutions` -> `Pricing Tiers` -> `What's Included` -> `Chief Architect` -> `How It Works` -> `Startup Offer` -> `Cost Savings` -> `Contact`.
- Features Comparison opens ONLY as an overlay from Pricing Tiers (never in the linear slide sequence).
- Recent commits (`989dad6`, `f91f669`, `c8582de`, `23b6d81`, `dc1737b`): tier plan choreography, `M` mute toggle (`presentationSound.setMuted(!isMuted())`), `Home`/`End` shortcuts, Chief Architect 2-column & 6-card stacked deck, tactile spring peel/swap animation.

## 3. Canonical Documentation

- Product rules (`AGENTS.md` parity): `.ai-memory/learned/01-staff-aug-product-rules.md`
- Lovable institutional memories: `.ai-memory/learned/10-lovable-*.md`
- Generational completed plans: `.ai-memory/plans/completed/`
- App specs & slide concepts: `02-spec/21-app/`
- Global UI & shell specs: `02-spec/24-app-ui-design-system/`
