# 02 — Navigation: Top-Right Controller Pill

## Correction that matters most

**The controller is a single pill in the TOP-RIGHT corner. There is no bottom
controller bar.** Verified live 2026-11-04. The bottom of the screen holds only dot
pagination and the thin gold progress bar (see `03`). Any rebuild that puts the main
controls at the bottom has misunderstood the shell.

## 1. Collapsed state (default)

By default the pill is collapsed to only:

1. Previous
2. Slide counter
3. Next
4. Fullscreen

Everything else is hidden until the pill is expanded.

## 2. Expanded state — order, left to right

When expanded (hover, or pinned), the pill contains, in this exact order:

1. **Previous** — left chevron (`‹`). Disabled on slide 1. Click goes to the previous
   slide (URL `/N-1`).
2. **Slide counter** — displayed as e.g. `12 / 26`. Accessible label:
   `Slide 12 of 26. Click to jump.` It is an **editable textbox** labelled
   `Jump to slide number`. Click focuses/selects it; typing a number and pressing
   Enter jumps to that slide (verified live: typing 10 from slide 7 jumped to slide 10).
   Prev/Next and the counter sit in the same left segment of the pill.
3. **Next** — right chevron (`›`). Click or ArrowRight goes to the next slide.
   Next-disabled state on the last slide: **RESOLVED from code** — the pill's Next button is disabled when `current >= total`, mirroring Previous disabled when `current <= 1` (both the expanded chip and the collapsed Next button). Implement and test both states.
4. **Divider.**
5. **Share** — share/network icon. Hover **and** click open the Share panel
   (see `05`, `07`).
6. **Theme palette** — palette icon, label `Theme palette`. Hover/click open the theme
   panel (see `06`).
7. **Start camera** — video-camera icon. Hover shows no panel. Click attempts the
   camera (see `12`). On failure the button briefly becomes
   `Camera blocked — retry` (red slashed camera icon).
8. **Sound settings** — speaker icon. Hover/click open the Sound panel (see `08`).
9. **Divider.**
10. **Presenter menu** — hamburger (`☰`), label `Presenter menu`. Hover/click open the
    presenter menu (see `11`).
11. **Pin / Unpin controller** — double-chevron (`»`). Click toggles pinning.
    Label when pinned: `Unpin controller (stays expanded)`.
12. **Fullscreen** — expand-arrows icon. Label toggles between
    `Enter fullscreen` and `Exit fullscreen`. Click enters/exits fullscreen; the pill,
    dots and slide remain visible in fullscreen.

## 3. Expand / collapse / pin behaviour

- **Hover expands:** hovering the top-right pill area expands the full pill.
- **Unpinned:** the pill auto-collapses when the mouse leaves it.
- **Pinned:** the pill stays fully expanded until unpinned, even when the mouse leaves.
- **Panel discipline:** hovering Share, Theme, Sound or Presenter opens that panel
  directly. Opening one closes any other open panel. Escape, or toggling the same
  button, closes the open panel. Full panel rules: see `05-controller-panels.md`.
- **No floating tooltips on pill buttons:** in the live test, no separate floating
  tooltip strings were observed for pill buttons; their accessible names are the labels
  above. Do not invent tooltip text for pill buttons. Dot tooltips are a separate
  mechanism (see `03` and `10`).

## 4. Keyboard navigation through the pill's slides

The pill's Prev/Next are the visible form of deck navigation, but the deck also moves
by keyboard (full map in `15-accessibility-mobile.md` and `11-presenter-menu-display.md`):

- Arrow keys / PageUp / PageDown move between slides.
- Space / Enter advance.
- Home / End go to first / last slide.
- Digits 1–9 jump to a slide by number.
- `F` toggles fullscreen; `Esc` exits dialogs/fullscreen.

Every keyboard move must update the counter, dots, outline highlight, overview
"Current" card and progress bar together — they are one state, not five.

## 5. URL behaviour

- Slides are addressed as `/N` where N is the 1-based slide number (e.g. `/1`, `/10`,
  `/12`). The counter, dots, outline and overview all navigate by changing this URL.
- Invalid slide numbers must not render a wrong slide. **RESOLVED from code
  (`parseFlowIndexFromUrl`):** a missing parameter → slide 1; a non-numeric or
  out-of-range value → clamped to `[1, total]` (invalid parsed value defaults to
  1 before clamping). The rebuild must implement clamping, not a 404, for
  `/N` flow URLs — unless the target project explicitly documents a different
  not-found route, in which case record that deviation in its own spec.
- Share links use the same `/N` form (see `07-share-urls.md`).

## 6. What the web-packages web flow has instead (summary)

The web-packages web flow (`SeoControllerBar`, fixed `top-6 right-6`) has only:
Previous, editable counter, Next, Share (click-to-open, two options), Fullscreen.
No theme, sound, camera, presenter menu, pin, or hover-open panels. Full matrix:
`16-gap-matrix-riseup-vs-web-packages.md`. The rebuild must add the missing pill items
in the order above, not append them in a different order or a second bar.

## Tour targets on the pill (resolved from code)

The pill carries `data-tour-id` attributes that the tour's spotlight measures:
`controller-pill` (whole pill), `controller-next`, `controller-counter`,
`controller-fullscreen`, `controller-sound`. The rebuild must put the same
`data-tour-id` values on the same controls, or update tour step targets to
match its own ids and record the mapping — never leave a tour step pointing
at an id that does not exist.

## Acceptance pointers

See `17-acceptance-tests.md` checks B1–B10 (collapsed/expanded/pin, counter edit,
Prev disabled on slide 1, fullscreen, panel exclusivity).
