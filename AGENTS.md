# AGENTS.md — Mandatory Entrypoint for Zero-Memory Agents

Repository: `ketabforooshhamid-ux/hmk-reels-engine`
Active & ONLY Branch: **`feat/hmk-v3-plus-v4`**

## Mandatory Reading Order (Before Generating Any Episode)
1. `src/v4/pipelineLock.json` — Machine-readable locks & next required episode (`STORY -> SOLO -> NEXT TOPIC`).
2. `skills/visual-consistency-lock/SKILL.md` — Cream-studio palette, canonical `image_references`, unified cat identity, locked UI safe zones, zero AI video.
3. `skills/alternating-cadence-pipeline/SKILL.md` — Dual-track isolation (`V4StudioTemplate` vs `SoloClayV4Template`), Story-then-Solo rule, approved `HMK_v3` RVC voice pipeline.
4. `skills/hmk-reels-director/SKILL.md` — Core creative & directing standard.
5. `skills/dopamine-story-retention/SKILL.md` — 3–7s eye/ear resets, aggressive hook, seamless loop.
6. `skills/persian-voice-and-copy/SKILL.md` — Natural Tehrani Persian, zero harakat, zero banned calques (`تعمیر`, etc.).
7. `skills/design-taste-guardrail/SKILL.md` — Typography, contrast, anti-slop guardrails.

## Hard Rules
- **Alternating Cadence:** Every Story episode MUST be followed by a Solo episode on the **exact same topic** before moving to the next topic.
- **No AI Video Generation:** 100% Remotion code motion graphics on crisp static `9:16` stop-motion clay stills.
- **Locked Visual Universe:** Always use warm cream-plaster studio (`#EAE3D5`–`#F2ECE0`) and pass canonical anchor images in `image_references`. Never generate from text alone. Never place `hamidhmk.ir` pill at top-right (collides with Instagram `+` icon).
- **Locked Voice Pipeline (`OWNER_VOICE` — Approved 2026-12-17):** Narrator tracks MUST pass through local `HMK_v3.pth` + `HMK_v3.index` (`rmvpe`, `index-rate 0.55`, `rms-mix-rate 0.72`, `protect 0.50`, `atempo=1.04`, `-13 LUFS`). Mina (`Aoede`) and Arash (`Fenrir`) stay on their character voices.
- **Publishing:** Always publish strictly as Trial Reel (`share_to_feed: false`, `trial_params: {"graduation_strategy": "MANUAL"}`).
- **Sync Gate:** Always run `npm run sync:all` before committing.
