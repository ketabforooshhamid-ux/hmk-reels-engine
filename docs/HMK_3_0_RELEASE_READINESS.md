# HMK 3.0 — Release Readiness & Owner Merge Brief (Pre-Merge Audited)

- **Repository:** `ketabforooshhamid-ux/hmk-reels-engine`
- **Development Branch:** `feat/hmk-3.0`
- **Base Branch:** `main` (`7654b63068299747563dfcc9eb9c1e83615643ab` — untouched)
- **Date:** 2026-12-13
- **Merge Status:** **AWAITING OWNER DECISION** (No automatic merge performed; no episodes published)

---

## 1. HMK 3.0 Architecture Delivered on `feat/hmk-3.0`

| Phase | Deliverable | Key Modules / Docs | Commit |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Baseline Audit & Asset Preservation | `docs/HMK_3_0_BASELINE_AUDIT.md` | `0e0e0dbe6429d953ab50f07f85f4e0b65ca57b72` |
| **Phase 0.1** | Reproducible TypeScript Tooling (`strict: true`) | `package.json`, `package-lock.json`, `tsconfig.json` | `63fce930b6928f5bc094d66c3c77b952f3598cfa` |
| **Phase 1** | Global Creative Benchmark & Knowledge Graph | `docs/GLOBAL_MOTION_BENCHMARK.md`, `docs/KNOWLEDGE_TO_VISUAL_SPEC.md`, `src/knowledge/` | `a7f9fe7c07a846c371d0b4acd1c436c69979e61d` |
| **Phase 2** | Flexible Storyboard Intelligence | `docs/HMK_STORYBOARD_SPEC.md`, `src/storyboard/` | `05393a39a625c84212b361c0d5e80cd32ce6b77d` |
| **Phase 3** | Character Acting Upgrade | `docs/HMK_CHARACTER_ACTING_SPEC.md`, `src/acting/`, `HmkActorRigV2.tsx` | `40fedafebe94e4b3911fa71f8232e40ca225fdf8` |
| **Phase 4** | Cinematography, Editing & Sound Narrative | `docs/HMK_CINEMATOGRAPHY_SOUND_SPEC.md`, `src/cinematography/` | `a95bae5ede00bb535b17346daf1ebce61f966fd4` |
| **Phase 5** | 6-Axis Educational, Visual & Technical QA | `docs/HMK_QUALITY_ASSURANCE_SPEC.md`, `docs/HMK_QUALITY_AUDIT_REPORT.md`, `src/qa/` | `4dbd11879219b7669c17879455e49b6899b23048` |
| **Phase 6** | End-to-End Pilot & Regression | `src/PilotHmk3Ep14.tsx`, `scripts/validate_pilot_regression.mjs`, `docs/HMK_3_0_RELEASE_READINESS.md` | `3446ba6f539ff3f26d6351dc2d83f418ea015529` |

---

## 2. Verified Automated Evidence (Executed from Clean State)

- **TypeScript Strict Build (`npm run build`):** `tsc --noEmit` (`strict: true`, zero `skipLibCheck`, zero broad `any`) — **PASS** (exit code `0`, executed live inside `validate_pilot_regression.mjs`).
- **Automated Module Validators:**
  - `node scripts/validate_knowledge.mjs` — **PASS**
  - `node scripts/validate_storyboard.mjs` — **PASS**
  - `node scripts/validate_acting.mjs` — **PASS**
  - `node scripts/validate_phase4.mjs` — **PASS**
  - `node scripts/validate_qa.mjs` — **PASS**
  - `node scripts/validate_pilot_regression.mjs` — **PASS**
- **Legacy Episode Regression (`scripts/qa_gate.py --v3` with real WAV files):**
  - `Reel-Ep8-LoveBombing-60s` (`public/audio/ep08_mix.wav`, `12 cues`): **PASS** (`1` pre-existing non-critical `top: 175px` warning)
  - `Reel-Ep13-ProtestBehavior-60s` (`public/audio/ep13_mix.wav`, `15 cues`): **PASS** (`0` warnings)
  - `Reel-Ep14-PeoplePleasing-60s` (`public/audio/ep14_mix.wav` + `src/ep14_people_pleasing_sfx_cues.json`, `16 cues`): **PASS** (`0` warnings)
  - `Reel-Ep15-FortuneTelling-60s` (`public/audio/ep15_mix.wav`, `22 cues`): **PASS** (`0` warnings)

---

## 3. Real Audio Evidence vs. Synthetic Envelope Separation

- **Real Production Audio (`public/audio/ep14_mix.wav`, used by `Reel-Ep14-PeoplePleasing-60s`):**
  - Verified via `ffprobe` & `ffmpeg ebur128`: `pcm_s16le`, `48000 Hz`, mono, `48.82s`, Integrated Loudness **`-12.7 LUFS`**, LRA `2.1 LU`, True Peak **`-1.0 dBFS`** (within `-16.5..-12.5 LUFS` target).
  - Real 30fps vocal envelope (`src/ep14_people_pleasing_env.json`) + 9 cue-anchored SFX events (`src/ep14_people_pleasing_sfx_cues.json`).
- **Pilot Composition (`src/PilotHmk3Ep14.tsx` / `Pilot-Hmk3-Ep14`):**
  - Currently uses a **synthetic `Math.sin` audio envelope (`syntheticEnvelope`)** and 4 structural timing cues (`PILOT_CUES`) to validate visual/storyboard/acting/cinematography integration.
  - Does **not** yet embed an `<Audio />` track or bind `ep14_people_pleasing_env.json` + `public/audio/ep14_mix.wav`. Promoting `Pilot-Hmk3-Ep14` to a full broadcast MP4 requires wiring the real WAV mix and running a full MP4 render.

---

## 4. Items Still Requiring Human Sign-Off

1. **Human Visual & Motion Review:** Inspect rendered still frames (`/tmp/p6_pilot_f760.png`, `/tmp/p6_pilot_f1320.png`) or a full rendered MP4 of `Pilot-Hmk3-Ep14` for subjective acting/timing quality.
2. **Human Audio Listening Review:** Listen to `public/audio/ep14_mix.wav` (and any future pilot MP4 audio track) for natural Persian prosody and SFX balance.
3. **Owner Merge Decision:** Explicit authorization to merge `feat/hmk-3.0` into `main` (not performed automatically).
