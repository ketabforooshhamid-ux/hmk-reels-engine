---
name: hmk-reels-director
description: Direct, build, voice, QA, and ship 100% code-driven 3D Instagram Reels (1080x1920, Persian) on branch lego-solo-story for hamidhmk.ir.
---

# HMK Reels Director (`lego-solo-story`)

Single canonical workflow for directing and shipping `hamidhmk.ir` Reels. Supersedes all legacy AI-still, clay-V4, and `Charon` workflows.

## 1. Visual Architecture (100% Code-Driven 3D)
- **Engine:** `@remotion/three` + `Three.js`, satin-matte ABS `RoundedBoxGeometry`.
- **Zero AI Images/Videos:** Do NOT generate images, use `image_references`, or reference clay stills.
- **Stage:** Warm sunlit studio (`#F3EBD9`–`#E0CFB4`). Keep HUD elements outside the 3D camera.
- **Bones & Heart Lights:** Hierarchical bones (`hipBone -> spineBone -> headBone`, `shoulderL/R`). Emotional state driven by chest heart-light color/intensity (`#f4c045` warm vs `#6b7c88` low/sad).
- **Dual-Form Shared Cat:**
  - **Story:** `quadruped_4_legs`, natural non-repetitive empathy walk toward the character with the lowest heart-light.
  - **Solo:** `bipedal_2_legs_angelic`, upright 2-legged with translucent golden wings.

## 2. Cadence, Script & Retention
- **Cadence:** `STORY -> SOLO (same topic) -> NEXT TOPIC`.
- **Duration & Rhythm:** `32–38s`, `1.85–2.05` wps, `4–5` w/cue, `350–500ms` pauses, `3–7s` visual resets.
- **Structure:** 1-Question Therapeutic Rescuer + seamless CTA-to-hook loop.
- **Reusable Motion Kits:** `CandleCompassPulse`, `DynamicEnumeration`, `TactileHeartTether`.

## 3. Voice Lock (`OWNER_VOICE` — `حمید کتابفروش`)
- Follow `docs/AUDIO_PROTOCOL.md` exactly: Gemini TTS **`Iapetus`** (no full-text diacritics, apply `scripts/pronunciation_map.json`, retry + key rotation) → pre-gate (`-38dB`, `-6dB`) → RVC `HMK_v3` (`rmvpe`, `pitch 0`, `index_rate 0.55`, `rms_mix_rate 0.72`, `protect 0.50`, `20s` chunks) → `atempo=1.04` → post-gate `-40dB` → EQ (`180Hz +2.5dB`, `420Hz -1.5dB`, `3200Hz +2.0dB`) → **`loudnorm=I=-13.0:TP=-1.0:LRA=9`**.
- Speaker label strictly **`حمید کتابفروش`** (never `راوی`).
- SFX anchored by `cueIndex` (`-29dB` bed, `58–115 BPM`, `0.25–0.40s` `silence_drop`, `-5dB` smart ducking).

## 4. On-Screen & Captions
- Brand pill `HAMIDHMK.IR` + minimal golden heart SVG top-left (`top: 56px, left: 60px`).
- Captions mandatory from frame 1 (`[L-003]`), `HmkFonts`/`VazirmatnLocal`, `48–52px`, `display: block`, `textWrap: "balance"`, `104px` side margins, `bottom >= 305px`, `right >= 120px`, top `28–30%` headroom.
- **Forbidden Labels:** `لگو`, `لوگو`, `قسمت ۱`, `قسمت ۲`, `راوی`, `استودیو V4`, `V4 STUDIO`, `Solo Clay V4`, `سولو خمیری`.

## 5. Render, QA & Publish
- Render muted in Remotion, mux via `ffmpeg -shortest -movflags +faststart` (`< 7 MB`).
- No per-frame full-screen `backdropFilter: blur(...)`.
- QA gate: **`>= 85/100`**, `OWNER_VOICE` verified, inspect **`6+` `remotion still` frames**, style registry CI check.
- Publish strictly as Instagram **Trial Reel** (`is_shared_to_feed: false`, `graduation_strategy: "MANUAL"`), `4–6h` spacing.
