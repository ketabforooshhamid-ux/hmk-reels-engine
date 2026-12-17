# HMK Reels Engine — Stateless LLM Bible (Method 1 Locked)

> **🔒 ACTIVE BRANCH LOCK:** **`feat/hmk-v3-plus-v4` is the MAIN and ONLY active branch** for `ketabforooshhamid-ux/hmk-reels-engine`. All other branches and legacy templates (`SoloV34Template.tsx`, `StoryV4Template.tsx`) are **ARCHIVED & READ-ONLY**. Never develop on or deploy from legacy branches.
>
> **Purpose:** Every visual, character, cat-behavior, voice-identity, dynamic-animation, render, and Instagram Trial Reel publishing rule required so a **stateless LLM with zero prior memory** produces exact Laika/Aardman-grade stop-motion clay reels on the first try.

## 1. Canonical Two-Track System (Locked)

| Track Name (Persian) | Template File | Status | Role of the Cat |
| --- | --- | --- | --- |
| **سولو خمیری** (`Solo Clay V4`) | `src/templates/SoloClayV4Template.tsx` | **Active Default** | **Upright, human-like narrator** speaking directly to the viewer (psychology breakdown, comparison card, 3 signs, 1-question rescuer). **Same visual Identity ID as Story Cat.** |
| **استودیو V4** (`V4 Studio`) | `src/templates/V4StudioTemplate.tsx` | **Active Opt-In** | **Natural-sized passive house cat** (four-legged feline posture — sitting on windowsills, curled on sofa armrests, resting on rugs) silently observing Mina & Arash's story. |
| *Legacy V3.4 / Story V4* | `SoloV34Template.tsx`, `StoryV4Template.tsx` | **ARCHIVED & LOCKED** | Read-only historical reference. Never use for new episodes. |

## 2. Unified Cat Visual Identity ID (Locked Across Both Tracks)

- Both the **Story Cat** (passive, four-legged, natural house-cat scale inside `V4StudioTemplate.tsx`) and the **Solo Cat** (upright human-like narrator inside `SoloClayV4Template.tsx`) share the **exact same visual Identity ID**:
  - Matte slate-blue Russian-Blue / British-Shorthair polymer clay fur with subtle hand-sculpted fingerprints.
  - Glossy dark green-amber glass eyes, subtle soft pink-gray nose, delicate fine whiskers.
  - Hand-knitted terracotta-rust chunky wool scarf with a tiny embossed **golden heart charm**.
  - Active Solo Clay poses stored in `public/assets/`: `clay_cat_916_explaining.jpg`, `clay_cat_916_concern.jpg`, `clay_cat_916_clarity.jpg`.

## 3. Method 1 Visual Standard (Permanently Locked — Zero SVG Characters!)

- **NEVER draw Mina, Arash, or the Cat as vector SVG shapes** inside `V4StudioTemplate.tsx`.
- For every V4 Studio episode, generate **full-frame `9:16` photorealistic stop-motion clay & knitted-wool scene images** using the canonical Mina & Arash reference photos plus the unified Story Cat.
- **Mandatory Cat-Scale & Posture Rule:**
  - Inside **V4 Studio story scenes**, the cat is **ALWAYS a real, natural-sized house cat** on four paws (never standing upright like a human, never pasted as an opaque circle sticker). It moves naturally across locations between scenes (windowsill → sofa armrest → floor rug → close-up bridge look toward camera).
  - **Only in Solo Clay V4** is the cat an upright human-like character addressing the audience.
- **Headroom & Caption Safe Zones:** Leave calm clean wall headroom in the top `28%` and uncluttered floor/table surface in the bottom `25%` of every generated 9:16 scene so callout pills and Persian captions stay crisp without covering faces.
- **Zero Internal Engine Labels on Viewer-Facing Frames:** Never render `"استودیو V4"`, `"V4 STUDIO"`, `"Solo Clay V4"`, or `"سولو خمیری"` inside video frames, callouts, covers, or captions. Use only clean Persian titles like `قسمت ۱ • تلهٔ ناجی‌بازی` and `قسمت ۱ از ۲`.

## 4. Bigger, Bolder Dynamic Popups & Text Animation

- **Callout Pills (`src/v4/components/V4MotionCallout.tsx`):** `fontSize: 40–42px`, generous padding (`22px 34px 24px`), spring overshoot scale on enter (`0.84 -> 1.09 -> 1.02`), gentle active breathing (`±2.2%`), and pulsing dot indicator (`±22%`).
- **Captions (`src/v4/components/V4CaptionTrack.tsx`):** `fontSize: 48–52px`, speaker badge `32px`, active pop (`0.86 -> 1.07 -> 1.0`) with subtle breathing (`±1.4%`).
- **Solo Clay Cards & Highlights (`src/templates/SoloClayV4Template.tsx`):**
  - Comparison grid uses `alignItems: "stretch"` and `textWrap: "balance"`. Active card zooms up prominently (`1.085 ± 2.2%`) while inactive card scales softly down (`0.93`).
  - Heading `32px`, card title `30px`, body `25px`; sign badge `84×84`, sign title `39px`, detail `27px` (`±2.6%` pulse); rescuer question `44px` (`±2.4%` breathe); highlighted caption `50px` (`0.86 -> 1.10 ± 3.2%`).
- Progress bar lifted cleanly at `bottom: 24`, `left: 56`, `right: 56`.

## 5. Locked Voice Identity Mapping (`src/v4/config/voiceIdentity.ts`)

- **Zero diacritics (harakat)** in Persian TTS scripts — natural unvocalized Tehrani Persian only (`allowHarakat: false`).
- Canonical locked speaker config in **`src/v4/config/voiceIdentity.ts`**:
  - **Cat / Narrator (`narrator`):** **Hamid's voice** — Gemini TTS `Charon` → RVC **`HMK_v3`**, mastered to **`-13.5 LUFS`**.
  - **Mina (`mina`):** **Mina's own voice** — Gemini TTS `Aoede`, mastered to **`-13.0 LUFS`**.
  - **Arash (`arash`):** **Arash's own voice** — Gemini TTS `Fenrir`, mastered to **`-13.0 LUFS`**.
- Audio format: `44.1kHz mono`, `80Hz HP`, `13.5kHz LP`, `180Hz +1.4dB`, `420Hz -1.2dB`, `3200Hz +1.0dB`.
- Generate 30fps RMS envelope JSONs (`public/audio/<ep>_env.json`).

## 6. Headless Render & Trial Reel Publishing

- Leave `audioFile: ""` in specs during headless sandbox renders (avoids `ECONNREFUSED ::1:3000`); mux mastered `.wav` via `ffmpeg` after render.
- Always run `npx tsc --noEmit` and visually inspect rendered `npx remotion still` frames before committing or publishing.
- Composio's `INSTAGRAM_POST_IG_USER_MEDIA` strips `trial_params`. Always publish **Trial Reels** via direct `proxy_execute` on `/v21.0/me/media` with `"share_to_feed": false` and `"trial_params": {"graduation_strategy": "MANUAL"}`, then confirm `is_shared_to_feed: false` on the published object.
