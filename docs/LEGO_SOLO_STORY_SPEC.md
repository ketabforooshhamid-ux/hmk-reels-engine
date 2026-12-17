# HMK Reels Engine — Canonical Spec (`lego-solo-story`)

**Active Branch:** `lego-solo-story` | **Locked:** `2026-12-17`
All previous branches remain preserved untouched (see `docs/LEGACY_ARCHIVE.md`).

## 1. Non-Negotiable Voice Lock (`OWNER_VOICE`)
- **Speaker label on screen:** `حمید کتابفروش` (never `راوی`).
- **Narrator engine:** Gemini TTS `Iapetus` (natural spoken Tehrani Persian, zero full-text harakat) -> `scripts/pronunciation_map.json` (15 ambiguous Persian words only) -> pre-gate (`-38dB`, `-6dB`) -> local RVC `downloads/rvc_model_v3/HMK_v3.pth` + `HMK_v3.index` (`rmvpe`, `pitch 0`, `index_rate 0.55`, `rms_mix_rate 0.72`, `protect 0.50`) -> `atempo=1.04` -> post-gate (`-40dB`) -> studio chest EQ (`180Hz +2.5dB`, `420Hz -1.5dB`, `3200Hz +2.0dB`) -> `loudnorm=I=-13.0:TP=-1.0:LRA=9`.
- **Reliability (recovered from archived branches):**
  - Gemini TTS request timeout, retry, and API key rotation (`fix/hmk-v3-plus-v4-verified-pipeline`).
  - RVC CI chunking (`15–35s` segments, default `20s`) + best-effort swap to prevent runner OOM (`main` commit `a98411c2`).
  - Zero `edge-tts` / `gTTS` fallbacks; zero publishing raw TTS as `OWNER_VOICE`.
  - Check articulation of **«بود»** (`[L-013]`) and enforce banned-calque guardrail (`تعمیر کردن`, `فضا نگه داشتن`, `آگاهانه عمل کردن`, `به صورت مؤثر`).
- **Dialogue Cast (`VOICE_CAST.json`):** Mina (`Aoede`), Arash (`Fenrir`), Sara (`Kore`), Critic (`Orus`), Partner (`Puck`) — native Gemini TTS at `-13.0 LUFS` (no RVC).

## 2. 100% Code-Driven 3D Engine (`@remotion/three` + `Three.js`)
- Zero AI images or AI video per episode.
- Satin-matte beveled ABS (`RoundedBoxGeometry`), warm sunlit studio (`#F3EBD9`–`#E0CFB4`), window key + golden rim + radial AO contact shadows + drifting dust motes.
- Full hierarchical bone chains (`hipBone -> spineBone -> headBone`, `shoulderL/R`) with *Illusion of Life* motion (blink, breathing squash & stretch, follow-through on scarf/tail/heart, zero sudden zoom).
- **Emotional Heart Lights:** `#f4c045` (warm/heard) vs `#6b7c88` (dim/hurt).
- **Unified Dual-Form Cat (same DNA, terracotta scarf, golden heart):**
  - **Story Mode:** 4-legged (`quadruped_4_legs`), natural non-repetitive empathy walker that moves to whichever human has the dimmer heart light.
  - **Solo Mode:** 2-legged angelic (`bipedal_2_legs_angelic`), upright with soft translucent warm-gold wings.
- **Technical Render Laws (`[L-001]`, `[L-002]`, V2.9):** Render muted in Remotion and mux WAV externally via `ffmpeg -shortest -movflags +faststart` (`< 7 MB`); keep HUD outside camera transform; avoid per-frame full-screen `backdropFilter: blur(...)`.

## 3. On-Screen, Subtitle & Safe-Zone Laws
- **Brand Pill:** `HAMIDHMK.IR` + minimal golden heart SVG strictly **top-left (`top: 56px, left: 60px`)**.
- **Forbidden Labels:** Never display `لگو`, `لوگو`, `قسمت ۱`, `قسمت ۲`, `راوی`, `استودیو V4`, `V4 STUDIO`, `Solo Clay V4`, or `سولو خمیری`.
- **Captions:** Mandatory from frame 1 (`[L-003]`), `HmkFonts` / `VazirmatnLocal` SSOT, `48–52px`, **`display: block`** (never `flex`), `textWrap: "balance"`, `104px` side margins, `bottom >= 305px`, `right >= 120px`, top `28–30%` calm headroom.

## 4. Retention, Story & SFX Design
- **Cadence:** `STORY -> SOLO (same topic) -> NEXT TOPIC`.
- **Sweet Spot:** `32–38s`, `1.85–2.05` words/sec, `4–5` words/cue, `350–500ms` inter-cue pauses.
- **Attention Resets:** Every `3–7s` (eye or ear).
- **SFX (`sfx_engine.py`):** Cue-index anchored (`cueIndex`, never guessed seconds), `-29dB` void bed, `58–115 BPM` heartbeat, `0.25–0.40s` `silence_drop` before reveal, `-5dB` smart ducking under voice.
- **Structure:** Identity/pattern-interrupt hook (`0–3s`), 1-Question Therapeutic Rescuer (`HmkTherapeuticRescuer`), seamless CTA-to-hook loop ending.
- **Recovered Visual Kits (to port into Phase 2/3):** `CandleCompassPulse`, `DynamicEnumeration`, `TactileHeartTether`.

## 5. QA Gate & Publishing Lock
- Minimum score **`>= 85/100`** on every QA axis; mandatory **`OWNER_VOICE`** status; **`6+`** `remotion still` frames visually inspected before final render.
- Style registry CI invariant check (`feat/hmk-style-registry-beta` pattern).
- Instagram Trial Reel **ONLY** (`share_to_feed: false`, `graduation_strategy: "MANUAL"`), spaced `4–6` hours apart.

## 6. Roadmap
1. **Phase 1 (Locked):** Branch `lego-solo-story`, complete 10-branch archive index, unified `pipelineConfig.json` + spec carrying all recovered capabilities.
2. **Phase 2:** Modular `@remotion/three` components (`RiggedHuman.tsx`, `QuadCat.tsx`, `AngelCat.tsx`, `StudioStage.tsx`) + optional `CandleCompassPulse` / `DynamicEnumeration` / `TactileHeartTether` overlays.
3. **Phase 3:** Audio-first RMS envelope wiring (`audioEnergy` -> breathing/heart/jaw/word pop) + cue-anchored `sfx_engine.py` + `pronunciation_map.json` + TTS retry/rotation.
4. **Phase 4:** Ep39 (Solo شب یلدا with bipedal angelic cat) Trial Reel + CI lock enforcing `HMK_v3` params, `>= 85` gate, and style registry invariants.
