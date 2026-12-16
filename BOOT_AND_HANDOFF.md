# BOOT_AND_HANDOFF.md — Stateless Agent Entrypoint (`fix/hmk-v3-plus-v4-verified-pipeline`)

> **STOP & READ THIS FIRST:** If you are a new chat/agent with zero memory, read `AGENTS.md`, this file, `DIRECTOR_PROTOCOL.md`, `docs/AUDIO_PROTOCOL.md`, and `docs/ARCHITECTURE_5555_DUAL_ENGINE.md` BEFORE making any edit. GitHub Copilot must also load `.github/copilot-instructions.md`.

## 0. Mandatory agent boot and user command contract

Before planning, generating, or editing, read this file, `docs/AUDIO_PROTOCOL.md`, `DIRECTOR_PROTOCOL.md`, `content/VOICE_CAST.json`, `src/shared/brandTokens.ts`, `src/shared/characterDNA.ts`, `src/templates/SoloV34Template.tsx`, and `src/templates/StoryV4Template.tsx`. Do not rely on conversational memory or assume an earlier prompt is loaded.

User command routing:
- `ادمک: [موضوع]` → produce only one Adamak V3+V4 video.
- `برتر: [موضوع]` → produce exactly two complementary BarterMotion V4 videos.
- `هر دو: [موضوع]` → produce one Adamak V3+V4 plus exactly two BarterMotion V4 videos.
- If the user supplies only a topic without a style command, default to `both`.

Locked style contracts:
- **Adamak V3+V4:** preserve the original `HmkActorRigV2` silhouette, V3 acting/heart/compass/camera behavior and a single narrator only. Apply V4 Studio stage, palette, local Persian typography and editorial cards. Never substitute `HmkStylizedActorV34` in this track. No dialogue cast, no second voice, no multi-voice audio.
- **BarterMotion V4:** independent Studio storytelling template with exactly two visibly animated characters plus narrator voiceover; the two characters use approved native Gemini voices. The narrator remains Charon → RVC HMK_v3.
- **Both:** one Adamak + exactly two BarterMotion episodes, all linked by the same topic and three signs.

Fail-closed rule: missing boot asset, font, Charon credential, HMK_v3 model, HMK_v3 index, RVC runtime, script, timeline, template, or required QA signal means BLOCKED. Stop before rendering/publishing; never silently substitute a voice, font, template or style.

Publication rule: every generated MP4 is marked `trial_reel=true`. The workflow may publish only with the explicit user-selected Trial option and must always call Instagram with `--trial`. Never publish a normal Reel or automatically move a Trial Reel to the main profile. Final promotion is manual by the owner.

## 1. Current Architecture Status (Adamak V3+V4 + BarterMotion V4; validation in progress)
- **Active Repair Branch:** `fix/hmk-v3-plus-v4-verified-pipeline` (do not merge automatically)
- **Stage 1 — Voice SSOT & Secret Fix (DONE ✅):**
  - `scripts/tts_gemini.py` (`Charon`, `HARAKAT_RE` stripped, `pronunciation_map.json`, `--tempo 1.10`)
  - `scripts/voiceover_pipeline.py` (`HMK_v3`, required `.pth` + `.index`, `--index-rate 0.58 --rms-mix-rate 0.68 --protect 0.46`, `-13 LUFS`)
  - `.github/workflows/render-v34-trial.yml` reads `${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and fails loudly instead of falling back to `edge-tts`.
- **Stage 2 — Shared SSOT & Isolated Typecheck (DONE ✅):**
  - `src/shared/brandTokens.ts` (Palette & Safe Zones SSOT)
  - `src/shared/characterDNA.ts` (Character, Compass & Golden Heart DNA SSOT)
  - `tsconfig.v34.json` (Isolated typecheck so archived legacy files never block active builds)
- **Stage 3 — Character DNA Auto-Propagation (DONE ✅):**
  - `src/v34/HmkStylizedActorV34.tsx` & `src/v34/HmkStageV34.tsx` now read heart glow, compass geometry, stroke widths, and colors directly from `src/shared/characterDNA.ts`.
- **Stage 4 — Multi-Voice Story Engine + Deterministic Templates + Autonomous Queue (DONE ✅):**
  - **Voice Cast SSOT:** `content/VOICE_CAST.json` & `src/shared/voiceCast.ts`
    - `narrator` (راوی) = **Hamid's voice** (`Gemini Charon` + `RVC HMK_v3`).
    - Story characters (`mina`, `arash`, `sara`, `critic`, `partner`) = **Pure Google Gemini TTS voices** (NO RVC), with `tone_profile` & `catchphrases` hooks ready for future character enrichment.
  - **Multi-Voice Story Audio Pipeline:** `scripts/story_audio_pipeline.py` (synthesizes per-speaker audio, runs RVC only on `narrator`, normalizes characters to `-13 LUFS`, outputs combined WAV + `env.json` + 0-lag `timeline.json`).
  - **Deterministic Templates:** `src/templates/SoloV34Template.tsx` (Track A: Solo with golden-heart compass, 3 signs, 1-question Therapeutic Rescuer) & `src/templates/StoryV4Template.tsx` (Track B: Multi-character Story dramatizing Solo examples), dynamically registered in `src/Root.tsx` via `content/episodes_index.json`.
  - **Autonomous Queue & CI:** `content/QUEUE.json` + `scripts/auto_produce.py` + `.github/workflows/auto-queue-produce.yml`. Adding an item with `"status": "pending"` to `content/QUEUE.json` automatically plans one Adamak + exactly two BarterMotion episodes when style_mode is both, synthesizes audio, renders, QAs, and publishes Trial Reels.
- **Next Verification Step (Stage 5):**
  - Add a real `"pending"` topic to `content/QUEUE.json` (or trigger `.github/workflows/auto-queue-produce.yml` / `.github/workflows/render-v34-trial.yml` on `ep12`) to verify end-to-end audio quality (`Charon + HMK_v3` & Google character voices) and Instagram Trial Reel publishing.

## 2. Strict DO-NOT-TOUCH Archive Rules
- **NEVER modify or delete** legacy archived episodes (`src/ReelEp*.tsx`, `src/ReelRumination60s.tsx`, `src/ReelFailureShame_60s.tsx`, `src/ReelGhosting*.tsx`, `src/ReelNotifPalpitationV24_60s.tsx`, `src/ReelBreadcrumbingV22_60s.tsx`, `src/ReelSabotageV2_60s.tsx`).
- **NEVER** commit raw `*_charon_raw.mp3` or `edge-tts` audio.
- **NEVER** run `npm run build` (`tsc` across legacy files) in V34/Queue workflows; always use `npx tsc -p tsconfig.v34.json --noEmit`.
