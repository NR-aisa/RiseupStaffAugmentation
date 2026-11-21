# 07 — Share and URLs

## Purpose

Let any viewer copy a link to exactly the slide they are on, or to the deck as a whole,
and let a shared link land on the right slide with the right shell state.

## 1. Share panel — RESOLVED from code (fix pass 2026-11-04)

**Resolution of the live discrepancy:** the Riseup `ShareMenu` in code has exactly
TWO link options, plus a conditional download option. There is no third
"Copy this slide's link" option in code. The live check's first opening (slide 1,
three options) is therefore **superseded and must not be copied**: it does not
match the shipped component, and the rebuild must not ship a panel whose options
silently change by slide.

**The rebuild rule (mandatory, one consistent panel on every slide):**

1. `Copy canonical link` — copies `/{canonicalSlideNumber}`. Subtitle:
   `/{N} · stable, won't shift if slides are hidden`. Toast on success:
   `Canonical slide link copied`, description = full URL, duration 2200 ms.
   `canonicalSlideNumber` is the RAW 1-based slide number — the stable identity
   that survives hide/show toggles — not the visible flow position.
2. `Share entire deck` — copies `/1`. Subtitle: `From slide 1`. Toast:
   `Presentation link copied`, description = full URL, duration 2200 ms.
3. `Download presentation` — ONLY when export mode is active
   (`showDownload` + `onOpenDownload` both set); label subtitle `HTML / PDF export`.
   It opens the download panel and closes the share panel. Never show it outside
   export mode.

- Panel: `role="menu"`, `aria-label="Share menu"`, min-width 260 px, rounded 24 px
  (2xl), padding 6 px, popover/95 background, 1 px border, blur 16 px, shadow-2xl.
- Each row: icon (Link2 / Presentation / FileDown, accent, 16 px), title, subtitle
  (12 px, foreground/50, mono for the canonical path).
- After a successful copy the panel closes. On clipboard failure, toast
  `Failed to copy link` (exact wording from code) and do not close silently — the
  panel closes only after a copy attempt completes (code closes after both
  success and failure paths; the failure toast is the visible signal).
- Outside-click: the menu registers a `mousedown` listener on a 0 ms timer after
  mount; a press outside the menu container closes it.
- **Target-project parameter rule (web-packages):** the Riseup canonical rule is
  bare `/N` and `/1`. The web-packages target must preserve its own offer
  parameters on slide links (its existing `slidePath`/`deckPath` behaviour) and
  document exactly which parameters are preserved vs stripped — but it must not
  add a third "current link" option that duplicates the canonical link, and it
  must not let the option set vary by slide.

## 2. What each option must do

| Option | Must copy | Verified live example |
|---|---|---|
| Copy this slide's link | **REMOVED — do not implement.** This option does not exist in Riseup code; the canonical link IS the slide link. See §1. | Superseded (see §1) |
| Copy canonical link | The canonical slide URL, e.g. `/10` for slide 10 | Copied `https://riseup-asia-ppt-v8.lovable.app/10`; toast: `Link copied to clipboard — https://riseup-asia-ppt-v8.lovable.app/10`; panel closed |
| Share entire deck | The deck-start link, e.g. `/1` | Copied `https://riseup-asia-ppt-v8.lovable.app/1`; toast: `Presentation link copied — https://riseup-asia-ppt-v8.lovable.app/1` |

- **Toasts:** after a copy, show a toast naming what was copied and the URL (forms
  in §1: `Canonical slide link copied` / `Presentation link copied`, description =
  full URL, 2200 ms). The panel closes after a copy attempt completes.
- **Clipboard failure (exact wording from code):** toast `Failed to copy link`. Use exactly that wording.
- **No other share channels in this panel:** no email, social, embed or QR option
  appears in the Share panel itself (verified live). Download/export lives in the
  presenter menu (`11`), not here. Do not add social share buttons to this panel
  unless the target project explicitly requires them, and then document them as an
  addition, not as Riseup behaviour.

## 3. URL rules

- **Slide URL:** `/N`, 1-based (e.g. `/1`, `/10`). This is the canonical form.
- **Deck URL:** `/1` (the first slide). The deck-start link is always `/1`, never `/`
  with an implicit slide, so a shared deck link is unambiguous.
- **Theme forcing:** `?theme=<id>` (see `06`).
- **Builder gate:** `?builder=1` (see `13`). Builder parameters must not leak into
  canonical share links unless the target project explicitly decides otherwise.
- **Preserving parameters:** when the target deck uses its own URL parameters (the
  web-packages deck, for example, uses offer parameters), the share implementation
  must define, in its own spec, which parameters are preserved on slide links and
  which are stripped for canonical links. This pack does not define the target deck's
  parameters — do not copy Riseup's parameters into the target, and do not drop the
  target's parameters silently.
- **Landing:** opening a shared `/N` link must land on slide N with counter, dots,
  outline, overview state and progress all showing N, and with the theme applied
  before first paint where possible (see `06` §4).

## 4. What the web-packages web flow has instead

- Its `SeoControllerBar` share panel is click-to-open only, with two options:
  `Share this slide` and `Share presentation`, copying slide path / deck path with a
  checkmark feedback (no toast wording specified in that component).
- It has no canonical-link option and no hover-open panel. The rebuild must upgrade
  it to the three-option (or documented two-option) panel above, with hover-open,
  toasts and the canonical/deck distinction, and must resolve the §1 discrepancy
  explicitly.

## Acceptance pointers

See `17-acceptance-tests.md` checks G1–G8 (panel on slide 1/middle/last, canonical
copy + toast, deck copy + toast, landing on shared link, clipboard failure).
