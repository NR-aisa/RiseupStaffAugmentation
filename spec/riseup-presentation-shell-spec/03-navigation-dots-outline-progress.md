# 03 — Navigation: Dots, Slide Outline and Progress

## 1. Dot pagination (bottom, centred)

- **Position:** centred at the bottom of the viewport, below the slide.
- **Label:** the navigation is labelled `Slide pagination`.
- **Dots:** one numbered dot per slide — 26 dots in the Riseup deck (1–26).
  The number of dots always equals the total slide count; it is not fixed at 26.
- **Current state:** the current slide's dot is **gold/highlighted**; all other dots
  are grey.
- **Hover tooltip:** hovering a dot shows a tooltip **above** the dot, in the form
  `N. Slide Title` — verified live example: `12. Tech Stack`. The tooltip text is
  the slide number plus the slide's title/label, exactly as the deck's slide labels
  define it. Do not invent titles for the target deck; use its own labels.
- **Click:** clicking a dot jumps to that slide (verified live: dot 12 → slide 12,
  URL `/12`).
- **No second navigation row:** there is no separate second row of navigation below
  the dots. Do not add one.

## 2. Left-edge slide outline / TOC sidebar

- **Collapsed tab:** a collapsed tab at the mid-left edge, labelled
  `Open slide outline`.
- **Open sidebar:** titled `SLIDES (26)` — the count is the deck's total, not a fixed
  number. It has a `Close slide outline` (X) button.
- **Footer:** `26 SLIDES · CTRL+1 TO TOGGLE` (again, count = total).
- **Search:** a `Search slides…` textbox at the top of the sidebar.
  Search filtering in this sidebar is specified from code (see below); it was not separately stepped through live (overview search
  was tested — see `04`). Implement search filtering over slide titles/labels and test
  it; do not claim it was verified live.
- **List:** numbered buttons in slide order (01 … 26 in Riseup). The current slide is
  highlighted gold. Clicking a list item jumps to that slide.
- **Closing:** X button, or the toggle shortcut noted in the footer (`Ctrl+1` —
  **NOT TESTED** live as a keypress; implement and test it).
- **Toggle key (resolved):** `Ctrl+1` (⌘+1 on macOS) toggles the outline in code and in the keyboard map. The live dialog summary's `O` for outline is NOT in the code shortcut map (`shortcuts.ts`) — do not implement `O` as an outline toggle unless the target project documents it as an addition. `Ctrl+1` is the only outline toggle in this pack.

## 3. Gold progress bar (bottom edge)

- Thin gold bar at the extreme bottom edge (see also `01`).
- Fills N/T of the width at slide N of T.
- Not clickable, not a navigation row, visible in fullscreen, colour brand accent
  `#FFAE00` under every theme.

## 4. State synchronisation (mandatory)

Counter (pill), dots, outline, overview "Current" card and progress bar are five views
of one state:

- Any navigation — pill Prev/Next, counter edit, dot click, outline click, overview
  click, keyboard, swipe, presenter view — must update all five immediately.
- No view may lag, show a stale current slide, or require a second interaction.
- The URL (`/N`) is the source of truth for the current slide after navigation.

## 5. Disabled and edge states

- Previous disabled on slide 1 (verified live).
- Next disabled on the last slide: **RESOLVED from code** — disabled when `current >= total` (see `02`); test it on the last slide.
- Dot for the current slide must remain clickable (re-selecting it is a no-op, not
  an error) and must keep its gold state.
- Outline search with no matches must show an empty state, not the full list and not
  an error. **Exact wording from code:** `No matching slides`. Overview empty state
  (from code) is `No slides match "<query>".` Use both wordings exactly, in their respective surfaces.

## 6. What the web-packages web flow has instead (summary)

- It **does** use a `DotPagination` component in its web flow, with labels from its
  own slide registry. That is the one below-navigation element that is already present.
- It does **not** wire the TOC sidebar, the gold progress bar, or the dot-tooltip
  specification in that route (see `16`). The rebuild must add outline + progress and
  must specify dot tooltips explicitly, even though the dot component file exists.

## Resolved from code — sidebar search (fix pass 2026-11-04)

- Tab: fixed left edge, vertically centred, `z-30`, 24 px tall × 8 px wide (12 px on hover), accent/30 background (accent/70 on hover), `aria-label` "Open slide outline" / "Close slide outline" when open. When open it becomes invisible and non-interactive.
- Panel: fixed left, full height, `z-40`, 300 px wide (max 85vw), popover/95 background, blur 20 px, right border, shadow, slide-in 300 ms ease-out (`translate-x-0` / `-translate-x-full`).
- Header: `Slides (N)`; close X, `aria-label` "Close slide outline".
- Search: placeholder `Search slides…`, input height 36 px. Filter is case-insensitive substring match over `"<index> <02-padded index> <label>"`. Empty result shows `No matching slides`.
- Keys in search: Escape clears the query if one exists, otherwise closes the panel; Enter jumps to the first filtered item.
- Footer: no query → `<N> slides · Ctrl+1 to toggle`; with query → `<M> of <N> match`.
- Dots (code, `DotPagination`): active dot 32 px wide, inactive 20 px, height 24 px; active dot is a gold pill with glow (`0 0 12px hsl(var(--gold)/0.55), 0 0 4px hsl(var(--gold)/0.8)`, spring stiffness 420, damping 30, mass 0.6, or 0.01 s when reduced motion); inactive dot is foreground/08, foreground/20 on hover/preview. Dot button `aria-label` is `Go to slide N — <title>`; active dot has `tabIndex 0`, others `-1` (roving tabindex); ArrowRight/Down, ArrowLeft/Up, Home, End move focus; Enter/Space jumps. On touch, first tap previews the slide, second tap (or Go) jumps; tapping outside or Escape closes the preview. **Web-flow note:** the web flow uses this same DotPagination component, so dot tooltips are present in the component — the gap in the web flow is that its route does not pass/specify tooltip behaviour separately, not that the component lacks a tooltip. Implementers must wire the component with labels and verify the tooltip in the web flow.

## Acceptance pointers

See `17-acceptance-tests.md` checks C1–C9 (dot tooltip, dot jump, outline open/search/
close, progress growth, state sync, edge states).
