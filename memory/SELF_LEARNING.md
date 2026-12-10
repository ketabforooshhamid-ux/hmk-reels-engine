# Self-Learning Log (Read-Before-Act & Write-After-Learn)

## Verified Production Lessons (Chronological)

### [L-001] Remotion `<Audio>` Headless Fetch Failure
- **Symptom:** `ECONNREFUSED ::1:3000` when rendering large WAV files inside Remotion `<Audio>`.
- **Fix:** Always render video-only in Remotion (`npx remotion render ... raw.mp4 --concurrency=2`), then mux mastered audio (`-15 LUFS`) externally via `ffmpeg -shortest -movflags +faststart`.

### [L-002] RVC `HMK_v2` Silence Glitches & Pathing
- **Symptom:** RMVPE glitches on silence; relative path import errors in `rvc_repo/infer/cli.py`.
- **Fix:** Always pre-gate (`agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB`), run from `rvc_repo/` with `PYTHONPATH=.` and absolute paths.

### [L-003] Zero-Word Mute Test vs. Final Subtitles
- **Mistake:** Omitted Persian subtitles in Episode 2 after passing the Zero-Word Mute Test.
- **Rule:** Mute Test is a *design gate* only. Every final Instagram render MUST mount `<HmkCaptionTrack />` from frame 1 synced to `silencedetect`.

### [L-004] Ep1 (1,401 views) vs. Ep2 (387 views) — Clutter & 10s Window
- **Diagnosis:** Ep2 crowded multiple bright props (steps, door, glass ceiling, ripples) simultaneously, scattering foveal attention away from the actor's heart circle, and lacked subtitles for muted scrollers.
- **Fix (V2.2):** Keep 60%+ dark negative space (`#04060A` / `#070B14`), keep the heart circle as the brightest anchor, lock `0-3s` on Heart+Brow ECU + subtitle, and reveal props sequentially.

### [L-005] Screenshot Audit (`1796905531902.jpeg`) — Subtitle Size & Heart Alignment
- **Diagnosis:** `fontSize: 34` and `bottom: 250px` were too small and collided with Instagram's `hamidhmk.ir` profile row; props at `y=900` landed at the actor's feet instead of the chest (`y=465`). Also triangular coat flaps looked stiff.
- **Fix:** Updated `HmkCaptionTrack.tsx` to `fontSize: 48`, `bottomOffsetPx: 410`; aligned `ReelBreadcrumbingV22_60s.tsx` props/sun/tether to `y=465` and `transformOrigin: "540px 575px"`.

### [L-006] V2.3 Direction — Remove Coat, Blue Depression Palette, Literal Props & Two-Stage 5-5-5
- **Diagnosis (User Feedback):**
  1. The tailored coat / triangular lower silhouette adds subconscious visual heaviness ("چاق شدن و مثلثی بودن"). Keep the **luminous brow + eye-slit head details**, but **remove the coat/clothing** in favor of a sleek, clean minimalist human silhouette.
  2. Expand emotional state design beyond Yellow/Red—specifically design a dedicated **Blue (`آبی`)** visual language for **Depression/Dejection**.
  3. Keep environment/stage styling consistent; fix **Persian RTL `<text>` layout/clipping** inside SVG Editorial Cutaways (`DopamineSlotCutaway` text overflow/overlap).
  4. **Literal Mute-Test Props:** When narration references a concrete mechanism (e.g., "slot machine / قمار"), render the actual **spinning slot machine reels/lever**, not just a static line chart—so the story is 100% clear with zero audio/text.
  5. **Two-Stage 5-5-5 + 3-Camp Execution (No Rushing):** Never skip deep reasoning under heavy production load. Run `5-5-5 + 3-Camp` to generate 3 options, then run `5-5-5 + 3-Camp` *again* to evaluate those 3 options and pick the best before coding/rendering.

### [L-007] Strict Emotional Color Rules & IG Direct Publishing (V2.3 Final)
- **Strict State-Color Rule (User Correction):**
  - **Default (`neutral`):** Actor starts in **empty black void (`#04060A`)** with minimal cool slate rim—NOT yellow and NOT blue.
  - **Yellow (`anxious`):** `#F59E0B` / `#FCD34D` ONLY during **anxiety** (`اضطراب`). (Previously `anxious` was mistakenly set to red `#EF4444`—fixed in `HmkActorRigV2.tsx` and `HmkSceneStageV2.tsx`.)
  - **Red (`angry`):** `#DC2626` / `#FCA5A5` ONLY during **anger** (`خشم`).
  - **Blue (`depressed`):** `#2563EB` / `#60A5FA` ONLY when depicting **depression and deep sadness** (`افسردگی و غم عمیق`).
- **Instagram Publishing Pipeline:** WordPress direct upload from sandbox may hit proxy timeouts on >5 MB files; uploading the `< 7 MB` IG MP4 (`libx264 -crf 24`) to Google Drive (`anyoneWithLink` reader) and passing `https://drive.google.com/uc?export=download&id=<FILE_ID>` to `INSTAGRAM_POST_IG_USER_MEDIA` + `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH` succeeds reliably.
