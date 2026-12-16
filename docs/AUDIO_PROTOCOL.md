# AUDIO_PROTOCOL.md — Mandatory Voice & Audio Guide for Stateless Agents

> **WHY THIS FILE EXISTS:** Previously, agents rendered good video but broke audio because they fell back to `edge-tts`, used inconsistent Gemini voice settings, committed stale `*_charon_raw.mp3` files, or missed the repository secret name `GEMINI`. Follow this protocol strictly.

## 1. Strict Forbidden List (NEVER DO THESE)
- **NEVER** use `edge-tts` or `gTTS` as fallback. The approved narrator source voice is Gemini `Charon`.
- **NEVER** commit raw `*_charon_raw.mp3` or pre-rendered TTS MP3s to `public/audio/`.
- **NEVER** put Arabic/Persian diacritics (harakat: فتحه/کسره/ضمه/تنوین) in TTS text; `scripts/tts_gemini.py` strips them and applies `scripts/pronunciation_map.json`.
- **NEVER** reference only `secrets.GEMINI_API_KEY` in GitHub Actions; this repository's secret is `secrets.GEMINI` — always write:
  `GEMINI_API_KEY: ${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and **fail loudly** if empty.

## 2. Track A (Solo Adamak) Audio Pipeline
1. Synthesize raw voiceover with Google Gemini TTS (`Charon`):
   ```bash
   python3 scripts/tts_gemini.py --voice Charon --tempo 1.10 --text-file docs/scripts/<id>_tts.txt --output-wav public/audio/<id>_tts_raw.wav
   ```
2. Convert through Hamid's RVC model (`HMK_v3`) + broadcast mastering (`-13 LUFS`):
   ```bash
   python3 scripts/voiceover_pipeline.py      --input-tts public/audio/<id>_tts_raw.wav      --output-wav public/audio/<id>_voice.wav      --cues-json public/audio/<id>_silences.json      --envelope-json public/audio/<id>_env.json
   ```

## 3. Track B (Multi-Voice Story-World) Audio Pipeline
- **Narrator (`narrator`)**: ALWAYS Hamid's voice (`Charon` + `RVC HMK_v3`).
- **Other Characters (`mina`, `arash`, `sara`, `critic`, `partner`)**: Pure Google Gemini TTS voices defined in `content/VOICE_CAST.json` (**NO RVC**), normalized to `-13 LUFS`.
- Run:
  ```bash
  python3 scripts/story_audio_pipeline.py     --dialogue-json docs/scripts/<id>_dialogue.json     --output-wav public/audio/<id>_voice.wav     --envelope-json public/audio/<id>_env.json     --timeline-json public/audio/<id>_timeline.json
  ```

## 4. Remotion & Muxing Rule
- Both `SoloV34Template.tsx` and `StoryV4Template.tsx` embed `<Audio src={staticFile(spec.audioFile)} />` where `spec.audioFile` is `"audio/<id>_voice.wav"`.
- Workflows must verify that the rendered MP4 has a valid audio stream (`ffprobe`) and stays under `7MB` for Instagram Trial Reel upload.
