# Director Protocol (V2.8 — Storytelling Matrix, Dyadic Silhouette & Tactile Physics)

1. **Read Boot & Memory First:** Load `BOOT_AND_HANDOFF.md`, `memory/SELF_LEARNING.md`, and `memory/EPISODES_REGISTRY.json` before planning or coding.
2. **Two-Stage Reasoning Engine (Time-Boxed, No Rushing):**
   - **Stage A:** Run **5-5-5** (5 axes x 5 perspectives -> 5 stages) + **3-Camp** synthesis to generate 3 candidate directions (covering both psychological depth and actor choreography).
   - **Stage B:** Run **5-5-5 + 3-Camp** *again* to evaluate those 3 candidates against each other and select (or present) the single strongest option before scaffolding/coding.
3. **V2.8 Storytelling Skill Matrix (Pick 1–2 Complementary Models — Never Mash Topics Together):**
   - **Illusion of Story:** Expose the gap between the fantasy narrative in the viewer's head and the other person's actual behavior.
   - **Mirror Confession (`Pratfall Effect`):** At `10–20s`, expose one specific, slightly embarrassing private habit (e.g., 3AM chat scrolling) before the viewer admits it.
   - **Sunk Cost Trap + Zeigarnik Open Loop:** Show why leaving feels hard—not because of the person, but because of the emotional time already invested.
   - **Fundamental Attribution Error:** Call out how the anxious mind excuses coldness as "busy/traumatized" instead of "not choosing you."
   - **Peak-End Rule + Inversion:** Sharpen the `30–40s` contrast shock and the `50–55s` release line so saves and shares spike.
4. **Scaffold & 4-Act Visceral Drama:**
   - Start every new episode with `python3 scripts/scaffold_episode.py --ep <N> --slug <Slug> --title "<Title>"`.
   - Script must be felt drama (Hope -> Wall -> Escalation -> Release) with **Dyadic Ghost Silhouette (`HmkGhostSilhouette.tsx`)** and **Tactile Physics Props (`HmkTactileProps.tsx`: `TactileHeartTether`, `TactileBreadcrumbPool`)** alongside literal animated props that pass the 90% Zero-Word Mute Test.
5. **Visual, Lighting & Audio Rules (Locked V2.8 Standard):**
   - **Brand Hook Signature (`0–2.5s`):** `HmkSceneStageV2` performs a subtle compass iris alignment (`14deg -> 0deg`) with soft rim shimmer while keeping `0–3.2s` 100% clutter-free on the Candle-Yellow heart + brow + subtitle.
   - **State-Color Mapping (STRICT):**
     - `neutral` (Default): **Empty dark void (`#05070B`)** with minimal cool slate rim and **Warm Candle-Yellow Heart (`#F59E0B` / `#FEF08A` core)** that flickers organically like a living candle and casts a soft amber reflection onto the stage floor (never flat white/silver).
     - `depressed` / `numb`: **Deep Blue (`#2563EB` / `#60A5FA`, core `#93C5FD`)** — **ONLY for genuine depression/grief** (never force Blue into non-depressive videos), downcast posture (`spineBend: 28deg`, `headPitch: 34deg`).
     - `anxious`: **Red (`#EF4444` / `#FCA5A5`)** — anxiety/pressure, tight contracting orbital symbols (`orbitSpread: 0.62`), tremor, breathing crimson vignette.
     - `angry`: **Deep Red (`#DC2626` / `#F87171`)**.
     - `explaining` / `clarity`: **Yellow / Warm Gold (`#FBBF24` / `#FDE68A`)** — calm, understanding, active voice-reactive conversational hand gestures, expanded orbital space (`orbitSpread: 1.34`).
   - **Voiceover & Articulation QA:** Always extract 30fps `audio_envelope.json` via `scripts/voiceover_pipeline.py` and pass `audioEnvelope` to both `<HmkActorRigV2 />` and `<HmkCaptionTrack />`. Keep current `silenceremove` natural pauses untouched; explicitly verify TTS/RVC articulation of sensitive words like **«بود»** (`bud`) so they never rush/slur into adjacent words.
   - **Procedural Sound Design (`sfx_engine.py`):** Mix the cloned voice with dark void room tone (`-29 dB`), mood-matched heartbeat (`58-115 BPM`), prop Foley, dramatic `silence_drop` pauses, and vocal-aware `-5 dB` smart ducking (`-14 LUFS` master).
   - **HUD Safe-Zone Rule:** Always mount `<HmkCaptionTrack />`, `<HmkBrandBadgeV2 />`, `<HmkKineticCallout />`, and cutaway cards **outside** `<HmkSceneStageV2>` so camera zoom/pan never pushes HUD elements out of the Instagram safe zone.
6. **Mechanical QA Gate & Write Back:** Always pass `scripts/qa_gate.py` (automatically invoked by `scripts/render_and_qa.sh`) + 5-frame visual QA, then commit every new lesson or episode to `memory/SELF_LEARNING.md`, `memory/EPISODES_REGISTRY.json`, and `BOOT_AND_HANDOFF.md`.
7. **V3.2 Empirical Winning Baseline (Locked 2026-12-14 from IG Insights + Code Audit):**
   - **Sweet-Spot Duration:** `32–38s` (`Ep19` `36.86s` -> `1,254` views / `18.28s` avg watch; `Ep22` `32.48s` -> `1,147` views).
   - **Voiceover Standard (`Iapetus` + `HMK_v3`, بدون اعرابِ کلِ متن):** **NEVER put manual diacritics (harakat) across the full TTS script** — write clean, plain Tehrani Persian without harakat (manual full-text diacritics cause typos like `مُغز` instead of `مَغز` and hurt natural prosody). `scripts/tts_gemini.py` automatically strips stray harakat and applies `scripts/pronunciation_map.json` ONLY to verified ambiguous/homograph words (e.g., `مغز -> مَغز`, `مغزت -> مَغزِت`, `سندرم -> سَندُرُم`). Whenever a single word is mispronounced, add ONLY that word to `scripts/pronunciation_map.json` instead of vocalizing the script. Keep delivery **fluid and slightly faster (`--tempo 1.10` in `scripts/tts_gemini.py`)** while preserving clean `350–500ms` inter-cue breathing pauses.
   - **Anti-Cramming Speech Pacing & Pauses:** Target `1.85–2.05 words/sec`, `4–5 words/cue`, and `350–500ms` real inter-cue breathing pauses (`Ep19` benchmark: `1.93 w/s`, `4.4 w/cue`, `371ms` avg gap). Separate visual detail (full cards, lists, safety warnings on screen) from concise, warm, fluid Tehrani spoken VO. Never strip internal silences aggressively and never insert robotic `"آره آره / نه نه"` fillers.
   - **Winning Hook Archetype (`0–3s`):** Identity-reframing (`"X نیست؛ Yِ پنهانه"`) or vivid relatable quote (`«تابستون می‌ریم سفر...»`). Avoid preachy/heavy warning hooks (`Ep17`: `118` views / `4.79s` watch) or dry list-openers (`Ep21`: `134` views / `6.07s` watch).
   - **Save & Share Velocity Gate:** Every Reel must pair one nameable psychological diagnosis (for Saves) with one DM-shareable line/question (for Shares) so Trial Reels clear the initial `110–250` account test batch.
   - **Publishing Cadence:** Space Trial Reels `4–6 hours` apart; never post back-to-back similar topics.
