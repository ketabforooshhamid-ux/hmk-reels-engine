# Knowledge-to-Visual Specification (HMK 3.0)

- **Project:** `hmk-reels-engine` (`hamidhmk.ir`)
- **Phase:** Phase 1 — Knowledge Engineering Architecture
- **Schema Implementation:** `src/knowledge/schema.ts`, `src/knowledge/validator.ts`
- **Reference Example:** `src/knowledge/examples/ep14PeoplePleasing.ts` (Ep14 — People-Pleasing / Emotional Bribery)

---

## 1. Core Design Principle: Strict Separation of Evidence and Metaphor

Educational motion graphics fail scientifically when dramatic metaphors are presented as literal clinical facts. HMK 3.0 enforces a **two-layer knowledge contract**:

1. **Empirical / Clinical Layer (`sources`, `scientificClaims`, `causalModel`, `misconceptionGuards`):**
   - Every psychological claim and causal edge **must** reference one or more verified `sourceId` entries with explicit `evidenceStrength` (`meta-analysis`, `systematic-review`, `rct`, `longitudinal`, `clinical-framework`, `correlational`, `theoretical`).
   - Every concept **must** include `misconceptionGuards` stating what the pattern is *not* (e.g., not a formal DSM-5-TR/ICD-11 diagnosis, not equivalent to genuine prosocial kindness, not a single universal cause).
2. **Visual & Narrative Layer (`visualMetaphors`, `learningObjectives`, `narrativeOpportunities`):**
   - Visual metaphors (`porcelain_mask`, `heavy_spheres`, `tight_glass_corridor`, `calm_key`) are **explicitly tagged** with `isMetaphorNotLiteralFact: true` and a required `metaphorLimitation` explaining where the analogy breaks down.
   - Each metaphor maps directly to **existing HMK visual assets** (`HmkActorRigV2` emotion/handPose/heartGlow, `HmkSceneStageV2`, `HmkTactileProps`, scene backdrops) without altering HMK's Shadow & Light identity.

---

## 2. Knowledge Schema Architecture (`src/knowledge/schema.ts`)

| Domain | Required Fields | Purpose |
| :--- | :--- | :--- |
| **Concept Identity** | `id`, `episodeRef`, `titleFa`, `titleEn`, `domain`, `clinicalStatus`, `summaryFa`, `summaryEn` | Anchors the psychological construct and its diagnostic/non-diagnostic status |
| **Scientific Source Traceability** | `sources[]`: `id`, `citation`, `authors`, `year`, `studyType`, `evidenceStrength`, `url`, `notes` | Full provenance for every claim and causal link |
| **Evidence-Backed Claims** | `scientificClaims[]`: `id`, `statement`, `evidenceStrength`, `sourceIds[]`, `uncertaintyNote` | Verifiable statements with calibrated uncertainty |
| **Causal Relationship Mapping** | `causalModel.nodes[]`, `causalModel.edges[]` (`from`, `to`, `mechanism`, `polarity`, `timescale`, `sourceIds[]`) | Maps trigger → cognitive/nervous-system mediator → short-term relief → long-term cost / feedback loop |
| **Visual Metaphor Mapping** | `visualMetaphors[]`: `id`, `metaphorName`, `targetConceptNodeId`, `hmkAssetMapping`, `actorState`, `isMetaphorNotLiteralFact: true`, `metaphorLimitation` | Translates abstract mechanisms into HMK's silent visual language while preventing literalism |
| **Misconception Prevention** | `misconceptionGuards[]`: `id`, `commonMyth`, `evidenceBasedCorrection`, `sourceIds[]` | Prevents pop-psychology distortion and over-pathologizing |
| **Learning Objectives** | `learningObjectives[]`: `id`, `audienceOutcomeFa`, `audienceOutcomeEn`, `observableShift` | Defines what the viewer should recognize or question after 60 seconds |
| **Narrative Opportunities** | `narrativeOpportunities`: `hookAngle`, `openLoops[]`, `muteTestVisualBeat`, `therapeuticRescuerQuestionFa` | Connects knowledge directly to Phase 2 Storyboard & HMK's 1-Question Rescuer |

---

## 3. HMK Asset Mapping Rules

When mapping `visualMetaphors` to HMK's engine:
- **Heart Core (`heartGlow` / color):**
  - `#334155` (dim/hollow) → emotional depletion, shame, self-silencing
  - `#EF4444` (pulsing red) → acute threat/rejection anxiety, nervous-system activation
  - `#F59E0B` (amber) → cognitive analysis, noticing the pattern
  - `#FBBF24` (warm gold) → agency, boundary clarity, grounded calm
- **Actor Rig (`HmkActorRigV2`):**
  - `emotion`: `"neutral" | "anxious" | "explaining" | "clarity" | "sad"`
  - `handPose`: `"open" | "fist" | "temple" | "reach" | "closed"`
- **Environment & Props:**
  - Use existing scene backdrops (`public/images/epXX/*.jpg`), `HmkSceneStageV2`, and `HmkTactileProps` rather than inventing off-brand cartoon icons.

---

## 4. Automated Quality Gates (`src/knowledge/validator.ts`)

Every `KnowledgeConcept` must pass `validateKnowledgeConcept(concept)`:
1. **Schema Gate:** Strict `zod` validation passes with zero missing fields.
2. **Source Traceability Gate:** Every `sourceId` in `scientificClaims`, `causalModel.edges`, and `misconceptionGuards` resolves to an existing entry in `sources[]`; every claim and causal edge has $\ge 1$ source.
3. **Causal Integrity Gate:** Every edge's `from` and `to` resolves to an existing node in `causalModel.nodes[]`, and every metaphor's `targetConceptNodeId` resolves to an existing node.
4. **Metaphor-Evidence Separation Gate:** Every `visualMetaphor` explicitly declares `isMetaphorNotLiteralFact: true` and a non-empty `metaphorLimitation` ($\ge 15$ chars), and `scientificClaims` contain zero ungrounded visual-prop assertions.
5. **Misconception & Objective Completeness Gate:** At least 2 `misconceptionGuards` and at least 2 `learningObjectives` per concept.
