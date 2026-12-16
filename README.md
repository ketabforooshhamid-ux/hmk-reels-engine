# HMK Reels Engine

Autonomous vertical psychological Reel production engine for **hamidhmk.ir**.

## Active Style: `v4-sunlit-studio` (V4 Sunlit Paper Studio)
- **Branch:** `feat/hmk-v4-studio-pipeline`
- **Remotion Entry:** `src/v4/index.ts` -> `src/v4/RootV4.tsx`
- **Core Components (`src/v4/components/`):** `V4Backgrounds.tsx`, `V4PaperAtmosphere.tsx`, `V4CharacterMina.tsx`, `V4CharacterArash.tsx`, `V4MotionCallout.tsx`, `V4BrandWatermark.tsx` (`Hamidhmk.ir`), `V4CaptionTrack.tsx`
- **Episodes:** `src/v4/episodes/ep01/`, `ep02/`, `ep03/`
- **Standard & Stateless Agent Guide:** `docs/V4_STUDIO_STANDARD.md`
- **One-Command Render & QA:**
  ```bash
  bash scripts/v4_render_and_qa.sh ep03 HmkV4-Ep03-SaviorComplex hmk-v4-ep03-savior
  ```

## Legacy Style: V2.8 / V3 (`main`)
- **Entry:** `src/index.ts` -> `src/Root.tsx` (kept separate from `src/v4/`).
