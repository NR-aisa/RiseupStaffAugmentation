# Temporary AI Execution Instruction (Audited V2): RiseupPresentation Polish & Navigation Merge

Status: **READY FOR EXECUTION (GAPS RESOLVED)**
Lifecycle: **Temporary** — delete both this file and `navigation-merge-draft.md` once the user confirms completion.

## Audited Repository Map (`c:\Users\naimu\Desktop\riseupPresentation`)
Total 13 slides in `src/pages/Index.tsx`:
1. Cover (`PricingCoverV3` / `PricingCoverV1`)
2. Outage (`OutagePanicSlide`)
3. Fragile Code (`FragileCodeSlide`)
4. Hiring Sinkhole (`HiringSinkholeSlide`)
5. Bad Hire (`BadHireConsolidatedSlide`)
6. Solution Bridge (`SolutionBridgeSlide`)
7. Pricing Tiers (`PricingTiersSlide` -> opens `TierPlanDetail` modal via `?tier=`)
8. What's Included (`WhatsIncludedSlide`)
9. Premium Expert (`PremiumExpertSlideV2`)
10. How It Works (`PricingHowItWorksSlide` — **Discovery Call**, 7-Stage Vetting, Onboarding, Ongoing Support)
11. Zero Risk. All Upside. (`StarterTierSlideV9Clone` — `?slide=11&card=all-guarantees`)
12. Pay Less. Ship More. (`PricingSavingsSlide`)
13. Contact (`PricingCTASlide`)

Reference Source: `C:\Users\naimu\Desktop\MangeServicePresentation`

---

## Gaps Identified & Resolved in Re-Audit
1. **Complete 9-Component Shell Inventory (Not 5)**:
   - `MangeServicePresentation/src/components/presentation/shell/` contains **9** components: `KeyboardShortcutsModal.tsx`, `OverviewGridModal.tsx`, `PresenterMenu.tsx`, `ProgressBar.tsx`, `ShareMenu.tsx`, `SlideOutlineDrawer.tsx`, `SoundMenu.tsx`, `ThemeMenu.tsx`, `TopControllerPill.tsx`.
   - `MangeServicePresentation` only defines 6 slides in `SLIDES_METADATA`, while `riseupPresentation` has **13 slides** + `?slide=`, `?tier=`, `?card=` deep-link query params.
   - **Resolution**: Port all 9 `shell/` primitives (adapting `ThemeMenu`/`PresenterMenu` features already in `riseupPresentation` so nothing is lost), build complete 13-slide `SLIDES_METADATA` with accurate `subSteps`, support `visitedSlides` + `isGateLocked`, and preserve `riseupPresentation`'s URL query params (`?slide=`, `?tier=`, `?card=`) instead of replacing them with `MangeServicePresentation`'s 6-slide route paths.
2. **Exact Missing Piece on Contact Slide (`PricingCTASlide.tsx`)**:
   - `PricingCTASlide.tsx` already matches the QR + RiseupAsia contact layout, but **lacks `LiquidWaterButton`** (the white pill button with the rising amber/yellow liquid wave fill `clipPath` animation on hover/focus and synced white text shadow) for `"Call Now"` and `"Schedule a Call"`, plus `immediate` mount mode and eager QR loading attributes from `MangeServicePresentation/src/App.tsx` (lines 7515–7778).
   - **Resolution**: Port `LiquidWaterButton` and its clip-path wave constants cleanly into `PricingCTASlide.tsx` (or shared `DeckButton.tsx`) along with its hover/click sound cues.
3. **Exact Target & Causes in `PricingHowItWorksSlide.tsx` (Discovery Call UI/UX)**:
   - Currently renders distracting emojis (`📞`, `🎯`, `🚀`, `🤝`), 4+ competing badges/pills (`badge`, `time`, `EXECUTION PROTOCOL`, `VERIFIED SLA`, `outcome`, `metaPills`), and **duplicate progress dots** (card footer dots directly above the slide's bottom progress bar).
   - **Resolution**: Apply uniformly across all 4 steps in `PricingHowItWorksSlide.tsx`: replace emojis with existing brand-tinted Lucide icons (`MessageSquare`, `UserCheck`, `Rocket`, `HeartHandshake`), collapse redundant badges into a clean 2-part hierarchy (Phase tag + clean checklist/meta line), style `MILESTONE OUTCOME` as a grounded metric callout (not a faux CTA button), and remove the duplicate inner progress dots.
4. **Exact Root Cause of Mind-Map Neuron Connector Breaks & Flat Colors (`TierPlanDetail.tsx`)**:
   - `updatePaths()` in `TierPlanDetail.tsx` only fires on `60ms / 300ms / 800ms` timeouts and `window.resize`, so Framer Motion transforms, tag animations, and container padding shifts after `800ms` (or on `stage === 7`) detach bezier endpoints from card borders.
   - **Resolution**: Attach a `ResizeObserver` on `svgRef`, `centerRef`, and every `capsuleRef`, trigger recalculation when `stage === 7` transitions finish, overlap bezier endpoints by `±2px` into box borders (`cLeftX + 2` / `capRightX - 2`, `cRightX - 2` / `capLeftX + 2`), and upgrade muddy/dark `cloudTags` & branch bar fills across all 4 tiers in `TIER_MINDMAP_DATA` to a crisp semantic palette (`#FFAD01`, `#10B981`, `#38BDF8`, `#A78BFA`) with clean `8%` tinted backgrounds and `30%` borders.
5. **Offer Banner Contrast & Concrete Dollar Savings (`TierPlanDetail.tsx`)**:
   - Option #1: Add explicit monthly dollar savings next to `20% OFF` (computed per tier, e.g., `Save $380/mo`) and elevate `Claim ->` contrast cleanly without heavy amber blur/glow (`agents.md` compliant `pres-dark-safe-accent`).
6. **Rocket-to-Slide-12 Header Handoff (`StarterTierSlideV9Clone.tsx` -> `PricingSavingsSlide.tsx`)**:
   - Slide 11 opens via `?slide=11&card=all-guarantees`. In its redesigned flow: Beat 1 (`Zero risk` from left) -> Beat 2 (`+` badge + `$10,000 All upside` from right) -> Beat 3 (`+` morphs to `=`, fusing both cards into one unified `"Starter from $1,900/mo · Zero Risk + $10k Chief Architect"` card) -> Beat 4 (**Growth Booster Rocket** flies to center of Slide 11, pulls Slide 11 upward `y: -1080` while towing Slide 12's `"Pay Less. Ship More."` header up into its top slot).
   - **Resolution**: Pass a handoff flag (e.g., module/session state like `skipNextSavingsHeaderIntro`) so when Slide 12 (`PricingSavingsSlide.tsx`) mounts right after the rocket pull-up, `"Pay Less. Ship More."` renders locked in place with zero replay flicker while Slide 12's counters (`76%`, `80%`) and right-column slash animations run normally.

---

## Execution Order
1. **Phase 1 — Navigation `shell/` Merge**: Port & adapt all 9 `shell/` components + `SlideNavigation.tsx` for all 13 slides + URL param preservation (`?slide=`, `?tier=`, `?card=`).
2. **Phase 2 — `TierPlanDetail.tsx` Fixes**: Offer banner Option #1 (concrete dollar savings + clean CTA) + `ResizeObserver` flush neuron connectors + semantic palette upgrade across all 4 tiers.
3. **Phase 3 — `PricingHowItWorksSlide.tsx` Cleanup**: Unify all 4 steps (Discovery Call et al.) with Lucide icons, reduced badge noise, and no duplicate progress dots.
4. **Phase 4 — `StarterTierSlideV9Clone.tsx` -> `PricingSavingsSlide.tsx` Redesign & Rocket Handoff**: 2-card `+` → `=` merge + Growth Booster Rocket pulling Slide 12's `"Pay Less. Ship More."` header upward cleanly.
5. **Phase 5 — `PricingCTASlide.tsx` (`LiquidWaterButton` & Eager QR)**: Port `LiquidWaterButton` rising-wave animation + immediate/eager asset polish from `MangeServicePresentation`.
6. **Phase 6 — Verification & Cleanup**:
   - Run `cmd /c "npm test -- --run"` (verify all suites including `SlideStyling.test.tsx` & `App.test.tsx` pass).
   - Verify visually on `http://localhost:3001/` across Slides 7, 10, 11, 12, 13 (zero console errors).
   - Delete `navigation-merge-draft.md` and `navigation-merge-ai-instruction.md` once user confirms.
