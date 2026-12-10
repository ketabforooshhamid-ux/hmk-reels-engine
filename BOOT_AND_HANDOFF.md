# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine)

> **Purpose:** GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**. Every agent entering this repo MUST follow the **One Locked Pipeline** below—never improvise voiceover tools, colors, or render steps.

---

## 1. Mandatory Boot Sequence (Read in Exact Order)

Before proposing ideas, writing scripts, or editing code, the resuming AI **MUST** read these files from `main` in order:

1. **`BOOT_AND_HANDOFF.md`** (this file) — Entry point, state-color rules, and the One Locked Pipeline.
2. **`DIRECTOR_PROTOCOL.md`** — Mandatory Two-Stage `5-5-5 + 3-Camp` reasoning engine and production gates.
3. **`memory/GRAPH_INDEX.md`** — Knowledge graph linking brand rules, visual components, audio assets, and episodes.
4. **`memory/SELF_LEARNING.md`** — Chronological verified production lessons (`[L-001]` .. `[L-008]+`) to prevent repeating past bugs.
5. **`memory/EPISODES_REGISTRY.json`** — Authoritative status, Drive IDs, IG permalinks, and QA/defect log of every episode.
6. **Core Engine Files (`src/`):**
   - `src/HmkActorRigV2.tsx` (V2.3 sleek coatless actor + emotional palettes)
   - `src/HmkSceneStageV2.tsx` (V2.3 restored compass/spotlight atmosphere + camera cuts)
   - `src/HmkCaptionTrack.tsx` (IG-safe Persian subtitles)
   - `src/HmkKineticTypeV2.tsx` (RTL-safe typography & lower thirds)

> **Memory Sync Rule:** Never leave decisions, state changes, or lessons only in chat memory. Always commit updates back to `memory/SELF_LEARNING.md`, `memory/GRAPH_INDEX.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.

---

## 2. The One Locked Pipeline (Mandatory Execution Order)

**NO AGENT** may bypass or replace any step in this pipeline:

1. **Reasoning Gate:** Run **Two-Stage `5-5-5 + 3-Camp`** (`DIRECTOR_PROTOCOL.md`).
2. **Voiceover (`scripts/voiceover_pipeline.py`):**
   - Generate raw TTS **exclusively** with Google TTS (`Charon` Persian) — **NEVER** use `gTTS`, `edge-tts`, or un-converted English-accent TTS.
   - Run `python3 scripts/voiceover_pipeline.py --input-tts raw.wav --output-wav mix.wav --cues-json cues.json`.
   - This enforces `-38dB` noise gate -> **RVC `HMK_v2`** (`15JYDWCg-K73GltOugozpHOgfhC-XuPNB`, `rmvpe`, `index_rate=0.75`, `protect=0.33`) -> `-15 LUFS` normalization -> `silencedetect` timestamps.
3. **Render + Mandatory Visual QA (`scripts/render_and_qa.sh`):**
   - Run `./scripts/render_and_qa.sh <CompId> <mix.wav> <output_name>`.
   - Automatically renders video-only (`--concurrency=2`), muxes audio externally, transcodes IG MP4 (`crf 24`), and **extracts 5 QA frames (`1.5s`, `8s`, `20s`, `35s`, `52s`)**.
   - **HARD GATE:** Visually inspect all 5 QA frames via `view_file` before any Drive/IG upload:
     - Actor has **two slim eyes + luminous brow** (NEVER a wide white mouth box).
     - **State Colors:** `neutral` = dark void, `anxious` = **Yellow**, `angry` = **Red**, `depressed` = **Blue** ONLY.
     - **Atmosphere:** `compass_atmosphere_v23.jpg` + top-right volumetric spotlight visible.
     - **No Negative Subconscious Shapes:** Zero vertical dashed rope/circle above actor's head.
     - **Subtitles:** `48px`, `bottomOffsetPx: 410`, glassmorphic backdrop.
4. **Register & Commit (`memory/EPISODES_REGISTRY.json`):**
   - Record episode status, `audio_pipeline`, `qa_verified`, Drive ID, and IG URL in `memory/EPISODES_REGISTRY.json` + `memory/GRAPH_INDEX.md`.

---

## 3. Non-Negotiable Visual & Actor Rules (V2.3)

- **`neutral` (Default):** **Empty dark cosmic void (`#04060A` + `compass_atmosphere_v23.jpg`)** — minimal cool slate rim (`#64748B`), subtle silver heart (`#CBD5E1`).
- **`anxious`:** **Yellow / Amber (`#F59E0B` / `#FCD34D`)** — ONLY during anxiety (`اضطراب`).
- **`angry`:** **Red (`#DC2626` / `#FCA5A5`)** — ONLY during anger (`خشم`).
- **`depressed`:** **Deep Blue (`#2563EB` / `#60A5FA`)** — ONLY for depression & deep sadness (`افسردگی و غم عمیق`).
- **`clarity` / `explaining`:** **Warm Gold (`#FBBF24` / `#FDE68A`)**.
- **Sleek Minimalist Actor:** No bulky/triangular coat; centered at `x = 540`, `HEART_CENTER_Y = 465`.

---

## 4. Current Project State (As of 2026-12-10)

- **`ep01` (`src/ReelRumination60s.tsx`):** Published (`1,438+` views).
- **`ep02` (`src/ReelSabotageV2_60s.tsx`):** Published pre-V2.3 (`464` views).
- **`ep03` (`src/ReelBreadcrumbingV22_60s.tsx`):** V2.3 Published to `@hamidhmk.ir` (`https://www.instagram.com/reel/DgxPxa-qMax/`).
- **`ep04` (`src/ReelGhostingV23_60s.tsx`):** **QA FAILED (`qa_failed_needs_rebuild`)** — built by external session without RVC `HMK_v2` (Indian-accent TTS), white-mouth face bug, wrong colors, rope-like vertical line, and missing compass atmosphere. Queued for full rebuild using the One Locked Pipeline.
