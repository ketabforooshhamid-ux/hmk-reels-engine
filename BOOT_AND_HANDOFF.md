# BOOT_AND_HANDOFF.md — Stateless Agent Entrypoint (`feat/hmk-v3-plus-v4`)

Read this file, `AGENTS.md`, and `src/v4/pipelineLock.json` BEFORE making any edit.

## 1. Current Single-Branch Architecture
- **Active Branch:** `feat/hmk-v3-plus-v4` (ONLY active branch).
- **Publishing Gate:** `publishingHold: true` in `src/v4/pipelineLock.json`. No Instagram publishing until a clean CI run passes all fail-closed checks and the owner approves.
- **Canonical Tracks & Cadence:** **`STORY -> SOLO (same topic) -> NEXT TOPIC STORY`**
  - `STORY`: `V4StudioTemplate` (Mina & Arash stop-motion clay scene + unified blue-grey clay cat narrator).
  - `SOLO`: `SoloClayV4Template` (unified blue-grey clay cat narrator, terracotta scarf, golden heart, warm cream studio).
  - `LEGACY_V34_STICKMAN`: `SoloV34Template` (archived; excluded from active cadence).

## 2. Locked Voice SSOT (Owner Approved 2026-12-17)
- **Narrator / Cat:** Gemini **`Iapetus`** -> RVC **`HMK_v3.pth` + `HMK_v3.index`**
  - `f0_method`: `rmvpe`, `pitch`: `0`, `index_rate`: `0.55`, `rms_mix_rate`: `0.72`, `protect`: `0.50`
  - Post-master: `atempo=1.04`, post-gate `-40dB`, **`-13.0 LUFS`**, true peak `-1.0 dBFS`
  - Reference sample: `public/audio/ep37_voice.wav`
- **Characters (native Gemini TTS, NO RVC):** `mina` (`Aoede`), `arash` (`Fenrir`), `sara` (`Kore`), `critic` (`Orus`), `partner` (`Puck`) — all `-13.0 LUFS`.
- **Zero harakat, zero translationese.**

## 3. Locked Visual Universe & Safe Zones
- **Palette:** Warm cream studio (`#F2ECE0`–`#EAE3D5`), terracotta (`#C96846`), golden heart (`#E6B84C`). Dark/obsidian backgrounds (`#121518`, `#070B14`) are banned.
- **Safe Zones (`1080x1920`, `30fps`):** Brand pill top-left (`top: 56`, `left: 60`), content top min `190px`, right clear `120px`, bottom clear `290px`.
- **Motion Standard:** Stepped stop-motion character cadence (`Math.floor(frame / 2) * 2`), hard pose cuts with 3-frame squash (no ghosting crossfades), `cameraRig` zoom `1.0 -> 1.08`, clay soft shadows (no glassmorphism `blur(14px)`), smooth UI cards & captions using `HMK_SPRING` / `HMK_EASING`.

## 4. Known Blockers Before Clean CI Render
- Binary assets under `public/` (local Vazirmatn `.woff2` fonts, `v4_scenes/*.jpg`, clay cat stills, `public/audio/ep37_voice.wav`) must be committed to the repo or fetched from verified storage before a clean runner can render MP4s.
- Duplicate `content/episodes/` punishment schema sets await owner selection before deletion.
- `fix/hmk-v3-plus-v4-verified-pipeline` is diverged/stale (still uses `Charon`); await owner confirmation to archive/delete.
