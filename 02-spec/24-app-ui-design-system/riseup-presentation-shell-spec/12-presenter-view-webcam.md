# 12 — Presenter View and Webcam

## Purpose

Define the separate presenter window and the camera overlay, so a presenter can see
what is next, control the deck, and appear on camera — without those tools leaking
into the audience view.

## 1. Presenter view

- **Open:** Presenter menu → `Presenter view`.
- **URL:** `/presenter`, in a new tab.
- **Header:** `PRESENTER — Riseup-Asia·slide deck` in Riseup; in the rebuild, the
  header must show `PRESENTER` plus the **target deck's own title** — do not copy
  Riseup's title.
- **Contents (verified live):**
  - Elapsed-time timer, with a `Reset timer` button.
  - `Current slide` area.
  - `Previous` / `Next` buttons.
  - Right-hand `NEXT UP` preview of the following slide.
  - `SPEAKER NOTES` panel.
  - Top-right `Close` (X) button.
- **Presenter-view keyboard (from the keyboard map):**
  - `P` — Presenter view.
  - `N` — Toggle slide notes in presenter view.
  - `T` — Start / stop timer in presenter view.
  - In presenter view: `F` fullscreen, `S` show/hide notes, `Esc` exit
    (from the menu label in `11`).
- **Speaker notes content:** out of scope for this shell pack. The panel's existence,
  toggle and layout are in scope; the notes text itself is target-deck content and
  must not be copied from Riseup.

## 2. Presenter-view sync — RESOLVED from code (fix pass 2026-11-04)

**Why the live test opened on the wrong slide:** the presenter window does
NOT read the audience slide from the URL. It starts at slide 1 and only learns
the audience slide when the audience broadcasts state. It sends
`request-state` on mount and retries with backoff 400 / 800 / 1600 / 3200 /
5000 ms, then marks itself `stale` if no state ever arrives. If the audience
tab is not broadcasting (channel closed, different origin/profile, or the
audience was opened after the presenter in a way that missed the heartbeat),
the presenter stays on its last known slide — in the live test, slide 20/26
from an earlier state, not slide 11. This is a **sync failure mode to test
for**, not spec behaviour. The rebuild must implement the protocol below and
must show the sync status visibly, so a stale presenter window can never
masquerade as live.

**Protocol (exact, from `PresenterSyncBridge`, `syncProtocol`, `resilientChannel`, `Presenter.tsx`):**

- Channel: `BroadcastChannel` named `riseup-deck-sync` (same channel name is
  also used for theme broadcast). Protocol version: **2**. If
  `BroadcastChannel` is undefined, sync status is `unsupported` and the
  presenter window shows "BroadcastChannel not supported — this window cannot
  drive the audience deck."
- Audience bridge: channel opened ONCE on mount, kept for the page lifetime;
  mutable state read via refs so the listener never re-binds. Every outbound
  state carries a monotonic `seq` and a `from` client id
  (`audience-<8 random chars>`; presenter ids are `presenter-<8 random chars>`).
  Own echoes (matching `from`) are ignored.
- Messages (all validated by `parseDeckSyncMessage`; malformed, future-version
  (`v > 2`), or unknown payloads return null and are ignored silently, never
  throw): `state { type, v: 2, n: <slide 1..1000>, theme: <string ≤256 chars>, seq: <≥0 integer>, from }`;
  legacy `slide { n, v?, seq?, from? }`; `theme { id, v?, from? }`;
  `nav { v: 2, dir: "next"|"prev"|"jump", n? (jump only), from }`;
  `request-state { v: 2, from }`.
- Audience behaviour: on every slide change, broadcast `state`. Every 5000 ms,
  broadcast `state` as a heartbeat. On `request-state`, broadcast `state`.
  On `nav`, jump (clamped) and then broadcast `state` as an ack — including
  when the nav was a no-op (e.g. Next on the last slide), so the sender's
  retry loop resolves. On channel reopen (bfcache `pageshow` persisted,
  `visibilitychange` → visible, or `online`), re-broadcast state immediately.
  Send failure (wedged channel) → recreate the channel and retry once.
- Presenter behaviour: on mount, open the channel once and start the
  `request-state` retry loop (backoff above). On `state`, drop it if
  `seq < lastSeq` (out-of-order), otherwise set current = clamped `n`, apply
  theme if it is in the registry, set status `live`, clear pending nav.
  On `slide` (legacy), same slide update. On `theme`, apply if in registry.
  On focus, send `request-state` (cheap nudge). Nav from presenter sends
  `nav` and arms a watchdog: if no ack within 600 ms, resend once; after two
  attempts with no ack, clear pending nav and send `request-state`.
  Stale detection: if status was `live` and no inbound state for > 2500 ms,
  set status `stale` and send `request-state`. On channel reopen, clear the
  seq high-water mark (accept the next state regardless of seq), set status
  `connecting`, and restart the initial sync loop.
- Sync statuses (must be shown in the presenter UI): `connecting`, `live`,
  `stale`, `unsupported`. A presenter window showing `stale` or
  `connecting` must not be presented as synced.
- Presenter keys (from `Presenter.tsx`, distinct from the deck map):
  ArrowRight / Space / Enter = next, ArrowLeft / Backspace = prev,
  `R` = manual resync (`request-state`). Timer ticks at 250 ms intervals
  (displayed as HH:MM:SS).
- **Acceptance test that proves sync (mandatory):** open audience on slide N,
  open presenter (must show N within the backoff window and status `live`),
  navigate audience to N+1 (presenter follows within 5 s heartbeat at the
  latest, immediately on the state broadcast), navigate presenter to N+2
  (audience follows, presenter ack clears pending nav), close/reopen the
  presenter (it re-syncs, not stuck on an old slide), and simulate staleness
  (no inbound state > 2500 ms → status `stale` + re-request). A presenter
  that opens on a stale slide with status `live` fails.

## 3. Webcam / camera

- **Button:** `Start camera` (video-camera icon) in the top-right pill.
- **Hover:** no panel (see `05`).
- **Success path (live test still required on a camera device):** live camera preview, permission prompt and
  picture-in-picture layout could **not** be tested in the 2026-11-04 check because
  the test device had no camera. The rebuild must therefore implement and test the
  success path on a device with a camera: permission request, preview placement,
  and how the preview interacts with the slide stage (overlay vs picture-in-picture),
  before claiming camera support.
- **Failure path (verified live):**
  - Clicking Start camera on a device with no camera produced a bottom-centre banner:
    `Camera unavailable — No camera found on this device.` with `Try again` and
    `Dismiss` buttons.
  - After the failure, the pill button briefly became `Camera blocked — retry`
    (red slashed camera icon).
  - After Dismiss, it reverted to `Start camera`.
  - Implement exactly this failure banner and button-state cycle; do not show a
    generic browser error or a blank preview.
- **Camera keyboard — CORRECTED (code `shortcuts.ts` supersedes the dialog
  summary):** `I` — hard toggle camera (acquire ↔ stop tracks);
  `M` — soft minimise ↔ restore (stream stays alive); `P` — enter camera
  fullscreen (auto-acquires); `[` — exit camera fullscreen (plain);
  `]` — cinematic 3-state cycle; `1` — stage-fill toggle (reserved for
  camera, which is why the bare `1` key is reserved and slide-number typing
  starts at `2`); `+` — step size up (S → XL); `−` — step size down (XL → S);
  `F` — auto-frame face tracking (camera on/fullscreen); `O` — toggle
  circle ↔ rectangle frame; `H` — toggle vignette halo. The older dialog
  summary (`C` start/stop, `V` cycle view, `B` background) is superseded by
  this code map — the rebuild's keyboard dialog must use the code map.
  Camera-fullscreen nav: `→` / `↓` / Enter / Space = next,
  `←` = previous / undo, PageUp/PageDown = prev/next.
  - **Camera fullscreen:** `↓` / Enter / Space = next slide while camera is
    fullscreen; `↑` = previous slide while camera is fullscreen.
  - Individual camera keys were not tested live (no camera) — implement the code map in §3 and test them on a camera device.
- **Webcam cinematic exit sound:** leaving camera fullscreen plays a synthesised
  whoosh. In the rebuild this whoosh must obey the unified mute/volume (§`08` §5)
  and reduced motion (§`09` §6), not a separate mute.
- **Camera status panel (resolved from code, `PresenterWebcamStatusPanel`):**
  it renders ONLY in two phases, and is null otherwise — do not render it
  permanently. Position: fixed, left 50%, bottom 96 px, translateX(-50%),
  `z-index` 70, max-width 460 px, width `calc(100% - 48px)`, padding 14×16 px,
  radius 16 px, blur 14 px, shadow, `role="status"`, `aria-live="polite"`.
  Phase `requesting`: spinner icon, title `Waiting for camera permission…`,
  body "Check your browser for a permission prompt at the address bar. Allow
  camera access to start the presenter overlay." Phase `denied`: shield icon,
  title `Camera unavailable`, body = the error string (or "Could not start the
  camera."), buttons `Try again` (accent) and Dismiss (close). This is the
  exact surface behind the live "Camera unavailable" banner; the live banner's
  wording "No camera found on this device." is the error string for the
  no-device case.
- **Camera phases and button labels (resolved from code,
  `PresenterWebcamButton` / `types.ts`):** phases are `off`, `requesting`,
  `on`, `tray`, `fullscreen`, `stage`, `denied`. Button labels: off →
  `Start camera` (accent pulse, idle); requesting → `Requesting camera…`
  (spinning loader); on → `Hide camera` (accent ring, accent/20 bg); tray →
  `Restore camera`; fullscreen/stage → `Camera active`; denied →
  `Camera blocked — retry` (destructive ring/bg, VideoOff icon). The overlay
  itself (when on/tray/fullscreen/stage) is a draggable, resizable video
  surface anchored in `.webcam-stage-anchor` (`data-webcam-surface`), default
  position x = 1920 − 320 − 32, y = 32 (stage coordinates), size steps
  S 240×135, M 320×180, L 480×270, XL 720×405, free-resize range 160–960 px
  wide, halo padding 28 px, minimised size 96 px, tray size 40 px. Circle vs
  rectangle frame, vignette halo, autoframe, and minimised state are part of
  the overlay — implement them as overlay options, not as separate windows.
  **Live preview remains NOT TESTED on a camera device** (no camera in the
  2026-11-04 test environment); the phases, labels, sizes, and status panel
  above are now specified from code, and the rebuild must still test the
  success path on a real camera device before claiming camera support.

## 4. What the web-packages web flow has instead

- **No webcam button, no presenter view, no camera keyboard in the web flow route.**
  The repo does contain webcam components for its other routes, so again the gap is
  wiring/route, not file absence (see `16`).
- The rebuild must wire both presenter view (with the sync contract in §2) and the
  camera button (with the failure banner in §3) into the web flow, and must test
  camera success on a camera device before claiming it works.

## Acceptance pointers

See `17-acceptance-tests.md` checks L1–L8 (presenter view contents, timer, notes,
sync, camera failure banner, camera keys on a camera device, whoosh mute).
