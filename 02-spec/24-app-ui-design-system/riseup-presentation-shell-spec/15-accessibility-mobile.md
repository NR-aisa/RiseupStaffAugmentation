# 15 — Accessibility and Mobile

## Purpose

Make the shell usable by keyboard, screen reader and touch, and define what was not
tested so the rebuild does not ship untested mobile behaviour as fact.

## 1. Keyboard map — RESOLVED from code (`shortcuts.ts`, fix pass 2026-11-04)

The dialog shown live is rendered from this map, so the map below is the
authoritative list. Where the live dialog summary differed, the code map wins
and the difference is noted.

**Dialog chrome (resolved, `KeyboardShortcutsDialog`):** title is
`Keyboard shortcuts` (not "Keyboard map" — the menu item is labelled
`Keyboard map` and opens this dialog). Max width 48rem (3xl), max height
85vh, scrollable. Opened by `/` with no modifiers, only when not typing in a
form field. Header notice: bare `1` is reserved for the presenter camera
(stage-fill); use `2`–`9` to start typing a slide number, or `Ctrl/⌘+1` for
the outline. Camera shortcuts ignore Ctrl/⌘/Alt combos and do not fire while
typing. Footer: `New here? Take the guided tour.` + button
`Replay onboarding tour →` (closes the dialog, dispatches `riseup:tour-start`).

### Deck navigation (code group)
- `→` / Space / Enter — Next slide
- `←` / Backspace — Previous slide (Backspace first deletes a digit if a quick-jump buffer is active, otherwise goes previous)
- `F` — Toggle fullscreen
- `G` — Toggle full-deck overview grid
- `J` — Toggle top slide jumper (see `11` §7 — jumper must be mounted)
- `T` — Toggle theme palette (dispatches `riseup:toggle-theme-menu`)
- `Esc` — Close overlay / exit fullscreen (also clears quick-jump buffer, closes sidebar if open)
- `/` — Open this keyboard map

### Quick jump (code group)
- `2`–`9` — Type a slide number (`1` is reserved, see above)
- `Enter` — Jump to typed number
- `Backspace` — Delete last digit
- `Esc` — Cancel pending jump
- Quick-jump buffer: up to 4 digits, cleared after 2000 ms without a keypress. (The live dialog's "1–9 jump" summary is superseded by this code rule.)

### Sidebar
- `Ctrl+1` (⌘+1 on macOS) — Toggle slide outline
- `Esc` — Close sidebar

### Camera — power & surfaces (code group, supersedes the dialog summary's C/V/B list)
- `I` — Hard toggle camera (acquire ↔ stop tracks)
- `M` — Soft minimise ↔ restore (stream stays alive)
- `P` — Enter camera fullscreen (auto-acquires)
- `[` — Exit camera fullscreen (plain)
- `]` — Cinematic 3-state cycle
- `1` — Stage-fill toggle — reserved for camera
- `Esc` — Exit fullscreen / stage

### Camera — sizing & framing (code group)
- `+` — Step size up (S → XL)
- `−` — Step size down (XL → S)
- `F` — Auto-frame face tracking (camera on/fullscreen)
- `O` — Toggle circle ↔ rectangle frame
- `H` — Toggle vignette halo

### Camera — fullscreen passthrough (code group)
- `→` / `↓` / Enter / Space — Next slide while camera is fullscreen/stage
- `←` — Previous slide / undo last action
- `PageUp` / `PageDown` — Prev / next slide

### Presenter view (from `Presenter.tsx`, not in the deck map)
- ArrowRight / Space / Enter — Next; ArrowLeft / Backspace — Prev
- `R` — Manual resync (`request-state`)

**Testing note (updated):** every shortcut above must be tested individually
in the rebuild. The live check tested arrows, G, J, Escape only; the rest are
now specified from code, so "NOT individually tested live" is no longer a
reason to leave any of them vague — test them in the target build.

## 2. Focus

- **Pill:** Prev, counter textbox, Next, Share, Theme, Camera, Sound, Presenter,
  Pin and Fullscreen must all be focusable and operable by keyboard, in pill order.
- **Counter textbox:** labelled `Jump to slide number`; focusing it selects its
  content for easy replacement.
- **Overview:** focus starts in search on open; tiles are a roving-tabindex listbox;
  focus returns to the opener on close (see `04` §6).
- **Dialogs:** overview, keyboard map and panels must trap focus while open in the
  sense that Escape closes them and focus does not get lost behind the dialog.
  Exact focus-trap implementation is a target-project decision; the acceptance test
  is that focus never disappears and always returns to a sensible element.
- **Visible focus (DECISION, default):** every focusable shell control must show
  a visible focus state. Default: the target project's focus ring, at least
  1 px accent ring (the pattern used by dots, outline search, and jumper input
  in code: `focus:ring-2 focus:ring-accent/40` or `focus-visible:ring-1
  focus-visible:ring-gold/60`), consistently on every control. Document the
  exact ring the target project uses; do not ship a control with no focus state.

## 3. Screen-reader / aria labels (exact strings verified live)

Use these exact accessible names where the element exists:

- Slide counter: `Slide N of T. Click to jump.`
- Counter textbox: `Jump to slide number`
- Slide pagination navigation: `Slide pagination`
- Outline tab: `Open slide outline`; outline close: `Close slide outline`
- Pill buttons: `Theme palette`, `Presenter menu`, `Start camera`,
  `Camera blocked — retry` (failure state), `Enter fullscreen` / `Exit fullscreen`,
  `Pin controller open` / `Unpin controller (stays expanded)` (see `02` for exact
  forms; if the target project's pill labels differ, document the mapping).
- Overview: dialog title `Slide overview`; search placeholder as in `04` §3.
- Dots: tooltip text `N. Title` must also be the dot's accessible name/description
  (see `10` §3).

Do not invent aria labels for elements this pack does not name; use the target
project's naming and keep it consistent with visible labels.

## 4. Touch and swipe

- **Swipe:** minimum swipe **50 px** to navigate (see `09` §5). Shorter drags are
  not navigation.
- **Overview touch:** vertical touch scrolling (`touchAction: "pan-y"`, see `04` §5)
  must work in the overview scroll region.
- **Pill on touch:** there is no hover on touch. Tapping a pill button must open its
  panel directly (hover-open becomes tap-open). Tapping elsewhere must close it.
- **Dots/outline/overview on touch:** tap = jump, as on desktop. No hover-only
  information may be required before a tap works (see `10` §3).

## 5. Scaling down

- The 1920 × 1080 canvas scales down to smaller viewports (see `01`). Shell chrome
  must scale or reposition so it never covers the slide's core area at small sizes
  and never overflows the viewport. **DECISION, default breakpoints for testing:**
  phone < 768 px (mobile bar + sheet, tour suppressed), tablet 768–1279 px,
  laptop ≥ 1280 px. Test at one size in each band and record the results; the
  target project may choose different breakpoints if it documents them.

## 6. Mobile controls — RESOLVED from code (fix pass 2026-11-04)

The live check used a desktop viewport, so mobile was not observed live — but
mobile behaviour is now specified from `MobilePresentationControls` and
`MobileMenuSheet`, not invented.

- **Mobile bar:** `MobilePresentationControls` renders Prev (disabled on
  slide 1), counter `N/T`, Next (disabled on last slide, accent style),
  divider, fullscreen/rotate button, divider, Menu button. It is the mobile
  shell; it does not duplicate the desktop pill.
- **Rotate prompt:** shown only in portrait, only until dismissed in the
  session. Dismissal is stored in `sessionStorage` under
  `riseup.mobileRotatePrompt.dismissed = "1"` (session only, not localStorage).
  Prompt title `Present in landscape`; body: `Rotate your phone for the
  clearest full-screen view.` or, when manual rotation is required,
  `Please rotate your phone to landscape.` Action button: `Rotate & Full Screen`.
  Close button aria-label `Dismiss rotate prompt`.
- **Rotate & fullscreen action:** requests fullscreen, then tries
  `screen.orientation.lock("landscape")`; if the lock API is unavailable or
  throws, sets manual-rotate mode (prompt body switches to the manual text).
  This matches the repo rule: mobile presentation uses orientation-aware
  scaling plus a user-triggered landscape/fullscreen request with manual
  fallback. Safari/iOS may not expose document fullscreen — the fallback
  remains available and must not error.
- **Mobile menu sheet:** bottom sheet hosting the SAME presenter-menu item
  list as the desktop dropdown (overview, presenter toggles, import/export,
  debug, tour, keyboard map). Backdrop fade 0.16 s, sheet spring stiffness
  380, damping 36, slides from `y: 100%` to `0`, max-height
  `min(72dvh, 640px)`, bottom padding `max(16px, env(safe-area-inset-bottom))`,
  `z-index` 81 (backdrop 80), `role="dialog"`, `aria-modal="true"`. Closes on
  backdrop tap, Escape, or after an item activates. While open, body scroll
  is locked and focus moves to the Close button on open.
- **Remaining live test (the only mobile item still open):** run the mobile
  bar, rotate prompt, and sheet on a real phone viewport and record the
  result. The behaviour above is code-specified; the live phone test is the
  only thing not yet done, and it must be done before claiming mobile support.

## 7. Reduced motion and sound accessibility

- Reduced motion: see `09` §6. It must be discoverable (presenter menu → Debug)
  and must silence whooshes (see `08` §5).
- Sound must never be the only signal for navigation: every sound-accompanied move
  also changes the visible slide, counter, dots and progress, so a muted or deaf
  user loses no information.

## Acceptance pointers

See `17-acceptance-tests.md` checks O1–O10 (every shortcut, focus order/return,
aria labels, swipe threshold, touch tap-open, small-viewport layout, mobile
must-test list).
