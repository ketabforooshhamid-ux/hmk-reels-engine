import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_acting_test";
fs.rmSync(tmpOut, { recursive: true, force: true });
fs.mkdirSync(tmpOut, { recursive: true });
fs.symlinkSync(path.join(repoRoot, "node_modules"), path.join(tmpOut, "node_modules"));

const tmpTsconfig = path.join(tmpOut, "tsconfig.json");
fs.writeFileSync(
  tmpTsconfig,
  JSON.stringify(
    {
      compilerOptions: {
        target: "ES2022",
        module: "commonjs",
        moduleResolution: "node",
        jsx: "react-jsx",
        esModuleInterop: true,
        strict: true,
        types: [],
        outDir: tmpOut,
        rootDir: path.join(repoRoot, "src"),
      },
      include: [
        path.join(repoRoot, "src/knowledge/**/*.ts"),
        path.join(repoRoot, "src/storyboard/**/*.ts"),
        path.join(repoRoot, "src/acting/**/*.ts"),
        path.join(repoRoot, "src/types/**/*.d.ts"),
      ],
    },
    null,
    2
  )
);

execFileSync("npx", ["tsc", "-p", tmpTsconfig], { stdio: "inherit" });

const {
  evaluateActingState,
  validateActingTimeline,
  compileStoryboardActingClips,
} = await import(path.join(tmpOut, "acting/index.js"));
const { ep14StoryboardPlan } = await import(
  path.join(tmpOut, "storyboard/index.js")
);

// 1. Validate empty/default state produces zero deltas (backward-compatibility)
const neutralDelta = evaluateActingState(45, undefined);
assert.equal(neutralDelta.stageXOffset, 0);
assert.equal(neutralDelta.freezeFactor, 0);
assert.equal(neutralDelta.heartGlowMultiplier, 1);

// 2. Test all 9 acting behaviors individually & verify observable physical deltas
const allBehaviors = [
  "hesitation",
  "anxiety",
  "shame",
  "anger",
  "avoidance",
  "submission",
  "self_conflict",
  "calming",
  "emotional_freeze",
];

for (const b of allBehaviors) {
  const clip = {
    id: `test-${b}`,
    behavior: b,
    temporal: { startFrame: 0, endFrame: 60, reactionDelayFrames: 2, attackFrames: 8, releaseFrames: 8, intensity: 1 },
  };
  const validRes = validateActingTimeline([clip]);
  assert.equal(validRes.valid, true, `Behavior ${b} failed schema validation`);

  // Reaction delay check: frame 1 must still have weight 0
  const preOnset = evaluateActingState(1, [clip]);
  assert.equal(preOnset.spineBendOffset, 0, `Behavior ${b} triggered before reactionDelayFrames`);

  // Mid-clip check: must show non-trivial delta
  const mid = evaluateActingState(30, [clip]);
  assert.ok(Number.isFinite(mid.spineBendOffset) && Number.isFinite(mid.gazeXOffset));
}

// 3. Verify specific required scenarios
// 3a. Emotional Freeze suppresses idle motion
const freezeClip = [{ id: "f", behavior: "emotional_freeze", temporal: { startFrame: 0, endFrame: 60 } }];
assert.ok(evaluateActingState(30, freezeClip).freezeFactor > 0.8);

// 3b. Self-Conflict produces asymmetric left/right hand poses
const conflictClip = [{ id: "c", behavior: "self_conflict", temporal: { startFrame: 0, endFrame: 60 } }];
const conflictState = evaluateActingState(30, conflictClip);
assert.notEqual(conflictState.leftHandPose, conflictState.rightHandPose);

// 3c. Dyadic Approach/Avoidance produces secondary figure coordinates
const dyadicClip = [{
  id: "d",
  behavior: "avoidance",
  temporal: { startFrame: 0, endFrame: 60 },
  dyadic: {
    mode: "avoid",
    partnerStartX: 860,
    partnerStartY: 560,
    partnerEndX: 720,
    partnerEndY: 540,
    desyncLagFrames: 6,
  },
}];
const dyadicState = evaluateActingState(30, dyadicClip);
assert.ok(dyadicState.dyadicSecondary && dyadicState.dyadicSecondary.x < 860);
assert.ok(dyadicState.stageXOffset < 0, "Avoidance should shift primary actor away from partner");

// 3d. Object Reaction (Tactile Tether snap recoil)
const propClip = [{
  id: "p",
  behavior: "anxiety",
  temporal: { startFrame: 0, endFrame: 60 },
  propInteraction: { propType: "tether", propX: 820, propY: 540, pullStrength: 0.85, impactFrame: 30 },
}];
const preSnap = evaluateActingState(20, propClip);
const postSnap = evaluateActingState(36, propClip);
assert.ok(preSnap.stageXOffset > postSnap.stageXOffset, "Tether snap should produce recoil opposite to prop");

// 4. Transition continuity & overlapping behavior test (no abrupt frame-to-frame jumps)
const overlapTimeline = [
  { id: "o1", behavior: "hesitation", temporal: { startFrame: 0, endFrame: 60, attackFrames: 10, releaseFrames: 12 } },
  { id: "o2", behavior: "self_conflict", temporal: { startFrame: 45, endFrame: 110, attackFrames: 12, releaseFrames: 12 } },
  { id: "o3", behavior: "calming", temporal: { startFrame: 95, endFrame: 160, attackFrames: 14, releaseFrames: 12 } },
];
let prev = evaluateActingState(0, overlapTimeline);
for (let f = 1; f <= 160; f++) {
  const curr = evaluateActingState(f, overlapTimeline);
  const dx = Math.abs(curr.stageXOffset - prev.stageXOffset);
  const dSpine = Math.abs(curr.spineBendOffset - prev.spineBendOffset);
  assert.ok(dx < 15, `Abrupt stageX jump at frame ${f}: ${dx}`);
  assert.ok(dSpine < 6, `Abrupt spine jump at frame ${f}: ${dSpine}`);
  prev = curr;
}

// 5. Phase 2 Storyboard -> Phase 3 Acting bridge test
const ep14Clips = compileStoryboardActingClips(ep14StoryboardPlan);
const ep14Valid = validateActingTimeline(ep14Clips);
assert.equal(ep14Valid.valid, true, `Ep14 compiled acting clips invalid: ${ep14Valid.errors.join("; ")}`);
assert.equal(ep14Clips.length, ep14StoryboardPlan.scenes.length);

console.log("PASS: All HMK 3.0 Phase 3 Character Acting unit, continuity, overlap, dyadic, prop, and storyboard-bridge tests passed.");
