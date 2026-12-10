# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine)

> **Purpose:** GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**. Every agent entering this repo MUST follow the **One Locked Pipeline** below—never improvise voiceover tools, colors, callout boxes, or render steps.

---

## 1. Mandatory Boot Sequence (Read in Exact Order)

Before proposing ideas, writing scripts, or editing code, the resuming AI **MUST** read these files from `main` in order:

1. **`BOOT_AND_HANDOFF.md`** (this file) — Entry point, V1+V2.3 fused visual rules, and the One Locked Pipeline.
2. **`DIRECTOR_PROTOCOL.md`** — Mandatory Two-Stage `5-5-5 + 3-Camp` reasoning engine and production gates.
3. **`memory/GRAPH_INDEX.md`** — Knowledge graph linking brand rules, visual components, audio assets, and episodes.
4. **`memory/SELF_LEARNING.md`** — Chronological verified production lessons (`[L-001]` .. `[L-009]+`) to prevent repeating past bugs.
5. **`memory/EPISODES_REGISTRY.json`** — Authoritative status, Drive IDs, IG permalinks, and QA/defect log of every episode.
6. **Core Engine Files (`src/`):**
   - `src/HmkActorRigV2.tsx` (V2.3 sleek coatless actor, 2 slim eyes + luminous brow, strict emotional palettes)
   - `src/HmkSceneStageV2.tsx` (V1 3D `assets/compass_base.jpg` + overhead `conic-gradient` light cone + V2.3 `compass_atmosphere_v23.jpg` + strict state blooms)
   - `src/HmkKineticTypeV2.tsx` (V1 signature `HmkKineticCallout` & `HmkHookBanner` + V2 kinetic primitives)
   - `src/HmkCaptionTrack.tsx` (IG-safe `48px` VazirmatnLocal subtitles at `bottom: 410px` with glassmorphic box + right accent bar)

> **Memory Sync Rule:** Never leave decisions, state changes, or lessons only in chat memory. Always commit updates back to `memory/SELF_LEARNING.md`, `memory/GRAPH_INDEX.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.

---

## 2. The One Locked Pipeline (Mandatory Execution Order)

**NO AGENT** may bypass or replace any step in this pipeline:

0. **Preflight Check:**
   - Run `./scripts/preflight_check.sh` to verify `public/assets/compass_base.jpg`, `public/compass_atmosphere_v23.jpg`, `Vazirmatn` fonts, and `HMK_v2` model availability.
1. **Reasoning Gate:** Run **Two-Stage `5-5-5 + 3-Camp`** (`DIRECTOR_PROTOCOL.md`).
2. **Voiceover (`scripts/voiceover_pipeline.py`):**
   - Generate raw TTS **exclusively** with Google TTS (`Charon` Persian) — **NEVER** use `gTTS`, `edge-tts`, or un-converted English-accent TTS.
   - Run `python3 scripts/voiceover_pipeline.py --input-tts raw.wav --output-wav mix.wav --cues-json cues.json`.
   - Enforces `-38dB` noise gate -> **RVC `HMK_v2`** (`15JYDWCg-K73GltOugozpHOgfhC-XuPNB`, `rmvpe`, `index_rate=0.75`, `protect=0.33`) -> `-15 LUFS` normalization -> `silencedetect` timestamps.
3. **Visual Composition Standard (V1 + V2.3 Fusion):**
   - Use `<HmkSceneStageV2>` (auto-layers V1 3D `compass_base.jpg` + overhead volumetric cone + V2.3 spotlight + dust particles).
   - Use `<HmkKineticCallout>` (from `HmkKineticTypeV2.tsx`) for upper glassmorphic callout cards (`rgba(9, 13, 22, 0.64)`, `borderRight: 5px solid <accentColor>`, `54px` title + `30px` subtitle).
   - Use `<HmkCaptionTrack>` for IG-safe `48px` subtitles at `bottomOffsetPx={410}`.
4. **Render + Mandatory Visual QA (`scripts/render_and_qa.sh`):**
   - Run `./scripts/render_and_qa.sh <CompId> <mix.wav> <output_name>`.
   - Renders video-only (`--concurrency=2`), muxes audio externally, transcodes IG MP4 (`crf 24`), and **extracts 5 QA frames (`1.5s`, `8s`, `20s`, `35s`, `52s`)**.
   - **HARD GATE:** Visually inspect all 5 QA frames via `view_file` before any Drive/IG upload:
     - Actor has **two slim eyes + luminous brow** (NEVER a wide white mouth box).
     - **State Colors:** `neutral` = dark void, `anxious` = **Yellow**, `angry` = **Red**, `depressed` = **Blue** ONLY.
     - **Atmosphere:** V1 3D `compass_base.jpg` + overhead volumetric cone + top-right spotlight visible.
     - **No Negative Subconscious Shapes:** Zero vertical dashed rope/circle above actor's head.
     - **Callouts & Subtitles:** V1 `HmkKineticCallout` right-accent box + `HmkCaptionTrack` (`48px`, `bottom 410px`, `VazirmatnLocal`).
5. **Register & Commit (`memory/EPISODES_REGISTRY.json`):**
   - Record episode status, `audio_pipeline`, `qa_verified`, Drive ID, and IG URL in `memory/EPISODES_REGISTRY.json` + `memory/GRAPH_INDEX.md`.

---

## 3. Non-Negotiable Visual & Actor Rules (V2.3 + V1 Fusion)

- **`neutral` (Default):** **Empty dark cosmic void (`#05070B` + V1 3D compass + spotlight)** — minimal cool slate rim (`#64748B`), subtle silver heart (`#CBD5E1`).
- **`anxious`:** **Yellow / Amber (`#F59E0B` / `#FCD34D`)** — ONLY during anxiety (`اضطراب`).
- **`angry`:** **Red (`#DC2626` / `#FCA5A5`)** — ONLY during anger (`خشم`).
- **`depressed`:** **Deep Blue (`#2563EB` / `#60A5FA`)** — ONLY for depression & deep sadness (`افسردگی و غم عمیق`).
- **`clarity` / `explaining`:** **Warm Gold (`#FBBF24` / `#FDE68A`)**.
- **Sleek Minimalist Actor:** No bulky/triangular coat; centered at `x = 540`, `HEART_CENTER_Y = 465`.
