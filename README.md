# HMK Reels Engine

Single active branch: `feat/hmk-v3-plus-v4`.

## Publishing Gate
All Instagram publishing is on **HOLD** (`publishingHold: true` in `src/v4/pipelineLock.json`) until a clean CI run passes all validation gates and the owner explicitly approves publishing.

## Canonical Tracks & Alternating Cadence
Mandatory cadence: **`STORY -> SOLO (same topic) -> NEXT TOPIC STORY`**.

| Track | Template | Visual Identity |
|---|---|---|
| `STORY` | `V4StudioTemplate` | Mina & Arash stop-motion clay scene + unified blue-grey clay cat narrator in warm cream studio (`#F2ECE0`–`#EAE3D5`). |
| `SOLO` | `SoloClayV4Template` | Unified blue-grey clay cat narrator (terracotta scarf + golden heart) in warm cream studio. |
| `LEGACY_V34_STICKMAN` | `SoloV34Template` | Archived legacy template; excluded from active cadence. |

AI video generation is disabled (`aiVideoGenerationAllowed: false`). Motion is 100% Remotion code over crisp static `9:16` clay stills anchored via `image_references`.

## Locked Voice Pipeline (Owner Approved 2026-12-17)
- Narrator / Cat: Gemini **`Iapetus`** -> RVC **`HMK_v3`** (`rmvpe`, `pitch=0`, `index_rate=0.55`, `rms_mix_rate=0.72`, `protect=0.50`, `atempo=1.04`, **`-13.0 LUFS`**, true peak `-1.0 dBFS`).
- Mina: native Gemini `Aoede` (`-13.0 LUFS`, no RVC).
- Arash: native Gemini `Fenrir` (`-13.0 LUFS`, no RVC).
- Zero Persian diacritics (harakat) and zero literal translationese.

## Manual Voice QA Checklist
Compare every new narrator track against `public/audio/ep37_voice.wav`:
1. Tone matches Hamid's natural Tehrani cadence (no robotic flattening or bookish phrasing).
2. No clipped plosives, background hiss, or trailing breath bursts (post-gate `-40dB`).
3. Integrated loudness within `-13.0 LUFS ± 1.0`.
4. No missing/dropped Persian endings or forced pauses between words.

## Safe Zones (`1080x1920`, `30fps`)
- Brand pill: strictly **top-left** (`top: 56px`, `left: 60px`).
- Content top minimum: `190px`.
- Right edge clear: `120px`.
- Bottom clear zone: `290px`.

## Queue Statuses (`content/QUEUE.json`)
Only standard values are allowed: `pending`, `in_progress`, `done`, `archived`, `template_example`.
The CI workflow processes **only** `status: "pending"`.

## Canonical Secrets
- `GEMINI_API_KEY` (primary Gemini TTS/LLM key)
- `IG_USER_ID`, `IG_ACCESS_TOKEN` (Instagram Trial Reels publishing, gated behind explicit dispatch)

## Branch Policy
`feat/hmk-v3-plus-v4` is the only active branch. `fix/hmk-v3-plus-v4-verified-pipeline` is frozen and should be archived/deleted only with owner approval.
