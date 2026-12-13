# Slide Design Concepts — Opening & Problem Slides (1–5)

> Extracted from legacy `public/spec/slide-01`..`slide-05` and `slide-13`.

## Slide 1 — Cover (`PricingCoverV1` / `PricingCoverV3`)

- **Alternating Variants:** Deterministic alternation via `coverRotation` on reload and on every return to Slide 1 (no `Math.random()`, no visible "Switch to Cover V1" debug label).
- **Layout:** Left content block + large Marek portrait (`marek.webp`, full slide height) + right-side `HoverCard` testimonials + diagonal accent stripe + bottom accent line.
- **Recommendations:** Typed variant-specific LinkedIn recommendations (Cristian Stancalău shared across both covers; Jakub Szubarga & Adam Lewkowicz) with self-hosted photos and Marek's LinkedIn URL.

## Slides 2–4 — Photo-Led Problem Slides (`Outage Panic`, `Fragile AI Code`, `Hiring Sinkhole`)

- **Single-Focus Rule:** One dominant problem per slide (`1920x1088` photo background).
- **Dynamic Dimming Spec:** Initial zoom travel (`~0.65s`) remains 100% bright without pre-blackout; as question words drop, closeup dims (`blur(14px) brightness(1.2) -> blur(6px) brightness(1.1) -> blur(0px) brightness(0.68) contrast(1.15)`) and side contrast overlay fades in (`opacity: 0.90`, `delay: 0.65s`, `duration: 1.3s`).

## Slide 5 — The True Cost

- Quantifies bad-hire recruiting bleed, churn, and sunk engineering cost before transitioning to Solutions.
