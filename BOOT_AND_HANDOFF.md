# BOOT_AND_HANDOFF.md — Stateless Agent Entrypoint (`feat/hmk-v3-plus-v4`)

> **STOP & READ THIS FIRST:** If you are a new chat/agent with zero memory, read this file and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` BEFORE making any edit.

## 1. Current Architecture Status (5-5-5-5 Upgrade)
- **Active Branch:** `feat/hmk-v3-plus-v4`
- **Voice SSOT (Stage 1 — DONE ✅):**
  - `scripts/tts_gemini.py` (`Iapetus`, `HARAKAT_RE` stripped, `pronunciation_map.json`, `--tempo 1.10`)
  - `scripts/voiceover_pipeline.py` (`HMK_v3`, `--index-rate 0.55 --rms-mix-rate 0.72 --protect 0.50`, `-12.5 LUFS`)
  - `.github/workflows/render-v34-trial.yml` reads `${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and **never** falls back silently to `edge-tts`.
- **Visual & Character SSOT (Stage 2 — DONE ✅):**
  - `src/shared/brandTokens.ts` (Single Source of Truth for palette & safe zones)
  - `src/shared/characterDNA.ts` (Single Source of Truth for character & glowing heart DNA)
  - `tsconfig.v34.json` (Isolated type-check so archived legacy files never block active builds)
- **Next Stage to Execute:** **Stage 3** in `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` (wire `HmkStylizedActorV34.tsx` & `HmkStageV34.tsx` to `src/shared/characterDNA.ts`), followed by **Stage 4** (Solo ↔ Story topic pairing) and **Stage 5** (`ep12` Trial Reel render & publish).

## 2. Strict DO-NOT-TOUCH Archive Rules
- **NEVER modify or delete** legacy archived episodes (`src/ReelEp*.tsx`, `src/ReelRumination60s.tsx`, `src/ReelFailureShame_60s.tsx`, `src/ReelGhosting*.tsx`, `src/ReelNotifPalpitationV24_60s.tsx`, `src/ReelBreadcrumbingV22_60s.tsx`, `src/ReelSabotageV2_60s.tsx`).
- **NEVER** commit raw `*_charon_raw.mp3` or `edge-tts` audio. All TTS must be generated in GitHub Actions via `scripts/tts_gemini.py --voice Iapetus`.
- **NEVER** run `npm run build` (`tsc` across legacy files) in `render-v34-trial.yml`; always use `npx tsc -p tsconfig.v34.json --noEmit`.

## 3. Canonical Files to Read First
1. `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` (Full 5-5-5-5 blueprint + Stages 1–5 prompts)
2. `STYLE_PROFILE_V34.md` & `styles/HMK_STYLE_REGISTRY.json`
3. `src/shared/brandTokens.ts` & `src/shared/characterDNA.ts`
4. `memory/EPISODES_REGISTRY.json`
