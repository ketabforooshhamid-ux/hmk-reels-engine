# Director Protocol (V2.7 — Sound Design, Environmental Lighting & Auto-QA Factory)

1. **Read Boot & Memory First:** Load `BOOT_AND_HANDOFF.md`, `memory/GRAPH_INDEX.md`, `memory/SELF_LEARNING.md`, and `memory/EPISODES_REGISTRY.json` before planning or coding.
2. **Two-Stage Reasoning Engine (No Rushing):**
   - **Stage A:** Run **5-5-5** (5 axes x 5 perspectives -> 5 stages) + **3-Camp** synthesis to generate 3 candidate directions (covering both psychological depth and actor choreography).
   - **Stage B:** Run **5-5-5 + 3-Camp** *again* to evaluate those 3 candidates against each other and select (or present) the single strongest option before scaffolding/coding.
3. **Scaffold & 4-Act Visceral Drama:**
   - Start every new episode with `python3 scripts/scaffold_episode.py --ep <N> --slug <Slug> --title "<Title>"`.
   - Script must be felt drama (Hope -> Wall -> Escalation -> Release) with **literal, animated physical props** that pass the 90% Zero-Word Mute Test, plus interactive pupil gaze (`gazeX/Y`) tracking toward corner props.
4. **Visual, Lighting & Audio Rules (Locked V2.7 Standard):**
   - **State-Color Mapping (STRICT):**
     - `neutral` (Default): **Empty dark void (`#05070B`)** with minimal cool slate rim and **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** that flickers organically like a living candle and casts a soft amber reflection onto the stage floor (never flat white/silver).
     - `depressed` / `numb`: **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)** — **ONLY for genuine depression/grief** (never force Blue into non-depressive videos), downcast posture (`spineBend: 28deg`, `headPitch: 34deg`).
     - `anxious`: **Red (`#EF4444` / `#FCA5A5`)** — anxiety/pressure, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor, breathing crimson vignette.
     - `angry`: **Deep Red (`#DC2626` / `#F87171`)**.
     - `explaining` / `clarity`: **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)** — calm, understanding, active voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
   - **Voice-Reactive Wiring:** Always extract 30fps `audio_envelope.json` via `scripts/voiceover_pipeline.py` and pass `audioEnvelope` to both `<HmkActorRigV2 />` and `<HmkCaptionTrack />`.
   - **Procedural Sound Design (`sfx_engine.py`):** Always mix the cloned voice with dark void room tone (`-29 dB`), mood-matched heartbeat (`58-115 BPM`), prop Foley, dramatic `silence_drop` pauses, and vocal-aware `-5 dB` smart ducking (`-14 LUFS` master).
   - **Cinematography Depth:** Use `NARRATIVE_CAMERA` (`hookLock`, `overShoulderProp`, `claustrophobicPressure`, `explainingPan`, `clarityRelease`, `lowAngleRelease`) with `blurBackdropPx`, depth parallax, and `hardCut: true` when an instant emotional jolt is needed.
   - 60%+ dark void, Single Focal Anchor on Heart (`y=465`), actor centered at `x=540`, sleek minimal silhouette, `0-3.2s` ECU Heart/Brow + synced `<HmkCaptionTrack />` (`fontSize: 48`, `bottom: 410px`, `VazirmatnLocal`).
5. **Mechanical QA Gate & Write Back:** Always pass `scripts/qa_gate.py` (automatically invoked by `scripts/render_and_qa.sh`) + 5-frame visual QA, then commit every new lesson or episode to `memory/SELF_LEARNING.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.
