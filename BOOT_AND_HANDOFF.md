# BOOT_AND_HANDOFF.md — Stateless Agent Entrypoint (`feat/hmk-v3-plus-v4`)

> **STOP & READ THIS FIRST:** If you are a new chat/agent with zero memory, read this file, `docs/AUDIO_PROTOCOL.md`, and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` BEFORE making any edit.

## 1. Current Architecture Status (Autonomous Dual-Track Engine Founded ✅)
- **Active Branch:** `feat/hmk-v3-plus-v4`
- **Stage 1 — Voice SSOT & Secret Fix (DONE ✅):**
  - `scripts/tts_gemini.py` (`Iapetus`, `HARAKAT_RE` stripped, `pronunciation_map.json`, `--tempo 1.10`)
  - `scripts/voiceover_pipeline.py` (`HMK_v3`, `--index-rate 0.55 --rms-mix-rate 0.72 --protect 0.50`, `-12.5 LUFS`)
  - `.github/workflows/render-v34-trial.yml` reads `${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and fails loudly instead of falling back to `edge-tts`.
- **Stage 2 — Shared SSOT & Isolated Typecheck (DONE ✅):**
  - `src/shared/brandTokens.ts` (Palette & Safe Zones SSOT)
  - `src/shared/characterDNA.ts` (Character, Compass & Golden Heart DNA SSOT)
  - `tsconfig.v34.json` (Isolated typecheck so archived legacy files never block active builds)
- **Stage 3 — Character DNA Auto-Propagation (DONE ✅):**
  - `src/v34/HmkStylizedActorV34.tsx` & `src/v34/HmkStageV34.tsx` now read heart glow, compass geometry, stroke widths, and colors directly from `src/shared/characterDNA.ts`.
- **Stage 4 — Multi-Voice Story Engine + Deterministic Templates + Autonomous Queue (DONE ✅):**
  - **Voice Cast SSOT:** `content/VOICE_CAST.json` & `src/shared/voiceCast.ts`
    - `narrator` (راوی) = **Hamid's voice** (`Gemini Iapetus` + `RVC HMK_v3`).
    - Story characters (`mina`, `arash`, `sara`, `critic`, `partner`) = **Pure Google Gemini TTS voices** (NO RVC), with `tone_profile` & `catchphrases` hooks ready for future character enrichment.
  - **Multi-Voice Story Audio Pipeline:** `scripts/story_audio_pipeline.py` (synthesizes per-speaker audio, runs RVC only on `narrator`, normalizes characters to `-13 LUFS`, outputs combined WAV + `env.json` + 0-lag `timeline.json`).
  - **Deterministic Templates:** `src/templates/SoloV34Template.tsx` (Track A: Solo with golden-heart compass, 3 signs, 1-question Therapeutic Rescuer) & `src/templates/StoryV4Template.tsx` (Track B: Multi-character Story dramatizing Solo examples), dynamically registered in `src/Root.tsx` via `content/episodes_index.json`.
  - **Autonomous Queue & CI:** `content/QUEUE.json` + `scripts/auto_produce.py` + `.github/workflows/auto-queue-produce.yml`. Adding an item with `"status": "pending"` to `content/QUEUE.json` automatically plans 1 Solo + 2–3 Story episodes, synthesizes audio, renders, QAs, and publishes Trial Reels.
- **Next Verification Step (Stage 5):**
  - Add a real `"pending"` topic to `content/QUEUE.json` (or trigger `.github/workflows/auto-queue-produce.yml` / `.github/workflows/render-v34-trial.yml` on `ep12`) to verify end-to-end audio quality (`Iapetus + HMK_v3` & Google character voices) and Instagram Trial Reel publishing.

## 2. Strict DO-NOT-TOUCH Archive Rules
- **NEVER modify or delete** legacy archived episodes (`src/ReelEp*.tsx`, `src/ReelRumination60s.tsx`, `src/ReelFailureShame_60s.tsx`, `src/ReelGhosting*.tsx`, `src/ReelNotifPalpitationV24_60s.tsx`, `src/ReelBreadcrumbingV22_60s.tsx`, `src/ReelSabotageV2_60s.tsx`).
- **NEVER** commit raw `*_charon_raw.mp3` or `edge-tts` audio.
- **NEVER** run `npm run build` (`tsc` across legacy files) in V34/Queue workflows; always use `npx tsc -p tsconfig.v34.json --noEmit`.
