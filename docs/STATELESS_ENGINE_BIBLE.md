# HMK Reels Engine — Stateless LLM Bible

> **Purpose:** This document captures every non-obvious visual, animation, audio, code, and Instagram Trial Reel publishing rule discovered through live QA so a **stateless LLM with zero prior conversation memory** can produce episodes at exact studio quality on the first try.

## 1. Canonical Two-Track System (Locked)

| Track Name (Persian) | Template File | Status | Purpose |
| --- | --- | --- | --- |
| **سولو خمیری** (`Solo Clay V4`) | `src/templates/SoloClayV4Template.tsx` | **Active Default** | Single-narrator clay cat explainer (psychology insight, comparison card, 3 signs, 1-question rescuer, seamless CTA-to-hook loop). |
| **استودیو V4** (`V4 Studio`) | `src/templates/V4StudioTemplate.tsx` | **Active Opt-In** | Two-character Mina & Arash clay dialogue drama witnessed by the pure coded observer cat perched inside every room. |
| *Legacy V3.4 / Story V4* | `src/templates/SoloV34Template.tsx`, `src/templates/StoryV4Template.tsx` | **ARCHIVED & LOCKED** | Read-only historical reference. Never use for new episodes. |

## 2. Hard Visual Rules (Learned From Live QA)

1. **ZERO Internal Engine Labels on Viewer-Facing Frames:**
   - Never render `"استودیو V4"`, `"V4 STUDIO"`, `"Solo Clay V4"`, or `"سولو خمیری"` inside video frames, callouts, covers, or captions.
   - Show only audience-facing Persian titles, e.g., `قسمت ۱ • تلهٔ ناجی‌بازی` and `قسمت ۱ از ۲`.
2. **NO Pasted Opaque-Background JPEGs Inside Scenes:**
   - The observer cat in `V4ObserverCat.tsx` MUST remain a **pure coded matte-clay SVG character** (never an `<img>` with circular CSS masking, which produces an ugly white halo on colored rooms).
3. **Sculpted Matte-Clay Character Craft (No Flat Boxes!):**
   - Mina (`V4CharacterMina.tsx`), Arash (`V4CharacterArash.tsx`), and the Observer Cat (`V4ObserverCat.tsx`) must share one cohesive stop-motion matte-clay look:
     - Curved dome shoulders tapering into a rounded hip base (never straight vertical rectangles ending in a hard horizontal cut-off).
     - Soft multi-stop `radialGradient` subsurface shading + warm top-left rim highlights + subtle chin/collar contact shadow.
     - Glossy dark bead eyes with **dual catchlights** (large crisp white dot + tiny warm cream glint).
     - Zero harsh black ink outlines around characters.
     - Terracotta scarf accents tying Mina, Arash, and the Clay Cat into the same visual world.
4. **True Depth Layering (Zero Floating Characters / Zero Pole Piercing):**
   - Render strictly in this Z-order inside the camera-transformed `<AbsoluteFill>`:
     1. `<V4Backgrounds>` (room walls, windows, chair backs, sofa backrest)
     2. `<V4CharacterArash>` & `<V4CharacterMina>` inside `<svg width="1080" height="1920" viewBox="0 0 1080 1920">`
     3. `<V4ForegroundProps>` (wooden café table top + mug, living-room coffee table, night bed edge) **in front of** lower torsos
     4. `<V4ObserverCat>` placed using **world-space SVG `x`/`y` coordinates** so it perches cleanly on the table/surface corner and moves identically with camera zoom/pan.
5. **Disney's *The Illusion of Life* Animation Checklist:**
   - Volume-preserving **squash & stretch** breathing (`scaleY` up slightly when `scaleX` narrows slightly).
   - **Anticipation** dip before subtle observer-cat micro-hops and speaking head nods.
   - **Follow-through & overlapping action** (scarf tails and cat tail sway on a phase-delayed sine wave lagging behind body breathing).
   - **Slow In / Slow Out** cubic easing on every camera move and spring damping on callout/card entrances.
   - **Secondary action** (staggered blinking, occasional ear twitch on the cat, gentle gaze shifts toward the active speaker).
6. **Symmetric Cards & Instagram Safe Zones (`SoloClayV4Template.tsx`):**
   - Comparison grid MUST use `alignItems: "stretch"`, cards use `display: "flex"`, `flexDirection: "column"`, `justifyContent: "center"`, and body copy uses `textWrap: "balance"` so no single orphan word wraps onto a second line.
   - Trap card (`×` badge) uses muted terracotta tint; healthy card (`✓` badge) uses richer warm amber gold for immediate visual contrast.
   - Progress bar must be inset and lifted clear of Instagram mobile bottom UI (`bottom: 24`, `left: 56`, `right: 56`, rounded track).
   - Top callout pill in V4 Studio sits at `topPx={220}` below the brand watermark.

## 3. Persian Audio & Lip-Sync Pipeline

- **Zero diacritics (harakat)** in Persian TTS scripts — natural unvocalized Tehrani Persian only.
- Recommended TTS voices:
  - Narrator / Clay Cat: `Charon`
  - Mina: `Aoede`
  - Arash: `Fenrir`
- Mastering target: `44.1kHz mono`, `80Hz HP`, `13.5kHz LP`, `180Hz +1.4dB`, `420Hz -1.2dB`, `3200Hz +1.0dB`, loudness **`-13.5 LUFS`**.
- Generate 30fps RMS envelope JSONs (`public/audio/<ep>_env.json`) to drive speaking bounce & mouth opening.

## 4. Headless Render Gotchas

- In headless Linux sandboxes, Remotion `<Audio src={staticFile(...)}>` can throw `ECONNREFUSED ::1:3000`. Leave `audioFile: ""` in episode specs during render and mux the mastered `.wav` into the final `.mp4` using `ffmpeg`.
- Always run `npx tsc --noEmit` and render at least 1 QA still frame (`npx remotion still`) per template before committing or publishing.

## 5. Instagram Trial Reel Publishing Recipe (Critical)

- Composio's standard `INSTAGRAM_POST_IG_USER_MEDIA` schema sets `additionalProperties: false` and strips `trial_params`, causing reels to publish **publicly** instead of as Trial Reels.
- **Required Solution:** Create the media container via direct `proxy_execute` on `/v21.0/me/media` with:
  ```json
  {
    "media_type": "REELS",
    "video_url": "<direct_public_or_presigned_url>",
    "caption": "<caption_text>",
    "share_to_feed": false,
    "trial_params": { "graduation_strategy": "MANUAL" }
  }
  ```
- Wait for container status `FINISHED`, then publish using `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH`.
- Always verify `is_shared_to_feed: false` on the returned published media object.
