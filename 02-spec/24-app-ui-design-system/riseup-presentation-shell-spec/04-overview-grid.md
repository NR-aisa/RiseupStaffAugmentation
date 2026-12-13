# 04 — Overview Grid

## Purpose

Let the presenter or viewer jump to any slide from a single searchable, grouped grid —
without losing their place, and without the grid's own keyboard/scroll behaviour leaking
into deck navigation.

## 1. Opening and closing

- **Open with:** `G`, or Presenter menu → `Overview` (labelled `G`).
- **Close with:** `Escape`, `G`, or the dialog's `Close` (X) button.
- **Closing by selection:** clicking a card jumps to that slide and closes the overview.
- **Body scroll:** while the overview is open, body scroll is locked. Only the grid's
  own scroll region scrolls.

## 2. Layout and content

- A centred modal dialog titled `Slide overview`.
- Subtitle: `Jump to any slide or search by section / title / keyword.`
- **Header:** slide count, e.g. `26 slides` (count = total).
- **Footer:** `← → Navigate · Enter Open · Esc Close` and `G Close overview`.
- **Grouping:** cards are grouped by section, in deck order. Riseup's groups were:
  OPENING (3), SERVICES (4), TEAM (5), PARTNER PROJECTS (8), WHY US (4), CLOSE (2)
  = 26 total. The rebuild must group by the **target deck's own sections** — do not
  copy Riseup's section names or counts.
- **Card contents:** thumbnail, slide number, section label, title.
- **Current card:** gold border and a `Current` tag. Only one card carries this state.
- **Scrolling:** the dialog is vertically scrollable; the whole grid is not expected to
  fit in one viewport height. The scrollbar is on the dialog's right edge.

## 3. Search

- **Textbox placeholder:** `Search by title, section, keyword... (/)`.
- **`/` focuses search** while the overview is open.
- **Clear search:** a `Clear search` button appears when text is present; clearing
  restores all slides.
- **Filtering:** matches against title, section and keyword. Verified live: typing
  `Talent` filtered the grid to `2/26 shown` and highlighted the matching word in
  titles.
- **Match highlighting:** matching words in titles are highlighted in the filtered view.
- **Empty results (resolved from code):** wording is `No slides match "<query>".` — implement that empty state showing
  the search term and a clear-search action; do not show the full grid as if unfiltered.

## 4. Keyboard inside the overview

- `/` focuses search.
- Arrow keys navigate between cards (footer promise: `← → Navigate`).
- Enter opens the focused card's slide (footer promise: `Enter Open`).
- Escape closes (verified live: G then Escape returned to the slide).
- Arrow-key navigation and Enter-to-open inside the overview are specified from code (see below); they were not separately stepped through live
  live in the 2026-11-04 check, although the footer promises them — implement them
  and test them explicitly (see `17`, checks D7–D8). Do not ship the footer text
  without the behaviour.

## 5. CRITICAL BUG RULE — keyboard and scroll isolation (must be reproduced)

This rule comes from a real, fixed bug in the Riseup deck, and it is the single most
important correctness requirement in this file. A rebuild that omits it will reintroduce
the bug the user originally reported ("overview vertical scroll up not working").

**The bug, as proven in code before the fix:** the deck's global keydown handler was
not guarded by `overviewOpen`. With focus on a tile (not an input), ArrowUp called
the deck's step-back function and `preventDefault()`, changing the deck slide instead
of scrolling the grid up.

**The fix, which the rebuild must reproduce:**

1. **Global handler guard:** the global keyboard handler returns early while
   `overviewOpen` is true, **except** `G` (no modifiers), which closes the grid.
   `overviewOpen` must be in that effect's dependency list so the guard cannot go stale.
2. **Tile keys stop propagation:** tile navigation keys in the overview call
   `stopPropagation()` so they never reach the deck handler.
3. **No fighting auto-scroll:** remove any active-tile auto-`scrollIntoView` with
   smooth behaviour. Keyboard focus scrolls natively; only a mount-time scroll to the
   current tile is kept. An auto-scroll on every active-tile change will fight manual
   wheel/touch scrolling and must not be reintroduced.
4. **Scroll region geometry:** the scroll region is `flex-1 min-h-0 overflow-auto`
   with `overscrollBehavior: "contain"` and `touchAction: "pan-y"`. All three matter:
   `min-h-0` lets the region actually shrink and scroll inside a flex column,
   `contain` stops scroll chaining to the body, and `pan-y` keeps vertical touch
   scrolling working.
5. **Wheel and touch must both work:** wheel scroll down then up, and touch swipe,
   must return the grid to the top without changing the deck slide or the URL.

**Acceptance for this rule (non-negotiable):** open the overview from a middle slide,
scroll down, scroll back up by wheel, by touch, and by ArrowUp with a tile focused —
in every case the grid returns to the top, the deck slide and URL are unchanged, and
Escape then closes the overview back onto the same slide.

## 6. Focus and accessibility in the overview

- Tiles form a roving-tabindex listbox (see `15-accessibility-mobile.md`).
- Focus starts in search on open (verified in the original code review; re-test in
  the rebuild).
- Focus returns to the element that opened the overview when it closes.
  Exact return-focus target: **RESOLVED from code** — the opener element (see the fix-pass note in §6). Implement and test it.

## 7. What the web-packages web flow has instead

- **No overview at all in the web flow route** — no `G` handler, no grid, no search.
  The repo does contain an `OverviewGrid` component used by its other Index route,
  so the gap is wiring/route, not file absence (see `16`).
- The rebuild must wire the overview into the web flow with the isolation rule above,
  using the target deck's own sections, titles and thumbnails.

## Resolved from code — overview keyboard and focus (fix pass 2026-11-04)

- Tiles are a roving-tabindex listbox. Arrow keys move between tiles, Home/End jump to first/last visible tile, Enter/Space activate (jump + close).
- Focus trap cycles Tab/Shift+Tab inside the dialog; on open, focus moves to the search input (next tick); on close, focus restores to the element that opened the dialog.
- Background page is inert (`aria-hidden` on siblings) while open; body scroll is locked while open.
- Query resets to empty every time the grid opens. A polite live region announces "<N> results for …" as the user types.
- Thumbnails are 320 px wide, rendered by scaling the live slide component by 320/1920 — no screenshot pipeline, so thumbs cannot drift from the real render.
- Return-focus target is therefore RESOLVED: the opener element, not "a sensible element" in general.

## Acceptance pointers

See `17-acceptance-tests.md` checks D1–D10, especially D5 (scroll up by wheel, touch
and ArrowUp without changing the deck slide).
