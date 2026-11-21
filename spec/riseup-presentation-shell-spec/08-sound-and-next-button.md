# 08 — Sound and the Next-Button Sound

## Purpose

Define every sound the deck can make, one unified mute/volume control for all of them,
and — as a **new requirement** — a distinct, short next-button sound.

## 1. Sound panel (verified live)

- **Trigger:** Sound settings (speaker icon) in the top-right pill (hover/click).
- **Panel heading:** `Sound`.
- **Controls (corrected from code, `SoundChip.tsx`):**
  - Volume slider, shown as a percentage — 100% on arrival (default volume 100,
    `riseup.soundVolume`, integer 0–100, clamped).
  - A mute toggle button (speaker / muted speaker icon) plus **five preset
    buttons: `0%`, `30%`, `50%`, `80%`, `100%`**. Setting a preset to 0% sets muted;
    setting any preset above 0% unmutes; moving the slider above 0% unmutes;
    moving it to 0% mutes. The earlier draft's "Mute / 50% / 100% only" list was
    incomplete and is superseded by this code list.
  - Panel geometry: popover portaled to `<body>` (so the pill's `overflow:hidden`
    cannot clip it), width 240 px, gap 12 px below the trigger button, clamped to
    8 px from the viewport edges, repositioned on resize/scroll, `z-index 100`.
    Hover close delay 200 ms (mouse-leave schedules close, mouse-enter cancels).
    Icon: muted → VolumeX; volume < 50 → Volume1; otherwise Volume2. When muted,
    the trigger button itself uses accent background / accent-foreground text.
  - **Test sound button (NEW for the rebuild, not in Riseup code):** no
    `Test sound` control exists in Riseup's `SoundChip.tsx` — a live report of
    one does not match code and must not be presented as shipped behaviour.
    The rebuild ADDS it, below the presets, labelled `Test sound (preview)`.
    It plays exactly the Next-button sound (§6) once, at the current volume,
    **bypassing mute for that one preview only**, and is labelled as a preview
    so a muted user is not confused. It must never be used as the mute control.
- **Mute behaviour (panel):** clicking `Mute` sets the panel to `Muted`, volume 0%,
  and changes the icon to a muted speaker. Clicking `100%` restores 100% and the
  normal speaker icon.
- **Test sound (resolved):** see controls above — added for the rebuild, plays
  the Next sound once, bypasses mute for that preview only, labelled as a preview.

## 2. Existing sound inventory (Riseup assets)

Files in `public/sounds/` and their shipped defaults:

| Sound | File | Default volume | Notes |
|---|---|---|---|
| `whoosh` | `fade_swoosh_v4.mp3` (7,819 B) | 0.54 | Attack 0.06 s, release 0.12 s, ducks previous |
| `click` | `click.mp3` (79,481 B) | 0.18 | Attack 0.005 s, release 0.06 s, does not duck |
| `fadeClick` | `click.mp3` (same file) | 0.09 | Attack 0.05 s, release 0.18 s |
| `zoom` | `zoom.mp3` (114,937 B) | 0.55 | Attack 0.04 s, release 0.18 s, ducks previous |
| `fadeZoom` | `fade_zoom.mp3` (27,742 B) | 0.40 | Attack 0.04 s, release 0.20 s, ducks previous |
| `pop` | procedural, no MP3 | 0.45 at call | Sine oscillator sweeping 380 → 640 Hz exponentially over 0.12 s, exponential decay |
| — | `fade_swoosh_v3.mp3` (6,730 B) | — | Superseded asset, referenced by **no** code. Do not use it; do not ship it as a live sound. |

Playback is via WebAudio with an HTMLAudio fallback, plus procedural synths as
fallbacks/accents (e.g. a 1200 Hz square oscillator for 0.06 s only when the click
MP3 fails to load). Asset base URL is root-absolute under the app base
(`<base>/sounds`), so it stays portable to subfolder exports.

## 3. When sounds play (Riseup, as shipped)

1. **Navigation:** a soft click when a slide change is funnelled through the engine,
   and a whoosh when the slide index actually changes.
2. **Hover:** one live slide type plays a quiet whoosh on pointer-enter of its
   pillars. This is slide-content sound, not shell sound — the shell spec does not
   require hover sounds on chrome. Do not add hover sounds to pill buttons, dots or
   cards unless the target project explicitly requires them.
3. **Webcam cinematic exit:** leaving camera fullscreen plays a synthesised whoosh
   (see `12`).

There is **no background music, no narration audio, and no per-slide sound design**
beyond the above. Do not add music.

## 4. THE PROBLEM TO FIX — two mute systems (do not copy blindly)

Riseup shipped **two independent sound subsystems that do not share state**:

| | A. `slideSound` engine | B. `soundMute` store + webcam synth |
|---|---|---|
| Code | `src/lib/sound.ts` | `src/lib/soundMute.ts`, `src/webcam/sound.ts` |
| Sounds | Nav click, slide whoosh, hover whooshes | Webcam cinematic-exit whoosh only |
| Mute key | `localStorage['slide-sound-muted']` (`'1'`/`'0'`) | `localStorage['riseup.soundMuted']` (`'1'`/`'0'`) |
| Mute control | Keyboard `m` (in the engine's key map; note: the shipped engine's `m` handling is via the slideSound mute, see §5 fix) | Sound chip button / slider / presets |
| Volume | Per-asset defaults + per-call override; master gain fixed at 1 | `localStorage['riseup.soundVolume']`, integer 0–100, default 100 |
| Reduced motion | No effect | Silences the webcam whoosh |

**Consequence as shipped:** the controller's Sound chip (volume slider, presets,
mute) affects **only the webcam whoosh**. The deck's navigation click/whoosh obey
only the `m`-key mute. Neither system reads the other's keys. Live test note: audio
was reported on a move made while muted, so whether Mute silences navigation sound
is **NOT CONFIRMED** from that test — which is exactly why the rebuild must fix it.

## 5. NEW REQUIREMENT — one unified mute/volume (mandatory for the rebuild)

The rebuild must implement **one** sound state, replacing both systems:

- **One mute flag** and **one volume (0–100, default 100)** that control *all* deck
  sounds: navigation click/whoosh, next/prev sounds (§6), hover sounds if any, and
  webcam whoosh.
- **One panel** (the Sound panel in §1) and **one keyboard mute** (`m`) that both
  read and write the same flag. Pressing `m` must update the panel; changing the
  panel must change what `m` toggles.
- **One storage contract**, documented in the target project (do not present the two
  old Riseup keys as the new contract; migrate or replace them explicitly).
- **Reduced motion** silences whooshes and flattens motion (see `09`). It must apply
  to all whooshes, not only the webcam one.
- **Background tabs are silent:** playback guards, in order, are: muted → SSR →
  `document.hidden` → audio not unlocked (see §7) → return silently.
- **Volume ceiling:** no sound may exceed the panel volume scaled by its asset
  default. The panel volume is the master; asset defaults are relative, not absolute.

## 6. NEW REQUIREMENT — Next-button sound and Prev sound

Define, implement and test these as first-class shell sounds:

**Next-button sound:**

- **Trigger:** every forward navigation that the user initiates via the pill Next
  button, ArrowRight/Space/Enter/PageDown, dot/outline/overview jump forward, or
  swipe forward. It must also play on a forward jump from the presenter view.
- **Composition:** click + whoosh in the same family as the existing assets —
  a short click (as `click`, ≤ 0.18) followed immediately by a short whoosh (as
  `whoosh`, ≤ 0.54), total duration **under 0.5 s**.
- **Character:** quiet, crisp, forward-moving. It must be audible at 100% volume in a
  quiet room and unobtrusive at 50%. It must not be a musical sting, a voice, or a
  long sweep.
- **Ducking:** it ducks any previous sound (like `whoosh`), so rapid Next presses do
  not stack overlapping whooshes.
- **Mute/volume:** obeys the unified mute/volume in §5, the background-tab silence
  rule, and the reduced-motion rule (silenced when reduced motion is on, unless the
  target project explicitly documents an exception — recommended: no exception).
- **Test sound:** the panel's Test sound button plays exactly this next-button sound
  (see §1).

**Prev sound:**

- Recognisably **different** from the Next sound but in the same family and under the
  same volume ceiling — for example a softer click with a shorter, lower whoosh, or
  the same click with a reversed/shortened whoosh. The exact waveform is a
  target-project decision, but the difference must be perceivable in an A/B test:
  a listener must be able to tell forward from backward without looking.
- Same triggers (mirrored), same mute/volume/background/reduced-motion rules,
  same < 0.5 s ceiling, same ducking.

**What must not happen:**

- No sound on a navigation that did not actually change the slide (e.g. Next on the
  last slide, Previous on slide 1, or a jump to the current slide).
- No double sound (click from one system + whoosh from another, or panel + engine
  both firing). One navigation = one next/prev sound.
- No sound before the user has interacted (see §7).

## 7. Audio unlock

- Audio must be unlocked by a user gesture before any sound plays (the engine's
  "not unlocked" guard). Sounds requested before unlock return silently; they must
  not queue up and burst on first click.
- Unlock on first pointer/keyboard interaction with the deck. Document the unlock
  event in the target project.

## 8. What the web-packages web flow has instead

- **No sound chip, no sound panel, no navigation sound wiring in the web flow route.**
  The repo does contain the same `public/sounds/` files and a `SoundChip` component
  for its other routes, so the gap is wiring/route, not asset absence (see `16`).
- The rebuild must wire the unified sound system (§5) and the new next/prev sounds
  (§6) into the web flow, with the Sound panel in the pill.

## Acceptance pointers

See `17-acceptance-tests.md` checks H1–H11 (panel presets, unified mute, next vs prev
distinction, < 0.5 s, ducking, background-tab silence, test sound, no sound on
no-op navigation).
