# Self-Learning Log (Read-Before-Act & Write-After-Learn)

## Verified Production Lessons (Chronological)

### [L-001] Remotion `<Audio>` Headless Fetch Failure
- **Symptom:** `ECONNREFUSED ::1:3000` when rendering large WAV files inside Remotion `<Audio>`.
- **Fix:** Always render video-only in Remotion (`npx remotion render ... raw.mp4`), then mux mastered audio (`-15 LUFS`) externally via `ffmpeg -shortest -movflags +faststart`.

### [L-002] RVC `HMK_v2` Silence Glitches & Pathing
- **Symptom:** RMVPE glitches on silence; relative path import errors in `rvc_repo/infer/cli.py`.
- **Fix:** Always pre-gate (`agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB`), run from `rvc_repo/` with `PYTHONPATH=.` and absolute paths.

### [L-003] Zero-Word Mute Test vs. Final Subtitles
- **Mistake:** Omitted Persian subtitles in Episode 2 after passing the Zero-Word Mute Test.
- **Rule:** Mute Test is a *design gate* only. Every final Instagram render MUST mount `<HmkCaptionTrack />` from frame 1 synced to `silencedetect`.

### [L-004] Ep1 (1,300 views) vs. Ep2 (300 views) — Clutter & 10s Window
- **Diagnosis:** Ep2 crowded multiple bright props (steps, door, glass ceiling, ripples) simultaneously, scattering foveal attention away from the actor's heart circle, and lacked subtitles for muted scrollers.
- **Fix (V2.2):** Keep 60%+ dark negative space (`#070B14`), keep the heart circle as the brightest anchor, lock `0-3s` on Heart+Brow ECU + subtitle, and reveal props sequentially.

### [L-005] Screenshot Audit (`1796905531902.jpeg`) — Subtitle Size & Heart Alignment
- **Diagnosis:** `fontSize: 34` and `bottom: 250px` were too small and collided with Instagram's `hamidhmk.ir` profile row; props at `y=900` landed at the actor's feet instead of the chest (`y=465`). Also triangular coat flaps looked stiff.
- **Fix:** Updated `HmkCaptionTrack.tsx` to `fontSize: 48`, `bottomOffsetPx: 410`; smoothed coat hem tails in `HmkActorRigV2.tsx`; aligned `ReelBreadcrumbingV22_60s.tsx` props/sun/tether to `y=465` and `transformOrigin: "540px 610px"`.
