# HMK 3.0 — Cinematography, Editing & Sound Narrative Specification (Phase 4)

- **Project:** `hmk-reels-engine` (`hamidhmk.ir`)
- **Phase:** Phase 4 — Cinematography, Editing & Sound Narrative
- **Status:** Active Specification
- **Compatibility:** Preserves `HmkSceneStageV2`, `NARRATIVE_CAMERA`, `HmkCaptionTrack`, `HmkKineticTypeV2`, `scripts/sfx_engine.py`, `scripts/qa_gate.py`, Phase 2 `StoryboardPlan`, and Phase 3 `ActingTimelineClip`.

---

## 1. Core Principles

1. **V3.1 Visual & Camera Discipline:** Never introduce sudden camera zooms or jarring cuts on the character (`cameraMode="gentle_drift"` remains the default for narrative reels). Camera motion serves psychological state: subtle drift, depth-of-field backdrop blur, and breathing vignette.
2. **Cue-Anchored Zero-Lag Editing:** Visual beats, kinetic callouts, and transition markers anchor to `CAPTION_CUES` with a **4–6 frame pre-cue lead** (`0.13s–0.20s` at `30fps`) so visual emphasis arrives slightly ahead of spoken transients.
3. **Sound Narrative & Silence Drops:** Sound is structured as a three-layer narrative arc:
   - **Sub-bass void bed** with intentional **silence drops** (`0.35s–0.65s`) before key emotional reveals or therapeutic rescuer questions.
   - **Dynamic heartbeat BPM curve** (`54–92 BPM`) synchronized to scene emotion (`anxious`/`angry` accelerates; `clarity`/`calming` decelerates).
   - **Cue-anchored Foley** (`ui_tick`, `typing_dots`, `lock_click`, `whoosh`, `clarity_chime`) compatible with `scripts/sfx_engine.py`.
4. **Seamless CTA-to-Hook Loop:** The final editorial beat bridges brightness, heart glow, and framing back toward frame `0` so Instagram Reels loops seamlessly.

---

## 2. Module Architecture (`src/cinematography/`)

- `src/cinematography/types.ts`: Zod schemas and TypeScript types for `FramingProfile`, `EditorialBeat`, `TransitionSpec`, `SoundNarrativeEvent`, `SoundNarrativePlan`, and `CinematographyBundle`.
- `src/cinematography/cameraGrammar.ts`: Maps `ShotSize` + `HmkEmotion` to `FramingProfile` and compiles `StoryboardPlan` into `CameraCut[]` (`HmkSceneStageV2`-compatible) with smooth frame-level evaluation.
- `src/cinematography/editingRhythm.ts`: Computes `EditorialBeat[]`, transition specs, pre-cue lead frames, and loop-bridge continuity from `StoryboardPlan` and `CaptionCue[]`.
- `src/cinematography/soundNarrative.ts`: Compiles `SoundNarrativePlan` (directly exportable to `scripts/sfx_engine.py` JSON format) with heartbeat BPM arcs, silence drops, and gain-safe cue-anchored SFX.
- `src/cinematography/index.ts`: Unified `compileCinematographyBundle(plan, cues)` entry point and exports.

---

## 3. Acceptance Gates

1. `npm run build` (`tsc --noEmit`, `strict: true`, zero `skipLibCheck` / `any`) passes with exit code `0`.
2. `node scripts/validate_phase4.mjs` passes all schema, camera smoothness, editorial pre-cue lead, sound-narrative `cueIndex` bounds, and `ep14StoryboardPlan` integration checks.
3. `Test-Phase4-Cinematography-Showcase` renders cleanly and passes visual inspection.
4. Existing episode regression (`Reel-Ep14-PeoplePleasing-60s` + `scripts/qa_gate.py --v3`) passes with `0` warnings/failures.
