# HMK Solo Clay V4 & V4 Studio Production Protocol

> **Active Standard (Updated 2026-12-16):** Legacy `StoryV4Template` (`story` track) is **permanently retired**. By default, the engine produces **Solo-only** using **Solo Clay V4 (`src/templates/SoloClayV4Template.tsx`)**. V4 Studio (`V4StudioTemplate.tsx`) runs **only** when explicitly requested (`"include_v4": true`).

## 1. Locked Default Track — Solo Clay V4 (`src/templates/SoloClayV4Template.tsx`)
- **Theme (Daytime V4 Studio Palette):**
  - Paper Base: `#F3E8D2` | Golden Cream: `#FFF6DC` | Sunlit Ochre: `#F6C453` | Amber Shadow: `#D98A2B`
  - Espresso Ink: `#231A16` | Espresso Soft: `#4A3B33` | Terracotta: `#C86D51` | Sage Slate: `#4E6166`
- **Locked Mascot Identity (Matte Clay Cat):**
  - Deep navy-charcoal matte clay body (`#2B3A4A`), cozy terracotta felted wool scarf (`#C86D51`), rounded terracotta palms, glossy dark eyes with soft catchlights, and a single embossed golden heart (`#F6C453`).
  - Three consistent `9:16` vertical poses (top 30% & bottom 26% plain sunlit cream headroom so cards & captions never touch the character):
    - `clay_cat_916_explaining.jpg`: https://drive.google.com/file/d/17yUmxxioqgGKpMUjD5JOp4zuABJDczN0/view?usp=drivesdk
    - `clay_cat_916_concern.jpg`: https://drive.google.com/file/d/1qTZzw8L62nnMvGctdSWGVAYjuF-3ZnKk/view?usp=drivesdk
    - `clay_cat_916_clarity.jpg`: https://drive.google.com/file/d/1lqNFoYGyBTUea4l4ZVYDXfh2YboysqoM/view?usp=drivesdk
- **Motion & Interactivity Rules:**
  - Smooth 18-frame ease-in-out crossfade between poses (`explaining` -> `concern` -> `clarity`).
  - Slow breathing scale + moving-average RMS micro-bob (`getSmoothRms`, zero jitter).
  - **Active word zoom pulse:** highlighted caption word springs in (`0.88 -> 1.04`) and breathes softly (`±2.4%`) on sunlit ochre pill (`#F6C453`).
  - **Active popup zoom pulse:** active comparison half (`leftFocusSec` / `rightFocusSec`), sign card badge, and rescuer card gently scale up while active and settle cleanly.
  - Frosted warm glass cards (`rgba(255, 246, 220, 0.78)`, `backdropFilter: blur(14px)`).
  - Unified cover frame rendered on frames `0..2`.
- **Reference Episode:** `src/ReelEp30_UnconditionalLoveClay.tsx` (`34.63s`, `3.0 MB`, `1080×1920`).

## 2. Opt-In Track — V4 Studio (`src/templates/V4StudioTemplate.tsx`)
- Runs **only** with `"include_v4": true` (or `"track_mode": "v4_studio_only"`).
- Uses `src/v4/components/` (`V4Backgrounds`, `V4CharacterMina`, `V4CharacterArash`, `V4CaptionTrack`, `V4MotionCallout`, `V4PaperAtmosphere`, `V4BrandWatermark`).
- Speakers strictly `narrator` (Hamid), `mina`, and `arash`.

## 3. Locked Typography (`Vazirmatn` + `VazirmatnLocal`)
- Always register **both** `Vazirmatn` and `VazirmatnLocal` (`400`, `600 700`, `800 900` `.woff2` from `public/fonts/`) via `@font-face` so Linux renders never fall back to system fonts.

## 4. Locked Audio Chain (V2.x Proven Baseline)
- **Narrator:** Gemini TTS `Charon` -> **NO `atempo` before RVC (`tempo=1.0`)** -> **NO harakat injection** -> RVC `HMK_v3` -> balanced studio EQ (`80Hz HP`, `13.5kHz LP`, `180Hz +1.4dB`, `420Hz -1.2dB`, `3200Hz +1.0dB`, `-13.5 LUFS`).
- **V4 Studio Characters (`mina`, `arash`):** Pure Google Gemini TTS (`Aoede`, `Fenrir`, `tempo=1.0`) normalized to `-13 LUFS`.

## 5. Queue & Single-Episode Mode (`content/QUEUE.json` + `scripts/auto_produce.py`)
- Default `"status": "pending"` produces **1 Solo episode only**. Add `"include_v4": true` ONLY when a V4 Studio episode is explicitly requested.

## 6. Canonical Track Names & Archived Legacy Templates (Locked 2026-12-16)
Only **two** templates are active. All earlier templates are **archived & locked** (do not modify or use for new episodes):

- **سولو خمیری (`SoloClayV4Template.tsx`)** — Active **default** single-narrator clay cat template.
- **استودیو V4 (`V4StudioTemplate.tsx`)** — Active **opt-in** Mina & Arash clay story template (`"include_v4": true`) with the passive observer cat grounded inside each scene corner.

### Archived & Locked (Read-Only)
- `src/templates/SoloV34Template.tsx` (replaced by `SoloClayV4Template.tsx`)
- `src/templates/StoryV4Template.tsx` (replaced by `V4StudioTemplate.tsx`)
- See `src/templates/archive/README.md`.
