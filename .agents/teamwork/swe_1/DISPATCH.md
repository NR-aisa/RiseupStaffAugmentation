## 2026-11-02T13:25:05Z

This is a single self-contained fix; keep it small and focused. Update the Slide 5 money counter text styling to white with clean neutral glow, and update Slide 6 pyramid phrase highlights to Gold for 5%, Coral Red for Missing, and Vibrant Amber for Save/Hiring.

Integrity mode: development

## Requirements

### R1. Slide 5 Money Amount Styling
In `src/slides/BadHireConsolidatedSlide.tsx`, update the $35,000 money counter to render in white text. Replace the amber/gold drop shadow and radial background glow with clean, subtle neutral white styling to maintain visual harmony with the white text.

### R2. Slide 6 Pyramid Phrase Highlights
In `src/slides/SolutionBridgeSlide.tsx`, update the phrase marker highlight colors to match the selected scheme:
- Gold for "5%"
- Coral Red for "Missing"
- Vibrant Amber for "Save" and "Hiring"

## Acceptance Criteria

### Slide 5 Styling
- [ ] The $35,000 counter number renders in white text.
- [ ] The drop shadow and surrounding ambient glow on the $35,000 counter are neutral/white rather than amber/gold.
- [ ] Surrounding slide content, layout, and counter animation continue functioning smoothly without visual clipping.

### Slide 6 Highlights
- [ ] The "5%" highlight renders in gold.
- [ ] The "Missing" highlight renders in coral red.
- [ ] The "Save" and "Hiring" highlights render in vibrant amber.
- [ ] Slide transition animations, timing, and sound cues operate normally without regressions.

### Build and Integrity
- [ ] The project builds successfully with `npm run build` without TypeScript or bundle errors.

---
Working directory: .agents/teamwork/swe_1/
Request file: .agents/teamwork/ORIGINAL_REQUEST.md
Identity: teamwork_swe
