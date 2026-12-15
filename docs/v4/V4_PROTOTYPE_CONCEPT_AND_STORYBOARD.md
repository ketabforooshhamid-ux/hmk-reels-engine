# HMK V4 — Prototype Episode 01: «صندلیِ خالیِ کنارِ پنجره» (*The Empty Chair by the Window*)

## 1. Visual Direction & Original HMK V4 Identity
- **Production Line:** Sibling V4 2D-led animation direction (separate from V3/V3.2 dark-void motion graphics).
- **Palette:** Warm yellow dominant (`#F6C453` Sunlit Ochre, `#FBE192` Warm Honey, `#FFF6DC` Golden Cream) grounded by Deep Espresso Ink (`#231A16`), Terracotta (`#C86D51`), and Muted Sage-Slate (`#4E6166`) for contrast beats.
- **Characters:**
  - **Mina (مینا):** Primary protagonist — warm ochre coat, tousled dark bob with stray lock, subtle breathing, micro-blinks, gaze shifts, and controlled posture/hand acting (`V4CharacterMina.tsx`).
  - **Arash (آرش):** Secondary character — taller silhouette, slate-teal overshirt, distracted phone posture (`V4CharacterArash.tsx`).
- **Modularity:** All palette colors, voice configs, scene camera presets, dialogue lines, and captions are isolated in `src/v4/episodes/ep01/config.ts` and `audio_manifest.json`.

## 2. Audio Track Architecture (Separate Stems Until Final Mix)
1. **Track 1 — Narrator (`track_01_narration.wav`):** Owner-provided voice recording ONLY (`Hamid`). Never substituted with generic TTS.
2. **Track 2 — Mina (`track_02_char_mina.wav`):** Google/Gemini TTS (`gemini-3.8-flash-tts`, voice: `Kore`, configurable in `config.ts`).
3. **Track 3 — Arash (`track_03_char_arash.wav`):** Google/Gemini TTS (`gemini-3.8-flash-tts`, voice: `Fenrir`, configurable in `config.ts`).
4. **Track 4 — Warm Studio Bed & Foley (`track_99_sfx_bed.wav`):** Procedural warm harmonic pad + transition chimes.

## 3. Asymmetric Storyboard (4 Distinct Visual Designs — 36s @ 30fps)
1. **Scene 1 (`0.0s–8.0s`, `0–240f`) — `WIDE_ASYMMETRIC` ("The Sunlit Café Window"):** Window & empty chair on left third in soft shadow; Mina seated on right third holding a warm ceramic mug with rising steam; Persian title integrated on wall plane.
2. **Scene 2 (`8.0s–18.0s`, `240–540f`) — `OTS_SPLIT_DEPTH` ("The Invisible Shrinking"):** Arash in soft-blurred foreground left checking phone; Mina mid-ground right as warm yellow light narrows into cool sage-slate shadow; hand-drawn ink ripples on dialogue.
3. **Scene 3 (`18.0s–27.0s`, `540–810f`) — `ECU_COLLAGE` ("The Quiet Weight"):** Extreme Close-Up on Mina's face at upper-left rule-of-thirds intersection over torn-paper collage strips (warm yellow vs. muted slate) showing internal split; forced smile drops into quiet tension.
4. **Scene 4 (`27.0s–36.0s`, `810–1080f`) — `LOW_ANGLE_EXPANSION` ("Choosing Your Own Seat"):** Open golden-hour architectural archway, swaying botanical leaf shadow, Mina centered and grounded with open posture.
