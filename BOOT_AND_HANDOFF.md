# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine — V3+V4 `feat/hmk-v3-plus-v4`)

> **Single Source of Truth:** On branch `feat/hmk-v3-plus-v4`, the default production style is **Adamak V3+V4 (`v34`)** defined in `STYLE_PROFILE_V34.md`, `styles/HMK_STYLE_REGISTRY.json`, and `src/v34/`. Any stateless agent entering this branch can scaffold, generate voice, QA, render, and trigger CI without prior chat memory by following this guide.

## 1. Fast Boot Sequence (Stateless Agent Entry)

1. **Clone the V3+V4 branch:**
   ```sh
   git clone --depth 1 -b feat/hmk-v3-plus-v4 https://github.com/ketabforooshhamid-ux/hmk-reels-engine.git && cd hmk-reels-engine && sh scripts/preflight_check.sh
   ```
2. **Read ONLY These 3 Files Before Planning:**
   - `BOOT_AND_HANDOFF.md` (this file)
   - `STYLE_PROFILE_V34.md` (locked `V34_PALETTE`, `src/v34/` components, `v34_editorial` HUD theme)
   - `memory/EPISODES_REGISTRY.json` (existing episode IDs, slugs, and status)

## 2. Locked V3+V4 Episode Pipeline

1. **Scaffold a New `v34` Episode (1 Command):**
   ```sh
   python3 scripts/scaffold_episode.py --ep 29 --slug <Slug> --title "<Persian Title>" --keyword "<kw>" --mood anxious --style v34
   ```
   This automatically creates:
   - `src/ReelV34_Ep29_<Slug>.tsx` (wired to `HmkStageV34`, `HmkStylizedActorV34`, `V34EditorialPropsStage`, `HmkBrandSignatureHook`, `HmkTherapeuticRescuer`, `HmkCaptionTrack`, and `// AUTO_SYNC_CUES_TO_AUDIO`)
   - `src/ep29_<slug_snake>_env.json` (initial empty envelope so `tsc --noEmit` passes immediately)
   - `src/ep29_<slug_snake>_sfx_cues.json`
   - `docs/scripts/ep29_<slug_snake>_tts.txt` & `docs/scripts/ep29_<slug_snake>_caption.txt`
   - Registers the composition in `src/Root.tsx` and adds an entry with `"style": "v34"` in `memory/EPISODES_REGISTRY.json`.

2. **Author Script & Captions:**
   - Write natural **unvocalized Tehrani Persian** (strictly zero Arabic/Persian diacritics) in `docs/scripts/ep29_<slug_snake>_tts.txt`.
   - Keep `CAPTION_CUES` concise (`1.85–2.25` words/sec) and `BEAT_CARDS` cue-anchored.

3. **Audio & Voice Pipeline (`HMK_v3`):**
   ```sh
   python3 scripts/tts_gemini.py --text-file docs/scripts/ep29_<slug_snake>_tts.txt --output-wav public/audio/ep29_tts_raw.wav
   python3 scripts/voiceover_pipeline.py --input-tts public/audio/ep29_tts_raw.wav --output-wav public/audio/ep29_voice.wav --cues-json public/audio/ep29_silences.json --envelope-json src/ep29_<slug_snake>_env.json
   python3 scripts/sfx_engine.py --voice-wav public/audio/ep29_voice.wav --envelope-json src/ep29_<slug_snake>_env.json --sfx-cues src/ep29_<slug_snake>_sfx_cues.json --tsx-file src/ReelV34_Ep29_<Slug>.tsx --output-wav public/audio/ep29_mix.wav
   ```

4. **Render & Mechanical QA:**
   ```sh
   npm run build
   bash scripts/render_and_qa.sh Reel-V34-Ep29-<Slug> public/audio/ep29_mix.wav ep29_<slug_snake> src/ReelV34_Ep29_<Slug>.tsx src/ep29_<slug_snake>_sfx_cues.json
   ```
   Output MP4 (`< 7 MB`, `1080x1920`, `30fps`) and 5 dynamic QA frames are saved under `artifacts/file_generation/ttl=63d/output/`.

5. **CI Render & Trial Reel Publishing (`.github/workflows/render-v34-trial.yml`):**
   - Trigger via `workflow_dispatch` with `episode_id` (e.g. `ep29`) and `publish: true/false`, OR push changes to `feat/hmk-v3-plus-v4` with `"style": "v34"` and `"status": "ready_to_publish"` in `memory/EPISODES_REGISTRY.json`.
   - The workflow automatically selects the requested `episode_id` (or latest `ready_to_publish` `v34` episode), syncs cues/envelope, renders, runs QA, uploads artifacts, and publishes as a `MANUAL` Instagram Trial Reel when enabled.
