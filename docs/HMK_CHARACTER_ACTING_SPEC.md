# HMK 3.0 — Character Acting Specification (Phase 3)

- **Project:** `hmk-reels-engine` (`hamidhmk.ir`)
- **Phase:** Phase 3 — Character Acting Upgrade
- **Core Modules:** `src/acting/types.ts`, `src/acting/behaviors.ts`, `src/acting/storyboardBridge.ts`, `src/HmkActorRigV2.tsx`
- **Showcase Composition:** `Test-Phase3-Acting-Showcase` (`src/TestPhase3ActingShowcase.tsx`)

---

## 1. Architectural Strategy (Non-Breaking Upgrade)

Rather than rewriting `HmkActorRigV2` or altering HMK's visual identity (dark `#05070B` stage, glowing heart core, faceless luminous-brow/gaze silhouette, compass orbitals), Phase 3 introduces a **modular, composable Acting Layer (`src/acting/`)** that evaluates deterministic frame-level `ActingPoseDelta` offsets from `ActingTimelineClip[]` and injects them into `HmkActorRigV2` via an **optional** `actingClips` prop:

- When `actingClips` is omitted, `HmkActorRigV2` and `getActorHeartPosition` behave **100% identically** to pre-Phase-3 episodes.
- When `actingClips` is supplied, `HmkActorRigV2` gains micro-expression coordination (`headRollDeg`, `browTiltOffset`, `gazeXOffset`/`gazeYOffset`), asymmetric shoulder weight transfer (`shoulderAsymmetryDeg`), asymmetric left/right hand poses (`leftHandPose`, `rightHandPose`), somatic freeze suppression (`freezeFactor`), dyadic partner tracking (`dyadicSecondary`), and tactile prop recoil/pull.

---

## 2. Reusable Acting Behaviors (`ActingBehaviorId`)

| Behavior | Psychological Signal | Key Physical & Micro-Expression Markers |
| :--- | :--- | :--- |
| `hesitation` | تردید و دودلی | Forward-then-pullback `stageX` micro-arc, head roll oscillation, darting `gazeX`, tentative `reach -> open` hand |
| `anxiety` | اضطراب و فشار | Forward contraction, elevated breath rate (`1.75x`), tremor (`1.65x`), V-brow, `temple` + `fist` hands |
| `shame` | شرم و سرشکستگی | Deep inward spine collapse (`+18°`), bowed head (`+20°`), averted downcast gaze, dimmed heart (`0.68x`) |
| `anger` | خشم و دفاع | Forward lean, clenched `fist` hands, sharp V-brow (`-16°`), intense heart glow (`1.25x`) |
| `avoidance` | اجتناب | Lateral retreat (`stageX -48`), torso/head turn away (`-18°`), averted gaze (`-8`), closed shielding hands |
| `submission` | تسلیم | Dropped posture, lowered gaze, compliant open palms, slowed breath (`0.82x`) |
| `self_conflict` | تعارض درونی | Asymmetric split: left hand `fist` (guard) vs. right hand `reach` (engage), shoulder asymmetry & alternating head roll |
| `calming` | آرام‌شدن و رهایی | Progressive spine straightening, breath deceleration (`0.65x`), tremor decay to `0`, warm heart bloom (`1.2x`) |
| `emotional_freeze` | انجماد عاطفی | Somatic arrest (`freezeFactor: 0.92`): suppresses breath/gaze/arm sway with stiffened posture & wide locked eye aperture |

---

## 3. Temporal, Dyadic & Prop Contracts

1. **Temporal Acting (`TemporalEnvelope`):** Every clip supports `reactionDelayFrames` (cognitive lag), `attackFrames`, `releaseFrames`, and `intensity`. Overlapping clips blend smoothly via normalized weights—preventing abrupt jumps or contradictory overwrites.
2. **Dyadic Interaction (`DyadicBehaviorSpec`):** Computes reactive primary actor orientation/gaze alongside `dyadicSecondary` coordinates (`x`, `y`, `tiltDeg`, `opacity`) with configurable `desyncLagFrames` for `approach`, `retreat`, `avoid`, `mirror`, and `desync` modes.
3. **Prop Interaction (`PropInteractionSpec`):** Models physical pull/weight/barrier resistance (`tether`, `mask`, `heavy_weight`, `barrier`) and `impactFrame` spring recoil (e.g., `TactileHeartTether` snap at frame 332).
4. **Storyboard Integration (`compileStoryboardActingClips`):** Bridges Phase 2 `StoryboardPlan` scenes directly into validated `ActingTimelineClip[]`.
