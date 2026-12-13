# 19 — Fix Log: Controller Panel Click-Latch — 2026-11-05

## What was reported

In the top-right pill (screenshot: `1 / 26`, Share, Theme palette, Camera,
Sound, Presenter menu hamburger, Pin, Fullscreen), hovering Share / Theme /
Sound / Presenter opened its dropdown, and moving the mouse away closed it —
that part was correct. Clicking the same icon, however, made the dropdown
disappear immediately, instead of staying open. The user expected:
click once = stay open and look selected, click again = close and look
unselected, with hover still working as a preview.

## Root cause (verified in Riseup code, present-v4)

`ControllerBar.tsx`, `SoundChip.tsx` and `PresenterMenu.tsx` all shared one
open state for hover and click, with no latched state:

- Share / Theme: `onMouseEnter` opened the panel, `onMouseLeave` scheduled a
  close after 200 ms, and `onClick` toggled `open -> !open`. Hover had already
  opened it, so the first click toggled it closed.
- Sound: same pattern — hover opened, mouse-leave scheduled a 200 ms close,
  click toggled.
- Presenter menu: hover opened after 80 ms, mouse-leave scheduled a 220 ms
  close, click toggled.

There was no "clicked / pinned open" state, so mouse-leave always won.

## Fix (mandatory for the rebuild)

Add a separate latched/pinned boolean per panel (`sharePinned`, `themePinned`,
Sound `pinned`, Presenter `pinned`), in addition to the open boolean:

1. **Hover opens, never latches.** `onMouseEnter` sets open = true, pinned
   unchanged. `onMouseLeave` schedules a close (200 ms Share/Theme/Sound,
   220 ms Presenter) **only if pinned is false**. If pinned, mouse-leave does
   nothing.
2. **Click latches, never toggles a hover-opened panel closed.**
   - If pinned is already true: set open = false, pinned = false.
   - Otherwise: set open = true, pinned = true, and close all other panels
     (and clear their pinned flags). This holds even if hover had already
     opened the panel.
3. **Selected state.** The trigger button must show its active/selected style
   while its panel is open (latched or hover-opened). Share/Theme already had
   an `active={open}` prop; Sound must add the same active style when open.
4. **Un-latch on external close.** Escape, click-away outside the pill/panel,
   opening another panel, or picking a menu item must clear the pinned flag
   as well as closing the panel. A latched flag must never survive a close
   and change the next open.
5. **Presenter latch reset.** If the parent closes the Presenter menu (another
   panel opened, an item picked), its internal pinned flag must reset when
   `open` becomes false, otherwise the next click would un-latch instead of
   latching.

## Where it was fixed first

- Riseup main deck (`present-v4-d5f97a1a`, local copy, built 2026-11-05):
  `src/components/presentation/navigation/ControllerBar.tsx` (Share/Theme),
  `SoundChip.tsx`, `PresenterMenu.tsx`. Build passed (`npm run build`,
  new main bundle `assets/index-DmqzS2EH.js`). Deploy file:
  `present-v1-panel-latch-patch.tar` (5.6 MB, JS/CSS + entry files only) and
  full `present-v1-full-latch.tar` (114 MB).
- Web-packages copy (`web-packages-v2`, `SeoControllerBar.tsx`): the same
  latch was **already present** in that copy before this fix — its header
  comment states "Click latch: a click never toggles a hover-opened panel
  closed" and implements `hoverPanel` / click-latch for Share, Theme, Sound
  and Presenter. Do not re-implement it there as if it were missing; verify
  it against the rules above instead.

## Acceptance (add to 17, check E8)

- E8a: Hover Share, move mouse away -> panel disappears.
- E8b: Click Share once, move mouse away -> panel stays, button looks selected.
- E8c: Click Share again -> panel disappears, button looks unselected.
- E8d: Repeat E8a–E8c for Theme, Sound and Presenter (hamburger).
- E8e: Click Share (latched), then click Theme -> Share closes, Theme opens
  latched. Only one panel is ever open.
- E8f: Click Share (latched), then click on the slide -> panel closes.
- E8g: Click Share (latched), press Escape -> panel closes.
