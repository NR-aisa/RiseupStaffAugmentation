# 06 — Themes

## Purpose

Let the presenter re-skin the entire deck live — slides, app shell and data-viz accents —
by picking a palette from the controller's Theme panel, instantly, with no reload.

## 1. Panel

- **Trigger:** Theme palette button in the top-right pill (hover/click, see `05`).
- **Header:** `Themes`, with `10 palettes` noted in the header.
- **Footer buttons:** `Export JSON theme`, `Import JSON theme`, `WCAG`,
  `Toggle debug`.
- **Panel stays open** after a theme is picked (verified live: picking GitHub Light left
  the panel open and showed a toast). Do not auto-close the panel on selection.

## 2. The 10 palettes — CORRECTED from code (fix pass 2026-11-04)

**Correction:** an earlier draft listed a different 10 (GitHub Dark, Pitch Black, Mono Light, Mono Dark, High Contrast, Midnight, Midnight Gold). That list does NOT match the Riseup theme registry in code and must not be used. The authoritative built-in registry (`src/themes/presets.ts`, 10 entries, in code order) is:

1. **bright-gold — Bright Gold** (default) — "Riseup signature — vivid amber on near-black, max contrast." Swatch `#0A0A14, #FFAD01, #FFF1D6, #E85D3A`, appearance dark. Accent `--pres-accent: 41 100% 50%` (note: the preset file writes `#FFAD01` in its swatch comment; the shell accent token is `41 100% 50%` = `#FFAE00`. Use the token, not the swatch hex, for chrome).
2. **noir-gold — Noir & Gold** — "Muted gold on noir black — calmer, editorial." Swatch `#0D0D0D, #C9A84C, #F5E6C0, #9B6B3F`, dark.
3. **vscode-dark — VS Code Dark+** — "Editor-classic — azure accent on charcoal." Swatch `#1E1E1E, #0A84FF, #D4D4D4, #CE9178`, dark.
4. **dracula — Dracula** — "Dark vampire purple, pink ember, mint cream." Swatch `#282A36, #BD93F9, #F8F8F2, #FF79C6`, dark.
5. **monokai — Monokai** — "Lime green on warm black, amber ember." Swatch `#272822, #A6E22E, #F8F8F2, #FD971F`, dark.
6. **github-light — GitHub Light** — "Daytime — blue accent on white, AA-tuned." Swatch `#FFFFFF, #0969DA, #1F2328, #CF222E`, light.
7. **paper-ink — Paper & Ink** — "Warm cream paper, espresso ink — print-friendly." Swatch `#FAF6EC, #8A5A0E, #1F1A12, #C04A24`, light.
8. **macos-sonoma — macOS Sonoma** — "System blue on graphite, sunset ember." Swatch `#1D1D1F, #0A84FF, #F5F5F7, #FF6F3C`, dark.
9. **windows-11 — Windows 11** — "Fluent — cyan-blue accent, mica surfaces." Swatch `#202020, #60CDFF, #FFFFFF, #0078D4`, dark.
10. **navy-blue — Navy Blue** — "Deep navy with cyan/orange data-viz palette." Swatch `#1A2840, #06B6D4, #F1F5F9, #F59E0B`, dark.

**Custom (11th slot, not a built-in):** any imported custom theme appears in the same picker as a custom entry with a remove button. Do not invent an 11th built-in palette, and do not drop Custom. The live check's "GitHub Light → white background, dark text, blue accents" behaviour is consistent with preset 6 above; the live list's other names are superseded by this code list.

## 3. What changes on selection

Verified live (GitHub Light test):

- A toast appears: `Theme set to GitHub Light` (general form: `Theme set to X`).
- The slide background changes (near-black → white in that test), slide text changes
  (light → dark), and accents change (gold → blue in that test).
- Slide order, counter and pagination do **not** change.
- The switch is **instant**: CSS variables on `<html>`, no reload, no React re-render
  of slides required.
- Selecting Bright Gold again restores the original dark/gold look (toast:
  `Theme set to Bright Gold`).

## 4. Token contract (mandatory)

- Every themed value is an **HSL triplet string** `"H S% L%"` — never hex, never
  wrapped in `hsl(...)`.
- Consumers write `hsl(var(--token))` or `hsl(var(--token) / alpha)`.
- **Chrome is never themed.** The controller pill, the picker itself and toasts use
  `--chrome-*` tokens that stay dark under every theme, so controls remain readable
  even on the two light themes.
- **Default is the brand.** The default theme is `bright-gold`, and the `:root`
  defaults carry (almost) the same values, so the deck renders on-brand before
  JavaScript runs and if the theme system fails.
- Theme identifiers are lowercase-kebab, used as `<html data-theme="…">` and as the
  storage value.

## 5. Persistence, sharing and sync

- **Persistence (resolved from code, `src/themes/runtime.ts`):** global key
  `riseup.theme.v1`, per-deck map key `riseup.theme.byDeck.v1`. Resolution priority
  is non-negotiable, in order: (1) `?theme=<id>` URL override (only if the id is in
  the registry, otherwise ignored), (2) testMode + deck theme, (3) per-deck stored
  theme, (4) global stored theme, (5) `bright-gold` default. `setTheme` persists
  globally and per-deck (unless testMode) and broadcasts `{ type: "theme", id }`
  on BroadcastChannel `riseup-deck-sync`. Applying a theme sets
  `<html data-theme="<id>" data-appearance="<light|dark>">`, clears EVERY
  overridable var first (clear-pass over all registry keys), then writes the new
  preset's vars and its font slots (`--preset-display-font`, `--preset-body-font`,
  `--preset-mono-font`, cleared when absent). Unknown ids fall back to
  `bright-gold` on apply.
- **Per-URL forcing:** a theme can be forced per-URL with `?theme=<id>` for
  sharing/testing. Implement this; the parameter name is `theme` and the value is the
  lowercase-kebab theme id.
- **Cross-window propagation (resolved):** BroadcastChannel `riseup-deck-sync`,
  message `{ type: "theme", id }` (see also `12` §2 for the full sync protocol).
  Test it with two windows; an invalid id must be ignored, never applied.
- **Custom themes:** JSON manifest import/export, validation, install/uninstall and
  boot rehydration are part of the theme system (panel buttons above). File generation
  for Export/Import JSON was not clicked live — implement it and test the
  round-trip (export → import → identical palette), including rejection of an invalid
  manifest with a clear error, not a silent failure.

## 6. WCAG and debug — RESOLVED from code (`ThemeMenu`)

- WCAG panel checks these exact pairs (label, foreground token, background token, size): Slide body text (`--pres-text` on `--pres-bg`, normal); Slide muted text (`--pres-text-muted` on `--pres-bg`, normal); Slide dim text (`--pres-text-dim` on `--pres-bg`, large only); Body on surface (`--pres-text` on `--pres-bg-surface`, normal); Body on card (`--pres-text` on `--pres-bg-card`, normal); Accent on background (`--pres-accent` on `--pres-bg`, large); Accent fg on accent (`--primary-foreground` on `--primary`, normal); Foreground on bg (`--foreground` on `--background`, normal); Muted on bg (`--muted-foreground` on `--background`, normal); Chrome fg on chrome (`--chrome-fg` on `--chrome-bg`, normal); Chrome muted (`--chrome-fg-muted` on `--chrome-bg`, large). Each pair reports its ratio (2 decimals or null), threshold, and pass/fail status.
- Debug panel lists the active theme id and its tokens (see `ThemeMenu` Toggle debug). Implement both panels with these pairs; the live check did not open them, but their contents are now specified from code, not invented.
- Import/export round-trip is specified in §5 and in the manifest section below.

## 6b. Theme manifest — exact shape (`src/themes/manifest.ts`)

- Manifest: `{ manifestVersion: 1, exportedAt: <ISO string>, source?: <string>, theme: <ThemePreset> }`. Only version 1 is supported; any other version is rejected (parse returns null).
- `ThemePreset` required: `id` (non-empty string), `label` (non-empty string), `description` (string), `swatch` (non-empty array of strings), `vars` (record of string→string). Optional: `appearance` ("light" | "dark" only), `fonts` (record of string→string, values may be undefined).
- Validation failure = reject with a clear error, never a silent partial install, never a crash.
- Collision: if the imported id already exists as built-in or custom, the installed id becomes `<id>-imported`, then `<id>-imported-2`, etc. (first free suffix). Preview must show the final id and whether it collided before installing.
- Install persists the custom registry to `riseup.themes.custom.v1` (JSON array of presets). Uninstall removes only custom themes (returns false for built-ins / unknown ids) and persists. Boot rehydration (`registerCustomThemesOnBoot`, must run before `getInitialTheme`) reads that key, validates each entry, and skips any id that collides with a built-in.
- Export filename: `riseup-theme-<label-slug>-<id-slug>-<YYYY-MM-DD>-<HHMMSS>.json` (stem capped at 40 chars, slug = lowercase, diacritics stripped, non-alphanumeric → `-`, trimmed; if label slug equals id slug, use one slug only). Exported JSON is pretty-printed (2 spaces), MIME `application/json`, downloaded via a temporary anchor.
- Export/import buttons in the panel: `Export current theme`, `Import theme JSON`, plus `WCAG contrast report` and `Toggle debug panel` and `Close palette menu`.

## 7. What the web-packages web flow has instead

- **No theme system in the web flow route at all** — no palette button, no panel, no
  `?theme=` handling in that route. The repo does contain a themes module for its
  other routes, so again the gap is wiring/route, not file absence (see `16`).
- The rebuild must wire themes into the web flow with the 10 palettes, token contract,
  persistence and URL forcing above.

## Acceptance pointers

See `17-acceptance-tests.md` checks F1–F9 (order, default, instant switch, toast,
chrome readability on light themes, persistence, URL forcing, import/export round-trip).
