# Plan - Teamwork Reviewer R2

## Objective
Independently verify, break, and validate the changes for:
- R1: Slide 5 money counter text styling to white with clean neutral glow.
- R2: Slide 6 pyramid phrase highlights to Gold for 5%, Coral Red for Missing, and Vibrant Amber for Save/Hiring.

## Verification Checklist
1. Review R1 against codebase context:
   - Check BadHireConsolidatedSlide.tsx, where $35,000 is rendered.
   - Check if $35,000 is formatted or rendered by CounterNumber.
   - Check whether the text is white, shadow is neutral/white, radial glow is neutral/white.
   - Check if there are other places or related elements (e.g. CounterNumber itself, dollar sign, labels).
2. Review R2 against codebase context:
   - Check SolutionBridgeSlide.tsx.
   - Check the pyramid tier colors across the project (e.g. Pyramid diagram, PyramidLevel, etc.).
   - Is Gold `bg-pres-accent`?
   - Is Coral Red `hsl(350, 75%, 55%)`?
   - Is Vibrant Amber `hsl(35, 90%, 55%)`?
   - Check whether `pres-dark-safe-accent` is appropriately applied according to AGENTS.md.
   - Rule in AGENTS.md: "Mark the presentation as natively dark and use `pres-dark-safe-accent` for dark text on amber highlights, preventing mobile browser auto-darkening from reducing contrast."
   - Check how `MarkerHighlight` works: where is `pres-dark-safe-accent` applied? Does Coral Red have white text? Does Gold have dark text? Does Amber have dark text?
3. Code Quality and Robustness:
   - Examine `MarkerHighlight` component implementation.
   - Examine how Tailwind handles dynamic/arbitrary classes like `bg-[hsl(350,75%,55%)]` vs defined theme colors or tailwind classes.
   - Does tailwind purge or compile arbitrary values with commas properly? Let's check tailwind config and vite build.
   - Run tests: vitest and build.
   - Test edge cases / regressions.
4. Report findings and fix any defects.
