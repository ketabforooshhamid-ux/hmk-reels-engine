# HMK Reels Engine — 5-5-5-5 Dual-Track Architecture & Reconstruction Blueprint

> **Upgrade Paradigm:** Windows 7 → Windows 11 architectural leap.  
> **Core Principle:** Two completely distinct presentation tracks (**Track A: Solo Adamak V34** & **Track B: Story-World V4**) that develop independently without interfering with each other, **powered by ONE Single Source of Truth (SSOT)** for Voice, Brand Palette, Character DNA, and Topic Pairing—while **legacy V1/V2/V3 episodes remain archived and untouched**.

---

## 1. The 5-5-5 Diagnostic Matrix (5 Axes × 5 Perspectives)

### Axis 1: Voice & Audio SSOT (`Gemini Iapetus + RVC HMK_v3`)
- **Cognitive Science:** Spoken Tehran colloquial Persian without harakat (`HARAKAT_RE` stripped) preserves natural prosody and prevents robotic syllable stress.
- **Visual Director:** Audio drives animation (`env.json` 30fps RMS envelope + `silencedetect` onset cues), never hardcoded frame guesses.
- **Software Architect:** Single canonical `scripts/tts_gemini.py` (`--voice Iapetus`, `--tempo 1.10`, `scripts/pronunciation_map.json`) and `scripts/voiceover_pipeline.py` (`index-rate=0.55`, `rms-mix-rate=0.72`, `protect=0.50`, `-12.5 LUFS`).
- **Audience Psychology:** Consistent studio chest warmth (`HMK_v3`) builds instant 0.3s voice recognition across both Solo and Story Reels.
- **Production Ops:** Workflows MUST read `${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and **fail loudly** if missing—silent `edge-tts` fallback and stale `*_charon_raw.mp3` overrides are strictly forbidden.

### Axis 2: Visual Identity & Character DNA SSOT (`src/shared/`)
- **Cognitive Science:** A single golden-heart & compass anchor reduces cognitive load and acts as an instant brand signature.
- **Visual Director:** Unified warm papery palette (`goldenCream`, `warmHoney`, `sunlitOchre`, `espressoInk`, `terracotta`, `sageSlate`) defined once in `src/shared/brandTokens.ts`.
- **Software Architect:** `src/shared/characterDNA.ts` holds canonical character geometry, heart glow bounds, and ink stroke weights. Updating `src/shared/` automatically propagates to **both** Track A and Track B.
- **Audience Psychology:** Viewers immediately recognize that a Story-World Reel belongs to the same psychological universe as the Solo Adamak Reel.
- **Production Ops:** Scoped `tsconfig.v34.json` type-checks active `src/shared/` + `src/v34/` + `ReelV34_*.tsx` without being blocked by archived legacy files.

### Axis 3: Strict Dual-Track Separation (`Track A: Solo` vs `Track B: Story`)
- **Track A (`v34` / `src/v34/` + `src/ReelV34_*.tsx`):** Single Adamak with glowing golden heart & compass, explaining the psychological mechanism, 3 concrete signs, and 1-question Therapeutic Rescuer.
- **Track B (`v4` / `src/v4/` on `feat/hmk-v4-studio-pipeline`, scheduled for unified merge):** Multi-character narrative & event scenes (e.g., Mina & Arash) dramatizing real-world examples of the exact same concept.
- **Isolation Rule:** Track A and Track B have separate composition registries, separate QA/render scripts, and separate workflows (`render-v34-trial.yml` vs `render-v4.yml`), sharing ONLY `src/shared/`, `scripts/tts_gemini.py`, `scripts/voiceover_pipeline.py`, and `memory/EPISODES_REGISTRY.json`.

### Axis 4: Cross-Track Narrative & Topic Coupling (`Solo ↔ Story`)
- Every concept (e.g. `topic_key: "deservingness"`) links its **Solo Adamak** episode (`ep12`, `track: "solo"`) with its **Story-World** episode (`companion_episode_id`, `track: "story"`) inside `memory/EPISODES_REGISTRY.json`.
- Track B (Story) explicitly dramatizes the concrete real-world examples introduced in Track A (Solo), creating a 2-part retention and conversion loop.

### Axis 5: Archive Preservation & Stateless-Agent Continuity
- **DO NOT MODIFY** legacy V1/V2/V3 episode files (`src/ReelEp*.tsx`, `src/ReelRumination60s.tsx`, `src/ReelFailureShame_60s.tsx`, `src/ReelGhosting*.tsx`, etc.). They are preserved as historical archive.
- Every stage below includes an exact **Stateless Agent Execution Prompt** so any new chat with zero memory can continue seamlessly.

---

## 2. Three-Camp Synthesis (۳ جناح متفاوت)
1. **Psychodynamic / ISTDP Camp:** Focuses on hidden defenses (people-pleasing, shrinking deservingness) → powers Track A's 1-Question Therapeutic Rescuer.
2. **Neurobiology / Polyvagal Camp:** Focuses on nervous-system safety, warm pacing (`-12.5 LUFS`), and heart-light regulation → powers `HMK_BRAND_PALETTE` & `HMK_CHARACTER_DNA`.
3. **Behavioral Retention / Zeigarnik Camp:** Focuses on 0.3s brand hook, concrete micro-examples, and seamless CTA-to-Hook loop → powers Track B's story dramatization and Trial Reel testing.

---

## 3. Five-Stage Step-by-Step Reconstruction Plan (۵ مرحله اجرایی)

### Stage 1 — Voice SSOT & CI Secret Fix (`COMPLETED ✅`)
- Synced `scripts/tts_gemini.py` & `scripts/pronunciation_map.json` from `main` (`Iapetus`, `HARAKAT_RE`, `--tempo 1.10`).
- Updated `scripts/voiceover_pipeline.py` to verified `0.55 / 0.72 / 0.50` RVC defaults.
- Updated `.github/workflows/render-v34-trial.yml` & `render-v4.yml` to read `${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and fail loudly instead of falling back to `edge-tts`.

### Stage 2 — Shared SSOT & Isolated Typecheck (`COMPLETED ✅`)
- Created `src/shared/brandTokens.ts` and `src/shared/characterDNA.ts`.
- Wired `src/v34/styleV34.ts` to re-export `HMK_BRAND_PALETTE`.
- Added `tsconfig.v34.json` and wired `render-v34-trial.yml` to `npx tsc -p tsconfig.v34.json --noEmit` so archived legacy files never block V34 builds.

### Stage 3 — Full Character DNA Auto-Propagation (`NEXT`)
- **Goal:** Wire `src/v34/HmkStylizedActorV34.tsx` and `src/v34/HmkStageV34.tsx` (and V4 character components when unified) to consume `HMK_CHARACTER_DNA` from `src/shared/characterDNA.ts` for all heart, compass, coat, and stroke values.
- **Stateless Agent Prompt for Stage 3:**
  > Read `BOOT_AND_HANDOFF.md` and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` on branch `feat/hmk-v3-plus-v4`. Execute **Stage 3**: refactor `src/v34/HmkStylizedActorV34.tsx` and `src/v34/HmkStageV34.tsx` to read all colors, heart glow bounds, stroke widths, and proportions from `src/shared/characterDNA.ts` and `src/shared/brandTokens.ts`. Do NOT touch archived `src/ReelEp*.tsx` files. Verify with `npx tsc -p tsconfig.v34.json --noEmit`, commit, and update `BOOT_AND_HANDOFF.md` marking Stage 3 complete.

### Stage 4 — Dual-Track Topic Pairing (`Solo ↔ Story`) & Deservingness Story Episode
- **Goal:** Add `topic_key`, `track` (`"solo" | "story"`), and `companion_episode_id` fields to `memory/EPISODES_REGISTRY.json` and `scripts/scaffold_episode.py`, linking `ep12` (`Deservingness` Solo) to its companion Story-World episode.
- **Stateless Agent Prompt for Stage 4:**
  > Read `BOOT_AND_HANDOFF.md` and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` on `feat/hmk-v3-plus-v4`. Execute **Stage 4**: update `memory/EPISODES_REGISTRY.json` and `scripts/scaffold_episode.py` to support `topic_key`, `track: "solo" | "story"`, and `companion_episode_id`. Create the companion Story-World episode for `ep12` (`topic_key: "deservingness"`) dramatizing the 3 deservingness signs in a real event/dialogue while importing `src/shared/brandTokens.ts` and `src/shared/characterDNA.ts`. Do NOT modify archived `src/ReelEp*.tsx` files.

### Stage 5 — End-to-End Trial Reel Verification & Archive Freeze
- **Goal:** Trigger `.github/workflows/render-v34-trial.yml` on `ep12` (`episode_id=ep12`, `publish=true`), verify `Iapetus` + `HMK_v3` voiceover in logs, inspect QA frames, and confirm Trial Reel publish.
- **Stateless Agent Prompt for Stage 5:**
  > Read `BOOT_AND_HANDOFF.md` and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` on `feat/hmk-v3-plus-v4`. Execute **Stage 5**: dispatch `.github/workflows/render-v34-trial.yml` for `ep12` with `publish=true`, inspect the GitHub Actions log to confirm `Generating fresh Google Gemini TTS (Iapetus, unvocalized)...` succeeded without `edge-tts`, verify QA frames and Instagram Trial Reel URL, and record the final status in `BOOT_AND_HANDOFF.md`.
