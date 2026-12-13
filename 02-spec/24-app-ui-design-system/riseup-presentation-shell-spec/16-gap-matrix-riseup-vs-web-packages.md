# 16 — Gap Matrix: Riseup vs Web-Packages Web Flow

## How to read this matrix

- **Riseup column:** verified live 2026-11-04 at
  `https://riseup-asia-ppt-v8.lovable.app` (26 slides) and/or traced in the Riseup
  local copy, as stated per row.
- **Web-packages web flow column:** based **only** on code routes in the local
  `web-packages-v2` copy — `src/pages/WebsiteDeck.tsx` (`WebFlowRoute` and
  `WebReferenceRoute`) and `src/components/presentation/navigation/SeoControllerBar.tsx`,
  plus the `DotPagination` and `OfferBanner` components that route uses.
- **Live web-packages status: NOT TESTED.** The live site
  (`https://web-packages-v2.lovable.app`) was BLOCKED on 2026-11-04 by a Lovable
  login redirect, so no live web-packages claim is made here. A row marked Missing
  means missing **from the web flow route in code**, not necessarily missing from the
  live site or from the repo as a whole.
- **Critical distinction:** the web-packages repo **does contain** full
  `PresentationEngine`, `ControllerBar`, `OverviewGrid`, `SoundChip`, `ThemeMenu`,
  webcam and tour components, used by its **other** Index route
  (`src/pages/Index.tsx` → `PresentationEngine`). The gap is therefore
  **wiring/route, not file absence**. Do not tell an AI to "create OverviewGrid from
  scratch" for web-packages; tell it to **wire the existing components into the web
  flow route** (or to rebuild them to this spec if the existing ones diverge).
  The spec files in this pack define the behaviour to wire to, regardless of which
  implementation path is chosen.

## Status definitions

- **Present** — the feature exists in that route, to the spec in the cited file.
- **Partial** — part of the feature exists, but a specified behaviour is missing.
- **Missing** — not present in that route at all.
- **Not tested live** — applies to the whole web-packages live column (see above).

## Matrix

| # | Feature (spec file) | Riseup live/code | Web-packages web flow (code) | Status | Must-build priority |
|---|---|---|---|---|---|
| 1 | Canvas 1920×1080, scaled, noise overlay, gold progress bar (`01`) | Present: fixed canvas, noise overlay, thin gold progress at bottom edge | Partial: viewport + noise overlay present in `Frame`; **no gold progress bar in that file** | Partial | P1 — add progress bar |
| 2 | Top-right pill, collapsed/expanded/pin (`02`) | Present: collapsed Prev/counter/Next/fullscreen; hover expands; pin keeps expanded | Partial: `SeoControllerBar` fixed `top-6 right-6`, Prev/editable counter/Next/Share/Fullscreen only; **no pin, no collapse/expand** | Partial | P1 — replace/upgrade bar to full pill |
| 3 | Pill order incl. Share, Theme, Camera, Sound, Presenter, Pin, Fullscreen (`02`) | Present, in order given | Missing: Theme, Camera, Sound, Presenter, Pin absent from `SeoControllerBar` | Missing | P1 |
| 4 | Editable slide counter, type + Enter jumps (`02`) | Present, verified live | Present: editable input, Enter/Escape/blur commit, clamped to total | Present | — (keep) |
| 5 | Dot pagination, numbered, current gold (`03`) | Present, 26 dots, current gold | Present: `DotPagination` used in `WebFlowRoute`, labels from slide registry | Present | — (keep, add tooltips §6) |
| 6 | Dot hover tooltip `N. Title` above dot (`03`, `10`) | Present, verified live | **Not specified in that route** — component used, tooltip spec not evidenced in route files | Missing | P1 — specify + implement tooltips |
| 7 | Left-edge TOC outline, search, `CTRL+1` (`03`) | Present; search now specified from code: substring over index + padded index + label, Enter = first match, Esc = clear/close, footer counts | Missing from web flow route | Missing | P1 |
| 8 | Overview grid, `G`, grouped, search, Current card (`04`) | Present, verified live | Missing from web flow route (component exists for Index route) | Missing | P1 |
| 9 | Overview keyboard/scroll isolation rule (`04` §5) | Present after fix: global handler guarded, tiles stopPropagation, no fighting auto-scroll, `min-h-0` + contain + `pan-y` | Missing (no overview in route, so no isolation to test) | Missing | P1 — must be built with the rule, not added later |
| 10 | Hover-open, single-open, Escape/outside-close panels (`05`) | Present: hover opens, one at a time, Escape/same-button closes | Partial: share click-to-open only; outside-mousedown close present for share; no hover panels, no single-open across panels | Partial | P1 |
| 11 | Themes, 10 palettes, token contract, persistence, `?theme=` (`06`) | CORRECTED from code: bright-gold, noir-gold, vscode-dark, dracula, monokai, github-light, paper-ink, macos-sonoma, windows-11, navy-blue + Custom; storage `riseup.theme.v1` / `riseup.theme.byDeck.v1`; priority URL > testMode > per-deck > global > bright-gold; channel `riseup-deck-sync` | Missing from web flow route (themes module exists for other routes) | Missing | P1 |
| 12 | Theme import/export JSON, WCAG, debug (`06`) | Specified from code: manifest v1 only, exact validation, collision suffix, `riseup.themes.custom.v1`, filename pattern, WCAG pair list | Missing from web flow route | Missing | P2 |
| 13 | Share: canonical link, deck link, toasts (`07`) | RESOLVED: exactly 2 options + export-gated download; live 3-option report superseded (no such option in code) | Partial: `Share this slide` + `Share presentation`, click-to-open, checkmark feedback, no canonical option, no toast wording in component | Partial | P1 — upgrade to the 2-option rule |
| 14 | Sound panel: slider %, presets, Test sound (`08`) | Corrected from code: slider + mute toggle + presets 0/30/50/80/100, popover 240 px, 200 ms close; Test sound is NEW for the rebuild (not in Riseup code) | Missing from web flow route (SoundChip exists for other routes; sound files exist in `public/sounds/`) | Missing | P1 |
| 15 | Unified mute/volume (new requirement, `08` §5) | **Not present in Riseup as shipped** — two mute systems; this is a deliberate fix, not a copy | Missing (no sound wiring in route) | Missing | P1 — build unified, do not copy split |
| 16 | Next-button sound + distinct Prev sound, < 0.5 s, ducking (`08` §6) | **New requirement** — Riseup has nav click/whoosh, not a specified next/prev pair | Missing | Missing | P1 |
| 17 | Transitions: 0.45 s, ease `[0.4,0,0.2,1]`, perspective 1200, slide/fade/zoom/flip/rise, direction (`09`) | Present in engine (verified in code) | Missing: web flow uses simple fade 0.35 s, `AnimatePresence mode="wait"`, no direction/styles | Missing | P1 — replace fade with full system |
| 18 | Transition style menu + Apply to whole deck (`09`, `11`) | Present in presenter menu | Missing from web flow route | Missing | P1 |
| 19 | Step motion menu (`09`, `11`) | CORRECTED from code: Default rotation + Lift / Slide in / Parallax (3D depth), deck-wide, `riseup.stepMotionOverride`, persist only if persist=true | Missing from web flow route | Missing | P2 |
| 20 | Smoothness: no flicker/shift, destination rendered, swipe 50 px, reduced motion (`09`) | Present as rules (frame evidence NOT captured live) | Partial: fade only; no swipe threshold or reduced-motion toggle evidenced in that file | Partial | P1 |
| 21 | Hover never hides/replaces card text; shell-only hover (`10` §1) | Present after fix (single text layer, shell emphasis only) | **Not specified in that route** — target deck's cards must be audited against this rule | Missing | P1 — audit every card |
| 22 | Presenter menu, Display toggles, Debug, top jumper (`11`) | RESOLVED: jumper was never mounted in Riseup (J only flipped a flag); rebuild MUST mount it, single-click open, centred pill, see `11` §7 | Missing from web flow route | Missing | P1 |
| 23 | Export PDF / Export HTML (`11` §8) | RESOLVED from code: export-mode gate (`?export`, truthy except 0/false/off/no), 360 px panel, pre-built PDF/HTML, 2× slide image 3840×2160, background #0a0a12 | Missing from web flow route | Missing | P2 |
| 24 | Presenter view `/presenter`, timer, NEXT UP, notes, sync (`12`) | RESOLVED from code: BroadcastChannel `riseup-deck-sync`, protocol v2, heartbeat 5000 ms, request-state backoff 400/800/1600/3200/5000, ack 600 ms, stale 2500 ms, statuses connecting/live/stale/unsupported | Missing from web flow route | Missing | P2 — with sync contract |
| 25 | Webcam/camera button, failure banner, camera keys, phases (`12`) | RESOLVED from code: phases off/requesting/on/tray/fullscreen/stage/denied, button labels per phase, status panel only in requesting/denied, sizes S–XL, code camera key map (I/M/P/[/]/1/+/-/F/O/H); live preview on a camera device still required | Missing from web flow route (webcam components exist for other routes) | Missing | P2 |
| 26 | Builder gate `?builder`, Download/Copy LLM guide, export-only (`13`) | Present as URL gate (verified in code; not in normal menu) | Missing from web flow route | Missing | P2 |
| 27 | Preview frames without deck chrome (`13`) | Present as preview frames/routes | Missing from web flow route | Missing | P2 |
| 28 | Onboarding tour, 12 steps, card shell, persistence (`14`) | RESOLVED from code: all 12 steps with titles/targets/shortcuts, auto-start 800 ms with 3 suppressions, storage `riseup.tour.v1`, Finish label, tour keys, spotlight geometry | Missing from web flow route (tour components exist for other routes) | Missing | P2 |
| 29 | Keyboard map dialog `/` (`15`) | RESOLVED from code: full `shortcuts.ts` map (deck nav, quick jump 2–9 with 2000 ms buffer, sidebar, camera power/sizing/passthrough, presenter R) | Missing from web flow route; web flow has only arrows/Space/PageUp/PageDown + Escape/Backspace on detail pages | Missing | P1 |
| 30 | Fullscreen (`02`) | Present in pill | Present in `SeoControllerBar` (toggle, fullscreenchange listener) | Present | — (keep) |
| 31 | Keyboard navigation arrows/Space (`15`) | Present | Partial: web flow has ArrowRight/Space/PageDown forward, ArrowLeft/PageUp back, editable-target guard; detail pages add Escape/Backspace back | Partial | P1 — complete to full map |
| 32 | Offer banner (target-specific, NOT Riseup shell) | Not applicable | Present in web flow: bottom-right stacked card on main + detail pages | Present (target) | — (keep; do not remove for shell rebuild) |
| 33 | Mobile controls / small-viewport shell (`15` §6) | RESOLVED from code: mobile bar (Prev/counter/Next/fullscreen/Menu), rotate prompt (sessionStorage dismissal), landscape lock + manual fallback, bottom sheet (spring 380/36, max 72dvh/640px); live phone test still required | NOT TESTED live; not evidenced in web flow route | Missing (code-specified) | P2 — live phone test required |

## Build priorities (for the target AI)

- **P1 — must build first, in this order:** full top-right pill (rows 2–3), dots tooltips
  (6), outline (7), overview with isolation rule (8–9), panel discipline (10), themes
  (11), share upgrade (13), sound + unified mute + next/prev sounds (14–16),
  transition system replacing the fade (17–18, 20), hover-text rule audit (21),
  presenter menu (22), keyboard map (29), progress bar (1).
- **P2 — build next:** theme import/export + WCAG/debug (12), step motion (19),
  export PDF/HTML (23), presenter view with sync (24), webcam (25), builder (26),
  preview (27), tour (28), mobile must-tests (33).
- **Keep as-is:** editable counter (4), dot pagination component (5, now with its tooltip/keyboard spec from code), fullscreen (30),
  offer banner (32), and the web flow's existing slide registry/labels — these are
  target-deck assets, not Riseup content, and must not be replaced with Riseup's.
- **Do not copy:** Riseup's two mute systems (replace with unified, row 15),
  Riseup's hover text crossfade (forbidden, row 21), Riseup's slide content/titles/
  sections, or the checked-but-invisible top jumper (resolve per `11` §7).

## Live re-check required before shipping the target

Because the live web-packages site was blocked by login on 2026-11-04, the target
team must re-check the live web flow once it is publicly reachable and confirm:
which rows above are still Missing live, whether the live build already wires any
P1 item, and whether the live bar/pill differs from the code route. Update this
matrix with the re-check date; do not ship a "Missing" claim about the live site
based on this code-only matrix alone.
