# Riseup Presentation — Shell Spec Pack

## What this pack is

A complete, self-contained specification for rebuilding the **presentation shell** of the
Riseup main deck — its navigation, controller, overview, themes, share, sound, transitions,
hover behaviour, presenter tools, builder/preview, tour and accessibility behaviour — so that
an AI can implement it in another presentation project **without access to the source repo**.

## What it is NOT

- It contains **no slide content**: no headlines, body copy, prices, package details, case
  studies, speaker notes, images or slide layouts from the Riseup deck.
- It is not a content template. Do not copy Riseup slides into the target deck. Use the
  target deck's own content and only adopt the shell described here.
- It is not a visual-editor specification. Where Riseup has an export-only builder mode or
  isolated preview frames, this pack says exactly that (see `13-builder-preview.md`).
  Do not invent a drag-and-drop slide editor.

## Source and verification

- Source deck: local copy `present-v4-d5f97a1a` (read-only; nothing in that repo was edited
  for this pack).
- Live verification of the Riseup shell: **2026-11-04** at
  `https://riseup-asia-ppt-v8.lovable.app` (26 slides). Facts verified live on that date are
  stated as verified. Anything not verified live or in code is marked **NOT VERIFIED** in
  the relevant file. Do not treat a NOT VERIFIED item as a confirmed behaviour.
- Gap-matrix target: the web-packages web flow (`WebsiteDeck.tsx` + `SeoControllerBar.tsx`
  in `web-packages-v2`). **Warning:** the live web-packages site
  (`https://web-packages-v2.lovable.app`) was **BLOCKED on 2026-11-04 by a Lovable login
  redirect**, so every live web-packages item in `16-gap-matrix-riseup-vs-web-packages.md`
  is **NOT TESTED** live. That side of the matrix is based on code routes only. Never claim
  a live absence for web-packages from this pack alone.

## How to use this pack

1. Read this README, then `01-canvas-shell-background.md`.
2. Build in this order — each step is testable before the next:
   1. Canvas, shell, background, progress bar (`01`).
   2. Top-right controller pill, dots, outline, progress (`02`, `03`, `05`).
   3. Overview grid (`04`) — including the critical keyboard/scroll rule.
   4. Themes (`06`) and share/URLs (`07`).
   5. Sound, including the new unified next-button sound (`08`).
   6. Transitions and smoothness (`09`), hover/tooltips (`10`).
   7. Presenter menu and display toggles (`11`), presenter view and webcam (`12`).
   8. Builder/preview (`13`), tour (`14`), accessibility/mobile (`15`).
3. Run every check in `17-acceptance-tests.md`. A feature is not done until its acceptance
   check passes. In particular: overview scroll-up must work, hover must never hide or
   replace card text, the next-button sound must obey one unified mute, and theme
   selection must be restorable to Bright Gold.

## Scope: in / out

| In scope (shell) | Out of scope (do not build from this pack) |
|---|---|
| Controller pill, dots, outline, overview, progress | Slide headlines, copy, prices, images |
| Themes, tokens, chrome, toasts | Slide layouts and slide-specific animations |
| Share links, URL routing, deep links | Case studies, testimonials, speaker notes |
| Sound engine, next/prev sounds, mute/volume | Background music, narration |
| Transitions, step motion, smoothness, reduced motion | Per-slide authored content transitions beyond the style contract in `09` |
| Hover, tooltips, panel discipline | Hover text swaps (explicitly forbidden, see `10`) |
| Presenter menu, presenter view, webcam shell | Presenter notes content |
| Builder export, preview frames, tour shell (all 12 steps now specified, see `14`) | A visual slide editor |
| Focus, keyboard map, touch, scaling | Mobile controls as specified from code (see `15`); live mobile testing still required |

## Critical rules that override everything else

1. **Controller is top-right, not bottom.** The bottom of the screen holds only dot
   pagination and the thin gold progress bar. Do not build a bottom controller bar.
2. **Hover never changes text.** Hover changes shell, border, shadow or panel visibility
   only. A card's default text layer stays identical on hover — no crossfade text swap,
   no resize, no flicker. This is the lesson of the fixed slide-1 bug (see `10`).
3. **Overview keyboard isolation.** While the overview is open, the global keyboard
   handler must not change the deck slide. ArrowUp/ArrowDown scroll the grid; tiles
   stop propagation; no auto-scrollIntoView may fight manual scrolling (see `04`).
4. **One sound mute, not two.** Riseup shipped two independent mute systems. The rebuild
   must define one unified mute/volume that controls navigation, next/prev and hover
   sounds (see `08`). Do not copy the split.
5. **One panel at a time, click latches.** Share, Theme, Sound and Presenter panels
   never overlap. Hovering one closes the others; a click **latches** its panel open
   (mouse-leave cannot close it, button shows selected), a second click unlatches
   and closes it, and Escape / click-away also close a latched panel (see `05` and
   `19-FIX-LOG-2026-11-05-panel-latch.md`). Do not implement click as a plain toggle
   of the hover state — that was the reported bug.
6. **Chrome is never themed.** The controller pill, pickers and toasts stay dark and
   readable under every theme, including light themes (see `06`).
7. **Mark the unknowns.** After the 2026-11-04 fix pass (see `18-FIX-LOG-2026-11-04.md`), the only remaining unknowns are: live web-packages re-check (site blocked by Lovable login), and target-project decisions explicitly marked DECISION REQUIRED. Every other item that was NOT VERIFIED in the first draft is now resolved from Riseup code in this pack — do not re-open it as a guess.

## File map

| File | Covers |
|---|---|
| `01-canvas-shell-background.md` | Canvas, scaling, background, noise, progress |
| `02-navigation-top-pill.md` | Top-right pill: order, states, pin, fullscreen |
| `03-navigation-dots-outline-progress.md` | Dots, TOC outline, progress bar |
| `04-overview-grid.md` | Overview modal, search, keyboard isolation |
| `05-controller-panels.md` | Panel discipline, Share/Theme/Sound/Presenter hosting |
| `06-themes.md` | 10 palettes, tokens, persistence, import/export |
| `07-share-urls.md` | Share links, canonical links, toasts, URL rules |
| `08-sound-and-next-button.md` | Sound inventory, unified mute, new next/prev sounds |
| `09-transitions-animation-smoothness.md` | Transition styles, easing, smoothness, reduced motion |
| `10-hover-tooltips.md` | Hover and tooltip contract for every control |
| `11-presenter-menu-display.md` | Presenter menu, Display/Transition/Step-motion submenus, export |
| `12-presenter-view-webcam.md` | Presenter view, webcam shell, camera keyboard |
| `13-builder-preview.md` | `?builder` export gate, preview frames |
| `14-onboarding-tour.md` | Tour shell, all 12 steps specified from code, persistence resolved |
| `15-accessibility-mobile.md` | Focus, keyboard (code map), touch, scaling, mobile controls specified from code |
| `16-gap-matrix-riseup-vs-web-packages.md` | Feature-by-feature gap matrix and build priorities |
| `17-acceptance-tests.md` | Numbered pass/fail checks for everything above |
| `18-FIX-LOG-2026-11-04.md` | Every fix in the 2026-11-04 fix pass: file, gap closed, source, what remains open |
| `19-FIX-LOG-2026-11-05-panel-latch.md` | 2026-11-05 click-latch fix for Share/Theme/Sound/Presenter panels: root cause, latch rules, acceptance E8, and where it was fixed first |

## Conventions used in this pack

- **Verified live 2026-11-04** = seen on the live Riseup site on that date.
- **Verified in code** = traced to the named source file/route in the local copies.
- **NOT VERIFIED / NOT TESTED / UNRESOLVED** = do not ship as fact; verify first.
- Slide numbers in examples (for example `/10`, `/12`, `12/26`) are examples of the URL
  and counter format only, not content references.
- Token and storage-key names are given exactly as specified; do not rename them
  silently, because share links, theme persistence and sound mute depend on them.
