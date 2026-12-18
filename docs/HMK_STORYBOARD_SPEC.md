# HMK 3.0 — Pre-Render Storyboard Intelligence Specification

- **Project:** `hmk-reels-engine` (`hamidhmk.ir`)
- **Phase:** Phase 2 — Storyboard Intelligence
- **Implementation:** `src/storyboard/schema.ts`, `src/storyboard/validator.ts`
- **Reference Example:** `src/storyboard/examples/ep14Storyboard.ts` (4-scene flexible storyboard for Ep14)

---

## 1. Purpose & Non-Fixed Scene Architecture

Prior HMK workflows often defaulted to a rigid 7-scene template regardless of episode length or psychological arc. **HMK Storyboard Intelligence** replaces fixed-count templates with a **flexible, knowledge-linked pre-render storyboard** (`3` to `16` scenes, any duration) where every scene's structure is driven by the episode's causal model and pacing needs.

---

## 2. Per-Scene Contract (`StoryboardScene`)

Every scene in `StoryboardPlan.scenes[]` must specify:

| Field | Description |
| :--- | :--- |
| **Identity & Timing** | `sceneId`, `index`, `titleFa`, `titleEn`, `startSec`, `endSec`, `durationSec` |
| **Narrative & Knowledge Link** | `narrativeGoal`, `knowledgeNodeIds[]`, `metaphorIds[]` (cross-validated against Phase 1 `KnowledgeConcept`) |
| **Shot & Camera** | `shotSize` (`ECU`, `CU`, `MCU`, `MS`, `3_4_CORRIDOR`, `WIDE`, `LOW_ANGLE`, `EDITORIAL_CUTAWAY`), `cameraPosition` (`angle`, `movement`, `focalTarget`, `zoomRange`) |
| **Character Acting** | `characterState` (`emotion`, `handPose`, `heartColorHex`, `heartGlow`, `stageX`, `stageY`, `facingDeg`, `spineBendDeg`) |
| **Motion Choreography** | `primaryMotion` (main action/prop beat), `secondaryMotion` (follow-through, coat/orbit drift, breathing), `muteTestAction` (silent comprehension check) |
| **Props & Backdrop** | `props[]` (tactile props and backdrop layer) |
| **Lighting** | `lighting` (`keyLightColor`, `rimLightIntensity`, `ambientFilterOpacity`, `mood`) |
| **Audio & Subtitles** | `audioGoal` (`voiceoverIntent`, `sfxCueCategory`, `musicBedMood`), `subtitles` (`captionCueIndices[]`, `kineticPunchTextFa` $\le 4$ words) |
| **Transitions** | `entryPoint` (causal/visual motivation entering this scene), `exitPoint` (open loop or visual handoff to next scene) |

---

## 3. Automated Storyboard Quality Gates (`src/storyboard/validator.ts`)

1. **Flexible Scene Count Gate:** Accepts any variable scene count ($\ge 3$ scenes) without forcing a 7-scene layout.
2. **Timeline Continuity Gate:** Validates `endSec > startSec`, `durationSec ≈ endSec - startSec`, and monotonic non-overlapping scene progression from `0` to `totalDurationSec`.
3. **Dual-Channel Kinetic Text Gate:** Enforces concise on-screen kinetic punch text ($\le 4$ words per beat) so visual overlays never compete with voiceover narration.
4. **Silent Comprehension (Mute Test) Gate:** Requires a non-empty `muteTestAction` per scene describing what the viewer understands with audio muted.
5. **Knowledge Traceability Gate (Cross-Phase):** When validated against a Phase 1 `KnowledgeConcept`, verifies every `knowledgeNodeIds` and `metaphorIds` reference exists in that concept.
