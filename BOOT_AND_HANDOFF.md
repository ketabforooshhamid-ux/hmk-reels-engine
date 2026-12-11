# Boot & Handoff Guide (`hamidhmk.ir` Reels Engine — V2.8)

> **Purpose:** GitHub (`ketabforooshhamid-ux/hmk-reels-engine`, branch `main`) is the **Single Source of Truth**. Every agent entering this repo MUST follow the **Fast Boot + One Locked Pipeline** below so quality stays identical across any AI session without stalling.

---

## 1. Fast Boot Sequence (DO NOT Fetch 9 Files One-by-One via API!)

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

1. **Time-Boxed `5-5-5 + 3` Reasoning Gate + V2.8 Storytelling Matrix + 10-Second Scaffold:**
   - Keep Stage A (3 concepts) and Stage B (winner selection + beat sheet) **crisp and structured**.
   - Combine `Illusion of Story` with 1–2 complementary models from `DIRECTOR_PROTOCOL.md` (`Mirror Confession`, `Sunk Cost Trap`, `Fundamental Attribution Error`, `Peak-End Rule + Inversion`).
   - Generate the episode skeleton in 1 command:
     ```sh
     python3 scripts/scaffold_episode.py --ep 6 --slug <Slug> --title "<Persian Title>" --keyword 6 --mood anxious
     ```
   - Choreography MUST pass the **90% Zero-Word Mute Test** using `facingDeg`, `gazeX/Y`, `handPose`, `orbitSpread`, and V2.8 physical props (`HmkGhostSilhouette`, `TactileHeartTether`, `TactileBreadcrumbPool`).
2. **Narrative Cinematography & Brand Hook Signature (`HmkSceneStageV2.tsx`):**
   - `0–2.5s` automatically runs the **V2.8 Brand Hook Signature** (compass iris alignment + soft shimmer) while keeping the Candle-Yellow heart clean.
   - Use story-driven camera presets: `hookLock`, `overShoulderProp`, `downcastWeight`, `claustrophobicPressure`, `explainingPan`, `clarityRelease`, `lowAngleRelease`.
   - Always mount HUD overlays (`HmkCaptionTrack`, `HmkBrandBadgeV2`, `HmkKineticCallout`, cutaways) **outside** `<HmkSceneStageV2>` so camera zoom/pan never crops them.
3. **Voiceover + Vocal Envelope + Procedural SFX (`voiceover_pipeline.py` & `sfx_engine.py`):**
   - Generate raw TTS **exclusively** with Google TTS (`Charon` Persian) — **NEVER** use `gTTS`, `edge-tts`, or un-converted TTS.
   - Keep `silenceremove` natural pauses untouched; explicitly verify TTS/RVC articulation of sensitive words like **«بود»** (`bud`) so they never rush/slur into adjacent words.
   - Run `voiceover_pipeline.py` (`HMK_v2` RVC -> 30fps `audio_envelope.json` -> `sfx_engine.py` `-14 LUFS` smart-ducked mix) and wire `audioEnvelope` into both `<HmkActorRigV2 />` and `<HmkCaptionTrack />`.
4. **Mechanical QA Gate + Render + 5-Frame Visual QA (`scripts/render_and_qa.sh`):**
   - Run `sh scripts/render_and_qa.sh <CompId> <mix_sfx.wav> <output_name>` — automatically runs `scripts/qa_gate.py`, renders, muxes, and extracts 5 QA frames (`1.5s`, `8s`, `20s`, `35s`, `52s`).
   - Inspect all 5 QA frames via `view_file` before uploading (keep IG/Drive copy `< 7 MB`).
5. **Register & Commit:** Update `memory/EPISODES_REGISTRY.json` + `memory/SELF_LEARNING.md`.

---

## 3. Non-Negotiable Visual & Actor Rules (Locked Palette — V2.8)

- **`neutral` (Default):** Empty dark cosmic void (`#05070B` + V1 3D compass + spotlight), cool slate rim (`#64748B`), and a **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** with organic multi-wave **candle flicker (`کم‌سو و پر‌سو شدن شمعی`)** + amber floor-pool reflection — **NEVER flat white/silver**.
- **`depressed` / `numb` (ONLY when genuine depression is depicted):** **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)**, deep spine slump (`28deg`), bowed head (`34deg`).
- **`anxious`:** **Red (`#EF4444` / `#FCA5A5` core)**, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor, breathing crimson vignette.
- **`angry`:** **Deep Red (`#DC2626` / `#F87171`)**.
- **`explaining` / `clarity`:** **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)**, live voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
- **Dyadic Ghost Silhouette (`HmkGhostSilhouette.tsx`):** Faceless, low-luminance (`opacity <= 0.65`) secondary presence so the primary actor's heart stays the #1 focal anchor.
