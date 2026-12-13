# 05 — Controller Panels: Hosting and Discipline

## Purpose

The top-right pill hosts four panels/menus. This file defines how they are hosted,
opened, closed and kept from overlapping. The content of each panel is specified in its
own file: Share (`07`), Theme (`06`), Sound (`08`), Presenter menu (`11`).

## 1. Panel discipline (mandatory)

- **One panel at a time.** Opening Share, Theme, Sound or Presenter closes any other
  open panel. Panels never overlap or stack.
- **Hover opens:** hovering Share, Theme, Sound or Presenter opens that panel directly
  — the same behaviour as the Sound chip's hover panel in the original design. The user
  does not need to click first.
- **Click latches (2026-11-05 fix, see `19-FIX-LOG-2026-11-05-panel-latch.md`):**
  clicking the same button does NOT simply toggle its panel. Hover already opens
  the panel, so a plain toggle would close a hover-opened panel on the first click
  — that was the reported bug. Instead, a click **latches** the panel open:
  the panel stays open after the mouse leaves, and its trigger button shows the
  selected/active state. A second click on the same button **un-latches** it and
  closes the panel. Opening another panel still closes the current one, and
  Escape / click-away still close a latched panel. This rule applies identically
  to Share, Theme, Sound and Presenter.
- **Escape closes:** Escape closes the open panel (latched or not) and returns focus to the pill.
- **Mouse-leave closes (unpinned, unlatched only):** when the pill is unpinned and
  the panel is NOT click-latched, moving the mouse away from the pill and its open
  panel closes the panel and collapses the pill (200 ms close delay for Share/Theme/
  Sound, 220 ms for Presenter). When a panel is click-latched, mouse-leave must NOT
  close it. When the pill itself is pinned, the pill stays expanded; panels still
  close on Escape, on a second click of the same button, on click-away, and on
  opening another panel.
- **Dismiss on outside interaction:** in the web-packages bar, the share panel closes
  on mousedown outside it. The rebuild must preserve that rule for all four panels:
  a pointer interaction outside the pill/panel closes the panel. Do not leave a panel
  open after the user has clicked elsewhere in the deck.
- **No panel survives a panel switch:** a previously reported bug was that an open
  Theme panel survived every other button press and could only be closed from the
  Theme button itself. The rebuild must not reproduce that bug: any other pill action
  closes the open panel.

## 2. Panel placement

- Panels anchor under the controller pill, in the top-right area, and open downward.
  They must not cover the slide counter or Prev/Next, and must not push the pill.
- Panels use the glass-card pattern: dark translucent surface, soft border, shadow,
  readable under every theme (chrome is never themed — see `06`).
- Panel width and internal padding are target-project decisions (except Share min-width 260 px and Sound popover 240 px, both from code — see `07` and `08`), not verified as a single system-wide value,
  exact pixel values from the live check. What is specified is behaviour: anchored,
  readable, dismissible, single-open.

## 3. Panel-by-panel hosting summary

| Panel | Trigger | Open on hover? | Contents (see own file) |
|---|---|---|---|
| Share | Share button | Yes | Copy links, share deck (`07`) |
| Theme palette | Palette button | Yes | 10 palettes, import/export, WCAG, debug (`06`) |
| Sound settings | Speaker button | Yes | Volume slider, Mute/50%/100%, Test sound (`08`) |
| Presenter menu | Hamburger button | Yes | Overview, presenter view, submenus, export, tour, keyboard map (`11`) |

## 4. Camera and fullscreen are not panels

- **Start camera** has no panel on hover. Click attempts the camera and shows a banner
  on failure (see `12`). Do not turn it into a panel.
- **Fullscreen** has no panel. It toggles fullscreen directly.

## 5. What the web-packages web flow has instead

- Share is click-to-open only (no hover panels), with two options only, and it does
  close on outside mousedown — that one discipline rule is already present and must be
  kept.
- There are no Theme, Sound or Presenter panels in that route at all. The rebuild must
  add all three with the hover-open, single-open, Escape-close discipline above,
  not as click-only dialogs in different positions.

## Sound panel exception (resolved from code)

The Sound panel is NOT rendered inside the pill like Share/Theme: it is
portaled to `<body>` at width 240 px, 12 px below its trigger, clamped to the
viewport, `z-index` 100, with a 200 ms hover-close delay. It still obeys the
single-open rule (opening it closes Share/Theme/Presenter), but its position
must be computed from the trigger's bounding rect on open, resize, and scroll.
Do not render it inside the pill's `overflow:hidden` container — it would be
clipped.

## Acceptance pointers

See `17-acceptance-tests.md` checks E1–E7 (hover-open, single-open, Escape, outside
dismiss, pin interaction, no surviving panel).
