# 17 — Acceptance Tests

## How to use this file

Every check is pass/fail. A feature is done only when all its checks pass on the
rebuilt deck. Record the date, build and result for each check. Where a check says
"frame capture" or "audio test", a screenshot alone is not evidence.

**Test setup for all checks:** desktop viewport first, then repeat the navigation,
overview, theme and sound checks at a small viewport (see O checks). Start from
slide 1 unless a check says otherwise. Restore theme to Bright Gold and sound to
100% after theme/sound checks.

## A. Canvas, shell, background (`01`)

- **A1.** Stage is 1920 × 1080, unrotated, scaled to fit without reflow at 1920 × 1080
  and at a smaller viewport.
- **A2.** Brand accent is `#FFAE00` (HSL 41 100% 50%) on current dot, current outline
  item, current overview card border and progress bar.
- **A3.** Bright Gold background is near-black/charcoal with a faint dotted grid and
  soft gold glow; no large texture or watermark in empty areas.
- **A4.** Noise overlay covers the viewport, does not block clicks, and does not
  animate on slide change.
- **A5.** Progress bar at the extreme bottom edge fills N/T at slide N of T.
- **A6.** Progress bar, dots and pill remain visible in fullscreen.

## B. Top-right pill (`02`, `05`)

- **B1.** Pill is top-right, not bottom. Bottom holds only dots + progress.
- **B2.** Collapsed pill shows only Previous / counter / Next / fullscreen.
- **B3.** Hovering the pill expands the full pill in the order in `02` §2.
- **B4.** Unpinned pill auto-collapses on mouse-leave; pinned pill stays expanded.
- **B5.** Counter shows `N / T`; clicking it focuses/selects it; typing a number +
  Enter jumps to that slide.
- **B6.** Previous is disabled on slide 1; Next is disabled on the last slide.
- **B7.** Fullscreen toggles, label changes, and exiting restores the normal view.
- **B8.** Hovering Share/Theme/Sound/Presenter opens that panel; opening another
  closes the first.
- **B9.** Escape closes the open panel; toggling the same button closes it.
- **B10.** Clicking outside the pill/panel closes the open panel; no panel survives
  another pill action.

## C. Dots, outline, progress (`03`)

- **C1.** Number of dots equals total slides; current dot is gold, others grey.
- **C2.** Hovering a dot shows `N. Title` above the dot; tooltip does not block clicks
  and does not overflow the viewport on the first/last dots.
- **C3.** Clicking a dot jumps to that slide and updates URL, counter, outline,
  overview state and progress together.
- **C4.** Left-edge tab opens the outline; sidebar title shows `SLIDES (T)` and
  footer shows `T SLIDES · CTRL+1 TO TOGGLE`.
- **C5.** Outline search filters by title/label; clearing restores the full list.
- **C6.** Clicking an outline item jumps to that slide; current item is gold.
- **C7.** Outline closes via X and via its toggle key.
- **C8.** Any navigation (pill, dot, outline, overview, keyboard, swipe) updates
  counter, dots, outline, progress and URL together — no stale view.
- **C9.** Progress grows monotonically with slide number and never exceeds full width.

## D. Overview grid (`04`)

- **D1.** `G` opens the overview; Presenter menu → Overview also opens it.
- **D2.** Dialog title, subtitle, slide count and footer text match `04` §2.
- **D3.** Cards are grouped by the target deck's sections, in order, with thumbnail,
  number, section and title; current card has gold border + `Current` tag.
- **D4.** Search filters by title/section/keyword, highlights matches, shows a count
  like `2/T shown`, and Clear search restores all slides.
- **D5. (Critical)** From a middle slide: scroll down, then scroll back up by
  **wheel**, by **touch**, and by **ArrowUp with a tile focused** — in every case
  the grid returns to the top, the deck slide and URL are unchanged, and Escape
  closes back onto the same slide.
- **D6.** Clicking a card jumps to that slide and closes the overview.
- **D7.** Arrow keys navigate cards; Enter opens the focused card's slide.
- **D8.** `/` focuses search while the overview is open.
- **D9.** Escape, `G` and X all close the overview.
- **D10.** Body scroll is locked while the overview is open; only the grid region scrolls.

## E. Controller panels (`05`)

- **E1.** Each panel anchors under the pill, is readable under every theme, and does
  not cover Prev/Next/counter.
- **E2.** Hover-open, single-open, Escape-close and outside-dismiss all pass (see B8–B10).
- **E3.** Camera button shows no panel on hover; fullscreen shows no panel.
- **E4.** Pin state in the pill and in the Display submenu stay in sync.
- **E5.** No panel remains open after navigating to another slide by keyboard.
- **E6.** Panel state does not survive a page reload in a way that blocks the deck
  (panels start closed).
- **E7.** Theme panel stays open after a theme is picked (see F checks).

## F. Themes (`06`)

- **F1.** Theme panel lists 10 palettes in the order in `06` §2, Bright Gold default
  and checked on arrival.
- **F2.** Picking a theme changes background/text/accents instantly, with no reload
  and no slide-order change, and shows toast `Theme set to X`.
- **F3.** Picking Bright Gold again restores the dark/gold look exactly.
- **F4.** Chrome (pill, picker, toasts) stays dark and readable on GitHub Light and
  Mono Light.
- **F5.** Theme persists across reload.
- **F6.** `?theme=<id>` forces that theme on load.
- **F7.** Theme change propagates to a second open window of the deck.
- **F8.** Export JSON theme → Import JSON theme round-trips to an identical palette.
- **F9.** Importing an invalid theme manifest shows a clear error and does not break
  the deck.

## G. Share and URLs (`07`)

- **G1.** Share panel options are identical on slide 1, a middle slide and the last
  slide, or any difference is documented with a reason.
- **G2.** Copy canonical link copies `/N` for the current slide, shows the toast with
  the URL, and closes the panel.
- **G3.** Share entire deck copies `/1` and shows `Presentation link copied`.
- **G4.** Copy this slide's link (if offered) copies a working slide link; its
  clipboard value is verified, not assumed.
- **G5.** Opening a shared `/N` link lands on slide N with all navigation views
  showing N.
- **G6.** No email/social/embed/QR option appears in the Share panel unless
  explicitly added and documented as an addition.
- **G7.** Clipboard failure shows a visible error, not silence.
- **G8.** Theme and builder parameters behave as specified in `06`/`13` and do not
  leak into canonical links unless documented.

## H. Sound and next-button sound (`08`)

- **H1.** Sound panel shows slider %, `Mute` / `50%` / `100%` presets and Test sound.
- **H2.** Mute sets 0% and a muted icon; 100% restores sound and icon.
- **H3.** One unified mute: panel mute and `m` key toggle the same flag and update
  each other's display.
- **H4.** Next-button sound plays on forward navigation (pill, arrow, dot, overview,
  swipe, presenter view), is click + whoosh, under 0.5 s, and ducks previous sound.
- **H5.** Prev sound is recognisably different from Next in an A/B listening test,
  same family and volume ceiling.
- **H6.** No sound on no-op navigation (Next on last slide, Previous on first,
  jump to current slide).
- **H7.** No double sound on a single navigation.
- **H8.** No sound in a background tab; no sound burst on first interaction
  (audio unlock guard).
- **H9.** Test sound plays the next-button sound audibly as a preview.
- **H10.** Reduced motion silences whooshes.
- **H11.** No background music or narration plays at any point.

## I. Transitions and smoothness (`09`)

- **I1.** Duration is 0.45 s and easing is `[0.4, 0, 0.2, 1]` for all slide transitions.
- **I2.** Each style (slide, fade, zoom, flip, rise) is verified by frame capture,
  forward and backward, with direction mirrored correctly.
- **I3.** Authored styles: two slides with different authored styles actually animate
  differently.
- **I4.** Manual transition selection changes the transition; Apply to whole deck
  applies it to every slide.
- **I5.** Each step-motion option visibly changes step animation.
- **I6.** No flicker, no layout shift, no half-rendered slide on any tested move.
- **I7.** Destination slide is fully rendered at rest, including on a throttled
  connection.
- **I8.** Swipe under 50 px does not navigate or play a sound; swipe over 50 px does.
- **I9.** Rapid Next presses do not stack transitions or sounds.
- **I10.** Reduce motion flattens motion and silences whooshes (see H10).

## J. Hover and tooltips (`10`)

- **J1.** Every card's text is byte-identical at rest and on hover — no swap, fade,
  truncation or replacement.
- **J2.** No card, pill or dot resizes or shifts layout on hover.
- **J3.** No hover flicker on any card, dot or panel item.
- **J4.** Dot tooltips show `N. Title` above the dot and disappear on mouse-leave.
- **J5.** Pill hover expands the pill; panel hover opens the panel (see B3, B8).
- **J6.** Submenu survives diagonal mouse movement from parent to submenu.
- **J7.** On touch, tapping a control works without a prior hover.
- **J8.** Tooltip text matches the element's accessible name/description.
- **J9.** Shell hover plays no sound (unless explicitly added and mute-obeying).

## K. Presenter menu and display (`11`)

- **K1.** Menu items appear in the order in `11` §2, with no builder item without
  the `?builder` flag.
- **K2.** Display toggles change the named surface; Pin stays in sync with the pill.
- **K3.** Transition style selection and Apply to whole deck work (see I4).
- **K4.** Step motion selection works (see I5).
- **K5.** Export PDF produces a file with slides in order; Export HTML produces a
  standalone file. (If export is out of scope for the target, document the removal.)
- **K6.** Debug: Contrast debug shows a report; Reduce motion toggles (see I10).
- **K7.** Take the tour opens the tour (see N checks); Keyboard map opens the dialog
  (see O checks).
- **K8.** Top jumper is either visibly defined and working via `J` and its toggle,
  or explicitly removed with toggle/key removed — never a checked toggle that does
  nothing.
- **K9.** Show slide outline toggle hides/shows the outline tab as documented.
- **K10.** Show sound toggle hides/shows the sound chip without breaking `m` mute.
- **K11.** Menu closes on Escape, same-button toggle and outside click.

## L. Presenter view and webcam (`12`)

- **L1.** Presenter view opens at `/presenter` with timer, Current slide, Prev/Next,
  NEXT UP preview, SPEAKER NOTES panel and Close X.
- **L2.** Timer runs and Reset timer resets it.
- **L3.** Notes toggle (`N`/`S`) shows/hides notes in presenter view.
- **L4. (Critical)** Presenter view opens on the main tab's current slide, and
  navigating in either tab updates the other (or independence is documented and
  obvious in the UI).
- **L5.** Closing presenter view returns focus to the main tab without changing its slide.
- **L6.** On a device with no camera, Start camera shows the exact failure banner
  with Try again / Dismiss, and the button cycles to `Camera blocked — retry`
  then back to `Start camera`.
- **L7.** On a device with a camera, permission, preview placement and camera keys
  (`C`/`M`/`V`/`B`) are tested and working.
- **L8.** Leaving camera fullscreen plays a whoosh that obeys unified mute and
  reduced motion.

## M. Builder and preview (`13`)

- **M1.** Without `?builder`, no builder item appears in the presenter menu.
- **M2.** `?builder=1`, `?builder`, `?builder=` and `?builder=yes` all show the two
  guide items; `?builder=0`, `false`, `no`, `off` show none.
- **M3.** Download LLM guide produces a Markdown file containing the target deck's
  design system, slide overviews, configuration and theme snapshot — no Riseup content.
- **M4.** Copy LLM guide copies the identical Markdown.
- **M5.** No visual slide editor exists or is implied by builder mode.
- **M6.** Preview frame shows one slide without deck chrome, with the deck's
  canvas/background/theme, and a clear way back to the deck.
- **M7.** Show preview / Show next slide preview toggles have a visible effect as
  documented for the target project.

## N. Onboarding tour (`14`)

- **N1.** Tour does not auto-show on first load (unless explicitly documented otherwise).
- **N2.** Presenter menu → Take the tour opens the bottom-centre card with `NN/TT`
  progress and dots.
- **N3.** Step 1 is Welcome; step 2 is Navigation Pill (pill expands on hover, pinned
  top-right) — or the target deck's equivalent steps, tested in order.
- **N4.** Steps 3 onwards are defined for the target deck, each with a highlighted
  element, and are stepped through in testing.
- **N5.** Skip tour closes from any step and returns to the unchanged slide.
- **N6.** Enter Full Screen does not close the tour; exiting fullscreen does not
  close it.
- **N7.** Tour changes no slide, theme or sound state; finishing it returns focus
  to the slide.

## O. Accessibility and mobile (`15`)

- **O1.** Every keyboard shortcut in `15` §1 is tested individually, including
  camera keys on a camera device.
- **O2.** Focus order follows pill order, then dots, then outline/overview as opened.
- **O3.** Focus returns to the opener when overview, panels and dialogs close.
- **O4.** Every focusable shell control shows a visible focus state.
- **O5.** Aria labels match `15` §3 exactly for the elements named there.
- **O6.** Swipe threshold (50 px) passes (see I8); overview touch scrolling works.
- **O7.** On touch, tap opens panels and jumps slides without a prior hover.
- **O8.** At phone, tablet and laptop sizes, chrome never covers the slide core or
  overflows the viewport.
- **O9.** Mobile controls are tested on real small viewports and documented — not
  claimed from a desktop test.
- **O10.** With sound muted, no navigation information is lost (all state is visible).

## P. Fix-pass checks (2026-11-04) — every resolved gap, tested here

- **P1.** Top jumper: pressing `J` twice visibly hides then shows a centred pill; single click opens the 320 px popover; typing a number + Enter jumps; Escape closes; the pill never overlaps the controller pill. (Fixes the dead-toggle bug: Riseup never mounted the component.)
- **P2.** Tour: all 12 steps run in order with the titles, targets, shortcuts, and pill expand/collapse behaviour in `14` §3; step 12 button reads `Finish`; auto-start fires at 800 ms on first visit and is suppressed when completed, on phone viewports, and on `/spec-library`; skipping/finishing writes `riseup.tour.v1` completed state; replay forces a restart.
- **P3.** Share: the panel shows exactly `Copy canonical link`, `Share entire deck`, and (export mode only) `Download presentation` on slide 1, a middle slide, and the last slide — never a third link option, never a slide-dependent option set.
- **P4.** Presenter sync: open presenter on slide N (shows N, status `live`); navigate audience (presenter follows); navigate presenter (audience follows, ack within 600 ms or one resend); reopen presenter (re-syncs, not stuck); no inbound state > 2500 ms → status `stale` + re-request; BroadcastChannel absent → status `unsupported` with the exact warning.
- **P5.** Sound panel: presets are exactly `0%`, `30%`, `50%`, `80%`, `100%` plus a mute toggle; slider above 0% unmutes, 0% mutes; popover is 240 px, 12 px below the trigger, portaled to body; `Test sound (preview)` plays the Next sound once and bypasses mute for that preview only.
- **P6.** Export: without `?export` there is no Download panel and no Share Download row; with `?export=1` the 360 px panel opens, PDF and (when allowed) HTML download as pre-built files, and the current-slide image is 3840×2160 with background `#0a0a12`.
- **P7.** Themes: the picker lists exactly bright-gold, noir-gold, vscode-dark, dracula, monokai, github-light, paper-ink, macos-sonoma, windows-11, navy-blue, plus Custom; persistence follows URL > testMode > per-deck > global > bright-gold; export filename matches `riseup-theme-<slug>-<slug>-<YYYY-MM-DD>-<HHMMSS>.json`; importing a manifest with a colliding id installs it as `<id>-imported` (then `-2`, …); an invalid manifest is rejected with a clear error; WCAG pairs match `06` §6 exactly.
- **P8.** Step motion: submenu offers exactly `Default rotation`, `Lift (calm rise)`, `Slide in`, `Parallax (3D depth)`; each visibly changes step animation; the override is deck-wide and persists only when `persist=true`.
- **P9.** Keyboard: every key in the code map in `15` §1 is tested individually, including `2`–`9` quick jump with the 2000 ms buffer, `1` reserved for camera, and the full camera key set (I/M/P/[/]/1/+/-/F/O/H).
- **P10.** Webcam: button labels match the phase exactly (Start camera / Requesting camera… / Hide camera / Restore camera / Camera active / Camera blocked — retry); status panel appears only in `requesting` and `denied` phases at bottom 96 px, max-width 460 px; sizes S–XL match `12` §3; success path is tested on a real camera device.
- **P11.** Mobile: mobile bar, rotate prompt (including session-only dismissal and manual-rotate fallback text), and bottom sheet (spring 380/36, max `min(72dvh, 640px)`) are tested on a real phone viewport.
- **P12.** Sidebar search: substring over index + padded index + label, Enter jumps to first match, Escape clears then closes, footer counts match, empty result shows `No matching slides`.
- **P13.** Dots: active dot 32 px, inactive 20 px, roving tabindex, arrow/Home/End focus movement, touch first-tap preview / second-tap jump, tooltip positioned from the dot's offset (immune to canvas scaling).
- **P14.** Reduced motion: both the presenter-menu toggle AND the OS `prefers-reduced-motion` setting flatten motion (CSS 0.01 ms rule) and silence whooshes.
- **P15.** Noise/glow: noise overlay opacity 0.03, fractal-noise texture; glow ellipse 600×600 at 55%/50% opacity 0.22; dotted grid 2 px at 16 px tile with the 700×550 mask.
