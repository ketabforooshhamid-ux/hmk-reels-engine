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

### [L-004] Ep1 (1,438 views) vs. Ep2 (464 views) — Clutter & 10s Window
- **Diagnosis:** Ep2 crowded multiple bright props simultaneously, scattering foveal attention away from the heart circle, and lacked subtitles for muted scrollers.
- **Fix (V2.2):** Keep 60%+ dark negative space, keep the heart circle as the brightest anchor, lock `0-3s` on Heart+Brow ECU + subtitle, and reveal props sequentially.

### [L-005] Screenshot Audit (`1796905531902.jpeg`) — Subtitle Size & Heart Alignment
- **Diagnosis:** `fontSize: 34` and `bottom: 250px` were too small and collided with Instagram's `hamidhmk.ir` profile row; props at `y=900` landed at the actor's feet instead of the chest (`y=465`).
- **Fix:** Updated `HmkCaptionTrack.tsx` to `fontSize: 48`, `bottomOffsetPx: 410`; aligned props/sun/tether to `y=465` and `transformOrigin: "540px 575px"`.

### [L-006] V2.3 Direction — Remove Coat, Blue Depression Palette, Literal Props & Two-Stage 5-5-5
- **Diagnosis:** Coat added subconscious heaviness; needed sleek silhouette with luminous brow + slim eyes, Blue depression state, RTL HTML/Flex Cutaways, literal animated props, and Two-Stage `5-5-5 + 3-Camp`.

### [L-007] Strict Emotional Color Rules & IG Direct Publishing
- **Rule:** `neutral` = Empty black void (`#04060A`), `anxious` = Yellow (`#F59E0B`), `angry` = Red (`#DC2626`), `depressed` = Blue (`#2563EB`, ONLY depression/deep sadness).

### [L-008] Cross-Agent Audit (`ep04` Failure) — Enforce Executable Pipeline & Restore Compass Atmosphere
- **Symptom (Audit of `reel_ghosting_v23_60s_ig.mp4` built by another session):**
  1. **Audio Failure:** External agent bypassed `Charon + RVC HMK_v2`, producing an Indian-accent non-HMK TTS voiceover.
  2. **Visual & Rig Failure:** Old/broken face rendered as a wide white mouth box; `anxious` rendered red instead of yellow; `depressed` rendered purple; vertical dashed red line + circle above head looked like a noose; 0-3s hook was cluttered.
  3. **Atmosphere Regression:** Removing `compass_base.jpg` completely flattened Ep3 & Ep4 into dead black without Ep1's cosmic compass + top-right volumetric spotlight.
- **Permanent Fix:**
  1. Created `public/compass_atmosphere_v23.jpg` (zero human silhouettes) and mounted it in `HmkSceneStageV2.tsx` to restore Ep1's atmospheric depth.
  2. Locked the **One Executable Pipeline** in repo (`scripts/voiceover_pipeline.py`, `scripts/render_and_qa.sh`, `memory/EPISODES_REGISTRY.json`) so every agent runs the exact same RVC `HMK_v2` + `-15 LUFS` + 5-frame Visual QA Gate before upload.

## [L-009] 2026-12-10 — V1 + V2.3 Visual Fusion & Pipeline Asset Lock
- **Context:** Hamid compared V2.3 against V1 (`MvpStageTest12s.tsx` / `HmkSceneStage.tsx` / `HmkKineticType.tsx`) and requested keeping V1's 3D orbital compass depth (`assets/compass_base.jpg`), overhead `conic-gradient` volumetric light cone, glowing dust particles, and signature `HmkKineticCallout` glassmorphic right-accent box (`rgba(9,13,22,0.64)`, `borderRight: 5px solid`, `54px` title + `30px` subtitle) alongside V2.3's coatless actor, strict state colors (`anxious`=Yellow, `angry`=Red, `depressed`=Blue, `neutral`=dark), and `HmkCaptionTrack` (`48px`, `bottom: 410px`).
- **Fixes Applied:**
  1. Fused V1 `compass_base.jpg` + `conic-gradient` cone + dust glow into `src/HmkSceneStageV2.tsx` and fixed `anxious` floor ripple & particles to Yellow (`#F59E0B` / `#FCD34D`) instead of Red.
  2. Ported `HmkKineticCallout` and `HmkHookBanner` into `src/HmkKineticTypeV2.tsx`.
  3. Fixed `HmkCaptionTrack.tsx` default `fontFamily` to `'VazirmatnLocal'` (preventing Tahoma fallback) and aligned its glassmorphic right-accent style.
  4. Added `scripts/preflight_check.sh` and committed `public/assets/compass_base.jpg` + `public/compass_atmosphere_v23.jpg` directly to GitHub `main`.

## [L-010] 2026-12-11 — Actor Illusion-of-Life Upgrade & Final Color Palette Lock
- **Context:** Hamid decided to pause episode production briefly to invest in the foundational Actor Rig & Illusion of Life (`HmkActorRigV2.tsx`) and confirmed the final color rule: `anxious` = Red (`#EF4444`), `clarity`/`explaining` = Yellow/Gold (`#FBBF24`), `depressed` = Blue (`#2563EB`) with dimmed hollow heart (`heartGlow: 0.15`), `neutral` = dark void.
- **Upgrades Applied:**
  1. Added `illusionCurve` (anticipation wind-up + overshoot + settle), natural eye blinks, dynamic gaze shifts, live conversational arm/forearm wave during `explaining`, deep downcast spine (`28deg`) + bowed head (`34deg`) for `depressed`, and dynamic orbital symbol contraction (`0.62`) vs expansion (`1.34`).
  2. Synchronized `HmkSceneStageV2.tsx` lighting/particles with the confirmed Red-anxiety / Yellow-clarity / Blue-depressed palette.
  3. Built and visually verified `Test-Actor-Acting-12s` (`test_actor_acting_12s.mp4`) across all 5 states before proceeding to Ep4 `5-5-5 + 3` choreography.

## [L-011] 2026-12-11 — Fast Boot Rule (Fixing Stateless Bot Stalls) & Narrative Camera Grammar
- **Diagnosis (Stateless Bot Stall):** A stateless Gemini session entering the GitHub repo got stuck in thinking/reading loops because `BOOT_AND_HANDOFF.md` previously instructed reading 9+ files sequentially over GitHub API before starting, plus unbounded `5-5-5` reasoning.
- **Permanent Fixes:**
  1. Replaced 9-file API boot with **1-command Fast Boot** (`git clone --depth 1 ... && bash scripts/preflight_check.sh`) + reading only `BOOT_AND_HANDOFF.md` and `EPISODES_REGISTRY.json`, plus time-boxed `5-5-5 + 3`.
  2. Added `NARRATIVE_CAMERA` presets (`hookLock`, `downcastWeight`, `claustrophobicPressure`, `explainingPan`, `clarityRelease`) to `HmkSceneStageV2.tsx` so camera angles and zooms always follow the narrative beat.

## [L-012] 2026-12-11 — V2.5–V2.7 Upgrades (Candle-Yellow Heart, SFX Engine, Environmental Lighting & Auto-QA Factory)
- **Context:** After publishing Ep4 (`Reel-Ghosting-V24-60s`), Hamid paused Ep5 briefly to upgrade the core engine before recording a fresh `HMK_v3` voice sample once his voice recovers.
- **Permanent Upgrades Implemented:**
  1. **V2.5 Voice-Reactive Acting & Gaze:** `voiceover_pipeline.py` extracts 30fps smoothed RMS `audio_envelope.json`, driving hand articulation, vocal head nods, heartbeat resonance, and active caption word scale/glow (`HmkCaptionTrack.tsx`), plus interactive pupil tracking (`gazeX/Y`) and leg weight transfer (`weightShiftX`).
  2. **V2.6 Candle-Yellow Heart Hook & Environmental Lighting:** Replaced flat silver-white `neutral` heart with warm candle-yellow (`#F59E0B` / `#FEF08A` core) and organic multi-wave candle flicker (`کم‌سو و پر‌سو شدن شمعی`) that reflects onto the stage floor pool, 3D compass rings, volumetric cone, and breathing mood vignette (`HmkSceneStageV2.tsx`). Added `overShoulderProp` and `lowAngleRelease` camera presets with depth parallax.
  3. **V2.6 Procedural SFX & Smart Ducking (`scripts/sfx_engine.py`):** Synthesizes dark void bed (`-29 dB`), mood-driven heartbeat (`58–115 BPM`), Foley/whoosh events, and dramatic `silence_drop` pauses with vocal-envelope `-5 dB` smart ducking and vocal-band EQ carve (`-14 LUFS`).
  4. **V2.7 Factory & Mechanical QA (`scripts/scaffold_episode.py`, `scripts/qa_gate.py`):** 10-second episode scaffolding + `<2s` static/Safe-Zone/LUFS QA gate integrated as Step `[0/4]` in `scripts/render_and_qa.sh`.

## [L-013] 2026-12-11 — Ep5 Voice Delivery Note ("بود" Only)
- **Context:** After publishing Ep5 (`Reel-Ep5-GhostingPart2-60s`), Hamid clarified that `silenceremove` and sentence pauses were natural and good (keep them as-is). The only issue was in TTS voiceover reading of **«بود»** (`bud`), which rushed too quickly into adjacent words in Ep5 compared to Ep3/Ep4.
- **Action Rule for Ep6+:**
  1. Keep current `silenceremove` pacing untouched.
  2. During TTS audio check, specifically listen for **«بود»** (and adjacent word transitions) so it is articulated cleanly without rushing into the previous/next word.

## [L-014] 2026-12-11 — V2.8 Upgrades (Storytelling Matrix, Dyadic Ghost Silhouette, Tactile Props & Brand Hook Signature)
- **Context:** Before starting Ep6, Hamid approved combining Option 2 (Storytelling Skill Matrix) and Option 1 (unique visual/physical upgrades).
- **Permanent Upgrades Implemented & Visually Verified (`Test-V28-DyadicStage`):**
  1. **Dyadic Ghost Silhouette (`src/HmkGhostSilhouette.tsx`):** Faceless, low-luminance secondary presence (`opacity <= 0.65`) for relational episodes without stealing focus from the primary actor's heart.
  2. **Tactile Physics Props (`src/HmkTactileProps.tsx`):** `TactileHeartTether` (living bezier thread that tightens under anxiety and snaps with spring recoil) and `TactileBreadcrumbPool` (warm flickering amber lure on the stage floor).
  3. **Brand Hook Signature (`src/HmkSceneStageV2.tsx`):** `0–2.5s` subtle compass iris alignment (`14deg -> 0deg`) with soft rim shimmer.
  4. **V2.8 Storytelling Matrix (`DIRECTOR_PROTOCOL.md` & `BOOT_AND_HANDOFF.md`):** Formalized `Illusion of Story`, `Mirror Confession`, `Sunk Cost Trap`, `Fundamental Attribution Error`, and `Peak-End Rule + Inversion`, plus HUD-outside-camera rule and `بود` articulation QA.

## V2.9 Technical Stabilization (Ep6 Post-Mortem)
- **Voice Consistency:** `scripts/voiceover_pipeline.py` MUST run full post-RVC mastering (`agate=-40dB`, `highpass=f=85`, `lowpass=f=12000`, `loudnorm=I=-16`)—never skip the EQ/gate filters.
- **Cross-Account Reproducibility:** `Fish Audio` is deprecated. `scripts/preflight_check.sh` verifies `HMK_v2.pth`/`.index` and `rvc_repo`/`rvc_infer_env` across both `./` and `../`.
- **Cue-Anchored SFX:** Never hand-type approximate `sec` values in `sfx_cues.json`. Use `"cueIndex"` + `"anchor"` (`start`/`end`/`mid`) resolved against `CAPTION_CUES` via `sfx_engine.py --tsx-file` and validated by `qa_gate.py --sfx-cues`.
- **Exact Heart Coordinates & Prop Kit:** Use `getActorHeartPosition()` from `HmkActorRigV2.tsx` for `TactileHeartTether` instead of hardcoded `fromX/fromY`. Use `HmkTactileProps.tsx` (`TactileQueueBadge`, `TactileHourglassBadge`, `TactileReadReceiptBadge`, `TactileBoundaryWall`, `TactileBreadcrumbPool`).
- **Render Performance:** Avoid per-frame CSS `backdropFilter: blur(...)` and full-screen `filter: blur(...)` in `HmkCaptionTrack.tsx`, `HmkSceneStageV2.tsx`, and `HmkGhostSilhouette.tsx` (~35% faster renders on 2-core VMs).

### [L-015] 2026-12-12 — Actor Center-Circle Anchor & Non-Overlapping HUD Rule
- **Diagnosis (Friction Maxxing Screenshot Audit):** Actor at `y: 1020` floated above the stage's center floor circle, and upper-left UI cards (`اسکرولِ بی‌انتها` + `آرامش یا خلأ؟`) overlapped the actor's head and chest.
- **Mandatory Rule for All Future Reels:**
  1. **Center Floor Circle Anchor:** The primary actor MUST stand squarely in the center floor circle (ground/ring anchor on stage) as the visual focal point.
  2. **Perimeter HUD Placement:** All motion-graphic props, kinetic callouts, and charts MUST be arranged around the actor's perimeter (top/sides within IG safe zones `x: 60..880`, `y: 230..1430`) and NEVER overlap the actor's head, brow, or heart/torso.
