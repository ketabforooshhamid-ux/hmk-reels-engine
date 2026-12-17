# AGENTS.md — Mandatory Entrypoint for Zero-Memory Agents

Repository: `ketabforooshhamid-ux/hmk-reels-engine`
Single Active Branch: **`feat/hmk-v3-plus-v4`**
Publishing State: **`publishingHold: true`** (do NOT publish to Instagram until a clean CI run passes all gates and the owner approves).

## Mandatory Reading Order
1. `src/v4/pipelineLock.json` — Machine-readable locks (`Iapetus + HMK_v3`, safe zones, `STORY -> SOLO` cadence, `publishingHold`).
2. `content/VOICE_CAST.json` & `src/v4/config/voiceIdentity.ts` — Voice identity SSOT.
3. `src/shared/brandTokens.ts` & `src/shared/characterDNA.ts` — Warm cream studio palette & safe zones SSOT.
4. `skills/visual-consistency-lock/SKILL.md` — Visual anchor & unified cat rules.
5. `skills/alternating-cadence-pipeline/SKILL.md` — `STORY -> SOLO (same topic) -> NEXT TOPIC STORY`.
6. `skills/dopamine-story-retention/SKILL.md` — Hook, 3–7s resets, loop rules.
7. `skills/persian-voice-and-copy/SKILL.md` — Natural Tehrani Persian, zero harakat, zero calques.

## Hard Rules
- **Locked Voice Pipeline (Owner Approved 2026-12-17):** Narrator/Cat = Gemini **`Iapetus`** -> local RVC **`HMK_v3.pth` + `HMK_v3.index`** (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`, `atempo=1.04`, **`-13.0 LUFS`**, true peak `-1.0 dBFS`). Mina = native Gemini `Aoede`; Arash = native Gemini `Fenrir` (`-13.0 LUFS`, no RVC). Reference sample: `public/audio/ep37_voice.wav`.
- **Locked Visual & Safe Zones:** Warm cream studio (`#F2ECE0`–`#EAE3D5`). Banned dark backgrounds (`#121518`, `#070B14`). Brand pill strictly **top-left (`top: 56px`, `left: 60px`)**. Content top min `190px`, right clear `120px`, bottom clear `290px`.
- **Zero AI Video Generation:** 100% Remotion code motion graphics on crisp static `9:16` stop-motion clay stills anchored via `image_references`.
- **Publishing Hold:** Always publish strictly as Trial Reels (`is_shared_to_feed: false`) and only after `publishingHold` is lifted by the owner.
- **Asset Check:** Binary `public/` assets (fonts, clay stills, `ep37_voice.wav`) are required before clean CI rendering; never claim a clean checkout render works while assets are absent.
