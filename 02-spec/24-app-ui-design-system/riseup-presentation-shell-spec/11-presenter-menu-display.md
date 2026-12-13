# 11 — Presenter Menu and Display Toggles

## Purpose

Define the presenter menu — the deck's control centre — and every toggle inside it,
so a presenter can reconfigure the deck live without leaving the presentation.

## 1. Opening

- **Trigger:** Presenter menu (hamburger, `☰`) in the top-right pill, hover/click
  (see `05`).
- **Label:** `Presenter menu`.
- **Closing:** Escape, toggling the same button, opening another panel, or clicking
  outside (see `05`).

## 2. Menu contents (in this order, verified live)

1. **Overview** (`G`) — opens the overview grid (see `04`).
2. **Presenter view** — labelled: `In presenter view: F to fullscreen, S to show /
   hide notes, Esc to exit`. Opens `/presenter` (see `12`).
3. **Display** — submenu (see §3).
4. **Transition style** — submenu (see §4).
5. **Step motion** — submenu (see §5).
6. **IMPORT / EXPORT** — section header, containing:
   - `Export PDF`
   - `Export HTML`
   - (When builder mode is on, also `Download LLM guide (.md)` and `Copy LLM guide`
     — see `13`. In the normal menu, **no builder item appears**.)
7. **Debug** — submenu (see §6).
8. **Take the tour** — opens the onboarding tour (see `14`).
9. **Keyboard map** (`/`) — opens the keyboard shortcuts dialog (see `15`).

Do not reorder, rename or drop items without documenting the change as a deviation.
In particular, do not move Export out of IMPORT / EXPORT into the Share panel —
Riseup keeps download/export here, not in Share (verified live).

## 3. Display submenu (hover to expand)

Verified live, with states as shown on arrival:

| Item | Key / state on arrival |
|---|---|
| Fullscreen | `F` |
| Pin controller | Checked |
| Show preview | Checked |
| Show top jumper | Checked |
| Show slide jumper | Checked |
| Show slide outline | Unchecked |
| Show footer text | Checked |
| Show sound | Checked |
| Show next slide preview | Checked |

**Semantics (what each toggle must do):**

- **Pin controller:** same as the pill's Pin button (see `02`). Menu and pill must
  stay in sync — toggling one toggles the other.
- **Show preview / Show next slide preview:** control whether preview surfaces are
  shown. Exact preview surfaces in the target project must be defined in
  `13-builder-preview.md` for that project; do not assume a specific preview pane
  from Riseup's code without verifying it in the target.
- **Show top jumper:** the menu item label flips with state — `Show top jumper`
  when hidden, `Hide top jumper` when shown — and toggles the same flag as `J`
  (see §7, resolved). There is no separate "Show slide jumper" toggle in code;
  that label in an earlier draft was a duplicate and is removed. **Dead-code
  note:** Riseup code also defines `HIDDEN_TOP_JUMPER_SLIDES = {1, 2, 26}`,
  but it is never applied (the jumper is never mounted). The rebuild must NOT
  hide the jumper on slides 1, 2, or 26 — it is visible on every slide when
  enabled. Record this as a deliberate deviation from dead code, not as a bug.
- **Show slide outline:** controls the left-edge outline tab/sidebar (see `03`).
  Unchecked on arrival in the live test means the outline tab behaviour on arrival
  must be tested in the rebuild: if unchecked, the outline tab should be hidden
  until toggled on — document the arrival state and test it.
- **Show footer text / Show sound:** control footer text and the sound chip's
  visibility respectively. If sound is hidden, the unified mute (`08` §5) must still
  be controllable by keyboard (`m`).

## 4. Transition style submenu

- **Default:** `Authored (slide JSON)` — selected by default, with the note
  `Slide's own transition from JSON`.
- **Manual options:** `Fade in`, `Slide in`, `Push in`, `Push left`, `Push right`.
- **Apply to whole deck:** a control (shown in pressed state in the live test) that
  applies the chosen manual style to every slide until reset.
- Full transition definitions: see `09-transitions-animation-smoothness.md`.
  The menu is only the selector; the styles themselves live in `09`.

## 5. Step motion submenu

- **Default:** `Slide up` (selected).
- **Options:** `Fade`, `Slide left`, `Zoom`, `Flip`.
- Step motion governs within-slide step animation, distinct from whole-slide
  transitions (see `09` §4). **Corrected list (code):** `Default rotation`,
  `Lift (calm rise)`, `Slide in`, `Parallax (3D depth)` — deck-wide, stored in
  `riseup.stepMotionOverride`, persisted only when `persist=true`. The old
  five-item list in earlier drafts is superseded.

## 6. Debug submenu

- **Contrast debug** (button).
- **Reduce motion** (toggle, off by default in the live test).
- Contrast debug's exact report and Reduce motion's flattening are specified in
  `06` §6 and `09` §6 respectively. Implement and test them (their contents are
  now code-specified; only a live click-through was not done).

## 7. Top jumper — RESOLVED from code (fix pass 2026-11-04)

**Why J showed nothing live:** the `TopSlideJumper` component exists in Riseup
code but is **never mounted** in `PresentationEngine` — no `<TopSlideJumper>`
element appears in the engine's render. Pressing `J` only flips a boolean
(`topJumperHidden`, persisted in `riseup-asia.topJumperHidden` as `"1"`/`"0"`),
and the Display submenu only flips the same boolean. A hidden flag with no
mounted component cannot show anything. That is the whole explanation; it is
not a z-index or styling bug.

**The rebuild decision (mandatory — do not leave a dead toggle): implement a
working jumper, mounted, as follows.** (Dropping it was considered and rejected
because the tour, keyboard map, and Display submenu all promise it; dropping it
would require deleting three promised surfaces. If the target project still
prefers to drop it, it must delete the `J` key, the Display toggle, and tour
step 8 together, and record that deletion — never keep any one of them alone.)

- **Mounting (required):** render the jumper in the engine on every deck slide
  (not only on detail/reference pages). If `hidden` is true, render nothing.
- **Visible form:** a centred pill at `top: 16px, left: 50%, translateX(-50%)`,
  `z-index: 30`, `pointer-events: none` on the wrapper, `pointer-events: auto`
  on the button. Button: rounded-full, padding `8px 16px`, font 13 px mono,
  letter-spacing 0.18em, popover/55 background, 1 px border, blur 12 px,
  foreground/75 text. Label: current slide zero-padded to 2 digits in accent,
  `/`, total zero-padded to 2 digits (e.g. `07 / 26`).
- **Opening:** single click opens the popover (correction: Riseup code required
  a double-click, which is undiscoverable and is part of why the feature looked
  dead; the rebuild uses single click). `aria-haspopup="dialog"`,
  `aria-expanded` reflects open state, `aria-label`:
  `Slide <current> of <total>. Double-click to jump.` is superseded by
  `Slide <current> of <total>. Click to jump.` — use the single-click wording.
- **Popover:** width 320 px, max-height 70vh, column layout, overflow hidden on
  the container, scrollable list below. Header: `Jump to slide` (10 px uppercase,
  0.18em tracking, accent) + a numeric-only input (non-digits stripped) +
  `Go` button (accent background). Input is auto-focused on open.
- **List:** every slide, in order: zero-padded number (11 px mono, 28 px wide,
  right-aligned) + label (12.5 px). Active slide: accent/15 background, accent
  text. Others: hover accent/5, foreground/85. Clicking a row jumps and closes.
- **Keys:** Enter in the input commits (only if 1 ≤ number ≤ total, otherwise
  do nothing); Escape closes. `J` toggles the `hidden` flag (persisted as above);
  the Display submenu's `Show top jumper` toggles the same flag.
- **Tour step 8** (see `14`) must point at this jumper and must only be shown
  when the jumper is mounted and visible; if the jumper is hidden, the tour
  must temporarily show it for that step, or skip the step with a note — never
  highlight a hidden element.
- **Acceptance:** pressing `J` twice visibly hides then shows the pill; clicking
  the pill opens the popover; typing a number + Enter jumps; Escape closes;
  the pill never overlaps the top-right controller pill (it is centred, the
  controller is right-aligned).

## 8. Export PDF / Export HTML — RESOLVED from code (fix pass 2026-11-04)

**Gating (critical):** export is NOT always available. It is visible only when
the URL carries an `export` query parameter with a truthy value (any value
except `0`, `false`, `off`, `no`). Outside export mode the Download panel is
not rendered at all, and the Share menu's Download row is hidden. The rebuild
must implement the same gate, or document an explicit deviation (e.g. always
available) — never present export as unconditional Riseup behaviour.

**Download panel (the export surface):**

- Right-side slide-out, width 360 px, full height, `z-index` 70, backdrop
  `z-index` 60 (`bg-black/40`, blur, click backdrop to close). Background
  `hsl(var(--pres-bg))`, left border `1px solid hsl(var(--pres-accent)/0.1)`,
  shadow `-20px 0 60px hsl(0 0% 0% / 0.5)`. Entrance: spring stiffness 300,
  damping 30, sliding from `x: 100%` to `0`.
- Header: Download icon 20 px accent + title `Export` (Ubuntu, 20 px, bold) +
  close X 18 px. Footer note: "PDF and HTML are pre-built for instant download.
  Slide images export at 2× resolution for crisp output."
- **Option 1 — Full Presentation (PDF):** pre-built file, NOT generated on
  click. In Riseup it is served from `public/exports/` as
  `riseup-asia-presentation.pdf` (download filename exactly that). Button:
  `Download PDF`, toast `PDF downloaded`. The rebuild must either ship a
  pre-built PDF for the target deck (regenerated whenever deck content changes)
  or document that PDF is generated on demand — never claim instant pre-built
  download without the file.
- **Option 2 — Animated HTML:** shown ONLY when `allowHtmlDownload` is true.
  Pre-built file `riseup-asia-presentation.html` in Riseup (download filename
  exactly that for the Riseup deck; the target uses its own deck filename).
  Button: `Download Animated HTML`, toast `Animated HTML downloaded`.
  Interactive version with transitions.
- **Option 3 — Current Slide image:** client-side `html2canvas` capture of the
  `.slide-content` element at 1920×1080, scale 2 (3840×2160 output), background
  `#0a0a12`, animations forced to final state in the clone (opacity 1,
  transform none, clone positioned top-left at 1920×1080, overflow visible).
  Format selector: PNG (default) or JPG. Filename:
  `<deck-slug>-slide-<N>.png|.jpg` (Riseup: `riseup-asia-slide-<N>.png|.jpg`).
  Quality passed to `toDataURL` is 0.95 for both formats in Riseup code (the
  0.92 JPEG constant exists but is not used there — the rebuild must pick one
  quality, document it, and use it consistently). Toasts: `Slide <N> downloaded`
  on success, `Could not capture current slide.` / `Slide download failed.
  Please try again.` on failure. While capturing, the button shows a spinner
  and `Capturing…`, and other download buttons are disabled.
- **What is NOT guaranteed:** live generation of PDF/HTML was not clicked in
  the live check, and the pre-built files are a build-time artefact. The
  rebuild's acceptance test is: in export mode, each option produces a file,
  the PDF has the deck's slides in order, and the slide image is 3840×2160.
  If the target cannot provide a pre-built PDF, it must generate one and say so.

## Acceptance pointers

See `17-acceptance-tests.md` checks K1–K11 (menu order, Display toggles and sync,
transition selection, step motion, export files, top-jumper resolution).
