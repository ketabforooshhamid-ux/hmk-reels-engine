# HMK V4 Studio & Solo V3.4 Production Protocol

> **Active Standard (Updated 2026-12-16):** Legacy `StoryV4Template` (`story` track) is **permanently retired**. All multi-character narrative Reels now run on **V4 Studio (`V4StudioTemplate`)** paired with **Solo V3.4 (`SoloV34Template`)**.

## 1. Locked Dual-Track Architecture
1. **Track A — Solo (`SoloV34Template.tsx`):**
   - Uses `HmkStageV34` + `HmkStylizedActorV34` (Adamak with glowing golden heart).
   - Uses **V3.1/V3.2/V3.4** on-screen editorial popups & two-column comparison cards (`V34EditorialPropsStage` from `src/v34/PropsV34.tsx`), `HmkTherapeuticRescuer`, `HmkCaptionTrack`, and `HmkBrandSignatureHook`.
2. **Track B — V4 Studio (`V4StudioTemplate.tsx` — Replaces Story):**
   - Built from `src/v4/components/` (`V4Backgrounds`, `V4CharacterMina`, `V4CharacterArash`, `V4CaptionTrack`, `V4MotionCallout`, `V4PaperAtmosphere`, `V4BrandWatermark`).
   - Uses `V4ShotSize` environments (`WIDE_ASYMMETRIC`, `COUCH_CONVERSATION`, `OTS_SPLIT_DEPTH`, `NIGHT_PHONE_ROOM`, `CAR_INTERIOR_EVENING`, `LOW_ANGLE_EXPANSION`) with smooth cubic camera zoom/pan and `audioEnvelope` lip-sync (`getAudioEnergyAtFrame`).
   - Speakers are strictly `narrator` (Hamid), `mina`, and `arash` so dialogue maps 1-to-1 to the illustrated V4 Studio characters.

## 2. Locked Typography (`src/shared/HmkFonts.tsx`)
- Always mount `<HmkFonts />` at the root of `SoloV34Template`, `V4StudioTemplate`, and `HmkUnifiedCover` so `Vazirmatn` & `VazirmatnLocal` (`400`, `700`, `800/900` from `public/fonts/*.woff2`) are embedded via `@font-face` and never fall back to Linux system fonts.

## 3. Locked Audio Chain (V2.x Proven Baseline)
- **Narrator:** Gemini TTS `Charon` -> **NO `atempo` before RVC (`tempo=1.0`)** -> **NO harakat injection** -> RVC `HMK_v3` -> balanced studio EQ (`-13.5 LUFS`).
- **V4 Studio Characters (`mina`, `arash`):** Pure Google Gemini TTS (`Aoede`, `Fenrir`, `tempo=1.0`) normalized to `-13 LUFS`.

## 4. Queue & Single-Episode Mode (`content/QUEUE.json` + `scripts/auto_produce.py`)
- Default `"status": "pending"` produces **1 Solo episode only**. Add `"include_v4": true` (and optional `"v4_parts": 1`) ONLY when a V4 Studio episode is explicitly requested.
- Add `"track_mode": "v4_studio_only"` (with `"v4_parts": 1`) to produce a standalone V4 Studio episode.
