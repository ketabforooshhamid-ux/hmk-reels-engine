# AUDIO_PROTOCOL.md — Mandatory Voice & Audio Guide for Stateless Agents

> **WHY THIS FILE EXISTS:** Previously, agents rendered good video but broke audio because they fell back to `edge-tts`, used inconsistent Gemini voice settings, committed stale `*_charon_raw.mp3` files, or missed the repository secret name `GEMINI`. Follow this protocol strictly.

## 1. Strict Forbidden List (NEVER DO THESE)
- **NEVER** use `edge-tts` or `gTTS` as fallback. The approved narrator source voice is Gemini `Charon`.
- **NEVER** commit raw `*_charon_raw.mp3` or pre-rendered TTS MP3s to `public/audio/`.
- **NEVER** put Arabic/Persian diacritics (harakat: فتحه/کسره/ضمه/تنوین) in TTS text; `scripts/tts_gemini.py` strips them and applies `scripts/pronunciation_map.json`.
- **NEVER** reference only `secrets.GEMINI_API_KEY` in GitHub Actions; this repository's secret is `secrets.GEMINI` — always write:
  `GEMINI_API_KEY: ${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}` and **fail loudly** if empty.

## 2. Track A (Solo Adamak V3+V4) Audio Pipeline

This track is strictly single-voice. It contains one continuous narrator script and one final Hamid-cloned voice file. Never synthesize character dialogue, never add a second speaker, and never route Solo through the Story multi-voice pipeline.
1. Synthesize raw voiceover with Google Gemini TTS (`Charon`):
   ```bash
   python3 scripts/tts_gemini.py --voice Charon --tempo 1.10 --text-file docs/scripts/<id>_tts.txt --output-wav public/audio/<id>_tts_raw.wav
   ```
2. Convert through Hamid's RVC model (`HMK_v3`) + broadcast mastering (`-13 LUFS`). Both `HMK_v3.pth` and `HMK_v3.index` are mandatory; missing either must stop production. Locked values: `index-rate=0.58`, `rms-mix-rate=0.68`, `protect=0.46`.
   ```bash
   python3 scripts/voiceover_pipeline.py      --input-tts public/audio/<id>_tts_raw.wav      --output-wav public/audio/<id>_voice.wav      --cues-json public/audio/<id>_silences.json      --envelope-json public/audio/<id>_env.json
   ```

## 3. Track B (BarterMotion V4 Story-World) Audio Pipeline

This is a separate style track. Multi-voice dialogue is permitted here only; do not transfer its cast or audio strategy into Adamak.
- **Narrator (`narrator`)**: ALWAYS Hamid's voice (`Charon` + `RVC HMK_v3`).
- **Other Characters (`mina`, `arash`, `sara`, `critic`, `partner`)**: Pure Google Gemini TTS voices defined in `content/VOICE_CAST.json` (**NO RVC**), normalized to `-13 LUFS`.
- Run:
  ```bash
  python3 scripts/story_audio_pipeline.py     --dialogue-json docs/scripts/<id>_dialogue.json     --output-wav public/audio/<id>_voice.wav     --envelope-json public/audio/<id>_env.json     --timeline-json public/audio/<id>_timeline.json
  ```

## 4. Remotion & Muxing Rule

- Load the local Vazirmatn WOFF2 files through `HMK_V2_FONT_CSS` and use `HMK_V2_FONT`; do not rely on an unregistered system font name.
- Validate the final WAV and MP4, including actual audio stream, 44.1kHz mono source, duration, 30fps, 1080×1920 and visual QA frames. A green TypeScript build alone is not a production pass.
- Both `SoloV34Template.tsx` and `StoryV4Template.tsx` embed `<Audio src={staticFile(spec.audioFile)} />` where `spec.audioFile` is `"audio/<id>_voice.wav"`.
- Workflows must verify that the rendered MP4 has a valid audio stream (`ffprobe`) and stays under `7MB` for Instagram Trial Reel upload.
