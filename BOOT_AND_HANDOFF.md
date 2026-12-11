# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine — V2.5)

> **Purpose:** GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**. Every agent entering this repo MUST follow the **Fast Boot + One Locked Pipeline** below so quality stays identical across any AI session without stalling.

---

## 1. Fast Boot Sequence (DO NOT Fetch 9 Files One-by-One via API!)

**Why agents get stuck:** Fetching 9+ files sequentially over GitHub API wastes context and stalls in reading/thinking loops.

**Mandatory Fast Boot (2 Steps Only):**
1. **Clone & Bootstrap in 1 Bash Command:**
   ```bash
   git clone --depth 1 https://github.com/ketabforooshhamid-ux/hmk-reels-engine.git && cd hmk-reels-engine && bash scripts/preflight_check.sh
   ```
2. **Read ONLY These 2 Files Before Planning:**
   - `BOOT_AND_HANDOFF.md` (this file — contains all locked rules, palette, camera grammar, and pipeline commands)
   - `memory/EPISODES_REGISTRY.json` (status of all episodes)
   *(Only read `src/` files if modifying the core engine; for new episodes, import `NARRATIVE_CAMERA`, `HmkSceneStageV2`, `HmkActorRigV2`, `HmkKineticCallout`, and `HmkCaptionTrack` directly.)*

> **Memory Sync Rule:** Never leave decisions, state changes, or lessons only in chat memory. Always commit updates back to `memory/SELF_LEARNING.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.

---

## 2. The One Locked Pipeline (Mandatory Execution Order)

1. **Time-Boxed `5-5-5 + 3` Reasoning Gate:**
   - Keep Stage A (3 concepts) and Stage B (winner selection + beat sheet) **crisp and structured** (concise matrix, never a 3,000-word loop).
   - Choreography MUST pass the **90% Zero-Word Mute Test** using `facingDeg`, `gazeX/Y` (interactive pupil tracking toward corner props), `handPose`, `orbitSpread`, and literal animated props.
2. **Narrative Cinematography Grammar (`NARRATIVE_CAMERA` in `HmkSceneStageV2.tsx`):**
   - Never use random zooms. Use story-driven camera presets matching each beat, with shallow Depth-of-Field (`blurBackdropPx`) and optional `hardCut: true` for instant emotional jolts:
     - `hookLock` (`0-3s`): Steady intimate `1.04 -> 1.07` on heart/brow in dark void (`blurBackdropPx: 1.6`).
     - `downcastWeight` (`depressed`): Slow downward push `1.02 -> 1.08`, `panY +22`, `+0.6deg` tilt.
     - `claustrophobicPressure` (`anxious`): Tight punch-in `1.12 -> 1.22`, `-1.4deg` Dutch tilt, closing walls (`glassWallGap: 260`), deeper DOF separation (`blurBackdropPx: 3.2`).
     - `explainingPan` (`explaining`): Medium horizontal pan tracking actor turn & hand gestures.
     - `clarityRelease` (`clarity`): Wide pull-back `1.02 -> 0.94` opening negative space (`blurBackdropPx: 0`).
3. **Voiceover + Vocal Envelope (`scripts/voiceover_pipeline.py`):**
   - Generate raw TTS **exclusively** with Google TTS (`Charon` Persian) — **NEVER** use `gTTS`, `edge-tts`, or un-converted TTS.
   - Run `python3 scripts/voiceover_pipeline.py --input-tts raw.wav --output-wav mix.wav --cues-json cues.json --envelope-json src/epX_env.json` (which runs `rvc_infer_env/bin/python` + `HMK_v2.pth` + `HMK_v2.index` and extracts the 30fps normalized RMS `audio_envelope.json`; use `--analyze-only` when extracting from an existing `.wav`). **NEVER** ship a video with raw un-cloned `Charon` audio.
   - Wire `audioEnvelope` into **both** `<HmkActorRigV2 audioEnvelope={...} />` (voice-reactive hand articulation, head nod, heartbeat resonance) and `<HmkCaptionTrack audioEnvelope={...} />` (active spoken word scales `1.05..1.10` and glows with vocal energy).
4. **Render + Mandatory 5-Frame Visual QA (`scripts/render_and_qa.sh`):**
   - Run `./scripts/render_and_qa.sh <CompId> <mix.wav> <output_name>`.
   - Inspect all 5 QA frames (`1.5s`, `8s`, `20s`, `35s`, `52s`) via `view_file`:
     - Two slim eyes with tracking pupils (`gazeX/Y`) + luminous brow (NEVER white mouth box).
     - **State Colors:** `neutral` = dark void + **warm candle-yellow flickering heart** (NEVER flat white), `depressed` = **Blue + dimmed hollow heart**, `anxious` = **Red**, `explaining`/`clarity` = **Yellow/Gold**.
     - V1 3D `compass_base.jpg` + overhead volumetric cone + top-right spotlight visible (with shallow DOF blur when `blurBackdropPx > 0`).
     - Zero rope-like vertical lines above head; V1 `HmkKineticCallout` + `HmkCaptionTrack` (`48px`, `bottom 410px`, `VazirmatnLocal`).
5. **Register & Commit:** Update `memory/EPISODES_REGISTRY.json` + `memory/SELF_LEARNING.md`.

---

## 3. Non-Negotiable Visual & Actor Rules (Locked Palette — V2.5)

- **`neutral` (Default):** Empty dark cosmic void (`#05070B` + V1 3D compass + spotlight), cool slate rim (`#64748B`), and a **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** with organic multi-wave **candle flicker (`کم‌سو و پر‌سو شدن شمعی`)** — **NEVER flat white/silver**, because the heart circle is the primary visual hook from frame 0.
- **`depressed` / `numb` (ONLY when genuine depression is depicted — NEVER force Blue into every video):** **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)**, deep spine slump (`28deg`), bowed head (`34deg`).
- **Always-Visible Candle-Living Heart Hook:** Even in the darkest state (`neutral` or `depressed`), the **heart circle MUST remain clearly visible** with organic candle-like flicker/breathing and vocal resonance (dim & slow in dark/calm beats, bright & rapid in urgent beats).
- **`anxious`:** **Red (`#EF4444` / `#FCA5A5` core)**, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor.
- **`angry`:** **Deep Red (`#DC2626` / `#F87171`)**.
- **`explaining` / `clarity`:** **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)**, live voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
