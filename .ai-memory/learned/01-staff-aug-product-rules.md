# Staff Augmentation Product & UI Rules (`AGENTS.md` Parity)

> Canonicalized from `AGENTS.md` (all 11 project rules preserved).

1. **Native Dark Mode & Highlight Contrast:** Mark the presentation as natively dark and use `pres-dark-safe-accent` for dark text on amber highlights, preventing mobile browser auto-darkening from reducing contrast.
2. **Deterministic Slide 1 Cover Rotation:** Alternate the two Slide 1 covers deterministically from the last persisted cover, on reload and on every return to slide 1; randomness can repeat and appear broken.
3. **Centralized Motion & Sound:** Centralize presentation motion and optional audio cues; consistent timing and sound on by default with a visible mute button keep the deck polished and meeting-safe.
4. **Favicon Master & Live Asset Invariant:** The Riseup favicon master lives at `public/spec/assets/favicon.ico` and the live icon at `public/favicon.ico`; every deploy ZIP must contain both (Vite copies `public/` into `dist/` automatically).
5. **Dedicated Scroll Region for Feature Comparison:** Keep dense feature comparisons inside a dedicated scroll region with persistent tier context; this preserves readable presentation-scale type without expanding the slide canvas.
6. **Three Separate Photo-Led Problem Slides:** Present the three core customer problems as separate photo-led slides; one dominant problem per slide keeps the sales narrative focused and readable.
7. **Title-Only Solution Bridge:** Place a title-only solution bridge immediately after the three problem slides; the pause separates problem framing from pricing.
8. **Two Stacked Promise Band Slides:** Keep the post-pyramid promises as two slides of three stacked statement bands, one claim each; extra paragraphs or icons would repeat the dense-text problem the deck already fixed.
9. **Overlay-Only Features Comparison:** Show the Features Comparison only as an overlay opened from the pricing slide, never in the slide sequence; it is reference detail, not part of the narrative flow.
10. **Typed Variant-Specific Cover Recommendations:** Keep cover recommendations typed and variant-specific in the shared cover module; one source prevents duplicate or misattributed testimonial content across the alternating covers.
11. **Problem Question Slides (Slides 2, 3, 4) Dynamic Dimming Spec:** Initial zoom travel (~0.65s) must remain 100% bright and clearly visible without pre-blackout; as the question words arrive, the destination closeup dims (`blur(14px) brightness(1.2) -> blur(6px) brightness(1.1) -> blur(0px) brightness(0.68) contrast(1.15)`) and side contrast overlay fades in (opacity 0.90, delay 0.65s, duration 1.3s) synchronized with the word drops.
