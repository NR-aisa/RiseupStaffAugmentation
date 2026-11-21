# 14 — Onboarding Tour

## Purpose

Define the tour shell that teaches a new viewer the deck's controls, without inventing
tour content that was not verified.

## 1. Availability

- **Auto-start (resolved from code, `TourProvider`):** the tour DOES auto-start
  on first visit — 800 ms after mount — unless: a stored tour state says
  completed, the viewport is a phone viewport (width < 768 px, or width ≤ 900 px
  and height ≤ 500 px), or the path starts with `/spec-library`. The live
  check's "no tour on first load" is consistent with a completed state already
  stored in that browser profile; it does NOT mean the tour is on-demand only.
  The rebuild must implement auto-start with the same three suppressions.
- **On-demand replay:** Presenter menu → `Take the tour`, and keyboard dialog →
  `Replay onboarding tour`, both dispatch `riseup:tour-start` and force-start
  (bypassing completed and phone-viewport suppressions).
- **Persistence (resolved, `tour/storage.ts`):** key `riseup.tour.v1`, value
  `{ version: 1, completed: boolean, completedAt: <ISO string|null>,
  lastStepId: <string|null> }`. Finishing or skipping writes
  `completed: true` + `completedAt` now. Starting without force returns
  immediately if `completed` is true. `lastStepId` is part of the stored shape
  but the shipped provider does not write it on step change — the rebuild
  must not claim resume-at-last-step works unless it implements writing it.
  Corrupt or wrong-version stored state falls back to not-completed.

## 2. Tour card shell (verified live, steps 1–2)

- **Placement:** bottom-centre card.
- **Progress:** indicator `01/12` with 12 dots (general form: `NN/TT` with T dots).
- **Controls:**
  - `Skip tour` button at the card's top right.
  - `Enter Full Screen` button.
  - `Next →` button, and `← Back` from step 2 onwards.
- **Step 1 — verified:** titled `Welcome`, describing the deck as interactive.
- **Step 2 — verified:** titled `Navigation Pill`, explaining that the pill expands
  on hover and is pinned at the top-right.
- **Skip behaviour (verified):** clicking `Skip tour` on step 2 closed the tour and
  returned to the slide, with no slide change.

## 3. All 12 steps — RESOLVED from code (`tourSteps.ts`, fix pass 2026-11-04)

The earlier draft's "steps 3–12 NOT VERIFIED" is superseded. The shipped step
list is exactly 12, in this order. Bodies below are the shipped wording in
substance (short, instructional); the rebuild must use equivalent wording for
the target deck's own controls, not copy Riseup's brand name into the target.

| # | id | Title | Body (substance) | Target / placement | Shortcuts | Before show |
|---|---|---|---|---|---|---|
| 1 | welcome | Welcome to Riseup-Asia | Deck is meant to be presented fullscreen. Enter fullscreen to begin, or take 30 seconds to learn navigation. | none / center | — | Collapse pill; show Fullscreen CTA |
| 2 | controller | Your navigation pill | Everything you need lives here. Hover it any time to expand. | `controller-pill` / left | — | Collapse pill |
| 3 | prev-next | Move between slides | Click Next, or use arrow keys. Space also advances. | `controller-next` / bottom | ← → Space | Expand pill |
| 4 | counter | Jump to any slide | Click the slide number and type the one you want. | `controller-counter` / bottom | 2–9, Enter | Expand pill |
| 5 | fullscreen | Go fullscreen | Best viewed edge-to-edge. Press F any time to toggle. | `controller-fullscreen` / bottom | F | Expand pill |
| 6 | sound | Sound on, off, or in between | Hover the speaker to mute, unmute, or set volume with the slider or 0/30/50/80/100% presets. | `controller-sound` / bottom | — | Expand pill |
| 7 | overview-grid | See all slides at once | Press G to open the full-deck overview grid. | none / center | G | Collapse pill |
| 8 | slide-jumper | Quick slide jumper | Press J to open the top jumper and search by name. | none / center | J | — (see note below) |
| 9 | theme | Switch the theme | Press T to cycle through color palettes. | none / center | T | — |
| 10 | bottom-dots | Visual slide map | Click any dot to jump. Hover to preview the slide name. | `bottom-dots` / top | — | — |
| 11 | shortcuts | Full shortcut map | Press / any time to open the complete keyboard cheat sheet. | none / center | / | — |
| 12 | finish | You're all set | Re-open this tour from the menu, or press / for shortcuts. | none / center | — | — |

Notes that prevent a broken tour:
- Step 8's "search by name" is the top jumper's slide list (see `11` §7): the
  jumper's popover lists every slide by label, and its input accepts a number.
  The rebuild's step 8 must only be shown when the jumper is mounted (see
  `11` §7); if the jumper is hidden, the tour must temporarily show it for
  this step.
- Step 9's "Press T to cycle" is the engine's `T` key, which dispatches
  `riseup:toggle-theme-menu` and toggles the theme panel — it does not cycle
  palettes by itself. The rebuild must implement `T` as panel toggle (and,
  if it adds palette cycling, document it as an addition).
- Step 4's shortcut list says `2–9` because bare `1` is reserved for the
  camera stage-fill (see `15` §1 and `12` §3).
- Targets are matched by `data-tour-id="<targetId>"` on the element, measured
  every animation frame while the step is active.

## 4. Tour interaction rules

- `Next` advances one step; `Back` returns one step; `Skip tour` closes immediately
  from any step.
- The tour must not change the current slide, theme or sound state.
- `Enter Full Screen` enters fullscreen without closing the tour; exiting fullscreen
  must not close the tour.
- Closing the tour (Skip, or finishing the last step) returns focus to the slide and
  leaves the deck exactly where it was.
- Last-step behaviour (resolved from code, `TourOverlay`): the last step's
  button label is `Finish` (all other steps: `Next →`); `Back` is hidden on
  step 1 and shown from step 2. Clicking `Finish` stops the tour with reason
  `finished` and writes completed state. The welcome step's fullscreen CTA
  (`Enter Full Screen`, or `Start Presenting` if already fullscreen) requests
  fullscreen and then stops the tour with reason `finished` even if the
  browser blocks fullscreen.
- Tour card mechanics (resolved, `TourOverlay`): overlay `z-index` 100, dim
  layer `hsl(240 20% 4% / 0.78)` with an SVG mask cutout around the target
  (spotlight padding 8 px, corner radius min(height/2, 16)), spotlight ring
  `0 0 0 2px hsl(var(--accent)/0.6), 0 0 32px hsl(var(--accent)/0.35)`, tooltip
  width 360 px, gap 16 px, viewport margin 16 px, placement fallback order
  (preferred side, then the other three, then clamped bottom placement).
  Tooltip animation: fade 0.28 s easeOut (0.08 s when reduced motion) and
  spring stiffness 260, damping 26 (0.12 s when reduced motion). Tour keys
  are captured (stopPropagation + preventDefault) for ArrowRight/Left/Up/Down,
  Space, Enter, Escape, PageUp/PageDown, Backspace: forward keys = next,
  backward keys = prev, Escape = stop with reason `skipped` (which also writes
  completed state). The tour must not change slide, theme, or sound state.

## 5. What the web-packages web flow has instead

- **No tour wiring in the web flow route.** The repo does contain tour components
  for its other routes, so the gap is wiring/route (see `16`).
- The rebuild must wire the tour into the web flow with the card shell in §2 and
  with steps defined for the target deck (§3).

## Acceptance pointers

See `17-acceptance-tests.md` checks N1–N7 (on-demand availability, card shell,
steps 1–2, skip, fullscreen interaction, no slide/theme/sound change, last step).
