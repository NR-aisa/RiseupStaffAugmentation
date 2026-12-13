# 13 — Builder Mode and Preview

## Purpose

Define the two authoring-adjacent features precisely, because both are easily
misunderstood: "builder" in Riseup is **not** a visual editor, and "preview" is **not**
a second deck.

## 1. Builder mode — URL gate, export-only

- **Activation:** the `builder` URL query parameter, e.g. `?builder=1`.
- **Off values (exact):** after trimming and lowercasing, the flag is OFF if and
  only if the value is one of: `0`, `false`, `no`, `off`.
- **On values:** every other value is ON — including an empty value (`?builder`,
  `?builder=`) and arbitrary strings. Absence of the parameter means OFF.
- **Only effect:** two extra items appear in the presenter menu's **Import / Export**
  section (see `11`):
  1. `Download LLM guide (.md)` — downloads a generated Markdown authoring kit.
  2. `Copy LLM guide` — copies the identical Markdown to the clipboard.
- **Guide contents (Riseup):** the generated Markdown contains the design system,
  every slide's overview, the presentation configuration, and a snapshot of the
  currently active theme. In the rebuild, the guide must contain the **target
  deck's** design system, slide overviews, configuration and theme snapshot —
  never Riseup's.
- **Persistence:** none. No storage; the flag rides the URL query string only.
  Closing the tab or removing the parameter turns builder mode off.
- **Editor: none.** Builder mode is export-only. There is no visual slide editor,
  no in-browser slide editing, no drag-and-drop, and no save-to-deck from builder
  mode. Do not build an editor and call it builder mode.
- **Visibility gate, not security:** regular audience members must never see these
  tools, so they are gated behind the URL flag — but the flag is a convenience/
  visibility gate, not a security boundary. Do not treat `?builder` as authentication.
- **Normal menu:** no builder item appears in the presenter menu without the flag
  (verified live: no builder option and no `?builder` flag is mentioned anywhere in
  the normal presenter menu). The separate bottom-right `Edit with Lovable` chip is
  a Lovable platform element, not part of this spec, and was **NOT TESTED** (not
  clicked).

## 2. Preview — isolated slide frames

- **Definition:** preview means viewing a single slide in an isolated frame/route
  **without the full deck chrome** (no controller pill, dots, outline or presenter
  menu), so the slide can be inspected or embedded on its own.
- **Riseup form:** preview routes/frames for individual slides (e.g. preview frames
  wrapping a single slide component). The exact preview route pattern for the target
  project is a target-project decision — document it — but the contract is:
  one slide, no deck chrome, same canvas/background/theme as the deck, and a clear
  way back to the deck.
- **Preview is not:** a second presentation, a slide editor, a thumbnail grid
  (that is the overview, see `04`), or the presenter view's NEXT UP preview
  (see `12`).
- **Display toggles:** the presenter menu's `Show preview` and
  `Show next slide preview` toggles (see `11` §3) control preview surfaces.
  Their exact surfaces in the target project must be defined alongside the preview
  routes above; do not leave them as toggles with no visible effect.

## 3. What the web-packages web flow has instead

- **No builder gate wiring and no preview frames in the web flow route** (as
  specified for that route). The repo's other routes contain builder/preview
  machinery, so the gap is again wiring/route (see `16`).
- The rebuild must wire `?builder` (with the exact on/off values in §1) and at
  least one preview frame pattern into the web flow, and must test that builder
  items are invisible without the flag and visible with it.

## Acceptance pointers

See `17-acceptance-tests.md` checks M1–M7 (builder off values, on values, guide
contents, no editor, preview frame chrome-less, back-to-deck, toggles).
