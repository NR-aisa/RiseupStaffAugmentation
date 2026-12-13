# 10 — Hover and Tooltips

## Purpose

Define exactly what happens on hover for every shell control — and, critically, what
must never happen — so the rebuild feels responsive without ever hiding information.

## 1. The golden hover rule (from the fixed slide-1 bug)

**Hover must NEVER hide, replace or crossfade a card's default text.**

The original bug: on slide 1, hovering a credential card hid the detailed experience
text and replaced it with a short slogan via an opacity-only crossfade. The grid-stack
crossfade was an earlier attempted fix for flicker, but the user correctly reported
that the detailed text was still hidden on hover — the crossfade itself was the bug.

**The fix, which the rebuild must reproduce:**

- Stat/cards render a **single text layer that is always visible**.
- There is **no** hover text, hover highlight text, or hover rest text. The
  `hoverHighlight` / `hoverRest` pattern must not be reintroduced in any form.
- Hover state may remain, but only for **shell emphasis**: hovered background,
  border accent and shadow (e.g. background at higher opacity, border accent at
  0.5, shadow). The text layer is identical in every state.
- **No resize, no flicker, no layout shift** on hover. A card's size, its neighbours'
  positions and the text metrics must be byte-identical between rest and hover.
- This rule applies to every card in the target deck, not only to credential cards.
  Any card that swaps, fades or truncates its text on hover fails acceptance,
  even if the swap looks "designed".

## 2. Hover behaviour by element

### Top-right controller pill

- **Hovering the pill area expands the full pill** (see `02`).
- **Hovering Share / Theme / Sound / Presenter opens that panel directly**
  (see `05`). Hovering a different pill button closes the previous panel and opens
  the new one.
- **Hovering Start camera / Fullscreen / Prev / Next / Pin:** no panel opens.
  The button's shell emphasis changes (border/background) only.
- **No floating tooltips on pill buttons** were observed live. Their accessible
  names are their labels (see `02` §2). Do not invent pill tooltip strings.

### Dot pagination

- **Hovering a dot shows a tooltip above the dot:** `N. Slide Title`
  (verified live example: `12. Tech Stack`).
- The tooltip appears on hover and disappears on mouse-leave; it must not persist
  after the mouse leaves, and must not block the dot's click.
- Tooltip position: above the dot, centred on the dot. On the first/last dots it must
  not overflow the viewport — clamp it inside the viewport. Exact clamp pixels:
  **Clamp rule (default, fix pass):** clamp the tooltip centre to the viewport with an 8 px margin on each side (same margin as the Sound popover); at the ends it shifts inward, never off-screen. Document any different margin.

### Slide outline and overview cards

- **Outline list items:** hover changes shell emphasis (background/border) only;
  the item's number and title text never change.
- **Overview cards:** hover changes shell emphasis (border/shadow) only; the card's
  thumbnail, number, section and title never change, and the `Current` tag/border
  on the current card is not removed by hovering another card.
- **Overview search:** hover does nothing to the search text; focus is by click or
  `/` (see `04`).

### Panels and menus

- **Panel items (theme rows, share rows, sound presets, presenter menu items):**
  hover changes background/border only; labels never change.
- **Submenus (Display, Transition style, Step motion, Debug):** hover expands the
  submenu (see `11`). Moving from a parent item into its submenu must not close the
  submenu — implement a hover bridge / delay that tolerates diagonal movement.
  **Exact delays from code (`useHoverDisclosure`):** hover-open delay 80 ms,
  hover-close grace 220 ms. Use exactly these values; do not make submenus
  close instantly on a diagonal move.

## 3. Tooltip contract (general)

For every tooltip in the rebuild:

1. **Text:** exactly the label defined for that element (dot: `N. Title`; other
   elements: only where this pack defines tooltip text — otherwise use the
   accessible name, not an invented string).
2. **Position:** above the element for dots; for other elements, above unless that
   would overflow, in which case flip below. Never cover the element's click target.
3. **Timing:** appear on hover without a long delay; disappear immediately on
   mouse-leave. **Default show delay:** 80 ms (the submenu hover-open delay in
   code); pill tooltips use the UI tooltip component with no additional delay
   beyond that. Document any different delay the target project chooses.
4. **Touch:** tooltips have no hover on touch. On touch, the element's action
   (jump, open panel) is the interaction; do not require a hover to reveal a
   tooltip before the action works.
5. **Accessibility:** tooltip text must also be available as the element's accessible
   name or description, so a screen reader announces the same information.

## 4. Hover and sound

- Shell hover (pill buttons, dots, cards, panel items) plays **no sound** in the
  Riseup shell spec. The only hover sound in Riseup was a slide-content pillar
  whoosh on one slide type, which is out of shell scope (see `08` §3).
- Do not add hover sounds to chrome in the rebuild unless the target project
  explicitly requires them — and then they must obey the unified mute (§`08` §5).

## 5. What the web-packages web flow has instead

- Its `SeoControllerBar` buttons use a hover style (`hover:text-gold`) on icon
  buttons and counter text, and its share panel is click-to-open only — no
  hover-open panels, no dot-tooltip specification in that route.
- The rebuild must add hover-open panels (§`05`), dot tooltips (§`03`), and the
  golden hover rule (§1) for all cards in the target deck.

## Acceptance pointers

See `17-acceptance-tests.md` checks J1–J9 (card text identical on hover, no resize/
flicker, dot tooltip text/position/clamp, pill hover-expand, panel hover-open,
submenu diagonal tolerance, touch fallback).
