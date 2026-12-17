# hmk-reels-engine (`lego-solo-story`)

100% code-driven 3D Instagram Reels production engine for **hamidhmk.ir** (`حمید کتابفروش`).

## Start Here
- **Stateless Agents:** Read [`AGENTS.md`](AGENTS.md) first — it is the single source of truth.
- **Machine-Readable Config:** [`src/lego/pipelineConfig.json`](src/lego/pipelineConfig.json) (`v2.0.0`)
- **Full Specification:** [`docs/LEGO_SOLO_STORY_SPEC.md`](docs/LEGO_SOLO_STORY_SPEC.md)
- **Audio & Voice Lock:** [`docs/AUDIO_PROTOCOL.md`](docs/AUDIO_PROTOCOL.md)
- **Archived Branches (10 intact):** [`docs/LEGACY_ARCHIVE.md`](docs/LEGACY_ARCHIVE.md)

## Quick Overview
- **Branch:** `lego-solo-story` (legacy branches preserved read-only, never deleted).
- **Visuals:** `@remotion/three` + `Three.js` satin-matte `RoundedBoxGeometry` rigs in a warm sunlit studio (`#F3EBD9`–`#E0CFB4`). Zero per-episode AI images or videos.
- **Shared Dual-Form Cat:** 4-legged empathetic walker in **Story** mode; 2-legged golden-winged angel cat in **Solo** mode.
- **Voice Lock (`OWNER_VOICE`):** Gemini TTS `Iapetus` → local RVC `HMK_v3` → `atempo=1.04` → studio EQ → `-13.0 LUFS`. Speaker label strictly **`حمید کتابفروش`**.
- **On-Screen Rules:** `HAMIDHMK.IR` top-left (`top: 56px, left: 60px`); captions from frame 1 (`display: block`, `48–52px`, `bottom >= 305px`). Forbidden labels: `لگو`, `لوگو`, `قسمت ۱`, `قسمت ۲`, `راوی`, `V4 STUDIO`.
- **Publishing:** Instagram **Trial Reel** only (`is_shared_to_feed: false`, `graduation_strategy: "MANUAL"`), `4–6h` spacing, QA `>= 85/100`.
