# HMK Reels Engine V4 — Parallel Checkpoint

- **Repo:** `ketabforooshhamid-ux/hmk-reels-engine`
- **Branch:** `main`
- **Verified Baseline HEAD:** `24197d1ff1b48cf622c3e3b101a62d4b60e3e2fc` ([commit](https://github.com/ketabforooshhamid-ux/hmk-reels-engine/commit/24197d1ff1b48cf622c3e3b101a62d4b60e3e2fc))
- **Package:** `hmk-reels-engine` v`4.1.0` (`main`: `src/v4/index.ts`, build: `tsc -p tsconfig.v4.json --noEmit`)
- **Snapshot Date:** `2026-12-19`

## 1. Verified Directory Snapshot (`main`)

### `src/v4/`
- `HyperIndependenceReel.tsx`
- `RiggedHeroV4.tsx`
- `StoryTemplateV4.tsx`
- `V4Root.tsx`
- `VisualMetaphorReel.tsx`
- `index.ts`
- `palette.ts`
- `schema.ts`
- `brain/hamid_voice_lexicon.json`
- `brain/motion_and_taste_rules.json`
- `brain/story_patterns.json`
- `data/episode_spec_schema.json`
- `components/` (`motionTokens.ts`, `DepthCardV4.tsx`, `KineticStatPopup.tsx`, `SubtitleRhythm.tsx`, `index.ts`)

### `scripts/`
- `auto_keyword_pipeline.py`
- `bootstrap_rvc.sh`
- `gemini_key_pool.py`
- `hmk_app.py`
- `pronunciation_map.json`
- `publish_trial_reel.py`
- `qa_gate_v4.py`

## 2. Strict 3-Track Zero-Conflict Ownership Table

| Track | Owner | Owned Paths / Scope | Boundaries (DO NOT Touch) | Status | Last Commit SHA |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Track A** | Command / Integration (This Chat) | `docs/V4_PARALLEL_CHECKPOINT.md`, episode JSON configs, art-direction upgrade (`RiggedHeroV4.tsx`, `StoryTemplateV4.tsx`), final PR/merge review | Do not edit `src/v4/components/` or local render scripts | DONE (Art-Dir) | `181f45f1ea85221dc7bc8747127f60150a1efbf6` |
| **Track B** | Parallel Gemini Agent (Motion Graphics UI) | Exclusively `src/v4/components/` (kinetic stat/chart popups, spring easing tokens, glass/linen depth cards, subtitle pacing rhythm) | Zero hardcoded strings, strict RTL Persian typography, NO touching render scripts, workflows, or audio pipelines | DONE | `2c74bdfc818f6cf60f771216876c84932b4b7596` |
| **Track C** | Copilot Desktop (Local Windows Render & QA) | Exclusively local execution (`scripts/`, `qa_gate_v4.py`, `publish_trial_reel.py`), Remotion `1080x1920` MP4 rendering (`LOW` priority, `concurrency=1`, zero GitHub Actions), audio mux verification (`Iapetus` -> `RVC HMK_v3`, unvocalized Tehrani Persian) | Do not edit `src/v4/components/` or episode JSON configs | PENDING | — |

## 3. World-Class Motion Standards Bar

- **Spring Physics:** Natural spring physics only (no linear robotic fades).
- **Anticipation & Overshoot:** Subtle micro-anticipation and controlled overshoot on entrances/exits.
- **Temporal Clarity:** 60fps-grade temporal clarity rendered at 30fps.
- **Layout & Hierarchy:** Clean visual hierarchy with strict Instagram Reels safe zones.
- **Cast Lock:** Locked hero + partner cast (`RiggedHeroV4`).
- **Brand Lock:** Brand strictly `حمید کتابفروش`.
- **Publishing Lock:** Trial-only (`trial_params: MANUAL`).

## 4. Checkpoint Sync Rule

1. Run `git pull origin main` **before** starting any work.
2. Edit **only** your track's owned path(s) listed in the table above.
3. Update **only** your track's row (`Status` and `Last Commit SHA`) in this file after committing/pushing.
