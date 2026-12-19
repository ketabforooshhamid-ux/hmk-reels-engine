# HMK Reels Engine (V4)

Clean, **JSON-driven 2D editorial Reels engine** for `hamidhmk.ir` with an articulated male + female skeletal cast, native Persian `Iapetus → RVC HMK_v3` voiceover, `ffprobe`-backed QA, and **strictly Trial-Only** Instagram publishing.

## Quick Start
- Add a new episode JSON in `episodes/` following `src/v4/schema.ts`.
- Validate rules + rendered MP4:
  ```bash
  python3 scripts/qa_gate_v4.py episodes/kw-003-stonewalling.json [rendered.mp4]
  ```
- Typecheck V4 app:
  ```bash
  npx tsc -p tsconfig.v4.json --noEmit
  ```
- Render via GitHub Actions: `.github/workflows/hmk-v4-editorial.yml` (`composition_id: HmkV4-StoryTemplate`).
- Convert voiceover via GitHub Actions: `.github/workflows/hmk-rvc-single.yml` (`Iapetus fa-IR` → `RVC HMK_v3`).
- Publish **strictly as a true Trial Reel** (`trial_params: {"graduation_strategy": "MANUAL"}`): `scripts/publish_trial_reel.py`.

## Active Branches
- `main` & `ig-hamidhmk.ir` (kept in lockstep).
- Legacy V2/V3/3D experiments are archived in `hmk-reels-archive-old-versions-and-tests`.

## Architecture
See [`docs/V4_APP_ARCHITECTURE.md`](docs/V4_APP_ARCHITECTURE.md).
