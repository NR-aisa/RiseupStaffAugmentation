# System Architecture — `stuff-augmentation-v2`

> Canonical architecture for the **Riseup Asia LLC Staff Augmentation & Engineering Pricing Deck** (13 live slides).

## 1. Technology Stack & PWA

- **Runtime & UI:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI), Framer Motion, Lucide icons.
- **PWA & Favicon Invariant:** `vite-plugin-pwa` with `public/spec/assets/favicon.ico` (referenced in `vite.config.ts:22` and `AGENTS.md:6`) and `public/favicon.ico`.
- **Testing:** Vitest (`coverRotation`, `offerDeadline`, `slide2Rotation`, `slide3Rotation`, `slide5Rotation`, `SlideStyling`).

## 2. Live 13-Slide Registry (`src/lib/slideRegistry.ts`)

1. `Cover` (`OPENING`) — deterministic alternating V1/V3 (`coverRotation.ts`)
2. `Outage Panic` (`PROBLEMS`) — photo-led + dynamic dimming
3. `Fragile AI Code` (`PROBLEMS`) — photo-led + dynamic dimming
4. `Hiring Sinkhole` (`PROBLEMS`) — photo-led + dynamic dimming
5. `The True Cost` (`PROBLEMS`)
6. `The Solutions` (`SOLUTIONS`) — solution bridge + pyramid + promises
7. `Pricing Tiers` (`OFFERING`) — Growth / Skilled / Leadership + comparison overlay
8. `What's Included` (`OFFERING`) — 6 guarantee cards + 14-day trial note
9. `Chief Architect` (`OFFERING`) — Alim Ul Karim (`$9,999/mo` expert value)
10. `How It Works` (`PROCESS`)
11. `Startup Offer` (`OFFERING`) — risk reversal + upright rocket
12. `Cost Savings` (`VALUE`)
13. `Contact` (`CLOSE`)

## 3. Core Engines (`src/lib/`)

- **Pricing & Offer Engine:** `pricingConfig.ts`, `urlOffers.ts`, `offerDeadline.ts`
- **Motion & Sound:** `presentationMotion.ts`, `presentationSound.ts` (sound on by default, `M` mute toggle), `preloadImages.ts`
- **Themes & Diagnostics:** `themeEngine.ts`, `diagnosticStore.ts`
