# HMK V4 Studio Standard (Mandatory Baseline for All Episodes & Agents)

Every V4 episode in `ketabforooshhamid-ux/hmk-reels-engine` (`feat/hmk-v4-studio-pipeline`) **must** follow these four non-negotiable production standards so any stateless agent produces consistent, brand-authentic quality:

## 1. Narrator Voice = Hamid's Voice (`HMK_v3` RVC or Owner Recording)
- **Never** publish raw, unconverted TTS for the `narrator` track.
- Narrator audio must be either:
  1. Direct owner recording (`--owner-narration`), OR
  2. **Gemini TTS `Iapetus`** (unvocalized Tehrani Persian, strictly NO diacritics/harakat) -> `-38dB` pre-gate -> **RVC `HMK_v3`** (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`) -> Studio EQ + `-12.5 LUFS` mastering.
- Use `scripts/bootstrap_rvc.sh` and `scripts/v4_audio_pipeline.py` (`--narrator-mode auto|rvc`) to automate this end-to-end.
- Character dialogue (`mina` = `Kore`, `arash` = `Fenrir`) stays on separate Gemini TTS tracks until final mixing.

## 2. Lively, Eye-Catching Popups & On-Screen Text
- **Scene Callouts / Popups:** Always use `<V4MotionCallout />` (`src/v4/components/V4MotionCallout.tsx`) for `motionGraphicTextFa` overlays—never plain static `<div>` text. Includes spring pop (`damping: 12, stiffness: 320`), `sunlitOchre` vertical accent bar, pulsing dot, high-contrast dark card, and animated underline progress bar.
- **Kinetic Captions:** Always use `<V4CaptionTrack />` (`src/v4/components/V4CaptionTrack.tsx`) with spring scale+slide entrance and `emphasis: true` on hook, psychological insight, and CTA lines so key takeaways pop visually.

## 3. Prominent Corner Branding (`Hamidhmk.ir`)
- Always render `<V4BrandWatermark palette={palette} isNight={isNight} />` (`src/v4/components/V4BrandWatermark.tsx`) in the top-left corner (`top: 112, left: 64, zIndex: 60`).
- Uses a high-contrast pill badge (`Hamidhmk.ir`, `26px` ExtraBold, golden accent dot, `sunlitOchre` border, `opacity: 0.96`)—never faint low-opacity plain text.

## 4. Audio-First Timeline & Pre-Publish QA
- Lock `config.ts` timestamps to `ffmpeg silencedetect` on the mastered audio.
- Drive character mouth/body reactivity with real 30fps RMS `audio_envelope.json` via `getAudioEnergyAtFrame(audioEnvelope.envelope, frame, isSpeaking)`.
- Inspect at least 5 extracted QA frames (`1s, 12s, 22s, 40s, 55s`) for text/character non-overlap, callout readability, and `Hamidhmk.ir` badge visibility before publishing.
