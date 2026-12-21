# Draft Execution Plan: Navigation Merge (MangeServicePresentation -> RiseupPresentation)

Status: **DRAFT** (collecting feedback; do not execute until user says "execute"; delete this draft file once user confirms)

## Goal
Adopt the modular navigation pattern from `C:\Users\naimu\Desktop\MangeServicePresentation` (`shell/` architecture, `ProgressBar`, `TopControllerPill`, `OverviewGridModal`, `SlideOutlineDrawer`, `KeyboardShortcutsModal`, `subSteps`, `visitedSlides`, `isGateLocked`) and merge it into `riseupPresentation` while preserving `riseupPresentation`'s own slide metadata, `ThemeMenu`, `PresenterMenu`, and presentation content.

## Planned Steps
1. **Audit & Map Components (Verified)**
   - Merge all 9 `shell/` components (`ProgressBar`, `TopControllerPill`, `OverviewGridModal`, `SlideOutlineDrawer`, `KeyboardShortcutsModal`, `PresenterMenu`, `ShareMenu`, `SoundMenu`, `ThemeMenu`) from `MangeServicePresentation` into `riseupPresentation` with 13-slide `SLIDES_METADATA` + `subSteps`.
2. **Adopt `shell/` Navigation Pattern & Preserve Routes**
   - Support `subSteps`, `visitedSlides`, and `isGateLocked` in `SlideNavigation.tsx` while keeping `riseupPresentation`'s `?slide=`, `?tier=`, `?card=` deep links, `ThemeMenu`, `PresenterMenu`, and `CameraBubble` controls intact.
3. **Execute Slide & UI/UX Improvements**
   - Apply Items #1–#6 (Offer banner dollar savings, `ResizeObserver` flush neuron connectors & semantic colors, `PricingHowItWorksSlide` badge/dot/icon cleanup, Slide 11 `+` → `=` merge + Growth Booster Rocket towing Slide 12 header, and `PricingCTASlide` `LiquidWaterButton` port).
4. **Verify & Clean Up**
   - Run `npm test -- --run`, verify on `http://localhost:3001/`, and delete temporary plan/instruction files after user confirmation.

## Additional Feedback Log
1. **Offer Banner (`TierPlanDetail.tsx`) — Option 1**:
   - Show concrete dollar savings next to `20% OFF` (e.g., `Save $380/mo` / `$1,900 -> $1,520`) and make the `Claim ->` CTA pop cleanly.
2. **Mind-Map Neuron Connector & Color Polish (`TierPlanDetail.tsx`)**:
   - Fix SVG bezier connector breaks/gaps caused by padding & animation timing (use `ResizeObserver` + flush endpoint anchoring so connectors never detach from card edges).
   - Upgrade mind-map branch/tag colors from muddy/flat dark fills to a cohesive, high-contrast semantic palette (amber, emerald, sky, violet) with crisp `1px` borders and clean tinted surfaces.
3. **Discovery Call Card UI/UX Cleanup**:
   - Reduce competing badge/pill clutter, unify the phone icon to the brand palette, and remove duplicate inner/outer progress dots.
4. **Zero Risk + All Upside (`+` → `=` Merge) Slide Redesign (`StarterTierSlideV9Clone.tsx` / `?slide=11&card=all-guarantees`)**:
   - Replace the overloaded 14-element layout with the clean 2-card equation (`Zero risk` `+` `$10,000 All upside`).
   - Animate: Beat 1 (`Zero risk` from left) -> Beat 2 (`+` badge + `$10,000 All upside` from right) -> Beat 3 (both cards glide inward, `+` morphs to `=`, fusing into one unified `Starter from $1,900/mo · Zero Risk + $10k Chief Architect Included` outcome card).
5. **Slide 11 → Slide 12 Growth Booster Rocket Transition**:
   - After the `+` → `=` merge on Slide 11, the **Growth Booster Rocket** flies into the middle of Slide 11's screen, ignites, and pulls Slide 11 upward while towing **Slide 12's header ("Pay Less. Ship More.")** up into place.
   - Once "Pay Less. Ship More." locks into the top header position on Slide 12, Slide 12's remaining animations continue seamlessly.
6. **Contact Page (`CTASlide.tsx`) from `MangeServicePresentation`**:
   - Port the exact Contact slide from `C:\Users\naimu\Desktop\MangeServicePresentation\src\App.tsx` (around line 7713) with all its animations, QR code, RiseupAsia contact details, `Call Now`, and `Schedule a Call` CTAs into `riseupPresentation`'s CTA/Contact slide.
