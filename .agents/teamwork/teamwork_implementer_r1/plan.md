# Implementation Plan

## Objective
Implement single self-contained fix:
1. Slide 5 ($35,000 money counter) styling in `src/slides/BadHireConsolidatedSlide.tsx`:
   - Text color: white
   - Drop shadow: subtle neutral white
   - Radial ambient background glow: subtle neutral white
2. Slide 6 (pyramid phrase highlights) in `src/slides/SolutionBridgeSlide.tsx`:
   - "5%" -> Gold (`bg-pres-accent`)
   - "Missing" -> Coral Red (`bg-[hsl(350,75%,55%)]`)
   - "Save" & "Hiring" -> Vibrant Amber (`bg-[hsl(35,90%,55%)]`)
