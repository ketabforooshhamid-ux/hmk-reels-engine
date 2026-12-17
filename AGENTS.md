# AGENTS.md — Single Entrypoint (`ketabforooshhamid-ux/hmk-reels-engine`)

> **STOP — READ THIS FIRST.** This file is the single source of truth for any stateless / zero-memory agent working in this repository. Do NOT follow rules from archived branches, legacy clay/AI-still docs, or stale `Charon` / `src/v4/pipelineLock.json` references.

## 1. Active Branch & Canonical Sources
- **Active Branch:** `lego-solo-story` (all 10 previous branches are read-only archives — never modify or delete them; see `docs/LEGACY_ARCHIVE.md`).
- **Machine-Readable Lock:** `src/lego/pipelineConfig.json` (`v2.0.0`)
- **Full Technical Spec:** `docs/LEGO_SOLO_STORY_SPEC.md`
- **Voice & Audio Protocol:** `docs/AUDIO_PROTOCOL.md` + `content/VOICE_CAST.json` + `scripts/pronunciation_map.json`
- **Repo Skills (read before acting):**
  - `skills/hmk-reels-director/SKILL.md`
  - `skills/visual-consistency-lock/SKILL.md`
  - `skills/persian-voice-and-copy/SKILL.md`
  - `skills/design-taste-guardrail/SKILL.md`
  - `skills/alternating-cadence-pipeline/SKILL.md`
  - `skills/dopamine-story-retention/SKILL.md`

## 2. Non-Negotiable Locked Rules (Zero Drift)
### Visual Engine (100% Code-Driven 3D)
- **Renderer:** `@remotion/three` + `Three.js` with `RoundedBoxGeometry` satin-matte ABS aesthetic.
- **NO AI Images / AI Video per episode.** Never call `image_gen`, `image_references`, or clay-still workflows.
- **Stage:** Warm sunlit studio (`#F3EBD9`–`#E0CFB4`). Keep HUD elements strictly outside the 3D camera.
- **Rig & Emotion:** Hierarchical bone rig (`hipBone -> spineBone -> headBone`, `shoulderL/R`). Emotions shown via chest heart lights (`#f4c045` warm golden vs `#6b7c88` dim/sad cool gray).
- **Dual-Form Shared Cat:**
  - **Story Mode:** `quadruped_4_legs` — natural, non-repetitive empathetic walk toward whichever character has the lowest chest heart-light.
  - **Solo Mode:** `bipedal_2_legs_angelic` — upright 2-legged angel cat with translucent golden wings.

### Voice & Audio Lock (`OWNER_VOICE`)
- **Owner / Narrator:** Strictly **`حمید کتابفروش`** (never `راوی`).
- **TTS:** Gemini TTS **`Iapetus`** ONLY (never `Charon`, `edge-tts`, or `gTTS`). Zero full-text diacritics; apply `scripts/pronunciation_map.json` to the 15 ambiguous words. Retry with API key rotation.
- **RVC:** Local `downloads/rvc_model_v3/HMK_v3.pth` + `HMK_v3.index` (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`, CI chunk `20s`).
- **Mastering Chain:** pre-gate (`agate=-38dB`, `-6dB`) → RVC → `atempo=1.04` → post-gate `-40dB` → EQ (`180Hz +2.5dB`, `420Hz -1.5dB`, `3200Hz +2.0dB`) → **`loudnorm=I=-13.0:TP=-1.0:LRA=9`**.
- **Dialogue Cast (no RVC, `-13.0 LUFS`):** Mina=`Aoede`, Arash=`Fenrir`, Sara=`Kore`, Critic=`Orus`, Partner=`Puck`.
- **Articulation Check:** Always verify crisp «بود» pronunciation (`[L-013]`).
- **Banned Calques:** `تعمیر کردن / تعمیرم کنه / تعمیرکار`, `فضا نگه داشتن`, `آگاهانه عمل کردن`, `به صورت مؤثر`.

### On-Screen & Captions
- **Brand Pill:** `HAMIDHMK.IR` + minimal golden heart SVG at top-left (`top: 56px, left: 60px`).
- **Captions:** Mandatory from frame 1 (`[L-003]`), `HmkFonts` / `VazirmatnLocal`, `48–52px`, **`display: block`** (never `flex`), `textWrap: "balance"`.
- **Safe Zones:** `104px` side margins, `bottom >= 305px`, `right >= 120px`, top `28–30%` headroom.
- **FORBIDDEN On-Screen Labels:** `لگو`, `لوگو`, `قسمت ۱`, `قسمت ۲`, `راوی`, `استودیو V4`, `V4 STUDIO`, `Solo Clay V4`, `سولو خمیری`.

### Cadence, SFX & Technical Render
- **Cadence:** `STORY -> SOLO (same topic) -> NEXT TOPIC`; duration `32–38s`; `1.85–2.05` wps; `4–5` words/cue; `350–500ms` pauses; `3–7s` visual resets.
- **SFX:** `cueIndex`-anchored, `-29dB` bed, `58–115 BPM`, `0.25–0.40s` `silence_drop`, `-5dB` smart ducking.
- **Script Pattern:** 1-Question Therapeutic Rescuer + seamless CTA-to-hook loop.
- **Render:** Render **muted** in Remotion; mux audio externally via `ffmpeg -shortest -movflags +faststart` (`< 7 MB`). No per-frame full-screen `backdropFilter: blur(...)`.
- **CI Env:** `GEMINI_API_KEY: ${{ secrets.GEMINI || secrets.GEMINI_API_KEY }}`.

## 3. QA & Publishing Gate
- Minimum score: **`>= 85/100`** with mandatory `OWNER_VOICE` verification.
- Inspect **`6+` `remotion still` frames** before delivery.
- Run style registry CI check.
- **Instagram Publishing:** Strictly **Trial Reel** (`is_shared_to_feed: false`, `graduation_strategy: "MANUAL"`), `4–6h` spacing between posts.

## 4. Recovered Reusable Kits to Preserve / Port
- `CandleCompassPulse`, `DynamicEnumeration`, `TactileHeartTether`.
