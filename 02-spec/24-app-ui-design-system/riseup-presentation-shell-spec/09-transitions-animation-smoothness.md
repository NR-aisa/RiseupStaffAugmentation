# 09 — Transitions, Animation and Smoothness

## Purpose

Define how slides move, how long they take, how they ease, and what "smooth" means in
testable terms — so the rebuild feels like the Riseup deck instead of a generic fade.

## 1. Engine

- **Library:** Framer Motion `AnimatePresence`, `mode="sync"`, with a custom
  `direction` (forward = +1, backward = −1) passed to variants.
- **Wrapper:** each slide is wrapped in a `motion.div` with `key` = slide index,
  `initial="enter"`, `animate="center"`, `exit="exit"`, and the variants for the
  active transition style, with `perspective` applied for flip styles.
- **One transition at a time:** do not stack, overlap or interrupt a transition with
  a second one. Rapid navigation must queue or replace cleanly (see §5), never show
  two slides half-rendered at once.

## 2. Duration, easing, perspective (verified in code)

- **Duration:** `0.45 s` (`TRANSITION_DURATION_S`).
- **Easing:** cubic-bezier `[0.4, 0, 0.2, 1]` (`TRANSITION_EASE`).
- **Perspective:** `1200 px` (`TRANSITION_PERSPECTIVE_PX`), applied for flip.
- These three values are the shell's motion signature. Do not change them silently:
  if the target project needs a different duration, record it as a deliberate
  deviation and re-test smoothness (see §5).
- **Contrast with the web flow:** the web-packages web flow uses a simple fade of
  `0.35 s` with `AnimatePresence mode="wait"`. That is *not* the Riseup transition
  system. The rebuild must replace it with this section's system (see `16`).

## 3. Transition styles (direction follows forward/back)

| Style | Enter (forward) | Exit (forward) | Backward |
|---|---|---|---|
| **Slide** | `x: "100%"` | `x: "-100%"` | Mirrored (`x` signs reversed) |
| **Fade** | `opacity: 0` → 1 | `opacity: 0` | Same both directions (opacity has no direction) |
| **Zoom** | `scale: 0.85`, `opacity: 0` | `scale: 1.15`, `opacity: 0` | Enter `scale: 1.15`, exit `scale: 0.85` |
| **Flip** | `rotateY: +45°`, `scale: 0.92`, `opacity: 0` | `rotateY: −45°`, `scale: 0.92`, `opacity: 0` | `rotateY` signs reversed |
| **Rise** | `y: +80 px`, `scale: 0.96`, `opacity: 0` | `y: −80 px`, `scale: 0.96`, `opacity: 0` | `y` signs reversed |

Notes:

- `scale` values above are the shipped constants: zoom in 0.85 / out 1.15, flip
  scale 0.92, rise scale 0.96, rise offset 80 px, flip angle 45°.
- Opacity is 0 in every enter/exit variant except the centre state (opacity 1).
- Direction is derived from navigation direction, not from slide number parity or
  any other rule.

## 4. Authored vs manual transition selection

- **Default (presenter menu):** `Authored (slide JSON)` — "Slide's own transition
  from JSON". Each slide's own transition comes from its JSON/config. Whether
  different slides actually use different authored transitions was **NOT CONFIRMED**
  by visual inspection alone in the live check (slides 10, 11, 12 showed no obviously
  different animation) — so the rebuild must define, per slide, a transition style in
  its config, and must test that two slides with different authored styles actually
  animate differently.
- **Manual overrides (presenter menu → Transition style):** `Fade in`, `Slide in`,
  `Push in`, `Push left`, `Push right`, plus `Apply to whole deck`.
  `Apply to whole deck` applies the chosen manual style to every slide until reset.
  How "Push" maps to the §3 styles (slide vs push direction) must be defined in the
  target project's transition module and tested; do not assume Push = Slide.
- **Step motion (CORRECTED from code, fix pass 2026-11-04):** the earlier draft's
  list (`Slide up` / `Fade` / `Slide left` / `Zoom` / `Flip`) does NOT match the
  shipped `StepMotionSubmenu` and is superseded. The code submenu is:
  `Default rotation` (no override, selected when no override is set) plus three
  variants, stored in `riseup.stepMotionOverride` and applied deck-wide:
  `lift` — "Lift (calm rise)", `slide` — "Slide in", `parallax` — "Parallax (3D depth)".
  The override persists ONLY when `persist=true`; otherwise the stored key is
  removed and the next load returns to Default rotation. Each variant must
  visibly change within-slide step animation and be testable; a submenu option
  that changes nothing fails acceptance. Do not use the old five-item list.
  (Whole-slide transition styles in §3 — slide/fade/zoom/flip/rise — are a
  different control and are unaffected by this correction.)

## 5. Smoothness rules (testable definition of "smooth")

" Smooth" in this pack means all of the following, each testable:

1. **No stutter:** no dropped or half-rendered frame visible in the destination
   screenshot after a move; the destination slide is fully rendered at rest.
2. **No flicker:** no flash of the previous slide, blank stage or unstyled content
   during or after a transition.
3. **No layout shift:** the stage does not resize, reflow or shift during a
   transition; the canvas stays 1920 × 1080 scaled (see `01`).
4. **No resize on hover:** hover never resizes a card, pill or dot (see `10`).
5. **One transition at a time:** rapid Next presses do not stack transitions or
   sounds (see `08` §6 for sound ducking).
6. **Destination fully rendered:** after the 0.45 s transition, the destination slide
   is complete — images, text and chrome all present — with no lazy-load pop-in
   counted as part of the transition. Asset preloading (resolved from code):
  the engine warms the current slide plus the next two and the previous slide
  (`useSlideAssetPreloader`, and the repo rule: keep slide image URLs in
  `src/data/slideAssets.ts`, warm current + next 2 + previous). The rebuild must
  implement the same warm-window and test it on a throttled connection.
7. **Swipe threshold:** swipe navigation requires a minimum swipe of **50 px**.
   Shorter drags are not navigation; they must not move the slide or play a sound.
8. **Mid-transition frames:** the live check could not distinguish per-slide
   animation direction from static screenshots. The rebuild's acceptance tests
   (`17`) therefore require a screen recording or frame capture for at least one
   forward and one backward transition per style, not screenshots alone.

## 6. Reduced motion

- **Toggle:** presenter menu → Debug → `Reduce motion` (off by default in the live
  test).
- **When on:** motion flattens (transitions become fades or instant, per the target
  project's reduced-motion implementation — document which), and whooshes are
  silenced (see `08` §5). Reduced motion must apply to *all* whooshes, not only the
  webcam one.
- **System preference (resolved from code):** the deck DOES respect
  `prefers-reduced-motion: reduce` at the CSS level — `src/index.css` forces
  `animation-duration: 0.01ms !important; transition-duration: 0.01ms !important`
  on all elements and pseudo-elements under that media query. The rebuild must
  implement the same CSS rule, in addition to the presenter-menu toggle, and
  must test both: OS setting on, and menu toggle on, each flattening motion and
  silencing whooshes.

## 7. What the web-packages web flow has instead

- Simple fade only: `initial={{ opacity: 0 }}`, `animate={{ opacity: 1 }}`,
  `exit={{ opacity: 0 }}`, duration `0.35 s`, `AnimatePresence mode="wait"`.
- No direction, no style selection, no step motion, no reduced-motion toggle in that
  route, no swipe threshold specified in that file.
- The rebuild must replace that fade with §1–§6, including the presenter-menu
  transition/step-motion controls.

## Acceptance pointers

See `17-acceptance-tests.md` checks I1–I10 (duration/easing, each style forward and
backward, authored vs manual, apply-to-whole-deck, step motion, smoothness, swipe
threshold, reduced motion, frame-capture evidence).
