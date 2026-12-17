---
name: alternating-cadence-pipeline
description: Enforces the isolated dual-track pipeline (Story Track vs Solo Track), mandatory alternating cadence (Story -> Solo on same topic -> Next Topic Story), and locked HMK_v3 RVC voice pipeline.
---

# Alternating Cadence & Isolated Pipeline Standard

## 1. Mandatory Alternating Cadence (ZERO EXCEPTIONS)
Every topic is published as a **paired 2-part cycle**:

1. **Part 1 — STORY (`V4StudioTemplate`):** Domestic 10-second moment with Mina, Arash, and the silent slate-blue clay cat watching. Ends with a seamless loop + page CTA.
2. **Part 2 — SOLO (`SoloClayV4Template`):** Direct-to-camera dissection of the **exact same topic** by the unified slate-blue clay cat in Hamid's real `HMK_v3` voice.
3. **Next Topic — STORY:** Only after Part 2 (Solo) is completed and published may the engine move to the next psychological topic!

## 2. Isolated Pipeline Architecture
Never mix Story and Solo styling, templates, or asset prompts in the same episode file.

- **Track A — Story (`V4StudioTemplate.tsx`):**
  - Warm cream-plaster studio (`#EAE3D5`–`#F2ECE0`).
  - Anchored via `image_references` to `ep33_s1_entry.jpg` / `ep35_s1_spill.jpg`.
  - Audio: `HMK_v3` narrator (`hook` + `end_loop`) + distinct Mina (`Aoede`) & Arash (`Fenrir`) dialogue.
- **Track B — Solo (`SoloClayV4Template.tsx`):**
  - Warm cream-plaster studio (`#EAE3D5`–`#F2ECE0`).
  - Anchored via `image_references` to the unified Russian-Blue cat identity (matching Story Cat face/eyes/nose/scarf/heart).
  - Audio: 100% `HMK_v3` narrator (`OWNER_VOICE`).

## 3. Locked Voice Pipeline (`OWNER_VOICE` — Approved 2026-12-17)
- Base TTS: Gemini TTS `Iapetus` on **unvocalized** Tehrani Persian (zero harakat, zero banned calques).
- Pre-gate: `agate=threshold=-38dB:ratio=6:attack=5:release=50,volume=-6dB`.
- RVC Inference (LOCAL, MANDATORY):
  - Model: `downloads/rvc_model_v3/HMK_v3.pth`
  - Index: `downloads/rvc_model_v3/HMK_v3.index`
  - Flags: `--f0-method rmvpe --pitch 0 --index-rate 0.55 --rms-mix-rate 0.72 --protect 0.50 --format wav --overwrite`
- Post-master: `atempo=1.04`, post-gate `-40dB`, studio chest EQ, `loudnorm=I=-13:TP=-1.0:LRA=9`.
- **Release Gate:** Never publish raw `Charon`/`Iapetus` as the narrator voice.

## 4. Publishing Gate
- Always publish strictly as **Trial Reel** (`share_to_feed: false`, `trial_params: {"graduation_strategy": "MANUAL"}`).
- Verify `is_shared_to_feed: false` via Instagram Graph API immediately after publishing.
