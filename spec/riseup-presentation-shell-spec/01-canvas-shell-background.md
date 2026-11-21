# 01 — Canvas, Shell and Background

## Purpose

Define the fixed stage every slide sits on, how it scales to any viewport, and the shared
background that makes the deck recognisable before any slide content is considered.

## 1. Canvas

- **Fixed canvas: 1920 × 1080, unrotated.** Do not rotate, crop or re-flow the canvas.
  This is the design coordinate system for all shell measurements.
- **Scaling:** scale the whole 1920 × 1080 stage to fit the viewport while preserving
  aspect ratio. Content must not reflow at smaller sizes; it scales down.
- **Viewport container:** a single presentation viewport wraps the stage. The noise
  overlay (below) sits inside that viewport, above the slide background but below
  interactive chrome, so it never blocks clicks.
- **Slide frame:** each slide fills the stage (`absolute inset-0` in the engine's
  transition wrapper). Slides are stacked by the transition system in
  `09-transitions-animation-smoothness.md`, not by normal document flow.

## 2. Brand tokens (shell level)

- **Brand accent: `#FFAE00`** — HSL `41 100% 50%`, token `--pres-accent`.
  Use the accent for: current dot, current outline item, current overview card border,
  progress bar, gold glows and primary hover borders. Do not substitute a nearby gold
  such as `#FFAD01`.
- **Typography (shell):** Ubuntu for headings, Poppins for body. Shell labels (counter,
  dots, panel headings, toasts) follow the same families so the chrome matches the deck.
- **Theme tokens:** all themed values are HSL triplet strings, never hex, never wrapped
  in `hsl(...)`. Consumers write `hsl(var(--token))` or `hsl(var(--token) / alpha)`.
  Full token contract: see `06-themes.md`.

## 3. Background — Bright Gold (default theme)

Verified live 2026-11-04 in the default Bright Gold theme:

- Predominantly flat **near-black / charcoal** background.
- A **very faint dotted grid** visible in empty mid-slide areas.
- A **soft gold glow** behind central content on some slides.
- No large photographic texture, watermark or full-bleed image in empty areas.
- Under GitHub Light the background becomes plain white and text becomes dark
  (theme change, see `06-themes.md`). The background is therefore theme-driven, not a
  fixed image: implement it as background colour + dotted-grid pattern + glow layer,
  all driven by theme tokens, so a theme switch recolours it instantly with no reload.

## 4. Noise overlay

- A shared `noise-overlay` layer is present in the presentation viewport in both the
  Riseup engine and the web-packages web flow.
- It is a subtle texture layer, not a content element. It must:
  - cover the viewport,
  - sit below interactive chrome (controller pill, dots, panels, dialogs),
  - never intercept pointer events,
  - never animate, flicker or change on slide change.
- Exact values, from Riseup `src/index.css` (verified in code): `.noise-overlay` is
  `position: fixed; inset: 0; pointer-events: none; z-index: 100; opacity: 0.03`,
  with an inline SVG fractal-noise texture (`feTurbulence`, `baseFrequency='0.9'`,
  `numOctaves='4'`, `stitchTiles='stitch'`, 256×256). Implement exactly this opacity
  and texture family; do not make it a prominent grain.
- Exact glow/dots, from `.slide-dark-bg` in the same file: `::before` is a radial
  ellipse 600×600 px at 55% 50%, `hsl(41 100% 50% / 0.5)`, opacity 0.22; `::after` is
  a dotted grid of 2 px circles at `hsl(41 80% 50% / 0.08)`, tile 16×16 px, masked by
  a radial ellipse 700×550 px at 55% 50% (full → 0.35 at 55% → 0.1 at 100%).

## 5. Gold progress bar

- A **thin gold bar at the extreme bottom edge** of the viewport.
- It grows with slide number: at slide N of T, it fills N/T of the width.
- It is a progress indicator only — not clickable, not a navigation row, and not a
  second pagination control. It must remain visible in fullscreen.
- Colour: brand accent (`#FFAE00`). It must not be themed away; on light themes it
  remains gold.

## 6. Shell patterns (not slide layouts)

These are reusable shell patterns the implementer may use for chrome and for
slide-adjacent surfaces (panels, cards in the overview, toasts). They are **not**
instructions to rebuild any Riseup slide layout:

- **Glass card:** dark translucent surface with a soft border and shadow, used for
  panels and the controller pill background (`bg-black/60`, backdrop blur in the
  web-packages bar is the same family — see gap matrix).
- **Gold highlight:** current item = gold border / gold text / gold dot. Everywhere
  else, non-current items are muted grey.
- **Pill chrome:** rounded-full, dark, blurred, with dividers between groups. The
  controller pill is the canonical example (see `02-navigation-top-pill.md`).
- **Toast:** short, bottom/centre feedback for actions such as theme change and link
  copy (wording in `06-themes.md` and `07-share-urls.md`).

## 7. What not to do

- Do not change the canvas to a responsive grid that reflows slides.
- Do not bake a slide's background image into the shell background.
- Do not add a bottom controller bar — the bottom edge holds dots + progress only.
- Do not animate the background, noise or progress bar on slide change; only the
  slide layer transitions (see `09`).

## Acceptance pointers

See `17-acceptance-tests.md` checks A1–A6 (canvas scale, accent, background, noise
non-interference, progress growth, fullscreen persistence).
