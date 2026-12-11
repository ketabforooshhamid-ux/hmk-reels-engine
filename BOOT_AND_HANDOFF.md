# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine — V2.7)

> **Purpose:** GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**. Every agent entering this repo MUST follow the **Fast Boot + One Locked Pipeline** below so quality stays identical across any AI session without stalling.

---

## 1. Fast Boot Sequence (DO NOT Fetch 9 Files One-by-One via API!)

**Why agents get stuck:** Fetching 9+ files sequentially over GitHub API wastes context and stalls in reading/thinking loops.

**Mandatory Fast Boot (2 Steps Only):**
1. **Clone & Bootstrap in 1 Command:**
   ```sh
   git clone --depth 1 https://github.com/ketabforooshhamid-ux/hmk-reels-engine.git && cd hmk-reels-engine && sh scripts/preflight_check.sh
   ```
2. **Read ONLY These 2 Files Before Planning:**
   - `BOOT_AND_HANDOFF.md` (this file — contains all locked rules, palette, camera grammar, and pipeline commands)
   - `memory/EPISODES_REGISTRY.json` (status of all episodes)
   *(Only read `src/` files if modifying the core engine; for new episodes, scaffold with `scripts/scaffold_episode.py`.)*

> **Memory Sync Rule:** Never leave decisions, state changes, or lessons only in chat memory. Always commit updates back to `memory/SELF_LEARNING.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.

---

## 2. The One Locked Pipeline (Mandatory Execution Order)

1. **Time-Boxed `5-5-5 + 3` Reasoning Gate + 10-Second Scaffold:**
   - Keep Stage A (3 concepts) and Stage B (winner selection + beat sheet) **crisp and structured**.
   - Generate the episode skeleton in 1 command:
     ```sh
     python3 scripts/scaffold_episode.py --ep 5 --slug <Slug> --title "<Persian Title>" --keyword 5 --mood anxious
     ```
   - Choreography MUST pass the **90% Zero-Word Mute Test** using `facingDeg`, `gazeX/Y` (interactive pupil tracking toward corner props), `handPose`, `orbitSpread`, and literal animated props.
2. **Narrative Cinematography Grammar (`NARRATIVE_CAMERA` in `HmkSceneStageV2.tsx`):**
   - Never use random zooms. Use story-driven camera presets matching each beat, with shallow Depth-of-Field (`blurBackdropPx`), depth parallax, and optional `hardCut: true`:
     - `hookLock` (`0-3s`): Steady intimate `1.04 -> 1.08` on heart/brow in dark void (`blurBackdropPx: 1.6`).
     - `overShoulderProp` (`propSide`): Over-the-shoulder framing (`1.15 -> 1.20`, `blurBackdropPx: 3.6`) showing actor + corner prop together.
     - `downcastWeight` (`depressed`): Slow downward push `1.02 -> 1.08`, `panY +22`, `+0.6deg` tilt.
     - `claustrophobicPressure` (`anxious`): Tight punch-in `1.12 -> 1.22`, `-1.4deg` Dutch tilt, closing walls (`glassWallGap: 260`), `blurBackdropPx: 3.2`.
     - `explainingPan` (`explaining`): Medium horizontal pan tracking actor turn & hand gestures.
     - `clarityRelease` / `lowAngleRelease` (`clarity`): Wide pull-back (`0.94`) or grounded low-angle release (`0.91`, `panY: -46`) opening negative space (`blurBackdropPx: 0`).
3. **Voiceover + Vocal Envelope + Procedural SFX (`voiceover_pipeline.py` & `sfx_engine.py`):**
   - Generate raw TTS **exclusively** with Google TTS (`Charon` Persian) — **NEVER** use `gTTS`, `edge-tts`, or un-converted TTS.
   - Run `voiceover_pipeline.py --input-tts raw.wav --output-wav mix.wav --cues-json cues.json --envelope-json src/epX_env.json --sfx-cues public/audio/epX_sfx_cues.json` (runs `HMK_v2` RVC, extracts 30fps `audio_envelope.json`, and calls `sfx_engine.py` to mix dark void bed `-29 dB`, mood heartbeat `58-115 BPM`, Foley/whooshes, silence drops, vocal-aware `-5 dB` smart ducking, and `-14 LUFS` master).
   - Wire `audioEnvelope` into **both** `<HmkActorRigV2 audioEnvelope={...} />` and `<HmkCaptionTrack audioEnvelope={...} />`.
4. **Mechanical QA Gate + Render + 5-Frame Visual QA (`scripts/render_and_qa.sh`):**
   - Run `sh scripts/render_and_qa.sh <CompId> <mix_sfx.wav> <output_name>` — this automatically runs `scripts/qa_gate.py` first (`audioEnvelope`, `VazirmatnLocal`, Instagram Safe Zone, subtitle timing, `-14 LUFS`), renders, muxes, and extracts 5 QA frames (`1.5s`, `8s`, `20s`, `35s`, `52s`).
   - Inspect all 5 QA frames via `view_file` before uploading.
5. **Register & Commit:** Update `memory/EPISODES_REGISTRY.json` + `memory/SELF_LEARNING.md`.

---

## 3. Non-Negotiable Visual & Actor Rules (Locked Palette — V2.7)

- **`neutral` (Default):** Empty dark cosmic void (`#05070B` + V1 3D compass + spotlight), cool slate rim (`#64748B`), and a **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** with organic multi-wave **candle flicker (`کم‌سو و پر‌سو شدن شمعی`)** + amber floor-pool reflection — **NEVER flat white/silver**, because the heart circle is the primary visual hook from frame 0.
- **`depressed` / `numb` (ONLY when genuine depression is depicted — NEVER force Blue into every video):** **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)**, deep spine slump (`28deg`), bowed head (`34deg`).
- **Always-Visible Candle-Living Heart Hook:** Even in the darkest state (`neutral` or `depressed`), the **heart circle MUST remain clearly visible** with organic candle-like flicker/breathing, environmental floor reflection, and vocal resonance.
- **`anxious`:** **Red (`#EF4444` / `#FCA5A5` core)**, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor, breathing crimson vignette.
- **`angry`:** **Deep Red (`#DC2626` / `#F87171`)**.
- **`explaining` / `clarity`:** **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)**, live voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
