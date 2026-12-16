# HMK V4 Studio Standard — `v4-sunlit-studio` (V4 Sunlit Paper Studio)

**Official Style Name:** `V4 Sunlit Paper Studio`
**Style ID:** `v4-sunlit-studio`
**Git Branch:** `feat/hmk-v4-studio-pipeline`

This style is **completely independent** from legacy V2.8/V3 (`src/index.ts`, `src/Root.tsx`, `BOOT_AND_HANDOFF.md`). Any stateless agent entering this repo to produce or render a `v4-sunlit-studio` Reel **must** use the canonical paths and rules below.

---

## 1. Canonical File & Path Map (`v4-sunlit-studio`)

| Layer | Exact Path |
| :--- | :--- |
| **Remotion Entrypoint** | `src/v4/index.ts` |
| **Composition Registry** | `src/v4/RootV4.tsx` |
| **Shared Types** | `src/v4/types.ts` |
| **Audio Sync Helper** | `src/v4/utils/audioSync.ts` |
| **Backgrounds & Atmosphere** | `src/v4/components/V4Backgrounds.tsx`, `src/v4/components/V4PaperAtmosphere.tsx` |
| **Characters** | `src/v4/components/V4CharacterMina.tsx`, `src/v4/components/V4CharacterArash.tsx` |
| **Kinetic Popups & Captions** | `src/v4/components/V4MotionCallout.tsx`, `src/v4/components/V4CaptionTrack.tsx` |
| **Corner Branding (`Hamidhmk.ir`)** | `src/v4/components/V4BrandWatermark.tsx` |
| **Episode Folder** | `src/v4/episodes/epNN/` (`HmkV4EpNN.tsx`, `config.ts`, `audio_manifest.json`, `audio_envelope.json`) |
| **RVC Bootstrap** | `scripts/bootstrap_rvc.sh` |
| **Audio Pipeline** | `scripts/v4_audio_pipeline.py` |
| **Render & QA Script** | `scripts/v4_render_and_qa.sh` |
| **GitHub Actions CI** | `.github/workflows/render-v4.yml` |

---

## 2. Mandatory Quality Standards

1. **Narrator Voice = Hamid's Cloned Voice (`HMK_v3` RVC or Owner Recording):**
   - Never publish raw, unconverted TTS for `narrator`.
   - Narrator path: **Gemini TTS `Iapetus`** (unvocalized Tehrani Persian, NO diacritics/harakat) -> `-38dB` pre-gate -> **RVC `HMK_v3`** (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`) -> Studio EQ + `-12.5 LUFS` mastering.
   - Character dialogue (`mina` = `Kore`, `arash` = `Fenrir`) stays on separate Gemini TTS tracks until final mixing.
2. **Lively, Eye-Catching Popups & Captions:**
   - Always use `<V4MotionCallout />` for `motionGraphicTextFa` overlays (spring pop, golden accent bar, pulsing dot, animated underline).
   - Always use `<V4CaptionTrack />` with `emphasis: true` on hook, psychological insight, and CTA lines.
3. **Prominent `Hamidhmk.ir` Corner Branding:**
   - Always render `<V4BrandWatermark palette={palette} isNight={isNight} />` (`top: 112, left: 64, zIndex: 60`, `opacity: 0.96`).
4. **Fonts & Render Verification (Stateless Agent Checklist):**
   - `public/fonts/Vazirmatn-{Regular,Bold,ExtraBold}.woff2` are fetched automatically by `scripts/v4_render_and_qa.sh` and `.github/workflows/render-v4.yml`.
   - Run:
     ```bash
     bash scripts/v4_render_and_qa.sh ep03 HmkV4-Ep03-SaviorComplex hmk-v4-ep03-savior
     ```
   - Visually inspect all 5 extracted QA frames (`1s, 12s, 22s, 40s, 55s`) before publishing.
