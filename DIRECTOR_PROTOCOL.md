# Director Protocol (V2.5 — Voice-Reactive Acting, Candle-Heart Hook & Shallow DOF)

1. **Read Boot & Memory First:** Load `BOOT_AND_HANDOFF.md`, `memory/GRAPH_INDEX.md`, `memory/SELF_LEARNING.md`, and `memory/EPISODES_REGISTRY.json` before planning or coding.
2. **Two-Stage Reasoning Engine (No Rushing):**
   - **Stage A:** Run **5-5-5** (5 axes x 5 perspectives -> 5 stages) + **3-Camp** synthesis to generate 3 candidate directions (covering both psychological depth and actor choreography).
   - **Stage B:** Run **5-5-5 + 3-Camp** *again* to evaluate those 3 candidates against each other and select (or present) the single strongest option before coding/rendering.
3. **4-Act Visceral Drama + Literal Mute Test:** Script must be felt drama (Hope -> Wall -> Escalation -> Release) with **literal, animated physical props** (e.g., spinning slot machine, unread message bubble, closing door) that pass the 90% Zero-Word Mute Test, plus interactive pupil gaze (`gazeX/Y`) tracking toward corner props.
4. **Visual & Actor Rules (Locked Palette — V2.5):**
   - **State-Color Mapping (STRICT):**
     - `neutral` (Default): **Empty dark void (`#05070B`)** with minimal cool slate rim and **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** that flickers organically like a living candle (never flat white/silver).
     - `depressed` / `numb`: **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)** — **ONLY for genuine depression/grief** (never force Blue into non-depressive videos), downcast posture (`spineBend: 28deg`, `headPitch: 34deg`).
     - **Heart Circle Hook:** Always visible even in the darkest state, breathing/flickering like a candle and resonating with vocal energy.
     - `anxious`: **Red (`#EF4444` / `#FCA5A5`)** — anxiety/pressure, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor.
     - `angry`: **Deep Red (`#DC2626` / `#F87171`)**.
     - `explaining` / `clarity`: **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)** — calm, understanding, active voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
   - **Voice-Reactive Wiring (V2.5):** Always extract 30fps `audio_envelope.json` via `scripts/voiceover_pipeline.py` and pass `audioEnvelope` to both `<HmkActorRigV2 />` and `<HmkCaptionTrack />`.
   - **Cinematography Depth (V2.5):** Use `blurBackdropPx` on `NARRATIVE_CAMERA` cuts for shallow DOF separation (`1.6px` in hook, `3.2px` in claustrophobic pressure, `0` in clarity release) and `hardCut: true` when an instant emotional jolt is needed.
   - 60%+ dark void, Single Focal Anchor on Heart (`y=465`), actor centered at `x=540`.
   - Sleek minimal actor silhouette (**no bulky/triangular coat**), keeping expressive luminous brow + two slim eyes with tracking pupils (NEVER wide white mouth box).
   - `0-3.2s` ECU Heart/Brow with full head inside frame + synced `<HmkCaptionTrack />` (`fontSize: 48`, `bottom: 410px`, `VazirmatnLocal`).
   - Visible *Illusion of Life* physics (`illusionCurve` anticipation + overshoot/settle, blinks, gaze shifts, leg weight transfer, speaking hand articulation).
   - Use V1 `HmkKineticCallout` / `HmkHookBanner` and RTL-safe HTML/Flex containers (`dir="rtl"`) instead of cramped SVG `<text>`.
5. **Write Back:** Commit every new lesson, state change, or metric insight to `memory/SELF_LEARNING.md`, `memory/GRAPH_INDEX.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.
