# HMK 3.0 — Educational, Visual & Technical QA Specification (Phase 5)

- **Project:** `hmk-reels-engine` (`hamidhmk.ir`)
- **Phase:** Phase 5 — Comprehensive Quality Assurance
- **Modules:** `src/qa/types.ts`, `src/qa/auditEngine.ts`, `src/qa/index.ts`, `scripts/validate_qa.mjs`, `scripts/qa_gate.py`

---

## 1. Six-Axis Evaluation Framework

Every episode or pipeline bundle is evaluated across 6 independent axes (`0–100` each):

1. **Scientific Accuracy (`scientific_accuracy`)**
   - Validates `KnowledgeConcept` via `validateKnowledgeConcept` (sources, claims, evidence strength, uncertainty notes).
   - Rejects over-certainty claims (`100%`, `همیشه بدون استثنا`, `قطعاً درمان`) in claims and subtitle cues.
   - Enforces explicit scientific `limitations` (`>= 15 chars`) and `misconceptionRisk` on every visual metaphor.
2. **Educational Clarity (`educational_clarity`)**
   - Validates `StoryboardPlan` against `KnowledgeConcept` via `validateStoryboard`.
   - Enforces `>= 60%` causal model node coverage across scenes, `<= 4` words per kinetic punch (`Dual-Channel`), and `clarity` closure.
3. **Visual Communication (`visual_communication`)**
   - Enforces `9:16` vertical framing, concrete `muteTestAction` (`>= 12 chars`) per scene, HMK dark void + luminous heart identity, and Instagram Reels safe zones.
4. **Acting & Cinematography (`acting_cinematography`)**
   - Validates `ActingTimelineClip[]` via `validateActingTimeline` and frame-by-frame continuity (`dx < 15px`, `dSpine < 6deg`).
   - Enforces V3.1 gentle-drift (`zoomDelta <= 0.05` per scene) and editorial `preCueLeadFrames` (`4–6` frames).
5. **Audio & Captions (`audio_captions`)**
   - Validates `SoundNarrativePlan` (`cueIndex` bounds, `silenceDrops`), monotonic non-overlapping `CaptionCue[]`, `<= 72 chars/cue`, and Instagram broadcast loudness (`-16.5..-12.5 LUFS`).
6. **Technical QA (`technical_qa`)**
   - Verifies `tsc --noEmit` (`strict: true`, zero `skipLibCheck` / `any`), regression QA on existing episodes, `30fps` timeline integrity, and real rendered frame inspection.

---

## 2. Gate Rule (Zero-Critical Policy)

- `gateStatus = "PASS"` **if and only if** `criticalCount === 0` across all 6 axes.
- A high average score cannot mask a single critical scientific, educational, identity, or technical error.
