# HMK Reels Engine — Stateless LLM Bible (Method 1 Locked)

> **Purpose:** Every visual, character, cat-behavior, audio, render, and Instagram Trial Reel publishing rule required so a **stateless LLM with zero prior memory** produces exact Laika/Aardman-grade stop-motion clay reels on the first try.

## 1. Canonical Two-Track System (Locked)

| Track Name (Persian) | Template File | Status | Role of the Cat |
| --- | --- | --- | --- |
| **سولو خمیری** (`Solo Clay V4`) | `src/templates/SoloClayV4Template.tsx` | **Active Default** | **Upright, human-like narrator** speaking directly to the viewer (psychology breakdown, comparison card, 3 signs, 1-question rescuer). |
| **استودیو V4** (`V4 Studio`) | `src/templates/V4StudioTemplate.tsx` | **Active Opt-In** | **Natural-sized passive house cat** (four-legged feline posture — sitting on windowsills, curled on sofa armrests, resting on rugs) silently observing Mina & Arash's story. |
| *Legacy V3.4 / Story V4* | `SoloV34Template.tsx`, `StoryV4Template.tsx` | **ARCHIVED & LOCKED** | Read-only historical reference. Never use for new episodes. |

## 2. Method 1 Visual Standard (Permanently Locked — Zero SVG Characters!)

- **NEVER draw Mina, Arash, or the Cat as vector SVG shapes** inside `V4StudioTemplate.tsx`.
- For every V4 Studio episode, generate **full-frame `9:16` photorealistic stop-motion clay & knitted-wool scene images** using the canonical Mina & Arash reference photos (plus consistent matte-clay slate-blue cat wearing a terracotta knit scarf & tiny embossed golden heart collar charm).
- **Mandatory Cat-Scale & Posture Rule:**
  - Inside **V4 Studio story scenes**, the cat is **ALWAYS a real, natural-sized house cat** on four paws (never standing upright like a human, never pasted as an opaque circle sticker). It moves naturally across locations between scenes (windowsill → sofa armrest → floor rug → close-up bridge look toward camera).
  - **Only in Solo Clay V4** is the cat an upright human-like character addressing the audience.
- **Headroom & Caption Safe Zones:** Leave calm clean wall headroom in the top `28%` and uncluttered floor/table surface in the bottom `25%` of every generated 9:16 scene so callout pills and Persian captions stay crisp without covering faces.
- **Zero Internal Engine Labels on Viewer-Facing Frames:** Never render `"استودیو V4"`, `"V4 STUDIO"`, `"Solo Clay V4"`, or `"سولو خمیری"` inside video frames, callouts, covers, or captions. Use only clean Persian titles like `قسمت ۱ • تلهٔ ناجی‌بازی` and `قسمت ۱ از ۲`.

## 3. Motion Grammar (`V4StudioTemplate.tsx`)

- Silky **22-frame cubic crossfade** (`Easing.inOut(Easing.cubic)`) between `sceneImages`.
- Subtle slow-in/slow-out **Ken Burns push-in** (`1.0 -> 1.055`) + gentle alternating horizontal drift (`±10px`) + calm breathing micro-lift (`±1.6px`). Zero sudden zoom.
- Soft warm sunlit dust motes (`V4PaperAtmosphere`).
- Inset rounded progress bar lifted clear of Instagram mobile bottom UI (`bottom: 24`, `left: 56`, `right: 56`).

## 4. Symmetric Cards (`SoloClayV4Template.tsx`)

- Comparison grid MUST use `alignItems: "stretch"`, cards use `display: "flex"`, `flexDirection: "column"`, `justifyContent: "center"`, and body copy uses `textWrap: "balance"` so no orphan word wraps onto a second line.
- Trap card uses muted terracotta tint + `×` badge; healthy card uses richer warm amber gold + `✓` badge.
- Progress bar lifted cleanly at `bottom: 24`.

## 5. Persian Audio & Lip-Sync Pipeline

- **Zero diacritics (harakat)** in Persian TTS scripts — natural unvocalized Tehrani Persian only.
- Voices: Narrator/Cat = `Charon`, Mina = `Aoede`, Arash = `Fenrir`.
- Mastered to `44.1kHz mono`, `80Hz HP`, `13.5kHz LP`, `180Hz +1.4dB`, `420Hz -1.2dB`, `3200Hz +1.0dB`, **`-13.5 LUFS`**.
- Generate 30fps RMS envelope JSONs (`public/audio/<ep>_env.json`).

## 6. Headless Render & Trial Reel Publishing

- Leave `audioFile: ""` in specs during headless sandbox renders (avoids `ECONNREFUSED ::1:3000`); mux mastered `.wav` via `ffmpeg` after render.
- Always run `npx tsc --noEmit` and visually inspect rendered `npx remotion still` frames before committing or publishing.
- Composio's `INSTAGRAM_POST_IG_USER_MEDIA` strips `trial_params`. Always publish **Trial Reels** via direct `proxy_execute` on `/v21.0/me/media` with `"share_to_feed": false` and `"trial_params": {"graduation_strategy": "MANUAL"}`, then confirm `is_shared_to_feed: false` on the published object.
